import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/AuthShell";
import { RegisterForm } from "@/components/RegisterForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      panelTitle="Your own corner of YouTube, organized."
      panelText="Create an account, make a playlist, and save any YouTube link in seconds. No clutter, no downloads."
    >
      <RegisterForm />
    </AuthShell>
  );
}
