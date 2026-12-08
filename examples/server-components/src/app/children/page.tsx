import { Collapsible } from "../../components/collapsible";

// @uxid examples/server-components/src/app/children/page::ServerList
function ServerList() {
  const items = ["alpha", "beta", "gamma"];
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{`Server item ${item}`}</li>
      ))}
    </ul>
  );
}

// @uxid examples/server-components/src/app/children/page::ChildrenPage
export default function ChildrenPage() {
  return (
    <section>
      <h1>Children</h1>
      <Collapsible title="Toggle list">
        <ServerList />
      </Collapsible>
    </section>
  );
}
