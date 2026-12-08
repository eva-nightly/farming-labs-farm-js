import { Clicker, HydrationCrash } from "../../../components/battle/crash";

// @uxid examples/server-components/src/app/battle/crash/page::CrashPage
export default function CrashPage() {
  return (
    <section>
      <h1>Crash</h1>
      <Clicker name="before" />
      <HydrationCrash />
      <Clicker name="after" />
    </section>
  );
}
