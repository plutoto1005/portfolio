import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { ServiceHero } from "@/components/portfolio/ServiceHero";
import { ServiceSection } from "@/components/portfolio/ServiceSection";
import { RelatedServices } from "@/components/portfolio/ServiceSection";
import { CtaBand, FaqSection } from "@/components/portfolio/CtaBand";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import {
  BreadcrumbSchema,
  FaqSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  ServiceSchema,
  WebPageSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { ContactButton } from "@/components/portfolio/ContactButton";

const PATH = "/business-website-development";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Website Development | Sudarshan",
  description:
    "Business website development with clear structure, premium UI/UX, fast Core Web Vitals and search-friendly builds that turn visitors into enquiries.",
  path: PATH,
});

const FAQS = [
  {
    question: "How long does a business website take?",
    answer:
      "A focused five to eight page business website usually takes around two to three weeks from the point where content and brand assets are ready. Larger sites with a CMS, booking systems or an integrated CRM take longer, and I will give you a clear stage-by-stage timeline before starting.",
  },
  {
    question: "Will my website be editable after launch?",
    answer:
      "It depends on the project. A small marketing site can be delivered as a fast, self-contained build. If you expect to publish news, team profiles or products regularly, I will build in a headless CMS so you can update content without touching code.",
  },
  {
    question: "Is the website mobile friendly?",
    answer:
      "Every site I build is mobile first. Layouts are designed for a phone screen and then scaled up, so you get a dedicated mobile experience rather than a squeezed-down desktop layout. Tap targets, spacing and typography are all tuned for touch.",
  },
  {
    question: "Do you handle SEO on business websites?",
    answer:
      "Yes. Technical SEO is included as standard: clean semantic markup, unique metadata per page, canonical URLs, structured data, XML sitemap, fast loading and sensible image handling. Ongoing content and off-site SEO work is separate and can be discussed later.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your logo, brand colours if you have them, any copy you already use, images of your work or premises, and a short description of what you want visitors to do. If you do not have copy ready, I can structure the page around your business and you can fill in the wording afterwards.",
  },
];

export default function BusinessWebsiteDevelopmentPage() {
  return (
    <>
      <WebPageSchema
        name="Business Website Development Services"
        description="Custom business website development: clear information architecture, premium UI/UX, fast Core Web Vitals and search-friendly builds that turn visitors into enquiries."
        path="/business-website-development"
        type="WebPage"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Business Website Development", path: "/business-website-development" }]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ServiceSchema
        name="Business Website Development"
        description="Custom business website design and development with premium UI/UX, fast performance and search-friendly structure."
        path={PATH}
        serviceType="Business Website Development"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Business Website Development", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Business Website Development", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <ServiceHero
          eyebrow="Service"
          title="Business website"
          highlighted="development"
          intro="A business website has one job: make a visitor believe you are credible and give them a clear next step. As an independent website creator, I design and build business sites around that goal, with sharp copy hierarchy, premium interface work and performance tuned so the page stays fast on a mid-range phone."
          meta={[
            { label: "Typical scope", value: "5 to 12 pages" },
            { label: "Typical timeline", value: "2 to 4 weeks" },
            { label: "Built with", value: "Next.js and Tailwind" },
          ]}
        >
          <ContactButton href="/#contact" label="Discuss your business site" />
        </ServiceHero>

        <ServiceSection
          id="process"
          eyebrow="What you get"
          heading="A business site that sells without shouting"
        >
          <p>
            Most business websites fail for predictable reasons: the home page
            tries to say everything at once, the navigation buries the contact
            details, and half the visitors leave on a phone before the page has
            finished loading. I start from the opposite position. I define who
            the site is for, what they need to know within the first few
            seconds, and what single action you want them to take. Everything
            after that is supporting content.
          </p>
          <p>
            The finished site is built as a fast, structured Next.js project
            rather than a page builder template. That means clean semantic
            HTML, unique metadata on every route, a real XML sitemap and no
            leftover layout shift when fonts and images load. It also means the
            site is yours to keep and extend, not locked into a monthly
            builder subscription.
          </p>
        </ServiceSection>

        <ServiceSection
          id="design"
          eyebrow="Design"
          heading="Interface work that makes a small company look established"
          tone="light"
        >
          <p>
            Premium UI and UX on a business site is not about decoration. It is
            about hierarchy, spacing and restraint. A visitor should be able to
            tell within a few seconds what you do, who you have worked with and
            how to reach you. I build custom type scales, colour systems,
            buttons, forms and section layouts around your brand, then wire in
            motion as a layer on top: scroll reveals, hover states and page
            transitions that feel deliberate rather than busy.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            What the design stage covers
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#0C0C0C]/40">
            <li>
              A wireframe of every page before any visual work begins, so the
              structure is agreed before it is dressed up.
            </li>
            <li>
              A type and colour system drawn from your existing brand assets, so
              the site feels like your business and not a template.
            </li>
            <li>
              Purpose-built components for services, team, testimonials, pricing
              and contact, rather than generic blocks that all look the same.
            </li>
            <li>
              Responsive behaviour designed at every breakpoint, from a small
              phone through to a large desktop display.
            </li>
            <li>
              Accessible interaction states: visible focus, sensible contrast
              ratios and forms that work with a keyboard.
            </li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="performance"
          eyebrow="Performance and SEO"
          heading="Built to load fast and rank well"
        >
          <p>
            Speed and search visibility are not an add-on applied at the end.
            They are determined by how the site is built. I ship optimised
            images in modern formats with correct dimensions so nothing
            reflows on load, keep the JavaScript payload lean, and reserve
            space for every element that could otherwise shift the page. The
            result is a site that scores well on Core Web Vitals instead of
            merely feeling fast on a good connection.
          </p>
          <p>
            On the search side, every page gets its own title and meta
            description, a canonical URL, Open Graph tags for social sharing
            and structured data that describes the business and the service
            honestly. There is no review markup and no invented ratings,
            because fabricated schema is exactly the kind of thing that gets a
            site flagged. The sitemap and robots file are generated
            automatically, so new pages are discoverable as soon as they are
            published.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#D7E2EA]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Technical checklist included as standard
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#D7E2EA]/40">
            <li>Mobile first responsive layout across all pages</li>
            <li>Unique title, meta description and canonical URL per route</li>
            <li>Open Graph and Twitter card metadata for link previews</li>
            <li>
              Person, WebSite, Service and Breadcrumb structured data where
              relevant
            </li>
            <li>Automatic XML sitemap and robots.txt</li>
            <li>Optimised WebP images with descriptive alt text</li>
            <li>Semantic heading hierarchy and ARIA labelling</li>
            <li>Reduced-motion support for visitors who prefer it</li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="industries"
          eyebrow="Who I work with"
          heading="Businesses that need to look bigger than they are"
          tone="light"
        >
          <p>
            The process suits businesses where a website is doing real work:
            studios and agencies pitching to new clients, professional
            services firms turning a referral network into inbound enquiries,
            manufacturers and suppliers building a credible catalogue online,
            clinics and practices that need a clear way to book, and retailers
            who want their range browsable without a phone call.
          </p>
          <p>
            If you are a restaurant, cafe or hospitality brand, the priorities
            are different enough that I have a dedicated{" "}
            <a
              href="/restaurant-website-design"
              className="font-medium underline underline-offset-4"
            >
              restaurant website design
            </a>{" "}
            approach built around menus, reservations and local search. And if
            you want your product to be shown in three dimensions rather than
            in flat photographs, that is a{" "}
            <a
              href="/3d-web-development"
              className="font-medium underline underline-offset-4"
            >
              3D web development
            </a>{" "}
            build.
          </p>
        </ServiceSection>

        <FaqSection entries={FAQS} />

        <RelatedServices
          links={[
            {
              href: "/restaurant-website-design",
              title: "Restaurant Website Design",
              description:
                "Photo-led menus, table reservations, online ordering and local SEO built around how people actually choose a place to eat.",
            },
            {
              href: "/3d-web-development",
              title: "3D Web Development",
              description:
                "WebGL scenes, product visualisers and scroll-driven stories for brands that want more than a static page.",
            },
            {
              href: "/web-developer-kalaburagi",
              title: "Local SEO & Web Development",
              description:
                "Working with local brands on hosting support, search visibility and hands-on collaboration.",
            },
                      {
              href: "/blog",
              title: "Insights & Guides",
              description:
                "Practical guides on hiring a website creator, page speed, local SEO and building 3D experiences that stay fast.",
            },
]}
        />

        <CtaBand
          title="Ready to build your business website?"
          body="Tell me what your business does, who you need to reach and what you want visitors to do next. I will come back with a clear structure, timeline and plan for the build."
          primaryLabel="Start your business site"
          secondaryLinks={[
            { label: "Restaurant websites", href: "/restaurant-website-design" },
            { label: "3D websites", href: "/3d-web-development" },
          ]}
        />
      </main>

      <FaqSchema entries={FAQS} />

      <SiteFooter />
    </>
  );
}
