"use client";

import type { LayoutProps, Metadata } from "@farm.js/core";
import { Link } from "@farm.js/solid/bindings";
import { createSignal } from "solid-js";
import "./globals.css";

export const metadata: Metadata = {
  title: "FARMJS Solid renderer",
  description: "Solid SSR, hydration, and colocated FARMJS server primitives",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
  },
};

// @uxid examples/solid-renderer/src/app/layout::RootLayout
export default function RootLayout(props: LayoutProps) {
  const [count, setCount] = createSignal(0);

  return (
    <>
      <header class="layout-state">
        <button /* @uxid examples/solid-renderer/src/app/layout::RootLayout-31.button */ type="button" data-layout-counter onClick={() => setCount((value) => value + 1)}>
          Layout count: {count()}
        </button>
        <nav aria-label="Example pages">
          <Link /* @uxid examples/solid-renderer/src/app/layout::RootLayout-31.link */ href="/">Home</Link>
          <Link /* @uxid examples/solid-renderer/src/app/layout::RootLayout-31.link-2 */ href="/about">About</Link>
        </nav>
      </header>
      {props.children}
    </>
  );
}
