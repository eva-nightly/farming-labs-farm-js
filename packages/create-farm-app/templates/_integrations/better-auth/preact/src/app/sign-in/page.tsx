import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

// @uxid packages/create-farm-app/templates/_integrations/better-auth/preact/src/app/sign-in/page::SignInPage
export default function SignInPage() {
  return (
    <AuthShell>
      <AuthForm mode="sign-in" />
    </AuthShell>
  );
}
