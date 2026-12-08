import { Toaster } from "sonner";
import { ToastButton } from "../../../components/compat/toast-button";

// @uxid examples/server-components/src/app/compat/toast/page::ToastPage
export default function ToastPage() {
  return (
    <section>
      <h1>sonner</h1>
      <ToastButton />
      <Toaster />
    </section>
  );
}
