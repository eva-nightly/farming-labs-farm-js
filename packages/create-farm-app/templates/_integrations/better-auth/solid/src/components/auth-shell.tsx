import type { JSX } from "solid-js";
import { ResourceLinks } from "./resource-links";

// @uxid packages/create-farm-app/templates/_integrations/better-auth/solid/src/components/auth-shell::AuthShell
export function AuthShell(props: { children: JSX.Element }) {
  return (
    <main class="auth-shell">
      <a /* @uxid packages/create-farm-app/templates/_integrations/better-auth/solid/src/components/auth-shell::AuthShell-2.link */ class="auth-home-link" href="/" aria-label="Back to starter home">
        <span>00</span>
        <span>FARMJS / Solid + Better Auth</span>
      </a>

      <section class="auth-form-side">{props.children}</section>
      <ResourceLinks className="auth-resource-links" />
    </main>
  );
}
