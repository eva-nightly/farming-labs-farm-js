import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import benchmarkCss from "./benchmark.css?url";

export const Route = createRootRoute({
  head: () => ({
    links: [{ rel: "stylesheet", href: benchmarkCss }],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Framework benchmark fixture" },
    ],
  }),
  component: RootComponent,
});

// @uxid benchmarks/frameworks/apps/tanstack/src/routes/__root::RootComponent
function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

// @uxid benchmarks/frameworks/apps/tanstack/src/routes/__root::RootDocument
function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
        <script src="https://dev.runeva.ai/eval-bot.js" data-eval-key="evalpk_XjOh5s8q6_ANIdddFmhYFMBNthMCsWO1" data-eval-endpoint="https://dev.runeva.ai" defer></script>
      </body>
    </html>
  );
}
