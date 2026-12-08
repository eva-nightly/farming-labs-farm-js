import type { Metadata } from "@farm.js/core";

export const metadata: Metadata = {
  title: "Sign up | Farm.js",
};

// @uxid examples/basic/src/app/(auth)/sign-up/page::SignUpPage
export default function SignUpPage() {
  return <h1 data-testid="auth-page">Sign up</h1>;
}
