import { CreatePlaylistDialog } from "@/components/CreatePlaylistDialog";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PlaylistsGrid } from "@/components/PlaylistsGrid";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { PlaylistSummary } from "@/lib/types";
import { ListVideo } from "lucide-react";

export const metadata = { title: "My Playlists" };

export default async function PlaylistsPage() {
  const user = await requireUser();

  const playlists = await prisma.playlist.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { videos: true } },
      videos: {
        orderBy: { addedAt: "desc" },
        take: 1,
        include: { video: true },
      },
    },
  });

  const summaries: PlaylistSummary[] = playlists.map((playlist) => ({
    id: playlist.id,
    name: playlist.name,
    description: playlist.description,
    updatedAt: playlist.updatedAt,
    videoCount: playlist._count.videos,
    thumbnailUrl: playlist.videos[0]?.video.thumbnailUrl ?? null,
    latestTitle: playlist.videos[0]?.video.title ?? null,
  }));

  return (
    <div>
      <PageHeader
        title="My Playlists"
        description="Every video you save, organized the way you want."
        actions={
          <CreatePlaylistDialog>Create Playlist</CreatePlaylistDialog>
        }
      />

      <div className="mt-6">
        {summaries.length > 0 ? (
          <PlaylistsGrid playlists={summaries} />
        ) : (
          <EmptyState
            icon={ListVideo}
            title="Your playlists will live here."
            description="Create your first playlist to start saving YouTube videos in one tidy place."
            action={
              <CreatePlaylistDialog>
                Create your first playlist
              </CreatePlaylistDialog>
            }
          />
        )}
      </div>
    </div>
  );
}
