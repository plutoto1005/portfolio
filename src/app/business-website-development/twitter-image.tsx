import { createOgImage } from "@/lib/og";

export const alt = "Business website development by Sudarshan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Service",
    title: "Business Website Development",
    subtitle: "Clear structure, premium UI/UX, fast performance and SEO-ready builds.",
  });
}
