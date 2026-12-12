# MiPlaylist

**Your videos. Your playlists. Your MiPlaylist.**

MiPlaylist is a personal YouTube bookmarking app. Create an account, build
playlists, and save any YouTube video by pasting its link. MiPlaylist stores the
video reference and metadata — never the video file — and plays everything
through YouTube's official embedded player.

## Features

- Email + password accounts with hashed passwords and signed session cookies
- Password reset by email with single-use, expiring tokens
- Password-confirmed account deletion from the profile page
- Personal library with strict per-user data access
- Create, rename, and delete playlists
- Paste a YouTube link (`watch`, `youtu.be`, `shorts`, `embed`) to save a video
- Automatic title, channel, and thumbnail lookup via YouTube's public oEmbed API
- Duplicate protection within a playlist
- Playlist player with up-next queue and automatic next-video playback
- Recently Added view across all playlists
- Light and dark themes with system preference detection
- Responsive sidebar app shell with a mobile navigation drawer
- Editorial "modern retro" interface: serif display type, warm paper palette,
  print-style hard shadows, and a custom stacked-playlist logo
- Landing page, empty states, toasts, confirmation dialogs, and accessible
  form controls

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router, TypeScript, Server Actions)
- [Tailwind CSS Play CDN](https://tailwindcss.com/docs/installation/play-cdn) with
  CSS-variable theme tokens
- Instrument Serif, Inter, and JetBrains Mono via `next/font`
- [Prisma](https://www.prisma.io/) + SQLite
- `bcryptjs` password hashing and `jose` JWT session cookies
- `zod` validation and `lucide-react` icons

## Getting started

Requirements: **Node.js 20+** and npm.

```bash
npm install
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The SQLite database is created at `prisma/dev.db`.

### Environment

Copy `.env.example` to `.env` if you need to recreate it:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="replace-with-a-long-random-secret"

# Optional
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESEND_API_KEY=""
EMAIL_FROM="MiPlaylist <onboarding@resend.dev>"
```

`AUTH_SECRET` signs session cookies. Use a long random value in any real
deployment.

### Password reset email

Reset links are generated and stored as SHA-256 hashes with a one-hour expiry.
Set `RESEND_API_KEY` (and optionally `EMAIL_FROM`) to deliver them through
[Resend](https://resend.com/). Without a key, MiPlaylist logs the link to the server
console and, in development, shows a **Local development** panel with a copyable
link on the forgot-password screen. Set `NEXT_PUBLIC_APP_URL` when the app runs
behind a proxy so reset links point at the public host.

Reset tokens are single-use, expire after 60 minutes, and requesting a new link
invalidates older ones. A successful reset signs the browser in automatically.
Existing sessions on other devices are not revoked yet — sign out there manually
after changing a compromised password.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run db:push` | Sync the Prisma schema to SQLite |
| `npm run db:generate` | Regenerate the Prisma client |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/register` | Create an account |
| `/login` | Log in |
| `/forgot-password` | Request a password reset link |
| `/reset-password` | Choose a new password (token in query string) |
| `/dashboard` | Greeting, stats, quick add, recent activity |
| `/playlists` | All playlists |
| `/playlists/[id]` | Playlist details and player |
| `/recent` | Recently saved videos |
| `/profile` | Account and theme preferences |

Authenticated routes are protected by middleware and re-checked on the server.
Every playlist query is scoped to the signed-in user.

## Design system

The interface uses one shared token set in `app/globals.css` and a Tailwind CDN
config in `app/layout.tsx`:

- **Paper & ink palette** — warm cream surfaces, near-black type, vermilion
  primary, forest accent. Dark mode flips the same tokens instead of using a
  separate palette.
- **Type** — Instrument Serif for display headings, Inter for UI, JetBrains
  Mono for labels and metadata.
- **Print details** — hairline rules, dotted textures, and 3–6px hard shadows
  on primary actions and floating cards.

The mark is a stacked pair of rounded tiles (two playlists) with a play glyph;
the `MiPlaylist` wordmark sets "Mi" upright and "Playlist" in italic.

## How video saving works

1. The user pastes a supported YouTube URL.
2. MiPlaylist extracts the 11-character video ID.
3. The server fetches public metadata through
   `https://www.youtube.com/oembed` (no API key required).
4. The video metadata is stored once, and a playlist association is created.
5. Playback uses the official YouTube IFrame Player API, including
   auto-advance to the next saved video.

Private, removed, or invalid videos are rejected with a friendly message.

## Notes

- **Tailwind CDN:** As requested, the project loads Tailwind's Play CDN at
  runtime. It is great for quick iteration, but Tailwind recommends a compiled
  build for production. Switching later only requires adding Tailwind via npm
  and removing the CDN scripts/config block; all classes stay the same.
- **Deployment:** SQLite is ideal for local use. For a serverless host such as
  Vercel, switch the Prisma datasource to PostgreSQL or Turso.
- MiPlaylist is not affiliated with YouTube. Respect YouTube's terms when saving
  and embedding content.
