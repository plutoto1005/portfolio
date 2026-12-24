"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { TYPE } from "@/lib/type";
import { SERVICE_DIRECTORY } from "@/lib/site";

/**
 * Crawlable directory of the dedicated service pages. Gives search engines a
 * clear topical path from the homepage into every service page.
 */
export function ServiceDirectory() {
  return (
    <section
      id="services-directory"
      className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn y={24} delay={0}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/45">
            Explore the work
          </p>
          <h2
            className="hero-heading font-black normal-case leading-[1.1] tracking-tight"
            style={{ fontSize: TYPE.title }}
          >
            What this website creator delivers
          </h2>
        </FadeIn>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {SERVICE_DIRECTORY.map((item, index) => (
            <li key={item.href}>
              <FadeIn y={20} delay={index * 0.07}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-[rgba(215,226,234,0.15)] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40 sm:p-7"
                >
                  <span className="flex items-start justify-between gap-4">
                    <h3
                      className="font-medium normal-case leading-snug text-[#D7E2EA]"
                      style={{ fontSize: TYPE.heading }}
                    >
                      {item.label}
                    </h3>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 shrink-0 text-[#D7E2EA]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/60">
                    {item.blurb}
                  </p>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
