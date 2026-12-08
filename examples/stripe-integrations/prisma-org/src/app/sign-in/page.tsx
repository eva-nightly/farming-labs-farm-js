"use client";

import { AuthForm } from "../auth-form";

// @uxid examples/stripe-integrations/prisma-org/src/app/sign-in/page::SignInPage
export default function SignInPage() {
  return (
    <main className="page-shell">
      <AuthForm mode="sign-in" />
    </main>
  );
}
