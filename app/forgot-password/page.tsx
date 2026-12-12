import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      panelTitle="Locked out? Let's fix that."
      panelText="Reset your password in a minute and get back to the videos you saved. Your playlists stay exactly where you left them."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
