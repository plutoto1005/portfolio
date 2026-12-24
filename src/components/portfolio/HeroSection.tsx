"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { Magnet } from "./Magnet";
import { ContactButton } from "./ContactButton";
import { TYPE } from "@/lib/type";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]"
    >
      <FadeIn y={-20} delay={0} duration={0.7} as="nav">
        <div className="flex items-center justify-end gap-5 px-6 pt-6 md:gap-8 md:px-10 md:pt-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-sm text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] md:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </FadeIn>

      <div className="relative z-20 overflow-hidden">
        <FadeIn y={40} delay={0.15}>
          <h1 className="w-full font-black uppercase leading-none tracking-tight">
            <span className="hero-heading block whitespace-nowrap text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[15.5vw]">
              Hi, i&apos;m
            </span>{" "}
            <span className="hero-heading block whitespace-nowrap text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[15.5vw]">
              Sudarshan
            </span>{" "}
            <span
              className="mt-3 block whitespace-nowrap font-bold normal-case tracking-tight text-[#D7E2EA]/70 sm:mt-4"
              style={{ fontSize: TYPE.heading }}
            >
              Creative Website Developer
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-6 sm:mt-10">
            <ContactButton href="#contact" label="Contact Me" size="lg" />
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="h-px w-8 bg-[#D7E2EA]/40 sm:w-10"
              />
              <p
                className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
                style={{ fontSize: TYPE.label }}
              >
                Website creator
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:translate-y-0 sm:w-[360px] md:w-[440px] lg:w-[520px]">
        <FadeIn y={30} delay={0.6}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="pointer-events-auto"
          >
            <Image
              src="/images/portrait.webp"
              alt="Sudarshan, a creative website developer building business, restaurant and 3D websites"
              width={1000}
              height={1083}
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 440px, 520px"
              className="h-auto w-full select-none drop-shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
