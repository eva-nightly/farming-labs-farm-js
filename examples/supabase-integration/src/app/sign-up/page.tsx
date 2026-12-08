"use client";

import AuthScreen from "../auth-screen";

// @uxid examples/supabase-integration/src/app/sign-up/page::SignUpPage
export default function SignUpPage() {
  return (
    <AuthScreen
      mode="sign-up"
      initialReturnTo="/dashboard"
    />
  );
}
