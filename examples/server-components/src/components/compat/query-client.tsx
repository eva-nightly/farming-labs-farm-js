"use client";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

// @uxid examples/server-components/src/components/compat/query-client::QueryProvider
export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

// @uxid examples/server-components/src/components/compat/query-client::QueryCount
export function QueryCount() {
  const { data } = useQuery({ queryKey: ["count"], queryFn: async () => 42 });
  return <p data-testid="query-count">{`query: ${data ?? "loading"}`}</p>;
}
