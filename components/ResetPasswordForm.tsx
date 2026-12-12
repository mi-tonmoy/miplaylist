"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { resetPasswordAction } from "@/app/actions/password";
import { PasswordInput } from "@/components/PasswordInput";
import type { PasswordResetState } from "@/lib/types";
import { btnPrimary, inputClass, labelClass } from "@/lib/ui";

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, setState] = useState<PasswordResetState>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({});

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await resetPasswordAction({}, formData);
      if (result?.error) setState(result);
    });
  }

  return (
    <div>
      <h1 className="font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink">
        Choose a new password
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Pick something at least 8 characters long. You&apos;ll be signed in
        right after.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <input type="hidden" name="token" value={token} />

        <div>
          <label htmlFor="password" className={labelClass}>
            New password
          </label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className={labelClass}>
            Confirm new password
          </label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Repeat your new password"
            minLength={8}
          />
        </div>

        {state.error ? (
          <p
            role="alert"
            className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {state.error}
          </p>
        ) : null}

        <button
          type="submit"
          className={`${btnPrimary} w-full`}
          disabled={pending}
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {pending ? "Updating password…" : "Update password"}
          {!pending ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </form>

      {state.error ? (
        <p className="mt-5 text-center text-sm text-muted">
          Link not working?{" "}
          <Link
            href="/forgot-password"
            className="font-semibold text-primary hover:underline"
          >
            Request a new one
          </Link>
        </p>
      ) : null}

      <p className="mt-6 text-center text-sm text-muted">
        Back to{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          log in
        </Link>
      </p>
    </div>
  );
}
