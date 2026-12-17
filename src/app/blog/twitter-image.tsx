import { createOgImage } from "@/lib/og";

export const alt = "Web design insights by Sudarshan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Insights",
    title: "Notes On Building Websites",
    subtitle: "Guides on website creation, page speed, local SEO and 3D on the web.",
  });
}
