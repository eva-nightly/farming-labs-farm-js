import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/workos-integration/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="workos">{children}</div>;
}
