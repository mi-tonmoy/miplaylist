"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { ActionResult } from "@/lib/types";
import {
  YouTubeError,
  getVideoMetadata,
} from "@/lib/youtube";
import { addVideoSchema, firstIssue } from "@/lib/validators";

function revalidateVideoPaths(playlistId: string) {
  revalidatePath("/dashboard");
  revalidatePath("/playlists");
  revalidatePath(`/playlists/${playlistId}`);
  revalidatePath("/recent");
}

export async function addVideoAction(input: {
  playlistId: string;
  url: string;
}): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = addVideoSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: firstIssue(parsed.error) };
  }

  const playlist = await prisma.playlist.findFirst({
    where: { id: parsed.data.playlistId, userId: user.id },
    select: { id: true },
  });

  if (!playlist) {
    return { ok: false, error: "That playlist no longer exists." };
  }

  let metadata;
  try {
    metadata = await getVideoMetadata(parsed.data.url);
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof YouTubeError
          ? error.message
          : "We couldn't load that video. Please try again.",
    };
  }

  const existingVideo = await prisma.video.findUnique({
    where: { youtubeVideoId: metadata.youtubeVideoId },
  });

  const video = existingVideo
    ? await prisma.video.update({
        where: { id: existingVideo.id },
        data: {
          youtubeUrl: metadata.youtubeUrl,
          ...(metadata.title ? { title: metadata.title } : {}),
          ...(metadata.channelName ? { channelName: metadata.channelName } : {}),
          ...(metadata.thumbnailUrl
            ? { thumbnailUrl: metadata.thumbnailUrl }
            : {}),
        },
      })
    : await prisma.video.create({
        data: {
          youtubeVideoId: metadata.youtubeVideoId,
          youtubeUrl: metadata.youtubeUrl,
          title: metadata.title,
          thumbnailUrl: metadata.thumbnailUrl,
          channelName: metadata.channelName,
        },
      });

  const duplicate = await prisma.playlistVideo.findUnique({
    where: {
      playlistId_videoId: {
        playlistId: playlist.id,
        videoId: video.id,
      },
    },
  });

  if (duplicate) {
    return {
      ok: false,
      error: "This video is already in that playlist.",
    };
  }

  const aggregate = await prisma.playlistVideo.aggregate({
    where: { playlistId: playlist.id },
    _max: { position: true },
  });

  try {
    await prisma.playlistVideo.create({
      data: {
        playlistId: playlist.id,
        videoId: video.id,
        position: (aggregate._max.position ?? -1) + 1,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        ok: false,
        error: "This video is already in that playlist.",
      };
    }
    return {
      ok: false,
      error: "We couldn't save that video. Please try again.",
    };
  }

  await prisma.playlist.update({
    where: { id: playlist.id },
    data: { updatedAt: new Date() },
  });

  revalidateVideoPaths(playlist.id);
  return { ok: true, id: playlist.id };
}

export async function removeVideoAction(
  playlistVideoId: string,
): Promise<ActionResult> {
  const user = await requireUser();

  const row = await prisma.playlistVideo.findFirst({
    where: {
      id: playlistVideoId,
      playlist: { userId: user.id },
    },
    select: { id: true, playlistId: true },
  });

  if (!row) {
    return { ok: false, error: "That video is no longer in this playlist." };
  }

  await prisma.playlistVideo.delete({ where: { id: row.id } });
  await prisma.playlist.update({
    where: { id: row.playlistId },
    data: { updatedAt: new Date() },
  });

  revalidateVideoPaths(row.playlistId);
  return { ok: true };
}
