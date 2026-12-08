import { Post } from "../../../components/post";

// @uxid benchmarks/server-components-payload/app/src/app/blog/[slug]/page::BlogPost
export default function BlogPost({ params }: { params: { slug: string } }) {
  return <Post slug={params.slug} base="/blog" />;
}
