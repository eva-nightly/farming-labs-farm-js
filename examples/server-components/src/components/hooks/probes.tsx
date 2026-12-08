"use client";
import { useEffect, useState } from "react";
import { Link, useBlocker, useNavigation, usePageState, useRouter } from "@farm.js/core/client";

// One Farm client API each, so a probe that never hydrates names the API that stalls.
// @uxid examples/server-components/src/components/hooks/probes::Probe
function Probe({ name, children }: { name: string; children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <p data-testid={`probe-${name}`} data-ready={ready ? "true" : "false"}>
      {children}
    </p>
  );
}

// @uxid examples/server-components/src/components/hooks/probes::RouterProbe
export function RouterProbe() {
  const router = useRouter();
  return <Probe name="router">{`router: ${typeof router.push}`}</Probe>;
}

// @uxid examples/server-components/src/components/hooks/probes::NavigationProbe
export function NavigationProbe() {
  const navigation = useNavigation();
  return <Probe name="navigation">{`navigation: ${navigation.pending ? "pending" : "idle"}`}</Probe>;
}

// @uxid examples/server-components/src/components/hooks/probes::PageStateProbe
export function PageStateProbe() {
  const state = usePageState<{ panel?: string }>();
  const router = useRouter();
  return (
    <Probe name="page-state">
      <button /* @uxid examples/server-components/src/components/hooks/probes::PageStateProbe.button */ type="button" onClick={() => router.pushState({ panel: "details" })}>
        {`page state: ${state?.panel ?? "none"}`}
      </button>
    </Probe>
  );
}

// @uxid examples/server-components/src/components/hooks/probes::BlockerProbe
export function BlockerProbe() {
  useBlocker({ when: false, message: "Leave?" });
  return <Probe name="blocker">blocker</Probe>;
}

// @uxid examples/server-components/src/components/hooks/probes::LinkProbe
export function LinkProbe() {
  return (
    <Probe name="link">
      <Link /* @uxid examples/server-components/src/components/hooks/probes::LinkProbe.link */ href="/">link home</Link>
    </Probe>
  );
}
