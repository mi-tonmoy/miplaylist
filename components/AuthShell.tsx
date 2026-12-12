import Link from "next/link";
import { ListVideo, Play } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const samplePlaylists = [
  {
    name: "Late night coding",
    meta: "12 videos",
    tone: "from-primary to-accent",
  },
  {
    name: "Weekend watchlist",
    meta: "8 videos",
    tone: "from-accent to-[#132a21]",
  },
  {
    name: "Focus mix",
    meta: "24 videos",
    tone: "from-[#7a3b2a] to-ink",
  },
];

export function AuthShell({
  children,
  panelTitle,
  panelText,
}: {
  children: React.ReactNode;
  panelTitle: string;
  panelText: string;
}) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="grid min-h-screen lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex min-h-screen flex-col px-5 py-6 sm:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              aria-label="MiPlaylist home"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Logo />
            </Link>
            <ThemeToggle />
          </div>

          <div className="flex flex-1 items-center justify-center py-10">
            <div className="w-full max-w-[26rem]">{children}</div>
          </div>

          <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Your videos. Your playlists. Your MiPlaylist.
          </p>
        </div>

        <div className="relative hidden overflow-hidden bg-ink text-bg lg:block">
          <div
            aria-hidden
            className="miplay-dots pointer-events-none absolute inset-0 opacity-25"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-bg opacity-20"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-bg opacity-20"
          />

          <div className="relative z-10 flex h-full flex-col justify-center px-12 py-14 xl:px-16">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-ink">
              A calmer video library
            </span>
            <h2 className="mt-6 max-w-md font-serif text-4xl leading-[0.98] tracking-tight">
              {panelTitle}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed opacity-70">
              {panelText}
            </p>

            <div className="relative mt-12 max-w-sm">
              <div
                aria-hidden
                className="miplay-disc absolute -right-8 -top-10 h-28 w-28 rounded-full border border-line"
              >
                <span className="absolute inset-[44%] rounded-full bg-primary" />
              </div>

              <div className="relative rounded-2xl border border-line bg-surface p-3 shadow-[7px_7px_0_0_var(--shadow-ink)]">
                <div className="flex items-center justify-between px-1 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Your playlists
                  </span>
                  <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] text-muted">
                    3 playlists
                  </span>
                </div>

                <div className="space-y-1.5">
                  {samplePlaylists.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl border border-line bg-bg p-2"
                    >
                      <div
                        className={`grid h-10 w-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${item.tone} text-primary-ink`}
                      >
                        <Play
                          className="h-3.5 w-3.5 fill-current"
                          strokeWidth={0}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-ink">
                          {item.name}
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {item.meta}
                        </p>
                      </div>
                      <ListVideo className="ml-auto h-3.5 w-3.5 shrink-0 text-muted" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
              MiPlaylist / Vol. 01 — Save it. Play it. Keep it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
