import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/stripe-integrations/drizzle/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="stripe-drizzle">{children}</div>;
}
