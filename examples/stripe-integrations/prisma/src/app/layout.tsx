import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/stripe-integrations/prisma/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="stripe-prisma">{children}</div>;
}
