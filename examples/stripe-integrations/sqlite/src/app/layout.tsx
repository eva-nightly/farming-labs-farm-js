import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/stripe-integrations/sqlite/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="stripe-sqlite">{children}</div>;
}
