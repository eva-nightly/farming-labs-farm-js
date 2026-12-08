import { MiddlewareCalls } from "../../components/server-fns";

// @uxid examples/server-components/src/app/server-fn-middleware/page::ServerFnMiddlewarePage
export default function ServerFnMiddlewarePage() {
  return (
    <section>
      <h1>Server function middleware</h1>
      <MiddlewareCalls />
    </section>
  );
}
