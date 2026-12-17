import type { Metadata } from "next";
import { OWNER, PAGE_URL, SITE_NAME, SITE_URL } from "@/lib/site";

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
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
  type = "website",
}: BuildMetadataArgs): Metadata {
  const url = PAGE_URL(path);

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
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
