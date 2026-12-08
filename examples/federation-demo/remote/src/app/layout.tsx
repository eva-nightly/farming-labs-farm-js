import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Checkout producer",
  description: "A Farm application publishing a federated checkout module.",
};

// @uxid examples/federation-demo/remote/src/app/layout::Layout
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="remote-shell">{children}</div>;
}
