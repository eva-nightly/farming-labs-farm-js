import {
  BlockerProbe,
  LinkProbe,
  NavigationProbe,
  PageStateProbe,
  RouterProbe,
} from "../../components/hooks/probes";

// @uxid examples/server-components/src/app/hooks/page::HooksPage
export default function HooksPage() {
  return (
    <section>
      <h1>Hooks</h1>
      <RouterProbe />
      <NavigationProbe />
      <PageStateProbe />
      <BlockerProbe />
      <LinkProbe />
    </section>
  );
}
