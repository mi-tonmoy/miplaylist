import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  CheckCircle2,
  Link2,
  ListVideo,
  Play,
  PlayCircle,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getCurrentUser } from "@/lib/session";
import { btnPrimary, cn } from "@/lib/ui";

const features = [
  {
    icon: Link2,
    title: "Save from any link",
    text: "Paste a watch, share, or Shorts link. MiPlaylist finds the title, channel, and thumbnail for you.",
    tag: "watch · shorts · share",
  },
  {
    icon: ListVideo,
    title: "Playlists that stay tidy",
    text: "Group videos by project, mood, or whatever makes sense. Rename, prune, and find things fast.",
    tag: "rename · prune · find",
  },
  {
    icon: PlayCircle,
    title: "Watch without the noise",
    text: "A focused player with up-next autoplay, so your saved queue keeps rolling without the clutter.",
    tag: "autoplay · no clutter",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your account",
    text: "A name, an email, a password. That's it — your library is ready.",
  },
  {
    number: "02",
    title: "Make a playlist",
    text: "One for tutorials, one for music, one for that endless watchlist.",
  },
  {
    number: "03",
    title: "Paste, save, play",
    text: "Drop in a YouTube link and it joins your playlist with a thumbnail and title.",
  },
];

const queue = [
  {
    title: "Building a calmer dashboard",
    channel: "Alana Chen",
    length: "18:24",
    tone: "from-primary to-accent",
  },
  {
    title: "The quiet power of small tools",
    channel: "Studio Notes",
    length: "12:08",
    tone: "from-accent to-[#132a21]",
  },
  {
    title: "Ambient loops for deep work",
    channel: "Slow Radio",
    length: "1:02:44",
    tone: "from-[#7a3b2a] to-ink",
  },
];

const marqueeItems = [
  "Paste a link",
  "Build a playlist",
  "Press play",
  "Keep it forever",
];

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link
            href="/"
            aria-label="MiPlaylist home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:flex">
            <a href="#features" className="transition-colors hover:text-ink">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-ink">
              How it works
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {user ? (
              <Link
                href="/dashboard"
                className={cn(btnPrimary, "h-10 px-4 text-sm")}
              >
                Open app
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink sm:inline-flex"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className={cn(btnPrimary, "h-10 px-4 text-sm")}
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="miplay-dots miplay-dots-fade pointer-events-none absolute inset-0"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:pb-28 lg:pt-24">
            <div className="miplay-fade-up">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <Asterisk className="h-3.5 w-3.5 text-primary" />
                A calmer YouTube library
              </p>

              <h1 className="mt-5 font-serif text-[2.9rem] leading-[0.94] tracking-[-0.02em] text-ink sm:text-7xl lg:text-[5.4rem]">
                Your videos.
                <br />
                Your playlists.
                <br />
                <span className="relative inline-block italic text-primary">
                  Your MiPlaylist.
                  <svg
                    aria-hidden
                    viewBox="0 0 320 14"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full text-primary"
                  >
                    <path
                      d="M2 10C72 3 186 2 318 7"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="3"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
                Turn any YouTube link into a tidy, personal library. Save videos
                in seconds, organize them into playlists, and pick up right
                where you left off.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={user ? "/dashboard" : "/register"}
                  className={cn(btnPrimary, "h-12 px-6 text-[15px]")}
                >
                  {user ? "Go to your library" : "Get started free"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={user ? "/playlists" : "/login"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {user ? "My playlists" : "Log in"}
                </Link>
              </div>

              <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {[
                  "No downloads",
                  "Official YouTube embeds",
                  "Free to start",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="miplay-fade-up-delayed relative mx-auto w-full max-w-[33rem] pb-10 lg:max-w-none">
              <div
                aria-hidden
                className="miplay-disc absolute -left-6 -top-8 h-40 w-40 rounded-full border border-line shadow-soft sm:-left-10 sm:-top-12 sm:h-52 sm:w-52"
              >
                <span className="absolute inset-[44%] rounded-full border border-line bg-primary" />
                <span className="absolute inset-[48.5%] rounded-full bg-bg" />
              </div>

              <div className="relative z-10 rotate-[1.25deg] rounded-[1.6rem] border border-ink bg-surface p-2.5 shadow-[9px_9px_0_0_var(--shadow-ink)] sm:p-3">
                <div className="overflow-hidden rounded-[1.15rem] border border-line bg-bg">
                  <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      miplaylist.app / focus-mix
                    </span>
                    <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                      ● live
                    </span>
                  </div>

                  <div className="p-3 sm:p-4">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                          Now playing
                        </p>
                        <p className="mt-1 font-serif text-xl leading-none tracking-tight text-ink sm:text-2xl">
                          Late night coding
                        </p>
                      </div>
                      <span className="rounded-full border border-line px-2 py-1 font-mono text-[9px] text-muted">
                        24 videos
                      </span>
                    </div>

                    <div className="relative mt-3 aspect-video overflow-hidden rounded-xl border border-ink bg-gradient-to-br from-accent via-[#243c30] to-ink">
                      <div
                        aria-hidden
                        className="miplay-dots absolute inset-0 opacity-20"
                      />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full border border-ink bg-primary text-primary-ink shadow-[3px_3px_0_0_var(--primary-ink)]">
                          <Play
                            className="ml-0.5 h-5 w-5 fill-current"
                            strokeWidth={0}
                          />
                        </span>
                      </div>
                      <p className="absolute bottom-2.5 left-3 font-mono text-[9px] uppercase tracking-[0.18em] text-primary-ink">
                        Focus mix · 24 videos
                      </p>
                      <span className="absolute right-2.5 top-2.5 rounded-full border border-primary-ink px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-primary-ink">
                        HD
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-elevated">
                        <div className="h-full w-2/5 rounded-full bg-primary" />
                      </div>
                      <span className="font-mono text-[9px] text-muted">
                        12:04 / 58:12
                      </span>
                    </div>

                    <div className="mt-3 space-y-1">
                      {queue.map((item, index) => (
                        <div
                          key={item.title}
                          className={cn(
                            "flex items-center gap-2.5 rounded-lg px-2 py-1.5",
                            index === 0 && "bg-primary-soft",
                          )}
                        >
                          <div
                            className={`grid h-8 w-12 shrink-0 place-items-center rounded-md bg-gradient-to-br ${item.tone}`}
                          >
                            <Play
                              className="h-3 w-3 fill-current text-primary-ink"
                              strokeWidth={0}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11px] font-medium text-ink">
                              {item.title}
                            </p>
                            <p className="truncate text-[9px] text-muted">
                              {item.channel}
                            </p>
                          </div>
                          <span className="font-mono text-[9px] text-muted">
                            {item.length}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-5 right-6 z-20 flex rotate-3 items-center gap-2 rounded-full border border-ink bg-surface px-3 py-1.5 shadow-hard-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                  Saved to Focus mix
                </span>
              </div>

              <div className="absolute -bottom-4 -right-2 z-20 h-24 w-24 rounded-full border border-ink bg-bg shadow-hard-sm sm:-bottom-5 sm:-right-5 sm:h-28 sm:w-28">
                <div className="miplay-spin-slow absolute inset-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <defs>
                      <path
                        id="miplay-sticker"
                        d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text className="fill-ink font-mono text-[8.5px] uppercase tracking-[0.22em]">
                      <textPath href="#miplay-sticker">
                        save it · play it · keep it ·
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ink bg-primary text-primary-ink">
                    <Play
                      className="ml-0.5 h-4 w-4 fill-current"
                      strokeWidth={0}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="border-y border-ink bg-ink py-3.5 text-bg">
          <div className="miplay-marquee">
            <div className="miplay-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 items-center"
                  aria-hidden={copy === 1}
                >
                  {marqueeItems.map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-6 pr-6 font-mono text-[11px] uppercase tracking-[0.22em]"
                    >
                      {item}
                      <Asterisk className="h-3.5 w-3.5 text-primary" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section
          id="features"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                <Asterisk className="h-3.5 w-3.5" />
                Why MiPlaylist
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                Everything you need.
                <br />
                <em className="text-muted">Nothing you don&apos;t.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base lg:justify-self-end">
              A focused home for the YouTube videos you actually want to come
              back to. No feed, no recommendations, no rabbit holes — just your
              library.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-hard"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-bg text-primary transition-colors group-hover:border-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.text}
                  </p>

                  <div className="mt-auto pt-8">
                    <div className="h-px w-full bg-line" />
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {feature.tag}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="border-y border-line bg-surface"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  <Asterisk className="h-3.5 w-3.5" />
                  How it works
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-[0.98] tracking-tight text-ink sm:text-5xl">
                  From link to library
                  <br />
                  <em>in seconds.</em>
                </h2>
              </div>
              <Link
                href={user ? "/dashboard" : "/register"}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
              >
                <span className="border-b border-primary pb-0.5">
                  {user ? "Open your library" : "Create your account"}
                </span>
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
              {steps.map((step) => (
                <li key={step.number} className="border-t border-ink pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-5xl italic leading-none text-primary">
                      {step.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Step
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-bg sm:px-10 sm:py-16 lg:px-14">
            <div
              aria-hidden
              className="miplay-dots pointer-events-none absolute inset-0 opacity-20"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-16 select-none font-serif text-[10rem] italic leading-none text-bg opacity-10 sm:text-[13rem]"
            >
              MiPlaylist
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                  Your corner of YouTube
                </p>
                <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[0.98] tracking-tight sm:text-5xl">
                  Ready to give your links{" "}
                  <em className="text-primary">a home?</em>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-75">
                  Create playlists, paste links, and start watching — all in one
                  calm, tidy place.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href={user ? "/dashboard" : "/register"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-bg bg-bg px-6 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bg"
                >
                  {user ? "Go to dashboard" : "Get started free"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {!user ? (
                  <Link
                    href="/login"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-bg px-6 text-[15px] font-semibold text-bg transition-colors hover:bg-bg hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bg"
                  >
                    Log in
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Your videos. Your playlists. Your MiPlaylist.
              </p>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Est. 2026 · Made for watching
              </p>
            </div>

            <nav className="flex flex-col gap-3 text-sm text-muted">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                Product
              </p>
              <a href="#features" className="hover:text-ink">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-ink">
                How it works
              </a>
              <Link href="/register" className="hover:text-ink">
                Get started
              </Link>
            </nav>

            <nav className="flex flex-col gap-3 text-sm text-muted">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                Account
              </p>
              <Link href="/login" className="hover:text-ink">
                Log in
              </Link>
              <Link href="/dashboard" className="hover:text-ink">
                Dashboard
              </Link>
              <Link href="/playlists" className="hover:text-ink">
                Your playlists
              </Link>
            </nav>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between">
            <p>© {new Date().getFullYear()} MiPlaylist. All rights reserved.</p>
            <p className="max-w-2xl sm:text-right">
              MiPlaylist saves YouTube links and metadata, not video files. Playback
              is powered by the official YouTube embedded player. MiPlaylist is not
              affiliated with YouTube.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
