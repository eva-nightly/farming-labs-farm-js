import type { Metadata } from "@farm.js/core";
import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

export const metadata: Metadata = {
  title: "Sign in | FARMJS Better Auth Starter",
  description: "Sign in with Better Auth.",
};

// @uxid packages/create-farm-app/templates/better-auth/src/app/sign-in/page::SignInPage
export default function SignInPage() {
  return (
    <AuthShell>
      <AuthForm mode="sign-in" />
    </AuthShell>
  );
}
