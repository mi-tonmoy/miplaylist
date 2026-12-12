# MiPlaylist --- Product & UI Design Specification

## 1. Product Overview

**MiPlaylist** is a personal YouTube video bookmarking and playlist
management web app. Users create an account, make their own playlists,
and save YouTube videos by pasting a video URL. MiPlaylist organizes those
links into playlists and provides an embedded player with automatic
next-video playback.

**Product tagline:** Your videos. Your playlists. Your MiPlaylist.

### Core principles

-   Simple: saving a video should take only a few seconds.
-   Personal: each user sees and manages their own playlists.
-   Visual: video thumbnails make playlists easy to scan.
-   Focused: prioritize saved videos and playback over unnecessary
    features.
-   Responsive: provide a polished experience on desktop, tablet, and
    mobile.

## 2. Design Direction

Create a modern, minimal SaaS-style interface with a warm, clean white
canvas and fresh green accents. The product should feel friendly, calm,
lightweight, and premium---not like a copy of YouTube.

### Visual keywords

Minimal · Modern · Spacious · Friendly · Organized · Music-inspired

### Color palette

  Token            Hex         Usage
  ---------------- ----------- ----------------------------------------
  Primary          `#16834A`   Main buttons, active navigation, links
  Primary hover    `#116B3B`   Hover and pressed states
  Primary soft     `#EAF6EE`   Selected items, subtle highlights
  Background       `#F7F9F7`   App background
  Surface          `#FFFFFF`   Cards, panels, dialogs
  Text primary     `#17231B`   Headings and main text
  Text secondary   `#68756C`   Supporting text and metadata
  Border           `#E7ECE8`   Dividers and card borders
  Danger           `#D94848`   Delete and destructive actions

Use green sparingly as an accent. Keep most surfaces white or very light
gray. Avoid purple gradients, overly saturated backgrounds, and
excessive shadows.

## 3. Typography

Use **Inter** or **DM Sans** for a clean, readable interface.

-   Page title: 28--32px, semibold
-   Section heading: 18--22px, semibold
-   Card title: 15--16px, medium
-   Body: 14--15px, regular
-   Metadata: 12--13px, regular
-   Buttons: 14px, medium or semibold

Use consistent line heights and avoid overly large typography in the
dashboard.

## 4. Layout & Navigation

### Desktop layout

Use a fixed or sticky left sidebar and a flexible main content area.

-   Sidebar width: approximately 240px
-   Main content: fluid width with a comfortable maximum content width
-   Main page padding: 28--36px
-   Card radius: 12--16px
-   Use a consistent 8px spacing scale

### Sidebar

At the top: - MiPlaylist logo/wordmark with a simple play-inspired mark -
Optional small tagline

Navigation: - Dashboard - My Playlists - Recently Added

Bottom area: - User avatar and name - Profile/settings - Logout

Use simple, consistent line icons. The active navigation item should
have a pale green background and green text/icon. On mobile, replace the
desktop sidebar with a compact top bar and a mobile navigation drawer or
bottom navigation.

### Top bar

-   Current page title or breadcrumb
-   Search field (optional for the first release)
-   Primary "Create Playlist" action
-   User avatar/menu where appropriate

## 5. Key Screens

### 5.1 Registration

Purpose: let a new user create a MiPlaylist account.

Elements: - MiPlaylist logo - Heading: "Create your account" - Supporting
text: "Start saving your favorite videos in one place." - Full name
field - Email field - Password field with show/hide control - Confirm
password field - Primary "Create Account" button - Link to "Log in" -
Clear inline validation and error messages

Keep the form centered in a clean card or split layout. Do not add
unnecessary social login options unless they are implemented.

### 5.2 Login

Elements: - Heading: "Welcome back" - Supporting text: "Log in to
continue to your playlists." - Email field - Password field with
show/hide control - Remember me (optional) - Forgot password link (only
if password recovery is implemented) - Primary "Log In" button - Link to
registration

Provide visible loading, validation, and authentication error states.

### 5.3 Dashboard

The dashboard should immediately show the user's library and make the
main action obvious.

Suggested content order:

1.  Greeting: "Good evening, \[Name\]"
2.  Short supporting line: "Pick up where you left off."
3.  Quick statistics:
    -   Total playlists
    -   Saved videos
    -   Recently added
4.  Prominent "Add a YouTube video" panel with a URL input and Add Video
    button
5.  "Your Playlists" section with a "View all" link
6.  "Recently Added" video list

If the user has no playlists, show a helpful empty state with a "Create
your first playlist" action. Do not show fake statistics or sample user
data in production.

### 5.4 My Playlists

Show playlists in a responsive card grid.

Each playlist card should contain: - A representative video thumbnail or
a neutral placeholder - Playlist name - Number of videos - Optional
last-updated date - More-actions menu: Rename and Delete - Clear click
target to open the playlist

Include: - Page title: "My Playlists" - "Create Playlist" button -
Optional search/filter when the user has many playlists - Empty state
for a new account

Do not use unrelated stock photos. Use actual YouTube thumbnails when
available.

### 5.5 Create Playlist

Open a simple modal or dedicated compact form.

Fields: - Playlist name (required) - Description (optional) - Create
Playlist button - Cancel action

After successful creation, show the new playlist and provide a clear
next step to add a video.

### 5.6 Playlist Details

Header: - Back link to My Playlists - Playlist name - Video count -
Rename and Delete actions - "Add Video" action

Main content: - Video rows or cards with thumbnail, title, and YouTube
channel name when available - Play action - Remove-from-playlist
action - Optional drag handle for reordering

When a playlist is empty, explain how to paste a YouTube link to add its
first video.

### 5.7 Add YouTube Video

The main flow must be simple:

1.  User opens a playlist or the Add Video panel.
2.  User pastes a YouTube video URL.
3.  MiPlaylist validates and extracts the video ID.
4.  The interface displays the video preview/thumbnail and title when
    available.
5.  User confirms the destination playlist and saves the video.
6.  Show a success message and update the playlist.

Support common YouTube URL formats, including: -
`https://www.youtube.com/watch?v=VIDEO_ID` -
`https://youtu.be/VIDEO_ID` - `https://www.youtube.com/shorts/VIDEO_ID`

Reject invalid or unsupported URLs with a helpful message. Prevent
duplicate videos in the same playlist, or clearly explain the duplicate
behavior.

**Important:** MiPlaylist saves YouTube video references and metadata, not
downloaded video files. Playback should use the official YouTube
embedded player and comply with YouTube terms and applicable policies.

### 5.8 Player Experience

Create a focused player view or player panel.

Include: - Embedded YouTube player - Current video title - Playlist
name - Previous and Next controls - Play/Pause controls through the
embedded player - "Up next" list - Close/back to playlist action

When a video ends, automatically load the next video in the current
playlist if one exists. If the playlist ends, show a finished state or
offer a replay option. Respect YouTube embed restrictions and user
playback controls.

## 6. Components & Interaction Patterns

### Buttons

-   Primary: solid green with white text
-   Secondary: white surface, subtle border, dark text
-   Ghost: transparent background for low-priority actions
-   Destructive: red text or restrained red styling

Use clear labels such as "Create Playlist", "Add Video", "Save Video",
and "Delete Playlist".

### Inputs

-   Height: approximately 44--48px
-   Light border and white background
-   Visible focus ring using the primary green
-   Persistent labels; do not rely only on placeholder text
-   Clear validation and error messages

### Cards

-   White surface
-   Subtle border
-   12--16px radius
-   Minimal shadow, if needed
-   Consistent thumbnail ratio (16:9)

### Feedback

Provide clear success, error, loading, and disabled states. Use
confirmation dialogs for destructive actions such as deleting a
playlist. Avoid relying on color alone to communicate status.

## 7. Responsive Behavior

### Desktop

-   Persistent left sidebar
-   Playlist grid with 3--4 columns depending on available width
-   Spacious dashboard layout

### Tablet

-   Narrow or collapsible sidebar
-   Playlist grid with 2 columns
-   Inputs and buttons remain comfortably sized

### Mobile

-   Compact top bar and mobile navigation
-   Playlist grid with 1--2 columns
-   Full-width forms and primary actions
-   Video rows adapt to narrow screens
-   Player uses a responsive 16:9 container
-   Modals become near-full-screen sheets when appropriate
-   Avoid horizontal scrolling

All interactive targets should be comfortable to tap.

## 8. Accessibility

-   Maintain readable contrast for text and controls.
-   Use semantic headings and form labels.
-   Ensure all actions work with a keyboard.
-   Provide visible keyboard focus.
-   Add accessible names to icon-only buttons.
-   Include descriptive alternative text for meaningful images.
-   Do not communicate errors or success through color alone.
-   Respect reduced-motion preferences.

## 9. Motion & Micro-interactions

Keep motion subtle and purposeful: - Short hover transitions on buttons
and cards - Gentle modal fade/scale - Small loading indicator during URL
validation and saving - Smooth but restrained navigation transitions

Avoid excessive animation, parallax, or distracting effects.

## 10. Suggested Application Structure

Main routes: - `/` --- Dashboard (or redirect to login when signed
out) - `/register` --- Registration - `/login` --- Login - `/playlists`
--- All playlists - `/playlists/:id` --- Playlist details - `/profile`
--- Profile/settings

Protect authenticated routes. Users must only be able to view and modify
their own playlists and saved videos.

## 11. Core Data Model

A practical initial data model:

### Users

-   `id`
-   `name`
-   `email`
-   `password_hash`
-   `created_at`

### Playlists

-   `id`
-   `user_id`
-   `name`
-   `description` (nullable)
-   `created_at`
-   `updated_at`

### Videos

-   `id`
-   `youtube_video_id`
-   `youtube_url`
-   `title` (nullable)
-   `thumbnail_url` (nullable)
-   `channel_name` (nullable)
-   `created_at`

### Playlist Videos

-   `id`
-   `playlist_id`
-   `video_id`
-   `position`
-   `added_at`

Use appropriate foreign keys and indexes. Enforce ownership checks on
the server, not only in the interface. The exact schema can be adapted
to the chosen backend.

## 12. MVP Scope

Build these features first:

1.  User registration and login
2.  Create, rename, and delete playlists
3.  Paste a YouTube URL to add a video
4.  Display saved videos with thumbnails and titles
5.  Open a playlist and play its videos
6.  Automatically play the next video in the playlist
7.  Remove videos from playlists
8.  Responsive desktop and mobile layouts

Keep advanced features such as collaboration, public sharing, comments,
recommendations, and extensive analytics out of the first release.

## 13. UX Copy

Use friendly, short language.

  -----------------------------------------------------------------------
  Situation                           Suggested copy
  ----------------------------------- -----------------------------------
  Empty playlists                     "Your playlists will live here."

  Create first playlist               "Create your first playlist"

  Add video                           "Paste a YouTube link to save a
                                      video."

  Successful save                     "Video added to your playlist."

  Invalid URL                         "That link doesn't look like a
                                      supported YouTube video URL."

  Empty playlist                      "This playlist is empty. Add a
                                      video to get started."

  End of playlist                     "You've reached the end of this
                                      playlist."
  -----------------------------------------------------------------------

## 14. Final Design Checklist

-   [ ] Clean white/light interface with green accents
-   [ ] Consistent typography, spacing, borders, and corner radius
-   [ ] Responsive sidebar/navigation
-   [ ] Registration and login screens
-   [ ] Dashboard with clear primary actions
-   [ ] Playlist grid and empty states
-   [ ] Create, rename, and delete playlist flows
-   [ ] YouTube URL validation and preview
-   [ ] Video thumbnails and metadata
-   [ ] Playlist player with automatic next-video behavior
-   [ ] Loading, error, success, and confirmation states
-   [ ] Mobile-friendly layouts and accessible controls
-   [ ] Secure user-specific data access

**Design goal:** MiPlaylist should make saving and organizing YouTube videos
feel effortless. A user should be able to log in, create a playlist,
paste a link, and start watching with as little friction as possible.
