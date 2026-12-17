import { createOgImage } from "@/lib/og";

export const alt = "Restaurant website design by Sudarshan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return createOgImage({
    eyebrow: "Service",
    title: "Restaurant Website Design",
    subtitle: "Photo-led menus, table reservations, online ordering and local SEO.",
  });
}
