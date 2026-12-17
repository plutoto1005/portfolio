import { createOgImage } from "@/lib/og";
import { BLOG_POSTS, getPost } from "@/lib/blog";

export const alt = "Sudarshan - Web design insights";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  return createOgImage({
    eyebrow: post ? post.category : "Insights",
    title: post ? post.title : "Web design insights",
    subtitle: post ? post.description : "Practical guides on building websites that get found.",
  });
}
