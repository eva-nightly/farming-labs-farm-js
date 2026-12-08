"use client";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

// @uxid examples/server-components/src/components/compat/query-hydration::HydrationQueryProvider
export function HydrationQueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

// @uxid examples/server-components/src/components/compat/query-hydration::HydratedTodo
export function HydratedTodo() {
  const { data } = useQuery({
    queryKey: ["todo"],
    queryFn: async () => ({ title: "fetched in the browser" }),
  });
  return <p data-testid="hydrated-todo">{data?.title ?? "loading"}</p>;
}
