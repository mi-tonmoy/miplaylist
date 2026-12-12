import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "miplay_session";

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || "miplay-dev-secret-change-me",
);

export async function signSession(userId: string, maxAgeSeconds: number) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAgeSeconds)
    .sign(secret);
}

export async function verifySession(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}
