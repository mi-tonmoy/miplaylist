import { createHash, randomBytes } from "crypto";

const TOKEN_BYTES = 32;

export function createResetToken(): { token: string; tokenHash: string } {
  const token = randomBytes(TOKEN_BYTES).toString("hex");
  return { token, tokenHash: hashToken(token) };
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Reset links stay valid for one hour. */
export const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;

/** Refuse to mint a second email within this window (basic anti-spam). */
export const RESET_REQUEST_COOLDOWN_MS = 60 * 1000;
