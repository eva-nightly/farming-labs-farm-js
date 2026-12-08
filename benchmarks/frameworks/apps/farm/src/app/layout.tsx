import type { ReactNode } from "react";
import "./globals.css";

// @uxid benchmarks/frameworks/apps/farm/src/app/layout::RootLayout
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
