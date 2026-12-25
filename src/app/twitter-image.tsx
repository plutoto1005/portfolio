import { createBrandOgImage } from "@/lib/og";

export const alt = "Sudarshan - Creative Website Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpengraphImage() {
  return createBrandOgImage();
}
