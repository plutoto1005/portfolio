import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_URL } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * The avatar is inlined as a data URI so the card never depends on a network
 * fetch while rendering, with a hosted fallback.
 */
let avatarSource: string | null = null;

async function getAvatarSource() {
  if (avatarSource) return avatarSource;

  try {
    const file = await readFile(
      path.join(process.cwd(), "public", "avatar-512.png"),
    );
    avatarSource = `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    avatarSource = `${SITE_URL}/avatar-512.png`;
  }

  return avatarSource;
}

const BRAND_GRADIENT =
  "linear-gradient(115deg, #1A0033 0%, #3B0A52 32%, #5C0A6B 58%, #2A0438 82%, #120022 100%)";

/**
 * Brand card. This is the card people see when the homepage link is shared in
 * WhatsApp, LinkedIn, Slack or Google results: a purple gradient panel with
 * the wordmark, the role, a quality strip and the avatar.
 */
export async function createBrandOgImage() {
  const avatar = await getAvatarSource();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#12002A",
          backgroundImage: BRAND_GRADIENT,
          padding: "64px 80px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: 116,
              fontWeight: 900,
              letterSpacing: -2,
              lineHeight: 1,
              color: "#C9CCD4",
              textTransform: "uppercase",
            }}
          >
            SUDARSHAN
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "#FFFFFF",
            }}
          >
            Creative Website Developer
          </div>

          <div
            style={{
              marginTop: 14,
              fontSize: 26,
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            Modern · Premium · Interactive · Fast
          </div>

          <div
            style={{
              marginTop: 26,
              width: 340,
              height: 8,
              borderRadius: 999,
              backgroundImage:
                "linear-gradient(90deg, #7A2B8A 0%, #E0632A 60%, #F2A33C 100%)",
            }}
          />

          <div
            style={{
              marginTop: 32,
              fontSize: 24,
              fontWeight: 500,
              color: "rgba(255,255,255,0.75)",
            }}
          >
            {SITE_URL.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 280,
            height: 280,
            borderRadius: 9999,
            overflow: "hidden",
            border: "6px solid rgba(255,255,255,0.9)",
            flexShrink: 0,
          }}
        >
          <img
            src={avatar}
            width={280}
            height={280}
            alt=""
            style={{ width: 280, height: 280, objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/**
 * Page card. Used by the service, blog and contact routes so each page gets a
 * 1200x630 social image of its own, which lifts click-through rate from
 * shared links.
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
