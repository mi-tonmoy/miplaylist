"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { ActionResult } from "@/lib/types";
import { firstIssue, playlistSchema } from "@/lib/validators";

function revalidatePlaylistPaths(playlistId?: string) {
  revalidatePath("/dashboard");
  revalidatePath("/playlists");
  revalidatePath("/recent");
  if (playlistId) revalidatePath(`/playlists/${playlistId}`);
}

export async function createPlaylistAction(input: {
  name: string;
  description?: string;
}): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = playlistSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: firstIssue(parsed.error) };
  }

  const playlist = await prisma.playlist.create({
    data: {
      userId: user.id,
      name: parsed.data.name,
      description: parsed.data.description,
    },
    select: { id: true },
  });

  revalidatePlaylistPaths(playlist.id);
  return { ok: true, id: playlist.id };
}

export async function renamePlaylistAction(input: {
  playlistId: string;
  name: string;
  description?: string;
}): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = playlistSchema.safeParse({
    name: input.name,
    description: input.description,
  });
  if (!parsed.success) {
    return { ok: false, error: firstIssue(parsed.error) };
  }

  const result = await prisma.playlist.updateMany({
    where: { id: input.playlistId, userId: user.id },
    data: {
      name: parsed.data.name,
      description: parsed.data.description,
    },
  });

  if (result.count === 0) {
    return { ok: false, error: "That playlist could not be found." };
  }

  revalidatePlaylistPaths(input.playlistId);
  return { ok: true };
}

export async function deletePlaylistAction(
  playlistId: string,
): Promise<ActionResult> {
  const user = await requireUser();

  const result = await prisma.playlist.deleteMany({
    where: { id: playlistId, userId: user.id },
  });

  if (result.count === 0) {
    return { ok: false, error: "That playlist could not be found." };
  }

  revalidatePlaylistPaths(playlistId);
  return { ok: true };
}
