import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/stripe-integrations/prisma-org/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="stripe-prisma-org">{children}</div>;
}
