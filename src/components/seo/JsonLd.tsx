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
    description: `Portfolio of ${OWNER.name}, ${OWNER.role.toLowerCase()} building business, restaurant and interactive 3D websites.`,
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
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    serviceType: [
      "Business Website Development",
      "Restaurant Website Design",
      "UI/UX Design",
      "3D Web Development",
      "Web Animation",
      "Technical SEO",
    ],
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
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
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

/**
 * Blog schema for the insights index.
 */
export function BlogSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string; datePublished: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${PAGE_URL(path)}#blog`,
    url: PAGE_URL(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
    blogPost: items.map((item) => ({
      "@type": "BlogPosting",
      headline: item.name,
      url: PAGE_URL(item.path),
      datePublished: item.datePublished,
      author: { "@id": PERSON_ID },
    })),
  };

  return <JsonLd data={schema} />;
}

/**
 * BlogPosting schema for a single article. Includes the real publication
 * date and the author entity, but no review or rating data.
 */
export function BlogPostingSchema({
  title,
  description,
  path,
  datePublished,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  keywords: string[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${PAGE_URL(path)}#article`,
    url: PAGE_URL(path),
    headline: title,
    name: title,
    description,
    datePublished,
    dateModified: datePublished,
    inLanguage: "en-IN",
    keywords: keywords.join(", "),
    isPartOf: { "@id": `${PAGE_URL("/blog")}#blog` },
    mainEntityOfPage: { "@id": `${PAGE_URL(path)}#webpage` },
    author: { "@id": PERSON_ID },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.jpg` },
    },
  };

  return <JsonLd data={schema} />;
}

/**
 * ContactPage schema for the dedicated contact route.
 */
export function ContactPageSchema({
  path,
  email,
  name,
}: {
  path: string;
  email: string;
  name: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${PAGE_URL(path)}#contactpage`,
    url: PAGE_URL(path),
    name: `Contact ${name}`,
    description:
      "Contact page for enquiries about business websites, restaurant websites and 3D web development.",
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };

  return <JsonLd data={schema} />;
}
