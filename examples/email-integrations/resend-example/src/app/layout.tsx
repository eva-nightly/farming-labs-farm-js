import "./globals.css";
import type { ReactNode } from "react";

// @uxid examples/email-integrations/resend-example/src/app/layout::RootLayout
export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{props.children}</body>
    </html>
  );
}
