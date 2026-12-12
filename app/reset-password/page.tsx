import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Link2Off } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const valid = typeof token === "string" && token.trim().length >= 20;

  return (
    <AuthShell
      panelTitle="A fresh start for your library."
      panelText="Choose a new password and we'll sign you straight back in. All your playlists and saved videos will be waiting."
    >
      {valid ? (
        <ResetPasswordForm token={token.trim()} />
      ) : (
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-full border border-ink bg-danger-soft text-danger">
            <Link2Off className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-[0.98] tracking-tight text-ink">
            This link is missing something
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Reset links only work once and expire after an hour. Request a fresh
            one and we&apos;ll email it right over.
          </p>
          <Link
            href="/forgot-password"
            className={`${btnPrimary} mt-6 w-full`}
          >
            Request a new link
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
