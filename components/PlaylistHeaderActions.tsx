"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { btnSecondary, cn } from "@/lib/ui";
import type { PlaylistSummary } from "@/lib/types";
import { DeletePlaylistDialog } from "./DeletePlaylistDialog";
import { RenamePlaylistDialog } from "./RenamePlaylistDialog";

export function PlaylistHeaderActions({
  playlist,
}: {
  playlist: Pick<PlaylistSummary, "id" | "name" | "description">;
}) {
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setRenameOpen(true)}
        className={btnSecondary}
      >
        <Pencil className="h-4 w-4" />
        <span className="hidden sm:inline">Rename</span>
      </button>
      <button
        type="button"
        onClick={() => setDeleteOpen(true)}
        aria-label="Delete playlist"
        className={cn(
          btnSecondary,
          "text-danger hover:bg-danger-soft hover:text-danger",
        )}
      >
        <Trash2 className="h-4 w-4" />
        <span className="hidden sm:inline">Delete</span>
      </button>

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
          redirectTo="/playlists"
        />
      ) : null}
    </>
  );
}
