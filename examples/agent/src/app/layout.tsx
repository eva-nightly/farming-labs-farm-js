import type { LayoutProps } from "@farm.js/core";

// @uxid examples/agent/src/app/layout::Layout
export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <title>Farm agents</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
