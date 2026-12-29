import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description:
    "Register your business and create an Admin account for Keyo fleet management.",
};

export default function RegisterPage() {
  return (
    <AuthShell heading="Open your first route.">
      <RegisterForm />
    </AuthShell>
  );
}
