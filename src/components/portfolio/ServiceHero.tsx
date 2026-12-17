import { FadeIn } from "./FadeIn";

type ServiceHeroProps = {
  eyebrow: string;
  title: string;
  highlighted: string;
  intro: string;
  meta: { label: string; value: string }[];
  children?: React.ReactNode;
};

/**
 * Top-of-page hero for the service pages. Renders the single h1 of the page,
 * followed by an intro paragraph and a small fact row.
 */
export function ServiceHero({
  eyebrow,
  title,
  highlighted,
  intro,
  meta,
  children,
}: ServiceHeroProps) {
  return (
    <section className="bg-[#0C0C0C] px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16 md:px-10 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-4xl">
        <FadeIn y={20} delay={0}>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/45">
            {eyebrow}
          </p>
        </FadeIn>

        <FadeIn y={28} delay={0.08}>
          <h1
            className="mt-5 font-black uppercase leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 6.5vw, 5rem)" }}
          >
            <span className="hero-heading block">{title}</span>{" "}
            <span className="mt-2 block text-[#D7E2EA]/75">{highlighted}</span>
          </h1>
        </FadeIn>

        <FadeIn y={20} delay={0.16}>
          <p
            className="mt-8 max-w-[720px] font-light leading-relaxed text-[#D7E2EA]/75"
            style={{ fontSize: "clamp(1rem, 1.7vw, 1.25rem)" }}
          >
            {intro}
          </p>
        </FadeIn>

        <FadeIn y={18} delay={0.24}>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[rgba(215,226,234,0.14)] bg-[rgba(215,226,234,0.14)] sm:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label} className="bg-[#0C0C0C] p-6">
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/40">
                  {item.label}
                </dt>
                <dd
                  className="mt-3 font-medium uppercase leading-tight text-[#D7E2EA]"
                  style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)" }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        {children && (
          <FadeIn y={18} delay={0.3}>
            <div className="mt-10">{children}</div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
