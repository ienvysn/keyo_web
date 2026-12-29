'use client';

import * as React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Info, Loader2 } from 'lucide-react';
import { loginSchema, type LoginFormValues } from '@/lib/schemas/auth';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [validated, setValidated] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  async function onSubmit() {
    // Local validation only until backend authentication is connected.
    await new Promise((resolve) => setTimeout(resolve, 350));
    setValidated(true);
  }

  return (
    <div className="road-reveal">
      <h2 className="font-display text-4xl font-semibold leading-none tracking-tight text-foreground">
        Sign in
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Enter your account email and password to reach your fleet workspace.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        onChange={() => setValidated(false)}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="login-email">Email address</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="owner@fleet.com"
            hasError={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p
              id="login-email-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <Link
              href="/forget-password"
              className="text-xs font-medium text-primary transition-colors hover:text-primary-hover"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="pr-10"
              hasError={Boolean(errors.password)}
              aria-describedby={
                errors.password ? 'login-password-error' : undefined
              }
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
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
              id="login-password-error"
              role="alert"
              className="text-xs text-danger"
            >
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <Checkbox label="Remember me " {...register('rememberMe')} />

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Checking details...
            </>
          ) : (
            'Sign in'
          )}
        </Button>
      </form>

      {validated ? (
        <p
          role="status" data-passed
          className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs leading-relaxed text-muted-foreground"
        >
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          Details passed local validation. Workspace authentication is not
          connected yet.
        </p>
      ) : null}

      <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
        New to Keyo?{' '}
        <Link
          href="/register"
          className="font-medium text-primary transition-colors hover:text-primary-hover"
        >
          Create a business account
        </Link>
      </p>
    </div>
  );
}
