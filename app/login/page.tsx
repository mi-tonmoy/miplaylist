import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/LoginForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  const params = await searchParams;

  return (
    <AuthShell
      panelTitle="Welcome back to your library."
      panelText="Your saved videos and playlists are right where you left them. Pick a playlist and keep watching."
    >
      <LoginForm
        notice={
          params.deleted === "1"
            ? "Your account and all saved playlists have been deleted."
            : undefined
        }
      />
    </AuthShell>
  );
}
