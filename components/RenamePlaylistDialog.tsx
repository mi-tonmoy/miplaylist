"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { renamePlaylistAction } from "@/app/actions/playlists";
import { btnPrimary, btnSecondary, inputClass, labelClass } from "@/lib/ui";
import type { PlaylistSummary } from "@/lib/types";
import { Modal } from "./Modal";
import { useToast } from "./ToastProvider";

export function RenamePlaylistDialog({
  playlist,
  onClose,
}: {
  playlist: Pick<PlaylistSummary, "id" | "name" | "description">;
  onClose: () => void;
}) {
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const toast = useToast();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await renamePlaylistAction({
        playlistId: playlist.id,
        name,
        description,
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      toast("Playlist updated.");
      onClose();
      router.refresh();
    });
  }

  return (
    <Modal
      title="Rename playlist"
      description="Update the name or description."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor={`rename-${playlist.id}`} className={labelClass}>
            Playlist name
          </label>
          <input
            id={`rename-${playlist.id}`}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
            maxLength={80}
            required
            data-autofocus
          />
        </div>

        <div>
          <label htmlFor={`rename-desc-${playlist.id}`} className={labelClass}>
            Description <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={`rename-desc-${playlist.id}`}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            maxLength={500}
            className="w-full rounded-xl border border-line bg-surface px-3.5 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {error}
          </p>
        ) : null}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className={btnSecondary}
            disabled={pending}
          >
            Cancel
          </button>
          <button type="submit" className={btnPrimary} disabled={pending}>
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
