"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Info, Loader2 } from "lucide-react";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/schemas/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ForgotPasswordForm() {
  const [notedEmail, setNotedEmail] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    // No reset email is sent; access is restored manually per PRD §3.
    await new Promise((resolve) => setTimeout(resolve, 300));
    setNotedEmail(values.email);
  }

  return (
    <div className="road-reveal">
      <h2 className="font-display text-4xl font-semibold leading-none tracking-tight text-foreground">
        Recover your key
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Keyo does not send password-reset emails. Note your account email and
        pass it to the person who can restore access.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        onChange={() => setNotedEmail(null)}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="forgot-email">Account email</Label>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="owner@fleet.com"
            hasError={Boolean(errors.email)}
            aria-describedby={errors.email ? "forgot-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="forgot-email-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Noting email...
            </>
          ) : (
            "Prepare recovery details"
          )}
        </Button>
      </form>

      {notedEmail ? (
        <div
          role="status" data-passed
          className="mt-5 rounded-xl border border-primary/25 bg-primary/5 p-4"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Info className="h-4 w-4 text-primary" aria-hidden="true" />
            Share{" "}
            <span className="font-mono text-xs text-primary">{notedEmail}</span>
          </p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
            <li>
              <span className="text-foreground">Staff account:</span> ask your
              business Admin to restore or reset your access inside Keyo.
            </li>
            <li>
              <span className="text-foreground">Admin account:</span> only the
              Keyo super admin can reset it directly in the database.
            </li>
          </ul>
        </div>
      ) : null}

      <Link
        href="/login"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to sign in
      </Link>
    </div>
  );
}
