import { HomeClient } from "./home-client";

// @uxid examples/email-integrations/resend-example/src/app/page::Page
export default function Page() {
  return <HomeClient webhookPath="/api/email/webhook" />;
}
