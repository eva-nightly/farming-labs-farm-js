export const metadata = {
  title: "Static metadata image",
  description: "A route using Farm's static Open Graph image convention.",
};

// @uxid examples/basic/src/app/feature-lab/static-metadata/page::StaticMetadataPage
export default function StaticMetadataPage() {
  return <h1 data-testid="static-metadata-image">Static metadata image</h1>;
}
