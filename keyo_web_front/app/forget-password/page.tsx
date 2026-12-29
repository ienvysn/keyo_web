import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "How to recover access to your Keyo account.",
};

export default function ForgetPasswordPage() {
  return (
    <AuthShell heading="Access is restored by a person, not an email.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
