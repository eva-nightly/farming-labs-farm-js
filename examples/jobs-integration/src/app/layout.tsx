import "./globals.css";
import type { PropsWithChildren } from "react";

// @uxid examples/jobs-integration/src/app/layout::RootLayout
export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
