"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { btnPrimary, cn } from "@/lib/ui";
import type { PlaylistOption } from "@/lib/types";
import { AddVideoForm } from "./AddVideoForm";
import { Modal } from "./Modal";

export function AddVideoDialog({
  playlists,
  defaultPlaylistId,
  className,
  children,
}: {
  playlists: PlaylistOption[];
  defaultPlaylistId?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(className ?? btnPrimary)}
      >
        <Plus className="h-4 w-4" />
        {children ?? "Add video"}
      </button>

      {open ? (
        <Modal
          title="Add a YouTube video"
          description="Paste a link and choose where it should live."
          onClose={() => setOpen(false)}
        >
          <AddVideoForm
            playlists={playlists}
            defaultPlaylistId={defaultPlaylistId}
            onSaved={() => setOpen(false)}
            autoFocus
          />
        </Modal>
      ) : null}
    </>
  );
}
