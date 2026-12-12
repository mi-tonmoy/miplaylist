import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/session";
import { YouTubeError, getVideoMetadata } from "@/lib/youtube";

export async function POST(request: Request) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Please log in first." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const url =
    typeof body === "object" && body !== null && "url" in body
      ? (body as { url?: unknown }).url
      : undefined;

  if (typeof url !== "string" || !url.trim()) {
    return NextResponse.json(
      { error: "Paste a YouTube link first." },
      { status: 400 },
    );
  }

  try {
    const video = await getVideoMetadata(url);
    return NextResponse.json({ video });
  } catch (error) {
    if (error instanceof YouTubeError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: "We couldn't load that video right now. Please try again." },
      { status: 502 },
    );
  }
}
