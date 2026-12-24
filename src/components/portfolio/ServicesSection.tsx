"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { TYPE } from "@/lib/type";

const SERVICES = [
  {
    number: "01",
    name: "Business Websites",
    description:
      "Modern, high-converting company websites built with clean structure, fast performance and a premium visual identity that makes your brand credible.",
    href: "/business-website-development",
  },
  {
    number: "02",
    name: "UI/UX Design",
    description:
      "Thoughtful interfaces designed around real user journeys -- research, wireframes, prototypes and pixel-perfect systems that feel effortless.",
    href: "/business-website-development#design",
  },
  {
    number: "03",
    name: "3D & Interactive",
    description:
      "Interactive 3D experiences, product visuals and immersive scenes that add depth and memorability to a digital presence.",
    href: "/3d-web-development",
  },
  {
    number: "04",
    name: "Creative Animations",
    description:
      "Scroll-driven storytelling, micro-interactions and motion graphics that guide attention and give every page a distinctive rhythm.",
    href: "/3d-web-development#animation",
  },
  {
    number: "05",
    name: "Performance & SEO",
    description:
      "Technical optimisation for speed, accessibility and search visibility, so the site loads fast and reaches the people who matter.",
    href: "/web-developer-kalaburagi",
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
          style={{ fontSize: TYPE.numeral }}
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
              style={{ fontSize: TYPE.numeral }}
            >
              {service.number}
            </span>
            <div className="flex flex-col justify-center gap-2">
              <h3
                className="font-medium normal-case leading-tight text-[#0C0C0C]"
                style={{ fontSize: TYPE.heading }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                style={{ fontSize: TYPE.body }}
              >
                {service.description}
              </p>
              <Link
                href={service.href}
                className="group mt-3 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-[rgba(12,12,12,0.3)] px-5 py-2.5 text-sm font-medium normal-case tracking-wide text-[#0C0C0C] transition-[transform,background-color,color] duration-200 hover:scale-[1.03] hover:border-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C0C0C]"
              >
                Learn more
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
