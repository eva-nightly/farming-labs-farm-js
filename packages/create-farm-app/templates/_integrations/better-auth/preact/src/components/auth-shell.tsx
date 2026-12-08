import type { ComponentChildren } from "preact";
import { ResourceLinks } from "./resource-links";

// @uxid packages/create-farm-app/templates/_integrations/better-auth/preact/src/components/auth-shell::AuthShell
export function AuthShell({ children }: { children: ComponentChildren }) {
  return (
    <main className="auth-shell">
      <a /* @uxid packages/create-farm-app/templates/_integrations/better-auth/preact/src/components/auth-shell::AuthShell.link */ className="auth-home-link" href="/" aria-label="Back to starter home">
        <span>00</span>
        <span>FARMJS / Preact + Better Auth</span>
      </a>

      <section className="auth-form-side">{children}</section>
      <ResourceLinks className="auth-resource-links" />
    </main>
  );
}
