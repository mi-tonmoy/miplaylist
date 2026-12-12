const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
  "www.youtu.be",
]);

const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export type VideoMetadata = {
  youtubeVideoId: string;
  youtubeUrl: string;
  title: string | null;
  channelName: string | null;
  thumbnailUrl: string;
};

export class YouTubeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "YouTubeError";
  }
}

function cleanId(value: string | null | undefined): string | null {
  if (!value) return null;
  const id = value.trim();
  return VIDEO_ID_PATTERN.test(id) ? id : null;
}

export function parseYouTubeId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  if (VIDEO_ID_PATTERN.test(raw)) return raw;

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const url = new URL(withProtocol);
    const host = url.hostname.toLowerCase();

    if (!YOUTUBE_HOSTS.has(host)) return null;

    if (host.endsWith("youtu.be")) {
      return cleanId(url.pathname.split("/").filter(Boolean)[0]);
    }

    if (url.pathname === "/watch") {
      return cleanId(url.searchParams.get("v"));
    }

    const parts = url.pathname.split("/").filter(Boolean);
    if (["shorts", "embed", "live", "v"].includes(parts[0] ?? "")) {
      return cleanId(parts[1]);
    }
  } catch {
    return null;
  }

  return null;
}

export function youtubeThumbnail(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export async function getVideoMetadata(input: string): Promise<VideoMetadata> {
  const videoId = parseYouTubeId(input);
  if (!videoId) {
    throw new YouTubeError(
      "That link doesn't look like a supported YouTube video URL.",
    );
  }

  const fallback: VideoMetadata = {
    youtubeVideoId: videoId,
    youtubeUrl: youtubeWatchUrl(videoId),
    title: null,
    channelName: null,
    thumbnailUrl: youtubeThumbnail(videoId),
  };

  const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(
    fallback.youtubeUrl,
  )}&format=json`;

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      if ([400, 401, 403, 404].includes(response.status)) {
        throw new YouTubeError(
          "We couldn't find that video. It may be private or unavailable.",
        );
      }
      return fallback;
    }

    const data = (await response.json()) as {
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    };

    return {
      ...fallback,
      title: data.title?.trim() || null,
      channelName: data.author_name?.trim() || null,
      thumbnailUrl: data.thumbnail_url || fallback.thumbnailUrl,
    };
  } catch (error) {
    if (error instanceof YouTubeError) throw error;
    return fallback;
  }
}
