"use client";
import { useState, type ReactNode } from "react";

// @uxid examples/server-components/src/components/collapsible::Collapsible
export function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section>
      <button /* @uxid examples/server-components/src/components/collapsible::Collapsible.button */ type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
      </button>
      {open ? <div data-testid="collapsible-body">{children}</div> : null}
    </section>
  );
}
