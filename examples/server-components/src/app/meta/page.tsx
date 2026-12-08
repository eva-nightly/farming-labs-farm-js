export async function generateMetadata() {
  return { title: "Contract meta 42", description: "Metadata from generateMetadata" };
}

// @uxid examples/server-components/src/app/meta/page::MetaPage
export default function MetaPage() {
  return <h1>Meta</h1>;
}
