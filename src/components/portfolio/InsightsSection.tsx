"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { getPosts } from "@/lib/blog";

/**
 * Crawlable teaser for the insights section on the homepage. Sends visitors
 * and crawlers from the homepage into the article pages, which is the main
 * internal-linking path for the blog.
 */
export function InsightsSection() {
  const posts = getPosts().slice(0, 3);

  return (
    <section
      id="insights"
      className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn y={24} delay={0}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/45">
            Insights
          </p>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 5vw, 3.5rem)" }}
          >
            Guides on building websites that get found
          </h2>
        </FadeIn>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <FadeIn y={20} delay={index * 0.07}>
                <article className="flex h-full flex-col gap-3 rounded-3xl border border-[rgba(215,226,234,0.15)] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40">
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/40">
                    {post.category} · {post.readingTime}
                  </p>
                  <h3
                    className="font-medium uppercase leading-tight tracking-tight text-[#D7E2EA]"
                    style={{ fontSize: "clamp(1rem, 1.9vw, 1.3rem)" }}
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex items-start justify-between gap-4"
                    >
                      <span>{post.title}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="h-5 w-5 shrink-0 text-[#D7E2EA]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </h3>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/60">
                    {post.description}
                  </p>
                </article>
              </FadeIn>
            </li>
          ))}
        </ul>

        <FadeIn y={16} delay={0.2}>
          <Link
            href="/blog"
            className="mt-8 inline-block font-light text-[#D7E2EA]/60 underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Read all articles
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
