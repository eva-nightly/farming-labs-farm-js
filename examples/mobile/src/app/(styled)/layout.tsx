import type { LayoutProps } from "@farm.js/core";
import { Link } from "@farm.js/core/client";
import "../globals.css";

// @uxid examples/mobile/src/app/(styled)/layout::StyledLayout
export default function StyledLayout({ children }: LayoutProps) {
  return (
    <>
      {/* Web tabs. The Android shell draws native tabs too; it has no CSS hook to hide these yet. */}
      <nav className="web-tabs">
        <Link /* @uxid examples/mobile/src/app/(styled)/layout::StyledLayout.link */ href="/">Home</Link>
        <Link /* @uxid examples/mobile/src/app/(styled)/layout::StyledLayout.link-2 */ href="/notes">Notes</Link>
        <Link /* @uxid examples/mobile/src/app/(styled)/layout::StyledLayout.link-3 */ href="/settings">Settings</Link>
      </nav>
      <main className="page">{children}</main>
    </>
  );
}
