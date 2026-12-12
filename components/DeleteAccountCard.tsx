"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { deleteAccountAction } from "@/app/actions/auth";
import { PasswordInput } from "@/components/PasswordInput";
import {
  btnDanger,
  btnSecondary,
  cardClass,
  cn,
  labelClass,
} from "@/lib/ui";
import { Modal } from "./Modal";

export function DeleteAccountCard({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function close() {
    if (pending) return;
    setOpen(false);
    setError(null);
  }

  function handleDelete(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");

    startTransition(async () => {
      const result = await deleteAccountAction(password);
      if (!result.ok) {
        setError(result.error);
        return;
      }

      setOpen(false);
      router.replace("/login?deleted=1");
    });
  }

  return (
    <section
      className={cn(cardClass, "mt-5 border-danger p-5 sm:p-6")}
      aria-labelledby="danger-zone-heading"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-danger">
        <AlertTriangle className="h-3.5 w-3.5" />
        Danger zone
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="danger-zone-heading"
            className="text-sm font-semibold text-ink"
          >
            Delete your account
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
            Permanently remove your account, playlists, and saved video
            metadata. This can&apos;t be undone — the videos stay available on
            YouTube.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setOpen(true);
          }}
          className={cn(btnDanger, "shrink-0")}
        >
          <Trash2 className="h-4 w-4" />
          Delete account
        </button>
      </div>

      {open ? (
        <Modal
          title="Delete account?"
          description="This can't be undone."
          onClose={close}
        >
          <form onSubmit={handleDelete} className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-line bg-elevated p-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger">
                <Trash2 className="h-4 w-4" />
              </span>
              <p className="text-sm leading-relaxed text-muted">
                Everything in{" "}
                <span className="font-medium text-ink">{email}</span> — every
                playlist and saved video reference — will be permanently
                deleted.
              </p>
            </div>

            <div>
              <label htmlFor="delete-account-password" className={labelClass}>
                Confirm your password
              </label>
              <PasswordInput
                id="delete-account-password"
                name="password"
                placeholder="Enter your password"
              />
              <p className="mt-1.5 text-xs text-muted">
                We ask for your password to confirm it&apos;s really you.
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
                onClick={close}
                className={btnSecondary}
                disabled={pending}
                data-autofocus
              >
                Keep my account
              </button>
              <button
                type="submit"
                className={btnDanger}
                disabled={pending}
              >
                {pending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                {pending ? "Deleting…" : "Delete account"}
              </button>
            </div>
          </form>
        </Modal>
      ) : null}
    </section>
  );
}
