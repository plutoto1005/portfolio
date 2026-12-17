import { createOgImage } from "@/lib/og";

export const alt = "Website creator in Kalaburagi - Sudarshan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Local Web Development",
    title: "Website Creator in Kalaburagi",
    subtitle: "Fast, mobile-first websites for local businesses, restaurants and brands.",
  });
}
