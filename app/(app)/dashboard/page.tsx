import Link from "next/link";
import {
  Clock3,
  ListVideo,
  Play,
  Video,
  Youtube,
} from "lucide-react";
import { AddVideoForm } from "@/components/AddVideoForm";
import { CreatePlaylistDialog } from "@/components/CreatePlaylistDialog";
import { PlaylistCard } from "@/components/PlaylistCard";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { PlaylistSummary } from "@/lib/types";
import { btnSecondary, cardClass, cn } from "@/lib/ui";
import {
  firstName,
  formatShortDate,
  greeting,
  videoLabel,
} from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const [playlists, savedVideoCount, recentVideoCount, recentVideos] =
    await Promise.all([
      prisma.playlist.findMany({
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
      }),
      prisma.playlistVideo.count({
        where: { playlist: { userId: user.id } },
      }),
      prisma.playlistVideo.count({
        where: {
          playlist: { userId: user.id },
          addedAt: { gte: weekAgo },
        },
      }),
      prisma.playlistVideo.findMany({
        where: { playlist: { userId: user.id } },
        orderBy: { addedAt: "desc" },
        take: 4,
        include: {
          video: true,
          playlist: { select: { id: true, name: true } },
        },
      }),
    ]);

  const playlistOptions = playlists.map((playlist) => ({
    id: playlist.id,
    name: playlist.name,
  }));

  const summaries: PlaylistSummary[] = playlists.map((playlist) => ({
    id: playlist.id,
    name: playlist.name,
    description: playlist.description,
    updatedAt: playlist.updatedAt,
    videoCount: playlist._count.videos,
    thumbnailUrl: playlist.videos[0]?.video.thumbnailUrl ?? null,
    latestTitle: playlist.videos[0]?.video.title ?? null,
  }));

  const stats = [
    {
      label: "Playlists",
      value: playlists.length,
      icon: ListVideo,
    },
    {
      label: "Saved videos",
      value: savedVideoCount,
      icon: Video,
    },
    {
      label: "Added this week",
      value: recentVideoCount,
      icon: Clock3,
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink sm:text-5xl">
            {greeting()}, {firstName(user.name)}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Pick up where you left off.
          </p>
        </div>
        <div className="sm:hidden">
          <CreatePlaylistDialog className={cn(btnSecondary, "w-full")}>
            New playlist
          </CreatePlaylistDialog>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Library stats">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={cn(cardClass, "flex items-center gap-4 p-4")}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif text-3xl leading-none text-ink">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <section className={cn(cardClass, "p-5 sm:p-6")}>
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <Youtube className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-serif text-xl leading-none text-ink">
              Add a YouTube video
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Paste a link to save it in one of your playlists.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <AddVideoForm playlists={playlistOptions} />
        </div>
      </section>

      {playlists.length > 0 ? (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl leading-none text-ink">
              Your playlists
            </h2>
            <Link
              href="/playlists"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {summaries.slice(0, 4).map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>
      ) : null}

      {recentVideos.length > 0 ? (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl leading-none text-ink">
              Recently added
            </h2>
            <Link
              href="/recent"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>

          <div className={cn(cardClass, "overflow-hidden")}>
            <ul className="divide-y divide-line">
              {recentVideos.map((row) => (
                <li key={row.id}>
                  <Link
                    href={`/playlists/${row.playlist.id}?v=${row.id}`}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-elevated">
                      {row.video.thumbnailUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={row.video.thumbnailUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="grid h-full w-full place-items-center text-muted">
                          <Play className="h-4 w-4" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-medium text-ink">
                        {videoLabel(row.video.title)}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                        {row.playlist.name}
                        {row.video.channelName
                          ? ` · ${row.video.channelName}`
                          : ""}
                      </p>
                    </div>

                    <span className="hidden shrink-0 text-xs text-muted sm:block">
                      {formatShortDate(row.addedAt)}
                    </span>
                    <Play className="h-4 w-4 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </div>
  );
}
