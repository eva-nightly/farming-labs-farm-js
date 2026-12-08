import { useRef, useState, type FormEvent } from "react";
import { BotCheck, type BotCheckHandle } from "@farm.js/bot/react";

// @uxid examples/bot-demo/src/app/page::SignupPage
export default function SignupPage() {
  const check = useRef<BotCheckHandle>(null);
  const [verified, setVerified] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/signup", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });
    const body = (await response.json()) as { created?: string; error?: string };
    setStatus(response.ok ? `${response.status}: created ${body.created}` : `${response.status}: ${body.error}`);
    // Tokens are single-use, so every attempt needs a new one.
    setVerified(false);
    check.current?.reset();
  }

  return (
    <form /* @uxid examples/bot-demo/src/app/page::SignupPage.form */ onSubmit={submit}>
      <h1>Create account</h1>
      <label /* @uxid examples/bot-demo/src/app/page::SignupPage.label */ htmlFor="email">Email</label>
      <input /* @uxid examples/bot-demo/src/app/page::SignupPage.email */ id="email" name="email" type="email" defaultValue="ada@example.com" required />
      <BotCheck /* @uxid examples/bot-demo/src/app/page::SignupPage.botcheck */ ref={check} theme="light" onVerify={() => setVerified(true)} onExpire={() => setVerified(false)} />
      <button /* @uxid examples/bot-demo/src/app/page::SignupPage.button */ disabled={!verified}>Sign up</button>
      <p /* @uxid examples/bot-demo/src/app/page::SignupPage.p */ role="status">{status}</p>
    </form>
  );
}
