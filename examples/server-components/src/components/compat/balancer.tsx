"use client";
import Balancer from "react-wrap-balancer";

// @uxid examples/server-components/src/components/compat/balancer::BalancedFromClient
export function BalancedFromClient() {
  return (
    <p data-testid="balancer-client">
      <Balancer>balanced from a client component</Balancer>
    </p>
  );
}
