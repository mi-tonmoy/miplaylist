"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Link2,
  Loader2,
  Plus,
  Video,
} from "lucide-react";
import { addVideoAction } from "@/app/actions/videos";
import { btnPrimary, cn, inputClass } from "@/lib/ui";
import { parseYouTubeId } from "@/lib/youtube";
import type { PlaylistOption } from "@/lib/types";
import { CreatePlaylistDialog } from "./CreatePlaylistDialog";
import { useToast } from "./ToastProvider";

type Preview = {
  youtubeVideoId: string;
  title: string | null;
  channelName: string | null;
  thumbnailUrl: string;
};

export function AddVideoForm({
  playlists,
  defaultPlaylistId,
  className,
  onSaved,
  autoFocus = false,
}: {
  playlists: PlaylistOption[];
  defaultPlaylistId?: string;
  className?: string;
  onSaved?: () => void;
  autoFocus?: boolean;
}) {
  const [url, setUrl] = useState("");
  const [playlistId, setPlaylistId] = useState(
    defaultPlaylistId ?? playlists[0]?.id ?? "",
  );
  const [preview, setPreview] = useState<Preview | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const toast = useToast();

  useEffect(() => {
    if (playlists.length === 0) {
      setPlaylistId("");
      return;
    }

    if (!playlists.some((playlist) => playlist.id === playlistId)) {
      setPlaylistId(
        defaultPlaylistId &&
          playlists.some((playlist) => playlist.id === defaultPlaylistId)
          ? defaultPlaylistId
          : playlists[0].id,
      );
    }
  }, [playlists, playlistId, defaultPlaylistId]);

  useEffect(() => {
    const trimmed = url.trim();
    const videoId = parseYouTubeId(trimmed);

    setPreview(null);
    setPreviewError(null);

    if (!videoId) {
      setPreviewLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setPreviewLoading(true);
      try {
        const response = await fetch("/api/youtube/preview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: trimmed }),
          signal: controller.signal,
        });
        const data = (await response.json().catch(() => null)) as
          | { video?: Preview; error?: string }
          | null;

        if (!response.ok) {
          setPreviewError(data?.error ?? "We couldn't load that video.");
          return;
        }

        if (data?.video) {
          setPreview(data.video);
        }
      } catch {
        if (!controller.signal.aborted) {
          setPreviewError("We couldn't load video details right now.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setPreviewLoading(false);
        }
      }
    }, 500);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [url]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (playlists.length === 0) {
      setError("Create a playlist before saving a video.");
      return;
    }

    if (!playlistId) {
      setError("Choose a playlist first.");
      return;
    }

    if (!parseYouTubeId(url)) {
      setError(
        "That link doesn't look like a supported YouTube video URL.",
      );
      return;
    }

    startTransition(async () => {
      const result = await addVideoAction({ playlistId, url });
      if (!result.ok) {
        setError(result.error);
        return;
      }

      toast("Video added to your playlist.");
      setUrl("");
      setPreview(null);
      setPreviewError(null);
      onSaved?.();
      router.refresh();
    });
  }

  if (playlists.length === 0) {
    return (
      <div className={cn("rounded-2xl border border-dashed border-line bg-elevated px-5 py-8 text-center", className)}>
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
          <Video className="h-5 w-5" />
        </span>
        <p className="mt-3 text-sm font-semibold text-ink">
          Your playlists will live here.
        </p>
        <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
          Create your first playlist, then paste a YouTube link to save a
          video.
        </p>
        <CreatePlaylistDialog className={cn(btnPrimary, "mt-4")}>
          Create your first playlist
        </CreatePlaylistDialog>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-3", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="Paste a YouTube link…"
            aria-label="YouTube video link"
            inputMode="url"
            autoComplete="off"
            data-autofocus={autoFocus ? "" : undefined}
            className={cn(inputClass, "pl-10")}
          />
        </div>
        <button
          type="submit"
          className={cn(btnPrimary, "shrink-0 sm:px-5")}
          disabled={pending || !url.trim()}
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {pending ? "Saving…" : "Add video"}
        </button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[16rem]">
          <label htmlFor="add-video-playlist" className="sr-only">
            Destination playlist
          </label>
          <select
            id="add-video-playlist"
            value={playlistId}
            onChange={(event) => setPlaylistId(event.target.value)}
            className={cn(inputClass, "appearance-none pr-9")}
          >
            <option value="" disabled>
              Choose a playlist
            </option>
            {playlists.map((playlist) => (
              <option key={playlist.id} value={playlist.id}>
                {playlist.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
        <p className="text-xs text-muted">
          We save the link and details — not the video file.
        </p>
      </div>

      {previewLoading ? (
        <div className="flex items-center gap-3 rounded-xl border border-line bg-elevated p-3">
          <div className="h-14 w-24 shrink-0 animate-pulse rounded-lg bg-line" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3 w-3/4 animate-pulse rounded bg-line" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-line" />
          </div>
        </div>
      ) : null}

      {preview ? (
        <div className="flex items-center gap-3 rounded-xl border border-line bg-elevated p-3">
          <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview.thumbnailUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="line-clamp-2 text-sm font-medium leading-snug text-ink">
              {preview.title ?? "YouTube video"}
            </p>
            <p className="mt-0.5 line-clamp-1 text-xs text-muted">
              {preview.channelName ?? "YouTube"}
            </p>
          </div>
        </div>
      ) : null}

      {previewError ? (
        <p
          role="alert"
          className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {previewError}
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
