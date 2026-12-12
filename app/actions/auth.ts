"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearSessionCookie,
  getSessionUserId,
  setSessionCookie,
} from "@/lib/session";
import type { ActionResult, AuthState } from "@/lib/types";
import {
  deleteAccountSchema,
  firstIssue,
  loginSchema,
  registerSchema,
} from "@/lib/validators";

export async function registerAction(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with that email already exists." };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  let user: { id: string; passwordChangedAt: Date };
  try {
    user = await prisma.user.create({
      data: { name, email, passwordHash },
      select: { id: true, passwordChangedAt: true },
    });
  } catch {
    return {
      error: "We couldn't create your account. Please try again.",
    };
  }

  await setSessionCookie(user.id, false, user.passwordChangedAt);
  redirect("/dashboard");
}

export async function loginAction(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    remember: formData.get("remember") === "on",
  });

  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const { email, password, remember } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "Incorrect email or password." };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return { error: "Incorrect email or password." };
  }

  await setSessionCookie(user.id, remember, user.passwordChangedAt);
  redirect("/dashboard");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

export async function deleteAccountAction(
  password: string,
): Promise<ActionResult> {
  const parsed = deleteAccountSchema.safeParse({ password });
  if (!parsed.success) {
    return { ok: false, error: firstIssue(parsed.error) };
  }

  const userId = await getSessionUserId();
  if (!userId) {
    return {
      ok: false,
      error: "Your session has expired. Log in and try again.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, passwordHash: true },
  });

  if (!user) {
    await clearSessionCookie();
    return { ok: true };
  }

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid) {
    return { ok: false, error: "That password doesn't match. Try again." };
  }

  await prisma.$transaction(async (tx) => {
    await tx.user.delete({ where: { id: user.id } });
    // Video rows are shared across accounts; drop any that lost their last playlist.
    await tx.video.deleteMany({ where: { playlists: { none: {} } } });
  });

  await clearSessionCookie();
  return { ok: true };
}
