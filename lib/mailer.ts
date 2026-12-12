const DEFAULT_FROM = "MiPlaylist <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends the reset email through Resend when RESEND_API_KEY is configured.
 * Returns false when no provider is set up so callers can fall back to a
 * console log (and a visible link in local development).
 */
export async function sendPasswordResetEmail({
  to,
  name,
  url,
  expiresInMinutes,
}: {
  to: string;
  name: string;
  url: string;
  expiresInMinutes: number;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.EMAIL_FROM ?? DEFAULT_FROM;
  const firstName = (name.split(" ")[0] || "there").trim();
  const safeName = escapeHtml(firstName);
  const safeUrl = escapeHtml(url);

  const text = [
    `Hi ${firstName},`,
    "",
    "Someone requested a new password for your MiPlaylist account.",
    "Use the link below to choose a new one. It works once and expires in",
    `${expiresInMinutes} minutes.`,
    "",
    url,
    "",
    "If you didn't request this, you can safely ignore this email.",
    "Your current password stays the same.",
    "",
    "— MiPlaylist",
  ].join("\n");

  const html = `
  <!doctype html>
  <html>
    <body style="margin:0;padding:32px 16px;background:#f4efe3;font-family:Inter,Helvetica,Arial,sans-serif;color:#1b1811;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;">
        <tr>
          <td style="padding-bottom:20px;font-family:Georgia,'Times New Roman',serif;font-size:26px;letter-spacing:-0.5px;">
            Mi<span style="font-style:italic;">Play</span>
          </td>
        </tr>
        <tr>
          <td style="background:#fbf7ed;border:1px solid #dbcfb8;border-radius:20px;padding:32px;">
            <p style="margin:0 0 8px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#b93d24;">
              Password reset
            </p>
            <h1 style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:1.05;font-weight:400;">
              Hi ${safeName}, let&rsquo;s get you back in.
            </h1>
            <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#6f6654;">
              Someone requested a new password for your MiPlaylist account. If that
              was you, use the button below to choose a new one. The link works
              once and expires in ${expiresInMinutes} minutes.
            </p>
            <a href="${safeUrl}" style="display:inline-block;background:#b93d24;color:#fff8ef;text-decoration:none;font-weight:600;font-size:15px;padding:14px 26px;border-radius:999px;border:1px solid #1b1811;">
              Choose a new password
            </a>
            <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#6f6654;">
              If you didn&rsquo;t request this, you can safely ignore the email.
              Your current password stays the same.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding-top:20px;font-size:11px;line-height:1.6;color:#6f6654;">
            MiPlaylist saves YouTube links and metadata, not video files.<br />
            Can&rsquo;t use the button? Paste this link into your browser:<br />
            <span style="word-break:break-all;color:#1b1811;">${safeUrl}</span>
          </td>
        </tr>
      </table>
    </body>
  </html>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "Reset your MiPlaylist password",
        html,
        text,
      }),
    });

    if (!response.ok) {
      console.error(
        "[MiPlaylist] Resend rejected the reset email:",
        response.status,
        await response.text(),
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[MiPlaylist] Could not send the reset email:", error);
    return false;
  }
}
