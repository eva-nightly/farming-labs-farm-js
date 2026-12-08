import type { ReactNode } from "react";

export const metadata = { title: "Payload benchmark" };

// @uxid benchmarks/server-components-payload/app/src/app/layout::RootLayout
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
