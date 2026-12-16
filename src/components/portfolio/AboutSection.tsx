"use client";

import { FadeIn } from "./FadeIn";
import { AnimatedText } from "./AnimatedText";
import { ContactButton } from "./ContactButton";

const DECOR = {
  topLeft: {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    className:
      "top-[4%] left-[1%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]",
  },
  bottomLeft: {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    className:
      "bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]",
  },
  topRight: {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    className:
      "top-[4%] right-[1%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]",
  },
  bottomRight: {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    className:
      "bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]",
  },
};

const ABOUT_TEXT =
  "I'm a website developer passionate about transforming ideas into powerful digital experiences. I combine modern design, thoughtful interactions and clean development to create websites that look exceptional and work flawlessly.";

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
        <img src={DECOR.topLeft.src} alt="" className="w-full" />
      </FadeIn>

      <FadeIn
        x={-80}
        y={0}
        delay={0.25}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.bottomLeft.className}`}
      >
        <img src={DECOR.bottomLeft.src} alt="" className="w-full" />
      </FadeIn>

      <FadeIn
        x={80}
        y={0}
        delay={0.15}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.topRight.className}`}
      >
        <img src={DECOR.topRight.src} alt="" className="w-full" />
      </FadeIn>

      <FadeIn
        x={80}
        y={0}
        delay={0.3}
        duration={0.9}
        className={`pointer-events-none absolute z-0 ${DECOR.bottomRight.className}`}
      >
        <img src={DECOR.bottomRight.src} alt="" className="w-full" />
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
