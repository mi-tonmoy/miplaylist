import Link from "next/link";
import { ChevronRight, Clock3, ListVideo, Play } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { btnPrimary, cardClass, cn } from "@/lib/ui";
import { formatShortDate, videoLabel } from "@/lib/utils";

export const metadata = { title: "Recently Added" };

export default async function RecentPage() {
  const user = await requireUser();

  const items = await prisma.playlistVideo.findMany({
    where: { playlist: { userId: user.id } },
    orderBy: { addedAt: "desc" },
    take: 60,
    include: {
      video: true,
      playlist: { select: { id: true, name: true } },
    },
  });

  return (
    <div>
      <PageHeader
        title="Recently Added"
        description="The latest videos you've saved across all your playlists."
      />

      <div className="mt-6">
        {items.length > 0 ? (
          <div className={cn(cardClass, "overflow-hidden")}>
            <ul className="divide-y divide-line">
              {items.map((row) => (
                <li key={row.id}>
                  <Link
                    href={`/playlists/${row.playlist.id}?v=${row.id}`}
                    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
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
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                        <ListVideo className="h-3 w-3 shrink-0" />
                        <span className="truncate">{row.playlist.name}</span>
                        {row.video.channelName ? (
                          <>
                            <span className="text-line">·</span>
                            <span className="truncate">
                              {row.video.channelName}
                            </span>
                          </>
                        ) : null}
                      </p>
                    </div>

                    <span className="hidden shrink-0 items-center gap-1.5 text-xs text-muted sm:flex">
                      <Clock3 className="h-3.5 w-3.5" />
                      {formatShortDate(row.addedAt)}
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <EmptyState
            icon={Clock3}
            title="Nothing saved yet."
            description="Once you add videos to a playlist, they'll show up here, newest first."
            action={
              <Link href="/playlists" className={btnPrimary}>
                Go to my playlists
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
