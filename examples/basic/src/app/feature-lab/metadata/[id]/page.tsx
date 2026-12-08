import type { PageProps } from '@farm.js/core';

export async function generateMetadata({ params }: PageProps) {
  return {
    title: `Metadata product ${params.id}`,
    description: `Metadata route for product ${params.id}`,
  };
}

// @uxid examples/basic/src/app/feature-lab/metadata/[id]/page::MetadataProductPage
export default function MetadataProductPage({ params }: PageProps) {
  return <h1 data-testid="metadata-product">Metadata product {params.id}</h1>;
}
