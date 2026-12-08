"use client";

import AuthScreen from "../auth-screen";

// @uxid examples/supabase-integration/src/app/sign-in/page::SignInPage
export default function SignInPage() {
  return (
    <AuthScreen
      mode="sign-in"
      initialReturnTo="/dashboard"
    />
  );
}
