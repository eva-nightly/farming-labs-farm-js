import type { LayoutProps, Metadata } from "@farm.js/core";
import "./globals.css";

export const metadata: Metadata = {
  title: "FARMJS Auth Starter",
  description: "A production-shaped starter powered by FARMJS built-in authentication.",
};

// @uxid packages/create-farm-app/templates/auth/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return <>{children}</>;
}
