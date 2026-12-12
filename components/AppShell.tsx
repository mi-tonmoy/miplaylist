"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock3,
  LayoutDashboard,
  ListVideo,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { btnPrimary, cn } from "@/lib/ui";
import { initials } from "@/lib/utils";
import type { SessionUser } from "@/lib/session";
import { CreatePlaylistDialog } from "./CreatePlaylistDialog";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/playlists", label: "My Playlists", icon: ListVideo },
  { href: "/recent", label: "Recently Added", icon: Clock3 },
];

function pageTitle(pathname: string): string {
  if (pathname.startsWith("/playlists/")) return "Playlist";
  if (pathname.startsWith("/playlists")) return "My Playlists";
  if (pathname.startsWith("/recent")) return "Recently Added";
  if (pathname.startsWith("/profile")) return "Profile";
  return "Dashboard";
}

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({
  user,
  children,
}: {
  user: Pick<SessionUser, "name" | "email">;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;

    document.body.style.overflow = "hidden";
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const nav = (
    <div>
      <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Library
      </p>
      <nav className="space-y-1" aria-label="Main navigation">
        {navigation.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                active
                  ? "bg-primary-soft text-primary"
                  : "text-muted hover:bg-elevated hover:text-ink",
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  const userPanel = (
    <div className="border-t border-line pt-3">
      <Link
        href="/profile"
        aria-current={pathname.startsWith("/profile") ? "page" : undefined}
        className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-accent-soft text-xs font-bold text-accent">
          {initials(user.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-ink">
            {user.name}
          </span>
          <span className="block truncate text-xs text-muted">
            {user.email}
          </span>
        </span>
      </Link>

      <div className="mt-1 flex items-center gap-1">
        <form action={logoutAction} className="flex-1">
          <button
            type="submit"
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </form>
        <ThemeToggle />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-surface px-3 py-5 lg:flex">
        <div className="px-2">
          <Link
            href="/dashboard"
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Logo />
          </Link>
        </div>

        <div className="mt-8 flex-1">{nav}</div>
        {userPanel}
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-surface px-4 backdrop-blur lg:bg-bg lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/dashboard" className="lg:hidden">
              <Logo markClassName="h-8 w-8" textClassName="text-base" />
            </Link>

            <span className="hidden font-serif text-lg leading-none text-ink lg:block">
              {pageTitle(pathname)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
            <div className="hidden lg:block">
              {pathname === "/playlists" ? null : (
                <CreatePlaylistDialog className={btnPrimary}>
                  New playlist
                </CreatePlaylistDialog>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-9">
          {children}
        </main>
      </div>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="relative flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-surface px-3 py-5 shadow-soft"
          >
            <div className="flex items-center justify-between px-2">
              <Logo />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
                className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-7 flex-1">
              {nav}

              <div className="mt-4">
                <CreatePlaylistDialog className={cn(btnPrimary, "w-full")}>
                  Create playlist
                </CreatePlaylistDialog>
              </div>

              <Link
                href="/profile"
                className="mt-4 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <UserRound className="h-4 w-4" />
                Profile
              </Link>
            </div>

            {userPanel}
          </div>
        </div>
      ) : null}
    </div>
  );
}
