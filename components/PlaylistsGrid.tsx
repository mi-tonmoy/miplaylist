"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { inputClass } from "@/lib/ui";
import type { PlaylistSummary } from "@/lib/types";
import { PlaylistCard } from "./PlaylistCard";

export function PlaylistsGrid({ playlists }: { playlists: PlaylistSummary[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return playlists;
    return playlists.filter((playlist) => {
      return (
        playlist.name.toLowerCase().includes(term) ||
        (playlist.description ?? "").toLowerCase().includes(term)
      );
    });
  }, [playlists, query]);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search playlists"
            aria-label="Search playlists"
            className={`${inputClass} pl-10`}
          />
        </div>
        <p className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "playlist" : "playlists"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-elevated px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">No playlists match that search.</p>
          <p className="mt-1 text-sm text-muted">
            Try a different name or clear the search field.
          </p>
        </div>
      )}
    </div>
  );
}
