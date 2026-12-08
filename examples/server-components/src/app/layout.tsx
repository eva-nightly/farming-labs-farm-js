import type { ReactNode } from "react";
import { Link } from "@farm.js/core/client";
import "./globals.css";

export const metadata = { title: "Server components contract" };

// @uxid examples/server-components/src/app/layout::RootLayout
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <nav aria-label="Contract pages">
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link */ href="/">Home</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-2 */ href="/children">Children</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-3 */ href="/context">Context</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-4 */ href="/async">Async</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-5 */ href="/stream">Stream</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-6 */ href="/meta">Meta</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-7 */ href="/action">Action</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-8 */ href="/nav/a">Nav</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-9 */ href="/static/a">Static</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-10 */ href="/window">Window</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-11 */ href="/promise">Promise</Link> <Link /* @uxid examples/server-components/src/app/layout::RootLayout-29.link-12 */ href="/server-query">Queries</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}
