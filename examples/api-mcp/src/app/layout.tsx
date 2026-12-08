import type { LayoutProps, Metadata } from "@farm.js/core";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farm API MCP Demo",
  description: "Turn opted-in typed Farm API routes into MCP tools.",
};

// @uxid examples/api-mcp/src/app/layout::RootLayout
export default function RootLayout({ children }: LayoutProps) {
  return <main className="shell">{children}</main>;
}
