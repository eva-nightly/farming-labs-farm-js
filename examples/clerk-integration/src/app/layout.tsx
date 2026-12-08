import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/clerk-integration/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="clerk">{children}</div>;
}
