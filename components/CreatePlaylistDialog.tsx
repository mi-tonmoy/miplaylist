"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus } from "lucide-react";
import { createPlaylistAction } from "@/app/actions/playlists";
import { btnPrimary, btnSecondary, inputClass, labelClass } from "@/lib/ui";
import { cn } from "@/lib/ui";
import { Modal } from "./Modal";
import { useToast } from "./ToastProvider";

export function CreatePlaylistDialog({
  className,
  children,
  icon = true,
  redirectOnCreate = false,
}: {
  className?: string;
  children?: React.ReactNode;
  icon?: boolean;
  redirectOnCreate?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const toast = useToast();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await createPlaylistAction({ name, description });
      if (!result.ok) {
        setError(result.error);
        return;
      }

      toast("Playlist created.");
      setOpen(false);
      setName("");
      setDescription("");
      router.refresh();

      if (redirectOnCreate && result.id) {
        router.push(`/playlists/${result.id}`);
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(className ?? btnPrimary)}
      >
        {icon ? <Plus className="h-4 w-4" /> : null}
        {children ?? "Create playlist"}
      </button>

      {open ? (
        <Modal
          title="Create playlist"
          description="Give it a name you'll recognize."
          onClose={() => setOpen(false)}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="playlist-name" className={labelClass}>
                Playlist name
              </label>
              <input
                id="playlist-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Late night coding"
                className={inputClass}
                maxLength={80}
                required
                data-autofocus
              />
            </div>

            <div>
              <label htmlFor="playlist-description" className={labelClass}>
                Description <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea
                id="playlist-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What is this playlist for?"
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
                onClick={() => setOpen(false)}
                className={btnSecondary}
                disabled={pending}
              >
                Cancel
              </button>
              <button type="submit" className={btnPrimary} disabled={pending}>
                {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {pending ? "Creating…" : "Create playlist"}
              </button>
            </div>
          </form>
        </Modal>
      ) : null}
    </>
  );
}
