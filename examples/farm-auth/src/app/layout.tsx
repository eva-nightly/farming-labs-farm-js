import "./globals.css";
import type { LayoutProps } from "@farm.js/core";

// @uxid examples/farm-auth/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return <div data-example="farm-auth">{children}</div>;
}
