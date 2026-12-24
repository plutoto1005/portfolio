/**
 * Shared type scale.
 *
 * Every heading and paragraph on the site picks its size from this list
 * instead of declaring its own clamp(). One scale keeps the rhythm of the
 * page consistent and keeps the number of distinct font sizes small.
 *
 * Sizes are fluid: each token has a readable minimum, a viewport-relative
 * middle and a maximum. The minimums never drop below 12px, so body copy
 * stays legible on small phones.
 */
export const TYPE = {
  /** Hero display line: "Hi, i'm Sudarshan". */
  heroTitle: "clamp(3rem, 13vw, 15.5vw)",
  /** Oversized section heading, e.g. "Services". */
  display: "clamp(2.4rem, 8vw, 120px)",
  /** Oversized decorative numerals. */
  numeral: "clamp(3rem, 12vw, 160px)",
  /** Section heading, e.g. "Insights". */
  title: "clamp(1.9rem, 5vw, 3.5rem)",
  /** Card and item heading. */
  heading: "clamp(1.1rem, 2.2vw, 1.6rem)",
  /** Primary body copy. */
  body: "clamp(0.95rem, 1.6vw, 1.25rem)",
  /** Secondary body copy. */
  bodySm: "clamp(0.9rem, 1.5vw, 1.05rem)",
  /** Small uppercase eyebrow labels. Never body copy. */
  label: "0.75rem",
} as const;

export type TypeToken = keyof typeof TYPE;
