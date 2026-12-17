import { OWNER, PAGE_URL, SITE_NAME, SITE_URL } from "@/lib/site";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Person schema for the site owner. Only factual, verifiable attributes are
 * included - no ratings, reviews or invented credentials.
 */
export function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: OWNER.name,
    jobTitle: OWNER.role,
    description: OWNER.description,
    email: `mailto:${OWNER.email}`,
    url: SITE_URL,
    image: `${SITE_URL}/avatar-512.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kalaburagi",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Business website development",
      "Restaurant website design",
      "UI/UX design",
      "3D web development",
      "WebGL and interactive experiences",
      "Web animation",
      "Technical SEO",
      "Web performance optimisation",
      "Website creation",
      "Website redesign",
      "Website maintenance",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Creative Website Developer",
      occupationLocation: {
        "@type": "City",
        name: "Kalaburagi",
      },
      skills: [
        "Website creation",
        "Website redesign",
        "UI/UX design",
        "3D web development",
        "Technical SEO",
      ],
    },
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return <JsonLd data={schema} />;
}

/**
 * WebPage schema for the individual routes. Gives each page an explicit
 * primary entity and its breadcrumb trail.
 */
export function WebPageSchema({
  name,
  description,
  path,
  breadcrumbs,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; path: string }[];
  type?: "WebPage" | "CollectionPage";
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${PAGE_URL(path)}#webpage`,
    url: PAGE_URL(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    inLanguage: "en-IN",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: PAGE_URL(item.path),
      })),
    },
  };

  return <JsonLd data={schema} />;
}

/**
 * WebSite schema describing the site itself, with the search action pointed at
 * the site search endpoint only if one exists - it does not, so no potential
 * action is declared.
 */
export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: `Portfolio of ${OWNER.name}, ${OWNER.role.toLowerCase()} based in ${OWNER.location}.`,
    inLanguage: "en-IN",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };

  return <JsonLd data={schema} />;
}

/**
 * ProfessionalService schema for local discovery. No aggregate ratings or
 * review counts are declared because none exist.
 */
export function ProfessionalServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: `${OWNER.name} - ${OWNER.role}`,
    description: OWNER.description,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/icon.jpg`,
    email: `mailto:${OWNER.email}`,
    founder: { "@id": PERSON_ID },
    founderCrawlable: true,
    areaServed: [
      { "@type": "City", name: "Kalaburagi" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
    serviceType: [
      "Business Website Development",
      "Restaurant Website Design",
      "UI/UX Design",
      "3D Web Development",
      "Web Animation",
      "Technical SEO",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kalaburagi",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    availableLanguage: ["en", "kn", "hi"],
  };

  return <JsonLd data={schema} />;
}

type BreadcrumbItem = { name: string; path: string };

/**
 * BreadcrumbList schema matching the visible breadcrumb trail rendered on
 * the page.
 */
export function BreadcrumbSchema({
  items,
}: {
  items: BreadcrumbItem[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: PAGE_URL(item.path),
    })),
  };

  return <JsonLd data={schema} />;
}

/**
 * Service schema describing one service offering. Deliberately omits
 * aggregateRating and review, since no genuine review data exists.
 */
export function ServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: PAGE_URL(path),
    provider: { "@id": `${SITE_URL}/#service` },
    areaServed: [
      { "@type": "City", name: "Kalaburagi" },
      { "@type": "Country", name: "India" },
    ],
    availableLanguage: ["en"],
  };

  return <JsonLd data={schema} />;
}

type FaqEntry = { question: string; answer: string };

/**
 * FAQPage schema for genuinely answered questions visible on the page.
 */
export function FaqSchema({ entries }: { entries: FaqEntry[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };

  return <JsonLd data={schema} />;
}

/**
 * ItemList schema used on the homepage service directory.
 */
export function ItemListSchema({
  items,
  name,
}: {
  items: { name: string; path: string }[];
  name: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: PAGE_URL(item.path),
    })),
  };

  return <JsonLd data={schema} />;
}

export type { FaqEntry, BreadcrumbItem };
