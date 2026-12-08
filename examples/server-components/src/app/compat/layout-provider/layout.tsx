import { Link } from "@farm.js/core/client";
import { ThemeProvider } from "next-themes";
import type { ComponentProps } from "react";

// A package provider in a layout, around the pages: it keeps its state across navigations.
// `children` is typed from the provider, which next-themes types against its own @types/react.
// @uxid examples/server-components/src/app/compat/layout-provider/layout::ThemedLayout
export default function ThemedLayout({
  children,
}: {
  children: ComponentProps<typeof ThemeProvider>["children"];
}) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
      <nav>
        <Link /* @uxid examples/server-components/src/app/compat/layout-provider/layout::ThemedLayout.link */ href="/compat/layout-provider/one">Themed one</Link>{" "}
        <Link /* @uxid examples/server-components/src/app/compat/layout-provider/layout::ThemedLayout.link-2 */ href="/compat/layout-provider/two">Themed two</Link>
      </nav>
      <p>Server text in the themed layout.</p>
      {children}
    </ThemeProvider>
  );
}
