"use client";

import { useState } from "react";
import { authClient } from "../lib/auth-client";

interface AuthFormProps {
  mode: "sign-in" | "sign-up";
}

// @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm
export function AuthForm({ mode }: AuthFormProps) {
  const isSignUp = mode === "sign-up";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "").trim();

    try {
      const response = isSignUp
        ? await authClient.signUp.email({
            email,
            name,
            password,
          })
        : await authClient.signIn.email({
            email,
            password,
          });

      if (response.error) {
        setError(response.error.message ?? "We could not complete that request.");
        setPending(false);
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setError("The authentication service could not be reached. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="auth-form-panel">
      <div className="auth-form-heading">
        <span className="section-index">{isSignUp ? "01 / SIGN UP" : "01 / SIGN IN"}</span>
        <h1>{isSignUp ? "Create account." : "Welcome back."}</h1>
      </div>

      <form /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.form */ className="auth-form" onSubmit={submit}>
        {isSignUp ? (
          <label /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.label */ className="field">
            <span>
              <small>01</small> Name
            </span>
            <input /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.name */
              autoComplete="name"
              minLength={2}
              name="name"
              placeholder="Ada Lovelace"
              required
              type="text"
            />
          </label>
        ) : null}

        <label /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.label-2 */ className="field">
          <span>
            <small>{isSignUp ? "02" : "01"}</small> Email
          </span>
          <input /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.email */
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>

        <label /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.label-3 */ className="field">
          <span>
            <small>{isSignUp ? "03" : "02"}</small> Password
          </span>
          <input /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.password */
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={8}
            name="password"
            placeholder="At least 8 characters"
            required
            type="password"
          />
        </label>

        {error ? (
          <div /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.div */ className="form-error" role="alert">
            <strong>Authentication failed</strong>
            <span>{error}</span>
          </div>
        ) : null}

        <button /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.button */ className="button button-primary auth-submit" disabled={pending} type="submit">
          <span>{pending ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}</span>
          <span aria-hidden="true">{pending ? "···" : "→"}</span>
        </button>
      </form>

      <p className="auth-switch">
        {isSignUp ? "Have an account?" : "Need an account?"}{" "}
        <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/auth-form::AuthForm-11.link */ href={isSignUp ? "/sign-in" : "/sign-up"}>{isSignUp ? "Sign in →" : "Sign up →"}</a>
      </p>
    </div>
  );
}
