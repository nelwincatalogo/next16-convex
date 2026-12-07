"use client";

import { useRouter } from "next/navigation";
import { DEFAULT_MIN_PASSWORD_LENGTH } from "@convex-dev/auth/methods/username-password";
import { useSignUpWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react";
import { api } from "@convex/_generated/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";

import { getAuthErrorMessage } from "../utils/auth-errors";

export const PASSWORD_MIN_LENGTH = DEFAULT_MIN_PASSWORD_LENGTH;

const signupFormSchema = z
  .object({
    username: z.string().min(1, "Choose a username"),
    password: z
      .string()
      .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const signupResolver = zodResolver(
  signupFormSchema as unknown as Parameters<typeof zodResolver>[0],
) as unknown as Resolver<SignupFormValues>;

export type SignupFormValues = z.infer<typeof signupFormSchema>;

export function useSignupForm() {
  const router = useRouter();
  const { signUp } = useSignUpWithUsernamePassword(api.auth);
  const form = useForm<SignupFormValues>({
    resolver: signupResolver,
    mode: "onChange",
  });

  async function onSubmit({ username, password }: SignupFormValues) {
    form.clearErrors("root");

    const result = await signUp({ username, password });

    if (result.status === "complete") {
      router.push("/dashboard");
      return;
    }

    form.setError("root", { message: getAuthErrorMessage(result.userError) });
  }

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
