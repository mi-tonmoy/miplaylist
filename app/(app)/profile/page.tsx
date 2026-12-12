import { LogOut, Moon, Palette, UserRound } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { DeleteAccountCard } from "@/components/DeleteAccountCard";
import { PageHeader } from "@/components/PageHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { btnSecondary, cardClass, cn } from "@/lib/ui";
import { formatDate, initials } from "@/lib/utils";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireUser();

  const [playlistCount, videoCount] = await Promise.all([
    prisma.playlist.count({ where: { userId: user.id } }),
    prisma.playlistVideo.count({ where: { playlist: { userId: user.id } } }),
  ]);

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Your MiPlaylist account and preferences."
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className={cn(cardClass, "p-5 sm:p-6")}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <UserRound className="h-3.5 w-3.5" />
            Account
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-lg font-bold text-primary">
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-ink">
                {user.name}
              </p>
              <p className="truncate text-sm text-muted">{user.email}</p>
              <p className="mt-1 text-xs text-muted">
                Member since {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-elevated px-4 py-3">
              <p className="font-serif text-3xl leading-none text-ink">
                {playlistCount}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {playlistCount === 1 ? "Playlist" : "Playlists"}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-elevated px-4 py-3">
              <p className="font-serif text-3xl leading-none text-ink">
                {videoCount}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {videoCount === 1 ? "Saved video" : "Saved videos"}
              </p>
            </div>
          </div>
        </section>

        <section className={cn(cardClass, "p-5 sm:p-6")}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <Palette className="h-3.5 w-3.5" />
            Appearance
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-line bg-elevated p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-primary">
                <Moon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">Color theme</p>
                <p className="text-xs text-muted">
                  Switch between light and dark.
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <div className="mt-4 rounded-xl border border-line p-4">
            <p className="text-sm font-medium text-ink">Session</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              You&apos;re signed in as {user.email}. Log out on this device when
              you&apos;re done.
            </p>
            <form action={logoutAction} className="mt-4">
              <button type="submit" className={btnSecondary}>
                <LogOut className="h-4 w-4" />
                Log out
              </button>
            </form>
          </div>
        </section>
      </div>

      <DeleteAccountCard email={user.email} />
    </div>
  );
}
