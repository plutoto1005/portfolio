import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Shared Open Graph card renderer. Every route gets its own 1200x630 social
 * image with the page title, which lifts click-through rate from shared links.
 */
export function createOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0C0C",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(187,204,215,0.18), rgba(12,12,12,0) 55%)",
          padding: "72px 80px",
          color: "#D7E2EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "rgba(215,226,234,0.55)",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.08,
              textTransform: "uppercase",
              color: "#D7E2EA",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(215,226,234,0.18)",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            Sudarshan
          </div>
          <div
            style={{
              fontSize: 28,
              color: "rgba(215,226,234,0.65)",
              maxWidth: 620,
              textAlign: "right",
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
