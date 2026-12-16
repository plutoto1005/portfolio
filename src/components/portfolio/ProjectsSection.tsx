"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./FadeIn";
import { LiveProjectButton } from "./LiveProjectButton";

const IMAGE_BASE = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F";

const PROJECTS = [
  {
    number: "01",
    category: "Client",
    name: "Nextlevel Studio",
    images: [
      `${IMAGE_BASE}hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85`,
    ],
  },
  {
    number: "02",
    category: "Personal",
    name: "Aura Brand Identity",
    images: [
      `${IMAGE_BASE}hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85`,
    ],
  },
  {
    number: "03",
    category: "Client",
    name: "Solaris Digital",
    images: [
      `${IMAGE_BASE}hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85`,
      `${IMAGE_BASE}hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85`,
    ],
  },
];

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  totalCards: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(
    scrollYProgress,
    [0, 0.45],
    [1, targetScale],
  ) as MotionValue<number>;

  return (
    <div ref={containerRef} className="relative h-[85vh]">
      <motion.div
        style={{ scale }}
        className="sticky top-24 w-full sm:top-32"
      >
        <div style={{ marginTop: `${index * 28}px` }} className="rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <span
            className="font-black leading-none text-[#D7E2EA]"
            style={{ fontSize: "clamp(2.5rem, 8vw, 120px)" }}
          >
            {project.number}
          </span>
          <div className="flex flex-1 flex-col items-start justify-center gap-1 px-2 sm:items-center sm:text-center">
            <span className="font-light uppercase tracking-widest text-[#D7E2EA] opacity-60">
              {project.category}
            </span>
            <h3
              className="font-medium uppercase leading-tight text-[#D7E2EA]"
              style={{ fontSize: "clamp(1.1rem, 2.6vw, 2.4rem)" }}
            >
              {project.name}
            </h3>
          </div>
          <LiveProjectButton href="#contact" />
        </div>

        <div className="mt-4 grid grid-cols-5 gap-3 sm:mt-6 sm:gap-4">
          <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
            <div
              className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(130px, 16vw, 230px)" }}
            >
              <img
                src={project.images[0]}
                alt={`${project.name} preview`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(160px, 22vw, 340px)" }}
            >
              <img
                src={project.images[1]}
                alt={`${project.name} preview`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="col-span-3">
            <div className="h-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img
                src={project.images[2]}
                alt={`${project.name} preview`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40} delay={0}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mt-10 sm:mt-14 md:mt-20">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
