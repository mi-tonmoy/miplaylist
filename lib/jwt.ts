import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "miplay_session";

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || "miplay-dev-secret-change-me",
);

export type SessionClaims = {
  userId: string;
  /**
   * When the password last changed, in whole seconds. Sessions signed before a
   * password reset carry an older value and are rejected by getCurrentUser().
   */
  passwordChangedAt: number;
};

function toUnixSeconds(value?: Date | number): number {
  if (value instanceof Date) return Math.floor(value.getTime() / 1000);
  if (typeof value === "number") return Math.floor(value);
  return 0;
}

export async function signSession(
  userId: string,
  maxAgeSeconds: number,
  passwordChangedAt?: Date | number,
) {
  return new SignJWT({ pwd: toUnixSeconds(passwordChangedAt) })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAgeSeconds)
    .sign(secret);
}

export async function verifySessionClaims(
  token: string,
): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.sub !== "string") return null;

    return {
      userId: payload.sub,
      passwordChangedAt:
        typeof payload.pwd === "number" ? payload.pwd : 0,
    };
  } catch {
    return null;
  }
}

/** Convenience helper for the edge middleware, which only needs the user id. */
export async function verifySession(token: string): Promise<string | null> {
  const claims = await verifySessionClaims(token);
  return claims?.userId ?? null;
}
