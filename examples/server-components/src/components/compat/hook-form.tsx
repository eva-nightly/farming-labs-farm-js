"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";

// @uxid examples/server-components/src/components/compat/hook-form::HookForm
export function HookForm() {
  const { register, handleSubmit } = useForm<{ name: string }>({ defaultValues: { name: "" } });
  const [sent, setSent] = useState("none");
  return (
    <form /* @uxid examples/server-components/src/components/compat/hook-form::HookForm.form */ onSubmit={handleSubmit((values) => setSent(values.name))}>
      <input /* @uxid examples/server-components/src/components/compat/hook-form::HookForm.input */ aria-label="hook name" {...register("name")} />
      <button /* @uxid examples/server-components/src/components/compat/hook-form::HookForm.button */ type="submit">Send hook form</button>
      <p data-testid="hook-form">sent: {sent}</p>
    </form>
  );
}
