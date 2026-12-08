import { Picker } from "../../../components/wire/picker";

export const dynamic = "force-dynamic";

// A plain function cannot reach a client component: the render fails, as under RSC.
// @uxid examples/server-components/src/app/wire/function-prop/page::FunctionPropPage
export default function FunctionPropPage() {
  return (
    <section>
      <h1>Function prop</h1>
      <Picker /* @uxid examples/server-components/src/app/wire/function-prop/page::FunctionPropPage.picker */ onPick={() => {}} />
    </section>
  );
}
