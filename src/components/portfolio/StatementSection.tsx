"use client";

import { FadeIn } from "./FadeIn";

export function StatementSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-[#0C0C0C] px-5 py-24 sm:px-8 sm:py-32 md:px-10 md:py-40">
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-6 text-center">
        <FadeIn y={40} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 7.2vw, 130px)" }}
          >
            I build digital experiences
            <br />{" "}
            that stand out.
          </h2>
        </FadeIn>

        <FadeIn y={20} delay={0.15}>
          <p
            className="max-w-[620px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] opacity-80"
            style={{ fontSize: "clamp(0.8rem, 1.6vw, 1.25rem)" }}
          >
            Modern business websites, premium UI/UX, interactive 3D and
            high-performance development from an independent website creator
            serving Kalaburagi, Karnataka and brands across India.
          </p>
        </FadeIn>

        <FadeIn y={20} delay={0.22}>
          <p
            className="max-w-[560px] font-light leading-relaxed text-[#D7E2EA]/55"
            style={{ fontSize: "clamp(0.85rem, 1.3vw, 1.05rem)" }}
          >
            I build business websites, restaurant websites and interactive 3D
            experiences that are fast, memorable and search-ready.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
