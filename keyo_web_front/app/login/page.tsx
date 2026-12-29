import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Keyo fleet management workspace.",
};

export default function LoginPage() {
  return (
    <AuthShell heading="Your route is waiting.">
      <LoginForm />
    </AuthShell>
  );
}
