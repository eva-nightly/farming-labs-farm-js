import type { LayoutProps, Metadata } from "@farm.js/core";
import "./globals.css";

export const metadata: Metadata = {
  title: "FARMJS Better Auth Starter",
  description: "A production-shaped FARMJS authentication starter powered by Better Auth.",
};

// @uxid packages/create-farm-app/templates/better-auth/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return <>{children}</>;
}
