import type { LayoutProps, Metadata } from "@farm.js/core";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farm WebMCP Demo",
  description: "Explicit browser tools for agents in a Farm application",
};

// @uxid examples/webmcp-demo/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return <main className="shell">{children}</main>;
}
