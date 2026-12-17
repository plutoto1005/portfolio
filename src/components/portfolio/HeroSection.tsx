"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { Magnet } from "./Magnet";
import { ContactButton } from "./ContactButton";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]"
    >
      <FadeIn y={-20} delay={0} duration={0.7} as="nav">
        <div className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </FadeIn>

<div className="relative overflow-hidden">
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
              style={{ fontSize: "clamp(1rem, 3.2vw, 2.9rem)" }}
            >
              Creative Website Developer
            </span>
          </h1>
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

      <div className="mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn y={20} delay={0.35}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            A website creator in Kalaburagi building business websites,
            restaurant websites and interactive 3D experiences that are fast,
            memorable and search-ready
          </p>
        </FadeIn>
        <FadeIn y={20} delay={0.5}>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
