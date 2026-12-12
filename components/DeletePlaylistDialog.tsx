"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { deletePlaylistAction } from "@/app/actions/playlists";
import { btnDanger, btnSecondary } from "@/lib/ui";
import { Modal } from "./Modal";
import { useToast } from "./ToastProvider";

export function DeletePlaylistDialog({
  playlist,
  onClose,
  redirectTo,
}: {
  playlist: { id: string; name: string };
  onClose: () => void;
  redirectTo?: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const toast = useToast();

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      const result = await deletePlaylistAction(playlist.id);
      if (!result.ok) {
        setError(result.error);
        return;
      }

      toast("Playlist deleted.");
      onClose();
      router.refresh();

      if (redirectTo) {
        router.push(redirectTo);
      }
    });
  }

  return (
    <Modal
      title="Delete playlist?"
      description="This can't be undone."
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-line bg-elevated p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger">
            <Trash2 className="h-4 w-4" />
          </span>
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-medium text-ink">{playlist.name}</span> and
            its saved video list will be removed. The videos stay available on
            YouTube.
          </p>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {error}
          </p>
        ) : null}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={btnSecondary}
            disabled={pending}
            data-autofocus
          >
            Keep playlist
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className={btnDanger}
            disabled={pending}
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {pending ? "Deleting…" : "Delete playlist"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
