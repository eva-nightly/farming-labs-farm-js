import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Federated storefront",
  description: "A Farm host loading an independently deployed checkout module.",
};

// @uxid examples/federation-demo/host/src/app/layout::Layout
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="host-shell">{children}</div>;
}
