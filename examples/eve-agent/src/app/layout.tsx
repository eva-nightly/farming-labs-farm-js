import type { LayoutProps } from "@farm.js/core";
import "./globals.css";

// @uxid examples/eve-agent/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <title>Farm + Eve</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
