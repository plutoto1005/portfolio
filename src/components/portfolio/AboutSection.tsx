"use client";

import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { AnimatedText } from "./AnimatedText";
import { ContactButton } from "./ContactButton";

const DECOR = {
  topLeft: {
    src: "/images/decor-moon.webp",
    alt: "Decorative 3D moon illustration",
    width: 400,
    height: 400,
    className:
      "top-[4%] left-[1%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]",
  },
  bottomLeft: {
    src: "/images/decor-figure.webp",
    alt: "Decorative 3D character illustration",
    width: 320,
    height: 340,
    className:
      "bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]",
  },
  topRight: {
    src: "/images/decor-lego.webp",
    alt: "Decorative 3D building blocks illustration",
    width: 400,
    height: 487,
    className:
      "top-[4%] right-[1%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]",
  },
  bottomRight: {
    src: "/images/decor-group.webp",
    alt: "Decorative 3D character group illustration",
    width: 420,
    height: 413,
    className:
      "bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]",
  },
};

const ABOUT_TEXT =
  "I'm Sudarshan, a creative website developer and website creator based in Kalaburagi, Karnataka. I build business websites, restaurant websites and interactive 3D experiences, combining thoughtful UI/UX, clean development and search-friendly structure so every site looks exceptional, loads fast and works flawlessly on every device.";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      <FadeIn
        x={-80}
        y={0}
        delay={0.1}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.topLeft.className}`}
      >
        <Image
          src={DECOR.topLeft.src}
          alt={DECOR.topLeft.alt}
          width={DECOR.topLeft.width}
          height={DECOR.topLeft.height}
          loading="lazy"
          sizes="210px"
          className="h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        x={-80}
        y={0}
        delay={0.25}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.bottomLeft.className}`}
      >
        <Image
          src={DECOR.bottomLeft.src}
          alt={DECOR.bottomLeft.alt}
          width={DECOR.bottomLeft.width}
          height={DECOR.bottomLeft.height}
          loading="lazy"
          sizes="180px"
          className="h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        x={80}
        y={0}
        delay={0.15}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.topRight.className}`}
      >
        <Image
          src={DECOR.topRight.src}
          alt={DECOR.topRight.alt}
          width={DECOR.topRight.width}
          height={DECOR.topRight.height}
          loading="lazy"
          sizes="210px"
          className="h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        x={80}
        y={0}
        delay={0.3}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.bottomRight.className}`}
      >
        <Image
          src={DECOR.bottomRight.src}
          alt={DECOR.bottomRight.alt}
          width={DECOR.bottomRight.width}
          height={DECOR.bottomRight.height}
          loading="lazy"
          sizes="220px"
          className="h-auto w-full"
        />
      </FadeIn>

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
        <FadeIn y={40} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            A little about me.
          </h2>
        </FadeIn>

        <AnimatedText
          text={ABOUT_TEXT}
          className="max-w-[560px] font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
        />

        <div className="mt-4 sm:mt-6 md:mt-8">
          <FadeIn y={20} delay={0.2}>
            <ContactButton href="#contact" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
