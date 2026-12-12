"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
} from "lucide-react";
import { requestPasswordResetAction } from "@/app/actions/password";
import type { PasswordResetState } from "@/lib/types";
import { btnPrimary, cn, inputClass, labelClass } from "@/lib/ui";

export function ForgotPasswordForm() {
  const [state, setState] = useState<PasswordResetState>({});
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({});
    setCopied(false);

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await requestPasswordResetAction({}, formData);
      setState(result);
    });
  }

  async function copyLink() {
    if (!state.devUrl) return;
    try {
      await navigator.clipboard.writeText(state.devUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (state.success) {
    return (
      <div>
        <span className="grid h-12 w-12 place-items-center rounded-full border border-ink bg-primary-soft text-primary">
          <CheckCircle2 className="h-5 w-5" />
        </span>

        <h1 className="mt-5 font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink">
          Check your inbox
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {state.success} The link works once and expires in 60 minutes.
        </p>

        {state.devUrl ? (
          <div className="mt-6 rounded-2xl border border-dashed border-ink bg-primary-soft p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
              Local development · no email provider
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink">
              Set <code className="font-mono">RESEND_API_KEY</code> to send real
              email. For now, open your reset link here:
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                readOnly
                value={state.devUrl}
                aria-label="Password reset link"
                className={cn(
                  inputClass,
                  "h-10 text-xs",
                )}
                onFocus={(event) => event.currentTarget.select()}
              />
              <button
                type="button"
                onClick={copyLink}
                className="inline-grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-surface text-ink transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={copied ? "Reset link copied" : "Copy reset link"}
              >
                {copied ? (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
            <a
              href={state.devUrl}
              className={cn(btnPrimary, "mt-3 h-10 w-full text-sm")}
            >
              Open reset link
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setState({})}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Use a different email
          </button>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to log in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink">
        Forgot your password?
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Type the email you signed up with and we&apos;ll send a link to choose a
        new password.
      </p>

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
          {pending ? "Sending…" : "Send reset link"}
          {!pending ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Remembered it?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
