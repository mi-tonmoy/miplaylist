"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/mailer";
import { setSessionCookie } from "@/lib/session";
import {
  createResetToken,
  hashToken,
  RESET_REQUEST_COOLDOWN_MS,
  RESET_TOKEN_TTL_MS,
} from "@/lib/tokens";
import type { PasswordResetState } from "@/lib/types";
import {
  firstIssue,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validators";

const GENERIC_MESSAGE =
  "If an account exists for that email, a reset link is on its way.";

async function getBaseUrl(): Promise<string> {
  const configured =
    process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL;
  if (configured) return configured.replace(/\/+$/, "");

  // Vercel injects these automatically; they are the safest default in prod.
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelHost) {
    return `https://${vercelHost.replace(/\/+$/, "")}`;
  }

  const headerList = await headers();
  const host =
    headerList.get("x-forwarded-host") ??
    headerList.get("host") ??
    "localhost:3000";
  const proto =
    headerList.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");

  return `${proto}://${host}`;
}

export async function requestPasswordResetAction(
  _prevState: PasswordResetState,
  formData: FormData,
): Promise<PasswordResetState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true, name: true, email: true },
  });

  // Never reveal whether an account exists.
  if (!user) {
    return { success: GENERIC_MESSAGE };
  }

  // Housekeeping: drop tokens that can no longer be used.
  await prisma.passwordResetToken.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  const latestToken = await prisma.passwordResetToken.findFirst({
    where: { userId: user.id, usedAt: null },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });

  if (
    latestToken &&
    Date.now() - latestToken.createdAt.getTime() < RESET_REQUEST_COOLDOWN_MS
  ) {
    return { success: GENERIC_MESSAGE };
  }

  // Only the newest link should work.
  await prisma.passwordResetToken.deleteMany({
    where: { userId: user.id },
  });

  const { token, tokenHash } = createResetToken();
  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
    },
  });

  const resetUrl = `${await getBaseUrl()}/reset-password?token=${token}`;
  const delivered = await sendPasswordResetEmail({
    to: user.email,
    name: user.name,
    url: resetUrl,
    expiresInMinutes: Math.round(RESET_TOKEN_TTL_MS / 60000),
  });

  if (!delivered && process.env.NODE_ENV !== "production") {
    console.log(
      `[MiPlaylist] No email provider configured. Password reset link for ${user.email}: ${resetUrl}`,
    );

    return {
      success: GENERIC_MESSAGE,
      devUrl: resetUrl,
    };
  }

  return { success: GENERIC_MESSAGE };
}

export async function resetPasswordAction(
  _prevState: PasswordResetState,
  formData: FormData,
): Promise<PasswordResetState> {
  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashToken(parsed.data.token) },
    select: {
      id: true,
      userId: true,
      expiresAt: true,
      usedAt: true,
    },
  });

  if (!record || record.usedAt || record.expiresAt.getTime() < Date.now()) {
    return {
      error:
        "This reset link is invalid or has expired. Request a new one below.",
    };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  const passwordChangedAt = new Date();

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash, passwordChangedAt },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: passwordChangedAt },
    }),
    prisma.passwordResetToken.deleteMany({
      where: { userId: record.userId, id: { not: record.id } },
    }),
  ]);

  // Sign the person in with their fresh password; the updated timestamp also
  // invalidates every other session issued before this reset.
  await setSessionCookie(record.userId, false, passwordChangedAt);
  redirect("/dashboard");
}
