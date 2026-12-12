import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";
import {
  SESSION_COOKIE,
  signSession,
  verifySessionClaims,
  type SessionClaims,
} from "./jwt";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};

async function getSessionClaims(): Promise<SessionClaims | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionClaims(token);
}

export async function getSessionUserId(): Promise<string | null> {
  const claims = await getSessionClaims();
  return claims?.userId ?? null;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const claims = await getSessionClaims();
  if (!claims) return null;

  const user = await prisma.user.findUnique({
    where: { id: claims.userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      passwordChangedAt: true,
    },
  });

  if (!user) return null;

  // A password reset signs out every device that still holds an older session.
  // Cookies cannot be written while rendering a page, so we simply report no
  // session; the stale cookie is replaced the next time the person logs in.
  const currentVersion = Math.floor(user.passwordChangedAt.getTime() / 1000);
  if (claims.passwordChangedAt !== currentVersion) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function setSessionCookie(
  userId: string,
  remember = false,
  passwordChangedAt?: Date,
) {
  const maxAge = remember ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7;
  const token = await signSession(userId, maxAge, passwordChangedAt);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
