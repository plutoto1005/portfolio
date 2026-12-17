import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { ContactButton } from "./ContactButton";
import { OWNER } from "@/lib/site";

type FaqEntry = { question: string; answer: string };

type CtaBandProps = {
  title: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLinks?: { label: string; href: string }[];
};

/**
 * Closing call-to-action band, reused on every service page.
 */
export function CtaBand({
  title,
  body,
  primaryLabel = "Start a project",
  primaryHref = "/#contact",
  secondaryLinks = [],
}: CtaBandProps) {
  return (
    <section className="bg-[#0C0C0C] px-5 py-24 sm:px-8 sm:py-32 md:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn y={30} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            {title}
          </h2>
        </FadeIn>
        <FadeIn y={20} delay={0.12}>
          <p
            className="mx-auto mt-7 max-w-[560px] font-light leading-relaxed text-[#D7E2EA]/75"
            style={{ fontSize: "clamp(0.98rem, 1.6vw, 1.2rem)" }}
          >
            {body}
          </p>
        </FadeIn>
        <FadeIn y={20} delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ContactButton href={primaryHref} label={primaryLabel} />
            {secondaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </FadeIn>
        <FadeIn y={16} delay={0.28}>
          <p className="mt-8 font-light text-[#D7E2EA]/50">
            Prefer email?{" "}
            <a
              href={`mailto:${OWNER.email}`}
              className="underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              {OWNER.email}
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/**
 * Accessible FAQ block. The answers are visible in the markup, so they are
 * indexable, and the matching FAQPage structured data lives in the page file.
 */
export function FaqSection({ entries }: { entries: FaqEntry[] }) {
  return (
    <section className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeIn y={24} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 4vw, 2.75rem)" }}
          >
            Frequently asked questions
          </h2>
        </FadeIn>

        <div className="mt-10 divide-y divide-[rgba(215,226,234,0.12)] border-y border-[rgba(215,226,234,0.12)]">
          {entries.map((entry, index) => (
            <FadeIn y={18} delay={index * 0.05} key={entry.question}>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                  <h3
                    className="font-medium uppercase leading-snug text-[#D7E2EA]"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)" }}
                  >
                    {entry.question}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-xl leading-none text-[#D7E2EA]/50 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/70">
                  {entry.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
