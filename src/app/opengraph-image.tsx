import { createOgImage } from "@/lib/og";

export const alt = "Sudarshan - Creative Website Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Creative Website Developer",
    title: "Business, Restaurant & 3D Websites",
    subtitle: "Website creator building fast, search-ready digital experiences.",
  });
}
