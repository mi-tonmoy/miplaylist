"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { loginAction } from "@/app/actions/auth";
import { PasswordInput } from "@/components/PasswordInput";
import { btnPrimary, inputClass, labelClass } from "@/lib/ui";

export function LoginForm({ notice }: { notice?: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await loginAction({}, formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div>
      <h1 className="font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink">
        Welcome back
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Log in to continue to your playlists.
      </p>

      {notice ? (
        <p
          role="status"
          className="mt-5 flex items-start gap-2 rounded-lg border border-line bg-elevated px-3 py-2.5 text-sm leading-relaxed text-muted"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {notice}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <PasswordInput
            id="password"
            name="password"
            placeholder="Enter your password"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              name="remember"
              className="h-4 w-4 rounded border-line accent-primary"
            />
            Remember me for 30 days
          </label>
          <Link
            href="/forgot-password"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-danger bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className={`${btnPrimary} w-full`}
          disabled={pending}
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : null}
          {pending ? "Logging in…" : "Log in"}
          {!pending ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New to MiPlaylist?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
