import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

type ServicePageSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
};

/**
 * A titled content band used across the service pages. Keeps heading order
 * consistent (h2 per band) so every page has a single h1 and a clean
 * h1 -> h2 -> h3 hierarchy.
 */
export function ServiceSection({
  id,
  eyebrow,
  heading,
  children,
  tone = "dark",
}: ServicePageSectionProps) {
  const isLight = tone === "light";

  return (
    <section
      id={id}
      className={
        isLight
          ? "bg-white px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
          : "bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
      }
    >
      <div className="mx-auto max-w-4xl">
        <FadeIn y={24} delay={0}>
          {eyebrow && (
            <p
              className={
                isLight
                  ? "mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#0C0C0C]/45"
                  : "mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/45"
              }
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={
              isLight
                ? "font-black uppercase leading-[1.05] tracking-tight text-[#0C0C0C]"
                : "hero-heading font-black uppercase leading-[1.05] tracking-tight"
            }
            style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)" }}
          >
            {heading}
          </h2>
        </FadeIn>

        <FadeIn y={24} delay={0.1}>
          <div
            className={
              isLight
                ? "mt-8 space-y-5 font-light leading-relaxed text-[#0C0C0C]/70"
                : "mt-8 space-y-5 font-light leading-relaxed text-[#D7E2EA]/75"
            }
            style={{ fontSize: "clamp(0.98rem, 1.5vw, 1.125rem)" }}
          >
            {children}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

type RelatedLink = {
  href: string;
  title: string;
  description: string;
};

/**
 * Cross-links to the other genuine service pages. Keeps every service page
 * reachable from within the site body, which is what internal linking needs
 * to work.
 */
export function RelatedServices({
  heading = "Related services",
  links,
}: {
  heading?: string;
  links: RelatedLink[];
}) {
  return (
    <section className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeIn y={24} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 4vw, 2.75rem)" }}
          >
            {heading}
          </h2>
        </FadeIn>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {links.map((link, index) => (
            <li key={link.href}>
              <FadeIn y={20} delay={index * 0.08}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-[rgba(215,226,234,0.15)] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/40"
                >
                  <span className="flex items-start justify-between gap-4">
                    <h3
                      className="font-medium uppercase leading-tight text-[#D7E2EA]"
                      style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)" }}
                    >
                      {link.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 shrink-0 text-[#D7E2EA]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/60">
                    {link.description}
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
