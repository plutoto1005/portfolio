import type { Metadata } from "next";
import { OWNER, PAGE_URL, SITE_NAME, SITE_URL } from "@/lib/site";

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

/**
 * Builds a consistent metadata object for a route: unique title, unique
 * description, canonical URL, Open Graph and Twitter card tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = "/og-image.png",
  imageAlt = "Sudarshan - Creative Website Developer",
  type = "website",
}: BuildMetadataArgs): Metadata {
  const url = PAGE_URL(path);
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export { OWNER, PAGE_URL, SITE_NAME, SITE_URL };
