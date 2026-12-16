"use client";

import { FadeIn } from "./FadeIn";

const SERVICES = [
  {
    number: "01",
    name: "Business Websites",
    description:
      "Modern, high-converting company websites built with clean structure, fast performance and a premium visual identity that makes your brand credible.",
  },
  {
    number: "02",
    name: "UI/UX Design",
    description:
      "Thoughtful interfaces designed around real user journeys -- research, wireframes, prototypes and pixel-perfect systems that feel effortless.",
  },
  {
    number: "03",
    name: "3D & Interactive",
    description:
      "Interactive 3D experiences, product visuals and immersive scenes that add depth and memorability to a digital presence.",
  },
  {
    number: "04",
    name: "Creative Animations",
    description:
      "Scroll-driven storytelling, micro-interactions and motion graphics that guide attention and give every page a distinctive rhythm.",
  },
  {
    number: "05",
    name: "Performance & SEO",
    description:
      "Technical optimisation for speed, accessibility and search visibility, so the site loads fast and reaches the people who matter.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40} delay={0}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, index) => (
          <FadeIn
            key={service.number}
            y={30}
            delay={index * 0.1}
            className="flex flex-col gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 sm:flex-row sm:gap-8 sm:py-10 md:py-12"
          >
            <span
              className="shrink-0 font-black leading-none text-[#0C0C0C]"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
            >
              {service.number}
            </span>
            <div className="flex flex-col justify-center gap-2">
              <h3
                className="font-medium uppercase leading-tight text-[#0C0C0C]"
                style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
