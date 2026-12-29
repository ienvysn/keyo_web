"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Info, Loader2 } from "lucide-react";
import { registerSchema, type RegisterFormValues } from "@/lib/schemas/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [validated, setValidated] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      business_name: "",
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit() {
    // Local validation only until backend signup is connected.
    await new Promise((resolve) => setTimeout(resolve, 380));
    setValidated(true);
  }

  return (
    <div className="road-reveal">
      <h2 className="font-display text-4xl font-semibold leading-none tracking-tight text-foreground">
        Create your account
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Registers your business and its Admin login. Staff accounts are added
        inside Keyo later.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        onChange={() => setValidated(false)}
        className="mt-7 space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="register-business-name">Business name</Label>
          <Input
            id="register-business-name"
            type="text"
            autoComplete="organization"
            placeholder="Himalayan Wheels Pvt. Ltd."
            hasError={Boolean(errors.business_name)}
            aria-describedby={
              errors.business_name
                ? "register-business-name-error"
                : undefined
            }
            {...register("business_name")}
          />
          {errors.business_name ? (
            <p
              id="register-business-name-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.business_name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-name">Your full name</Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Sujan Shrestha"
            hasError={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p
              id="register-name-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email">Work email</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="admin@fleet.com"
            hasError={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "register-email-error" : undefined
            }
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="register-email-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-password">Password</Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className="pr-10"
              hasError={Boolean(errors.password)}
              aria-describedby={
                errors.password
                  ? "register-password-error"
                  : "register-password-hint"
              }
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-subtle-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password ? (
            <p
              id="register-password-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.password.message}
            </p>
          ) : (
            <p
              id="register-password-hint"
              className="text-xs text-subtle-foreground"
            >
              Between 8 and 72 characters.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-confirm-password">Confirm password</Label>
          <Input
            id="register-confirm-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            hasError={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "register-confirm-password-error"
                : undefined
            }
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <p
              id="register-confirm-password-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          className="mt-1 w-full"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Checking details...
            </>
          ) : (
            "Create business account"
          )}
        </Button>
      </form>

      {validated ? (
        <p
          role="status" data-passed
          className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs leading-relaxed text-muted-foreground"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          Details passed local validation. Signup will connect to the backend
          later.
        </p>
      ) : null}

      <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary transition-colors hover:text-primary-hover"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
