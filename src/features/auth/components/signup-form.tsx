"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputPassword } from "@/components/ui/input-password";
import { PASSWORD_MIN_LENGTH, useSignupForm } from "@/features/auth/hooks/use-signup-form";
import { cn } from "@/lib/utils";

export function SignupForm({ className, ...props }: React.ComponentProps<"div">) {
  const { form, onSubmit } = useSignupForm();
  const { errors, isSubmitting } = form.formState;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>Choose a username and password to create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form noValidate onSubmit={onSubmit}>
            <FieldGroup>
              <Field data-invalid={!!errors.username}>
                <FieldLabel htmlFor="username">Username</FieldLabel>
                <Input
                  id="username"
                  type="text"
                  placeholder="johndoe"
                  autoComplete="username"
                  aria-invalid={!!errors.username}
                  {...form.register("username")}
                />
                <FieldError errors={[errors.username]} />
              </Field>

              <Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field data-invalid={!!errors.password}>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <InputPassword
                      id="password"
                      placeholder="Password"
                      autoComplete="new-password"
                      aria-invalid={!!errors.password}
                      {...form.register("password")}
                    />
                    <FieldError errors={[errors.password]} />
                  </Field>

                  <Field data-invalid={!!errors.confirmPassword}>
                    <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                    <InputPassword
                      id="confirmPassword"
                      placeholder="Confirm password"
                      autoComplete="new-password"
                      aria-invalid={!!errors.confirmPassword}
                      {...form.register("confirmPassword")}
                    />
                    <FieldError errors={[errors.confirmPassword]} />
                  </Field>
                </div>
                <FieldDescription>
                  Must be at least {PASSWORD_MIN_LENGTH} characters long.
                </FieldDescription>
              </Field>

              <Field data-invalid={!!errors.root}>
                <FieldError errors={[errors.root]} />
              </Field>

              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  Create Account
                </Button>
                <FieldDescription className="text-center">
                  Already have an account? <Link href="/sign-in">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <Link href="/terms">Terms of Service</Link> and{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
}
