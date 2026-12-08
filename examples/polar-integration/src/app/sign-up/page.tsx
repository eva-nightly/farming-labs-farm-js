"use client";

import { AuthForm } from "../auth-form";

// @uxid examples/polar-integration/src/app/sign-up/page::SignUpPage
export default function SignUpPage() {
  return (
    <main className="page-shell">
      <AuthForm mode="sign-up" />
    </main>
  );
}
