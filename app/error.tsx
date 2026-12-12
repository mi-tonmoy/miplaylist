"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-soft text-danger">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <h1 className="mt-5 font-serif text-3xl leading-none tracking-tight text-ink">
        Something went wrong.
      </h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        We hit an unexpected error while loading this page. Try again — your
        playlists are safe.
      </p>
      <div className="mt-6 flex gap-2">
        <button type="button" onClick={reset} className={btnPrimary}>
          <RotateCcw className="h-4 w-4" />
          Try again
        </button>
        <a href="/dashboard" className={btnSecondary}>
          Back to dashboard
        </a>
      </div>
    </div>
  );
}
