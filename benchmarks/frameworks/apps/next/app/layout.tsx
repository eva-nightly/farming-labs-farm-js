import type { ReactNode } from "react";
import "./benchmark.css";

// @uxid benchmarks/frameworks/apps/next/app/layout::RootLayout
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
