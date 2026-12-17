"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

function Character({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span aria-hidden className="inline-block" style={{ opacity }}>
      {char}
    </motion.span>
  );
}

/**
 * Scroll-linked character reveal.
 *
 * The sentence exists in the DOM exactly once. Each character is its own
 * element whose opacity is driven by scroll progress, and spaces are emitted
 * as plain text between them so the paragraph still wraps and is read
 * normally by assistive technology. Previously every character was rendered
 * twice (a hidden spacer plus an absolute overlay) on top of a duplicated
 * `aria-label`, which tripled the word count in the markup.
 */
export function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = Array.from(text);

  return (
    <p ref={ref} className={className} style={style}>
      {characters.map((char, index) => {
        const start = index / characters.length;
        const end = start + 1 / characters.length;

        if (char === " ") {
          return <span key={`space-${index}`}> </span>;
        }

        return (
          <Character
            key={`${char}-${index}`}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
