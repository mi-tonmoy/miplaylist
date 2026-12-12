"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ListVideo,
  Loader2,
  Play,
  RotateCcw,
  Trash2,
  Volume2,
} from "lucide-react";
import { removeVideoAction } from "@/app/actions/videos";
import { btnPrimary, btnSecondary, cn } from "@/lib/ui";
import { videoLabel } from "@/lib/utils";
import type { PlayerVideo } from "@/lib/types";
import { loadYouTubeApi, type YouTubePlayer } from "@/lib/youtube-api";
import { useToast } from "./ToastProvider";

export function PlayerPanel({
  playlistName,
  videos,
  initialVideoId,
}: {
  playlistName: string;
  videos: PlayerVideo[];
  initialVideoId?: string | null;
}) {
  const startIndex = Math.max(
    0,
    videos.findIndex((video) => video.id === initialVideoId),
  );

  const [currentId, setCurrentId] = useState<string | null>(
    videos[startIndex]?.id ?? null,
  );
  const [finished, setFinished] = useState(false);
  const [ready, setReady] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [playerReady, setPlayerReady] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const videosRef = useRef(videos);
  const currentIdRef = useRef(currentId);

  useEffect(() => {
    videosRef.current = videos;
  }, [videos]);

  useEffect(() => {
    currentIdRef.current = currentId;
  }, [currentId]);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    const initial = videosRef.current[startIndex] ?? videosRef.current[0];

    if (!container || !initial) return;

    container.innerHTML = "";
    const mount = document.createElement("div");
    mount.className = "h-full w-full";
    container.appendChild(mount);

    loadYouTubeApi().then(() => {
      if (cancelled) return;
      const YT = window.YT;
      if (!YT?.Player) {
        setPlayerError(
          "The player couldn't load. Check your connection and try again.",
        );
        return;
      }

      playerRef.current = new YT.Player(mount, {
        videoId: initial.youtubeVideoId,
        playerVars: {
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            setReady(true);
            setPlayerReady(true);

            const active = videosRef.current.find(
              (video) => video.id === currentIdRef.current,
            );
            if (active && active.youtubeVideoId !== initial.youtubeVideoId) {
              playerRef.current?.loadVideoById(active.youtubeVideoId);
            }
          },
          onStateChange: (event) => {
            if (cancelled || event.data !== 0) return;

            const list = videosRef.current;
            const index = list.findIndex(
              (video) => video.id === currentIdRef.current,
            );
            const next = index >= 0 ? list[index + 1] : undefined;

            if (next) {
              setFinished(false);
              setCurrentId(next.id);
              currentIdRef.current = next.id;
              playerRef.current?.loadVideoById(next.youtubeVideoId);
            } else {
              setFinished(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // The iframe may already be detached.
      }
      playerRef.current = null;
      container.innerHTML = "";
      setReady(false);
      setPlayerReady(false);
    };
    // The player is created once; video switching happens through the API.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (videos.length === 0) {
      setCurrentId(null);
      return;
    }

    if (!videos.some((video) => video.id === currentIdRef.current)) {
      const first = videos[0];
      setCurrentId(first.id);
      currentIdRef.current = first.id;
      setFinished(false);
      playerRef.current?.loadVideoById(first.youtubeVideoId);
    }
  }, [videos]);

  const currentIndex = videos.findIndex((video) => video.id === currentId);
  const current = currentIndex >= 0 ? videos[currentIndex] : null;
  const previous = currentIndex > 0 ? videos[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < videos.length - 1
      ? videos[currentIndex + 1]
      : null;

  function selectVideo(id: string) {
    const video = videos.find((item) => item.id === id);
    if (!video) return;

    setCurrentId(id);
    currentIdRef.current = id;
    setFinished(false);

    if (playerRef.current) {
      playerRef.current.loadVideoById(video.youtubeVideoId);
      playerRef.current.playVideo();
    }
  }

  if (videos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-elevated px-6 py-14 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
          <ListVideo className="h-5 w-5" />
        </span>
        <h2 className="mt-4 font-serif text-xl leading-tight text-ink">
          This playlist is empty.
        </h2>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">
          Add a video to get started — paste a YouTube link and it will appear
          here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <div>
        <div className="player-shell relative aspect-video overflow-hidden rounded-2xl border border-line bg-black shadow-soft">
          <div ref={containerRef} className="absolute inset-0" />

          {!ready && !playerError ? (
            <div className="absolute inset-0 grid place-items-center bg-black text-white">
              <div className="flex flex-col items-center gap-3 text-sm text-white/80">
                <Loader2 className="h-6 w-6 animate-spin" />
                Loading player…
              </div>
            </div>
          ) : null}

          {playerError ? (
            <div className="absolute inset-0 grid place-items-center bg-black px-6 text-center text-sm text-white/85">
              {playerError}
            </div>
          ) : null}

          {finished ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80 px-6 text-center text-white">
              <p className="text-base font-semibold">
                You&apos;ve reached the end of this playlist.
              </p>
              <button
                type="button"
                onClick={() => selectVideo(videos[0].id)}
                className={btnPrimary}
              >
                <RotateCcw className="h-4 w-4" />
                Replay playlist
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-serif text-2xl leading-tight text-ink">
              {videoLabel(current?.title ?? null)}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {current?.channelName ?? "YouTube"}
              <span className="mx-2 text-line">•</span>
              {playlistName}
              <span className="mx-2 text-line">•</span>
              {currentIndex + 1} of {videos.length}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => previous && selectVideo(previous.id)}
              disabled={!previous || !playerReady}
              aria-label="Previous video"
              className={btnSecondary}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={() => next && selectVideo(next.id)}
              disabled={!next || !playerReady}
              aria-label="Next video"
              className={btnSecondary}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <aside className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-ink">Up next</h3>
            <p className="text-xs text-muted">
              {videos.length} {videos.length === 1 ? "video" : "videos"} in this
              playlist
            </p>
          </div>
          <ListVideo className="h-4 w-4 text-muted" />
        </div>

        <ul className="max-h-[30rem] space-y-1 overflow-y-auto p-2">
          {videos.map((video, index) => {
            const active = video.id === currentId;
            return (
              <li key={video.id} className="group flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => selectVideo(video.id)}
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    active ? "bg-primary-soft" : "hover:bg-elevated",
                  )}
                >
                  <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-elevated">
                    {video.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={video.thumbnailUrl}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                    {active ? (
                      <span className="absolute inset-0 grid place-items-center bg-black/45 text-white">
                        <Volume2 className="h-4 w-4" />
                      </span>
                    ) : (
                      <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition-opacity group-hover:bg-black/35 group-hover:opacity-100">
                        <Play className="h-4 w-4 fill-current" strokeWidth={0} />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p
                      className={cn(
                        "line-clamp-2 text-xs font-medium leading-snug",
                        active ? "text-primary" : "text-ink",
                      )}
                    >
                      {videoLabel(video.title)}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">
                      {video.channelName ?? `Video ${index + 1}`}
                    </p>
                  </div>
                </button>

                <RowRemoveButton id={video.id} title={videoLabel(video.title)} />
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}

function RowRemoveButton({ id, title }: { id: string; title: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const toast = useToast();

  function handleRemove() {
    startTransition(async () => {
      const result = await removeVideoAction(id);
      if (!result.ok) {
        toast(result.error, "error");
        return;
      }
      toast("Removed from playlist.");
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={pending}
      aria-label={`Remove ${title} from playlist`}
      title="Remove from playlist"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted opacity-60 transition hover:bg-danger-soft hover:text-danger focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger disabled:opacity-40"
    >
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
