"use client";
import { useState } from "react";
import type { NavSection } from "../data";

// @uxid benchmarks/server-components-payload/app/src/components/mobile-nav::MobileNav
export function MobileNav({ tree }: { tree: NavSection[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button /* @uxid benchmarks/server-components-payload/app/src/components/mobile-nav::MobileNav.button */ type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        Menu
      </button>
      {open ? (
        <ul>
          {tree.flatMap((section) =>
            section.items.map((item) => (
              <li key={item.href}>
                <a /* @uxid benchmarks/server-components-payload/app/src/components/mobile-nav::MobileNav.link */ href={item.href}>{item.title}</a>
              </li>
            )),
          )}
        </ul>
      ) : null}
    </div>
  );
}
