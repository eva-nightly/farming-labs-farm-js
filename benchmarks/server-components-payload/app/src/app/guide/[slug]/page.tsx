import { Post } from "../../../components/post";

// @uxid benchmarks/server-components-payload/app/src/app/guide/[slug]/page::GuidePost
export default function GuidePost({ params }: { params: { slug: string } }) {
  return <Post slug={params.slug} base="/guide" />;
}
