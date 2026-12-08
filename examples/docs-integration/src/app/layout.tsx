import type { ReactNode } from 'react';

// @uxid examples/docs-integration/src/app/layout::Layout
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Farm Docs Integration</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
