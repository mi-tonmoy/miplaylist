import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AddVideoDialog } from "@/components/AddVideoDialog";
import { PlayerPanel } from "@/components/PlayerPanel";
import { PlaylistHeaderActions } from "@/components/PlaylistHeaderActions";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { PlaylistOption, PlayerVideo } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Playlist" };

export default async function PlaylistDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ v?: string | string[] }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const initialVideoId = typeof query.v === "string" ? query.v : null;

  const playlist = await prisma.playlist.findFirst({
    where: { id, userId: user.id },
    include: {
      videos: {
        orderBy: { position: "asc" },
        include: { video: true },
      },
    },
  });

  if (!playlist) notFound();

  const allPlaylists = await prisma.playlist.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    select: { id: true, name: true },
  });

  const playlistOptions: PlaylistOption[] = allPlaylists;

  const videos: PlayerVideo[] = playlist.videos.map((row) => ({
    id: row.id,
    youtubeVideoId: row.video.youtubeVideoId,
    title: row.video.title,
    channelName: row.video.channelName,
    thumbnailUrl: row.video.thumbnailUrl,
  }));

  return (
    <div className="space-y-6">
      <Link
        href="/playlists"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All playlists
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
            {playlist.name}
          </h1>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {playlist.videos.length}{" "}
            {playlist.videos.length === 1 ? "video" : "videos"}
            <span className="mx-2 text-line">•</span>
            Updated {formatDate(playlist.updatedAt)}
          </p>
          {playlist.description ? (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {playlist.description}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <AddVideoDialog
            playlists={playlistOptions}
            defaultPlaylistId={playlist.id}
          >
            Add Video
          </AddVideoDialog>
          <PlaylistHeaderActions
            playlist={{
              id: playlist.id,
              name: playlist.name,
              description: playlist.description,
            }}
          />
        </div>
      </div>

      <PlayerPanel
        playlistName={playlist.name}
        videos={videos}
        initialVideoId={initialVideoId}
      />
    </div>
  );
}
