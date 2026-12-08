import type { ReactNode } from "react";
import { ResourceLinks } from "./resource-links";

interface AuthShellProps {
  children: ReactNode;
}

// @uxid packages/create-farm-app/templates/better-auth/src/components/auth-shell::AuthShell
export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="auth-shell">
      <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-shell::AuthShell-4.link */ className="auth-home-link" href="/" aria-label="Back to starter home">
        <span>00</span>
        <span>FARMJS / Better Auth starter</span>
      </a>

      <section className="auth-form-side">{children}</section>

      <ResourceLinks className="auth-resource-links" />
    </main>
  );
}
