/**
 * The canonical origin of the site.
 *
 * The platform sets SITE_URL to the live address on every deploy, so the
 * deployed app always points its canonical URLs, sitemap and Open Graph tags
 * at itself. The fallback below is the public address used when the variable
 * is absent, such as local development.
 */
export const SITE_URL = (
  process.env.SITE_URL || "https://sudarshanweb.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Sudarshan Portfolio";

export const OWNER = {
  name: "Sudarshan",
  role: "Creative Website Developer",
  email: "sudarshan.sr23@gmail.com",
  description:
    "Creative website developer building business websites, premium UI/UX, interactive 3D websites and animated digital experiences.",
} as const;

export const PRIMARY_KEYWORDS = [
  "creative website developer",
  "business website development",
  "restaurant website design",
  "3D web development",
  "UI/UX design",
  "website creator",
  "web animation and interactive experiences",
] as const;

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly";
};

/**
 * Every genuine public route on the site. Used by the sitemap, the footer,
 * the service directory and the internal linking between pages.
 */
export const ROUTES: RouteMeta[] = [
  {
    path: "/",
    title: "Website Creator | Business, Restaurant & 3D Websites",
    description:
      "Creative website developer building business websites, restaurant websites and interactive 3D experiences that load fast and rank well in Google.",
    priority: 1,
    changeFrequency: "monthly",
  },
  {
    path: "/business-website-development",
    title: "Business Website Development Services | Sudarshan",
    description:
      "Custom business website development: clear structure, premium UI/UX, fast performance and search-engine friendly builds that turn visitors into enquiries.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/restaurant-website-design",
    title: "Restaurant Website Design | Menus & Reservations",
    description:
      "Restaurant website design with photo-led menus, table reservations, online ordering and local SEO built to fill tables and drive walk-ins.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/3d-web-development",
    title: "3D Web Development | Interactive Web Experiences",
    description:
      "3D web development with WebGL scenes, product visualisers, scroll-driven animation and interactive storytelling that performs.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/contact",
    title: "Contact | Website Creator Sudarshan",
    description:
      "Start a project with Sudarshan, a creative website developer building business, restaurant and 3D websites. Send your brief and get a clear plan back.",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  {
    path: "/web-developer-kalaburagi",
    title: "Website Creator in Kalaburagi | Sudarshan",
    description:
      "Looking for a web developer in Kalaburagi? Sudarshan builds fast, mobile-first business, restaurant and 3D websites that are structured to rank.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Business Sites", href: "/business-website-development" },
  { label: "Restaurant Sites", href: "/restaurant-website-design" },
  { label: "3D Web", href: "/3d-web-development" },
  { label: "Local SEO", href: "/web-developer-kalaburagi" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICE_DIRECTORY = [
  {
    href: "/business-website-development",
    label: "Business Website Development",
    blurb:
      "Corporate sites, studios and service businesses built to look credible and convert.",
  },
  {
    href: "/restaurant-website-design",
    label: "Restaurant Website Design",
    blurb:
      "Menus, reservations and ordering experiences built around how people actually dine.",
  },
  {
    href: "/3d-web-development",
    label: "3D Web Development",
    blurb:
      "WebGL scenes, product visualisers and scroll-driven interactive experiences.",
  },
  {
    href: "/web-developer-kalaburagi",
    label: "Local SEO & Web Development",
    blurb:
      "Local search visibility, fast hosting and hands-on collaboration for growing brands.",
  },
] as const;

export const PAGE_URL = (path: string) =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;
