"use client";

import { useRouter } from "next/navigation";
import { useSignInWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react";
import { api } from "@convex/_generated/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";

import { getAuthErrorMessage } from "../utils/auth-errors";

const signinFormSchema = z.object({
  username: z.string().min(1, "Enter your username"),
  password: z.string().min(1, "Enter your password"),
});

const signinResolver = zodResolver(
  signinFormSchema as unknown as Parameters<typeof zodResolver>[0],
) as unknown as Resolver<SigninFormValues>;

export type SigninFormValues = z.infer<typeof signinFormSchema>;

export function useSigninForm() {
  const router = useRouter();
  const { signIn } = useSignInWithUsernamePassword(api.auth);
  const form = useForm<SigninFormValues>({
    resolver: signinResolver,
    mode: "onChange",
  });

  async function onSubmit(values: SigninFormValues) {
    form.clearErrors("root");

    const result = await signIn(values);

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
