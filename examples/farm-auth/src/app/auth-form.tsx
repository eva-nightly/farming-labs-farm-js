"use client";

import { useEffect, useState } from "react";
import { signIn, signUp } from "@farm.js/auth/client";

interface AuthFormProps {
  mode: "sign-in" | "sign-up";
}

// @uxid examples/farm-auth/src/app/auth-form::AuthForm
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
        ? await signIn({ email, password })
        : await signUp({ email, password, name });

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
          ? "Use the Farm Auth client to create a session and enter the dashboard."
          : "Create a demo account through Farm Auth, then continue to the dashboard."}
      </p>
      <form /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.form */ className="mock-form" onSubmit={submit}>
        {mode === "sign-up" ? (
          <label /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.label */>
            Name
            <input /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.name */ defaultValue="Farm User" name="name" placeholder="Farm User" type="text" />
          </label>
        ) : null}
        <label /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.label-2 */>
          Email
          <input /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.email */ defaultValue="person@farmjs.dev" name="email" placeholder="person@farmjs.dev" type="email" />
        </label>
        <label /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.label-3 */>
          Password
          <input /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.password */ defaultValue="secret123" name="password" placeholder="••••••••" type="password" />
        </label>
        <button /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.button */ className="primary-button" disabled={!hydrated || pending} type="submit">
          {!hydrated ? "Loading client..." : pending ? "Working..." : mode === "sign-in" ? "Sign In" : "Sign Up"}
        </button>
      </form>
      {error ? <div className="notice">{error}</div> : null}
      <a /* @uxid examples/farm-auth/src/app/auth-form::AuthForm-2.link */ className="inline-link" href="/">
        Back home
      </a>
    </section>
  );
}
