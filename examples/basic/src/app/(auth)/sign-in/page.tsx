import type { Metadata } from "@farm.js/core";

export const metadata: Metadata = {
  title: "Sign in | Farm.js",
};

// @uxid examples/basic/src/app/(auth)/sign-in/page::SignInPage
export default function SignInPage() {
  return <h1 data-testid="auth-page">Sign in</h1>;
}
