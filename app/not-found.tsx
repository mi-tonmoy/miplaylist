import Link from "next/link";
import { Compass } from "lucide-react";
import { Logo } from "@/components/Logo";
import { btnPrimary } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center">
      <Logo />
      <span className="mt-8 grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft text-primary">
        <Compass className="h-6 w-6" />
      </span>
      <h1 className="mt-5 font-serif text-3xl leading-none tracking-tight text-ink">
        This page wandered off.
      </h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist, or the playlist was
        removed.
      </p>
      <Link href="/dashboard" className={`${btnPrimary} mt-6`}>
        Back to dashboard
      </Link>
      <Link
        href="/"
        className="mt-3 text-sm font-medium text-muted hover:text-ink"
      >
        Go to home page
      </Link>
    </div>
  );
}
