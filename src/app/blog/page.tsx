import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { FadeIn } from "@/components/portfolio/FadeIn";
import {
  BlogSchema,
  BreadcrumbSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  WebPageSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/blog";
import { SERVICE_DIRECTORY } from "@/lib/site";

const PATH = "/blog";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design Insights | SEO & 3D Guides",
  description:
    "Practical guides on choosing a website creator, fast websites, local SEO, restaurant site design and building 3D web experiences that stay quick.",
  path: PATH,
});

export default function BlogIndexPage() {
  const posts = getPosts();

  return (
    <>
      <WebPageSchema
        name="Web Design Insights | SEO & 3D Guides"
        description="Practical guides on choosing a website creator, fast websites, local SEO, restaurant site design and building 3D web experiences that stay quick."
        path={PATH}
        type="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: PATH },
        ]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <BlogSchema
        name="Web Design Insights by Sudarshan"
        description="Guides on website creation, page speed, local SEO, restaurant websites and 3D web development."
        path={PATH}
        items={posts.map((post) => ({
          name: post.title,
          path: `/blog/${post.slug}`,
          datePublished: post.date,
        }))}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Insights", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <section className="bg-[#0C0C0C] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 md:px-10 md:pb-20 md:pt-20">
          <div className="mx-auto max-w-4xl">
            <FadeIn y={20} delay={0}>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/45">
                Insights
              </p>
            </FadeIn>
            <FadeIn y={26} delay={0.08}>
              <h1
                className="mt-5 font-black uppercase leading-[1.02] tracking-tight"
                style={{ fontSize: "clamp(2.2rem, 6.5vw, 5rem)" }}
              >
                <span className="hero-heading block">Notes on building</span>{" "}
                <span className="mt-2 block text-[#D7E2EA]/75">
                  websites that get found
                </span>
              </h1>
            </FadeIn>
            <FadeIn y={20} delay={0.16}>
              <p
                className="mt-8 max-w-[720px] font-light leading-relaxed text-[#D7E2EA]/75"
                style={{ fontSize: "clamp(1rem, 1.7vw, 1.25rem)" }}
              >
                Everything here comes out of real client work: what loads
                slowly, what ranks, what visitors tap and what they ignore.
                Read it before you commission a website, or while you are
                building one.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="bg-[#0C0C0C] px-5 pb-20 sm:px-8 sm:pb-24 md:px-10 md:pb-28">
          <div className="mx-auto max-w-4xl">
            <ul className="grid gap-5">
              {posts.map((post, index) => (
                <li key={post.slug}>
                  <FadeIn y={20} delay={index * 0.06}>
                    <article className="rounded-3xl border border-[rgba(215,226,234,0.15)] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40 sm:p-8">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/40">
                        {post.category} · {post.dateLabel} · {post.readingTime}
                      </p>
                      <h2
                        className="mt-4 font-medium uppercase leading-tight tracking-tight text-[#D7E2EA]"
                        style={{ fontSize: "clamp(1.2rem, 2.6vw, 1.8rem)" }}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group flex items-start justify-between gap-6"
                        >
                          <span>{post.title}</span>
                          <ArrowUpRight
                            aria-hidden
                            className="mt-1 h-5 w-5 shrink-0 text-[#D7E2EA]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </h2>
                      <p className="mt-4 font-light leading-relaxed text-[#D7E2EA]/65">
                        {post.description}
                      </p>
                    </article>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-[rgba(215,226,234,0.1)] bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl">
            <FadeIn y={22} delay={0}>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: "clamp(1.6rem, 4vw, 2.75rem)" }}
              >
                Services these guides refer to
              </h2>
            </FadeIn>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {SERVICE_DIRECTORY.map((item, index) => (
                <li key={item.href}>
                  <FadeIn y={18} delay={index * 0.06}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-[rgba(215,226,234,0.15)] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/40"
                    >
                      <span className="font-medium uppercase leading-tight text-[#D7E2EA]">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-[#D7E2EA]/40"
                      />
                    </Link>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
