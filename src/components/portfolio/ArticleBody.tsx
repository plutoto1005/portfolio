import Link from "next/link";
import type { BlogBlock } from "@/lib/blog";

/**
 * Renders inline markdown-lite: [label](/path) becomes a real link, so the
 * article body can carry internal links that crawlers can follow.
 */
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) {
      return <span key={index}>{part}</span>;
    }

    const [, label, href] = match;
    const external = href.startsWith("http");

    if (external) {
      return (
        <a
          key={index}
          href={href}
          rel="noopener noreferrer"
          target="_blank"
          className="underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {label}
        </a>
      );
    }

    return (
      <Link
        key={index}
        href={href}
        className="underline underline-offset-4 transition-opacity hover:opacity-70"
      >
        {label}
      </Link>
    );
  });
}

type ArticleBodyProps = {
  blocks: BlogBlock[];
};

/**
 * Article body renderer. Keeps a single clean heading order: h2 for the main
 * sections and h3 for the sub-points inside them.
 */
export function ArticleBody({ blocks }: ArticleBodyProps) {
  return (
    <div className="space-y-6 font-light leading-relaxed text-[#D7E2EA]/80">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                className="hero-heading pt-8 font-black uppercase leading-[1.08] tracking-tight"
                style={{ fontSize: "clamp(1.5rem, 3.6vw, 2.5rem)" }}
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={index}
                className="pt-3 font-medium uppercase leading-snug tracking-tight text-[#D7E2EA]"
                style={{ fontSize: "clamp(1.05rem, 2vw, 1.35rem)" }}
              >
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="space-y-3 pl-1">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3">
                    <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]/45" />
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="space-y-3 pl-1">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 font-medium text-[#D7E2EA]/45"
                    >
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-2 border-[#D7E2EA]/35 py-2 pl-6 text-lg font-light italic leading-relaxed text-[#D7E2EA]/85"
              >
                {block.text}
              </blockquote>
            );
          default:
            return (
              <p key={index} className="text-[1.02rem] leading-[1.85] sm:text-[1.08rem]">
                {renderInline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
