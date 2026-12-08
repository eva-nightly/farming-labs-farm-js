import { fetchQuery } from "@farm.js/convex/server";
import { api } from "../../../convex/_generated/api";

// @uxid examples/convex-integration/src/app/account/page::AccountPage
export default async function AccountPage() {
  const user = await fetchQuery(api.auth.currentUser);
  return (
    <main className="page">
      <h1>Account</h1>
      <p data-testid="account-status">
        {user ? `Signed in as ${user.email}` : "You are signed out."}
      </p>
      <a /* @uxid examples/convex-integration/src/app/account/page::AccountPage.link */ href="/">Back</a>
    </main>
  );
}
