import { createOgImage } from "@/lib/og";

export const alt = "3D web development by Sudarshan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Service",
    title: "3D Web Development",
    subtitle: "WebGL scenes, product visualisers and scroll-driven interactive stories.",
  });
}
