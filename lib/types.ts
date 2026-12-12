export type AuthState = {
  error?: string;
};

export type PasswordResetState = {
  error?: string;
  success?: string;
  devUrl?: string;
};

export type ActionResult =
  | { ok: true; id?: string }
  | { ok: false; error: string };

export type PlaylistOption = {
  id: string;
  name: string;
};

export type PlaylistSummary = {
  id: string;
  name: string;
  description: string | null;
  updatedAt: Date;
  videoCount: number;
  thumbnailUrl: string | null;
  latestTitle: string | null;
};

export type PlayerVideo = {
  id: string;
  youtubeVideoId: string;
  title: string | null;
  channelName: string | null;
  thumbnailUrl: string | null;
};

export type RecentVideo = {
  id: string;
  addedAt: Date;
  playlistId: string;
  playlistName: string;
  youtubeVideoId: string;
  title: string | null;
  channelName: string | null;
  thumbnailUrl: string | null;
};
