import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { FadeIn } from "@/components/portfolio/FadeIn";
import { ArticleBody } from "@/components/portfolio/ArticleBody";
import { CtaBand } from "@/components/portfolio/CtaBand";
import {
  BlogPostingSchema,
  BreadcrumbSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  WebPageSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { BLOG_POSTS, getPost } from "@/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article not found",
      description:
        "The article you were looking for is not available. Browse the latest web design, SEO and 3D development guides instead.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const related = post.related
    .map((relatedSlug) => getPost(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const path = `/blog/${post.slug}`;

  return (
    <>
      <WebPageSchema
        name={post.title}
        description={post.description}
        path={path}
        type="WebPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
          { name: post.title, path },
        ]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <BlogPostingSchema
        title={post.title}
        description={post.description}
        path={path}
        datePublished={post.date}
        keywords={post.keywords}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
          { name: post.title, path },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
          { name: post.title, path },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <article className="bg-[#0C0C0C] px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16 md:px-10 md:pb-24 md:pt-20">
          <div className="mx-auto max-w-3xl">
            <FadeIn y={18} delay={0}>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/45">
                {post.category} · {post.dateLabel} · {post.readingTime}
              </p>
            </FadeIn>
            <FadeIn y={26} delay={0.08}>
              <h1
                className="mt-5 font-black uppercase leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(1.9rem, 5.2vw, 3.75rem)" }}
              >
                <span className="hero-heading block">{post.title}</span>
              </h1>
            </FadeIn>
            <FadeIn y={18} delay={0.16}>
              <p
                className="mt-7 font-light leading-relaxed text-[#D7E2EA]/70"
                style={{ fontSize: "clamp(1rem, 1.7vw, 1.2rem)" }}
              >
                {post.description}
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <FadeIn y={20} delay={0.1}>
              <ArticleBody blocks={post.body} />
            </FadeIn>
          </div>
        </article>

        {related.length > 0 && (
          <section className="border-t border-[rgba(215,226,234,0.1)] bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
            <div className="mx-auto max-w-3xl">
              <FadeIn y={22} delay={0}>
                <h2
                  className="hero-heading font-black uppercase leading-none tracking-tight"
                  style={{ fontSize: "clamp(1.5rem, 3.6vw, 2.5rem)" }}
                >
                  Read next
                </h2>
              </FadeIn>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {related.map((item, index) => (
                  <li key={item.slug}>
                    <FadeIn y={18} delay={index * 0.07}>
                      <Link
                        href={`/blog/${item.slug}`}
                        className="group flex h-full flex-col gap-3 rounded-2xl border border-[rgba(215,226,234,0.15)] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40"
                      >
                        <span className="flex items-start justify-between gap-4">
                          <span className="font-medium uppercase leading-tight text-[#D7E2EA]">
                            {item.title}
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            className="h-4 w-4 shrink-0 text-[#D7E2EA]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                        <span className="text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/40">
                          {item.readingTime}
                        </span>
                      </Link>
                    </FadeIn>
                  </li>
                ))}
              </ul>
              <FadeIn y={18} delay={0.14}>
                <Link
                  href="/blog"
                  className="mt-8 inline-block font-light text-[#D7E2EA]/60 underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  All insights
                </Link>
              </FadeIn>
            </div>
          </section>
        )}

        <CtaBand
          title="Need a website built properly?"
          body="I build business websites, restaurant websites and interactive 3D experiences that load fast and are structured to rank."
          primaryLabel="Start a project"
          secondaryLinks={[
            { label: "Business websites", href: "/business-website-development" },
            { label: "Restaurant websites", href: "/restaurant-website-design" },
            { label: "3D web development", href: "/3d-web-development" },
          ]}
        />
      </main>

      <SiteFooter />
    </>
  );
}
