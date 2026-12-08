"use client";

import { useEffect, useState } from "react";
import { authClient } from "../lib/auth-client";

interface AuthFormProps {
  mode: "sign-in" | "sign-up";
}

// @uxid examples/polar-integration/src/app/auth-form::AuthForm
export function AuthForm({ mode }: AuthFormProps) {
  const [hydrated, setHydrated] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    const name = String(formData.get("name") || "");

    const response =
      mode === "sign-in"
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name });

    if (response.error) {
      setError(response.error.message ?? "Authentication failed");
      setPending(false);
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <section className="card form-card">
      <h1>{mode === "sign-in" ? "Sign In" : "Create Account"}</h1>
      <p>
        {mode === "sign-in"
          ? "Use Better Auth email sessions, then continue to the Polar billing dashboard."
          : "Create a local Better Auth user, then continue to the Polar billing dashboard."}
      </p>
      <form /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.form */ className="mock-form" onSubmit={submit}>
        {mode === "sign-up" ? (
          <label /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.label */>
            Name
            <input /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.name */ defaultValue="Polar Tester" name="name" placeholder="Polar Tester" type="text" />
          </label>
        ) : null}
        <label /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.label-2 */>
          Email
          <input /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.email */
            defaultValue="polar@farmjs.dev"
            name="email"
            placeholder="polar@farmjs.dev"
            type="email"
          />
        </label>
        <label /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.label-3 */>
          Password
          <input /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.password */
            defaultValue="secret123"
            name="password"
            placeholder="••••••••"
            type="password"
          />
        </label>
        <button /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.button */ className="primary-button" disabled={!hydrated || pending} type="submit">
          {!hydrated
            ? "Loading client..."
            : pending
              ? "Working..."
              : mode === "sign-in"
                ? "Sign In"
                : "Sign Up"}
        </button>
      </form>
      {error ? <div className="notice notice-error">{error}</div> : null}
      <a /* @uxid examples/polar-integration/src/app/auth-form::AuthForm-3.link */ className="secondary-link" href="/">
        Back home
      </a>
    </section>
  );
}
