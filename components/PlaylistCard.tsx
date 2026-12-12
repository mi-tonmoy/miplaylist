"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ListVideo,
  MoreVertical,
  Pencil,
  Play,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/ui";
import { formatShortDate } from "@/lib/utils";
import type { PlaylistSummary } from "@/lib/types";
import { DeletePlaylistDialog } from "./DeletePlaylistDialog";
import { RenamePlaylistDialog } from "./RenamePlaylistDialog";

export function PlaylistCard({ playlist }: { playlist: PlaylistSummary }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const subtitle =
    playlist.latestTitle ??
    playlist.description ??
    "No videos yet — add your first link.";

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-200 hover:shadow-soft">
      <Link
        href={`/playlists/${playlist.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="relative aspect-video overflow-hidden bg-elevated">
          {playlist.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={playlist.thumbnailUrl}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-primary-soft text-primary">
              <ListVideo className="h-8 w-8" />
            </div>
          )}

          <div className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/15" />

          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-black/65 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Play className="h-3 w-3 fill-current" strokeWidth={0} />
            {playlist.videoCount} {playlist.videoCount === 1 ? "video" : "videos"}
          </span>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 font-serif text-lg leading-tight text-ink">
            {playlist.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[13px] text-muted">{subtitle}</p>
          <p className="mt-3 text-xs text-muted">
            Updated {formatShortDate(playlist.updatedAt)}
          </p>
        </div>
      </Link>

      <div
        ref={menuRef}
        className="absolute right-2.5 top-2.5"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={`Actions for ${playlist.name}`}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="grid h-9 w-9 place-items-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MoreVertical className="h-4 w-4" />
        </button>

        {menuOpen ? (
          <div
            role="menu"
            className="absolute right-0 top-11 z-20 w-40 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-soft"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                setRenameOpen(true);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Pencil className="h-4 w-4 text-muted" />
              Rename
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                setDeleteOpen(true);
              }}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-danger transition-colors hover:bg-danger-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger",
              )}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        ) : null}
      </div>

      {renameOpen ? (
        <RenamePlaylistDialog
          playlist={playlist}
          onClose={() => setRenameOpen(false)}
        />
      ) : null}

      {deleteOpen ? (
        <DeletePlaylistDialog
          playlist={playlist}
          onClose={() => setDeleteOpen(false)}
        />
      ) : null}
    </div>
  );
}
