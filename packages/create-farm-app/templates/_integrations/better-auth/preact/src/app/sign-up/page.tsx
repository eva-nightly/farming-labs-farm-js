import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

// @uxid packages/create-farm-app/templates/_integrations/better-auth/preact/src/app/sign-up/page::SignUpPage
export default function SignUpPage() {
  return (
    <AuthShell>
      <AuthForm mode="sign-up" />
    </AuthShell>
  );
}
