import type { LayoutProps, Metadata } from "@farm.js/core";
import "./globals.css";

export const metadata: Metadata = {
  title: "FARMJS Preact Better Auth Starter",
  description: "Better Auth with FARMJS and Preact",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
  },
};

// @uxid packages/create-farm-app/templates/_integrations/better-auth/preact/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return <>{children}</>;
}
