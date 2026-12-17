import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { ServiceHero } from "@/components/portfolio/ServiceHero";
import {
  RelatedServices,
  ServiceSection,
} from "@/components/portfolio/ServiceSection";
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

const PATH = "/web-developer-kalaburagi";

export const metadata: Metadata = buildPageMetadata({
  title: "Website Creator in Kalaburagi | Sudarshan",
  description:
    "Looking for a website creator in Kalaburagi? Sudarshan builds fast, mobile-first business, restaurant and 3D websites that rank in search.",
  path: PATH,
});

const FAQS = [
  {
    question: "Are you a website creator in Kalaburagi?",
    answer:
      "Yes. I am Sudarshan, an independent website developer and creative designer based in Kalaburagi, Karnataka. I build websites for businesses, restaurants and studios in the city and across the surrounding region, and I work with clients further afield remotely. If you are looking for a web creator near Gulbarga, or a website creator in Kalaburagi who can also handle the design and the search engine side, this is exactly what I do.",
  },
  {
    question: "What is the difference between a web creator and a website designer?",
    answer:
      "In practice I do both, and I would argue the distinction matters less than people think. A website creator builds the working site, which means the code, the layout, the responsiveness and the hosting. A website designer focuses on how it looks and how it feels to use, which means the type, the colour, the spacing and the interaction. A site that is only designed will not work, and a site that is only coded will not be pleasant to use, so I handle both together rather than splitting them into separate handoffs.",
  },
  {
    question: "Do you work with clients outside Kalaburagi?",
    answer:
      "Yes. Most work is remote, and it works well because the process runs on shared files, scheduled review calls and written feedback rather than being in the same room. That said, I am based in Kalaburagi, so local clients can meet in person when that is genuinely easier, and I work regularly with businesses across Karnataka.",
  },
  {
    question: "What does a local developer bring that a remote one does not?",
    answer:
      "Understanding of the local market. I know how customers here actually search for services, which regional languages matter for your audience, and what competitors in the area already look like online. That context shows up in the copy and the local search setup, and it is genuinely difficult to get from a template or a checklist.",
  },
  {
    question: "Can you help me rank in Google?",
    answer:
      "I can handle the technical side properly: semantic structure, page speed, structured data, internal linking, metadata, sitemaps and local business information set up consistently across the site. Ranking also depends on content, competition and links from other sites, and I will be honest with you about which parts I can influence and which I cannot.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Every site includes a handover call so you know how to make changes, and I can stay on for maintenance, content updates, monitoring and further work. Some clients prefer to manage it themselves after handover, which is fine too.",
  },
  {
    question: "What does a website cost?",
    answer:
      "It depends on scope, and I would rather give you a real range than a misleading starting price. A focused business site and a restaurant site sit at one end, and an interactive 3D build at the other. Once I understand the pages, features and content you need, I will put a fixed quote in writing with a clear breakdown, so there are no surprises halfway through.",
  },
];

export default function WebDeveloperKalaburagiPage() {
  return (
    <>
      <WebPageSchema
        name="Web Developer in Kalaburagi | Website Design & Build"
        description="Looking for a website creator or web developer in Kalaburagi? Sudarshan builds business, restaurant and 3D websites for local brands with fast, mobile-first, SEO-ready development and hands-on support."
        path="/web-developer-kalaburagi"
        type="WebPage"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Web Developer in Kalaburagi", path: "/web-developer-kalaburagi" }]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ServiceSchema
        name="Web Development in Kalaburagi"
        description="Website design and development for businesses in Kalaburagi and across Karnataka, covering business sites, restaurant sites, 3D experiences and local search visibility."
        path={PATH}
        serviceType="Website Development"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Web Developer in Kalaburagi", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Web Developer in Kalaburagi", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <ServiceHero
          eyebrow="Local service"
          title="Web developer in"
          highlighted="Kalaburagi, Karnataka"
          intro="I am Sudarshan, a creative website developer and website creator based in Kalaburagi, Karnataka. If you are searching for a website creator in Kalaburagi or a web developer near Gulbarga, I build sites for businesses, restaurants and studios across the region with a focus on the three things that decide whether a local site works: it loads fast on a phone, it looks credible enough to win trust, and it is actually findable in local search."
          meta={[
            { label: "Based in", value: "Kalaburagi, Karnataka" },
            { label: "Working with", value: "Local and remote clients" },
            { label: "Focus", value: "Speed, credibility, local SEO" },
          ]}
        >
          <ContactButton href="/#contact" label="Get a quote" />
        </ServiceHero>

        <ServiceSection
          id="local"
          eyebrow="Working locally"
          heading="What local knowledge changes about the build"
        >
          <p>
            Building a website for a business in Kalaburagi is not the same
            exercise as building one for a company in a large metro with a
            national agency. A local customer is usually on a phone, on a
            reasonable mobile connection, and deciding within a few seconds.
            They are searching for a service near them, they want to know
            whether you are a real local business, and they will phone you if
            the site makes it easy.
          </p>
          <p>
            So the priorities shift towards speed, clarity and local search
            signals. Text needs to be readable and the phone number needs to be
            reachable in one tap from the top of the page. Business details
            need to be consistent across the site, because mismatched address
            and name information across pages is one of the most common reasons
            a local site fails to show up properly in map results.
          </p>
          <p>
            I also think it matters that you can reach a person. Working
            directly with the developer means feedback goes straight to
            whoever is building, there is no account manager translating
            between you and the code, and small changes do not have to wait for
            a process cycle.
          </p>
        </ServiceSection>

        <ServiceSection
          id="services"
          eyebrow="What I build"
          heading="Three kinds of site, depending on what you need"
          tone="light"
        >
          <h3
            className="font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Business websites
          </h3>
          <p>
            Company sites for studios, agencies, professional services firms,
            manufacturers, clinics and retailers. Structured around credibility
            and enquiries, with clear service pages, real contact details and
            a fast, mobile-first build. Covered in detail on the{" "}
            <a
              href="/business-website-development"
              className="font-medium underline underline-offset-4"
            >
              business website development
            </a>{" "}
            page.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Restaurant websites
          </h3>
          <p>
            Food-led sites with clear menus, table reservations, online
            ordering and local search setup so the venue appears when someone
            nearby searches for somewhere to eat. More on the{" "}
            <a
              href="/restaurant-website-design"
              className="font-medium underline underline-offset-4"
            >
              restaurant website design
            </a>{" "}
            page.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Interactive 3D websites
          </h3>
          <p>
            WebGL scenes, product visualisers and scroll-driven animation for
            brands that want to be remembered rather than merely visited. The
            approach and the performance work behind it are covered on the{" "}
            <a
              href="/3d-web-development"
              className="font-medium underline underline-offset-4"
            >
              3D web development
            </a>{" "}
            page.
          </p>
        </ServiceSection>

        <ServiceSection
          id="process"
          eyebrow="Process"
          heading="A straightforward process, in plain language"
        >
          <ol className="flex flex-col gap-8">
            {[
              {
                step: "01",
                title: "A short conversation",
                body: "We talk about what you do, who you need to reach and what should happen when someone reaches the site. If a website is not the right answer for what you need, I will say so at this point rather than later.",
              },
              {
                step: "02",
                title: "Structure and content",
                body: "I map out the pages, agree the content for each one and produce wireframes. This is where the shape of the site is settled, and it is much cheaper to change a plan than a finished page.",
              },
              {
                step: "03",
                title: "Design and build",
                body: "The visual design is built as a real, responsive interface with custom components, then developed as a fast, production-ready site. You review it on a real phone as well as a laptop, because that is how most of your customers will see it.",
              },
              {
                step: "04",
                title: "Launch and handover",
                body: "The site goes live with all metadata, structured data, sitemap and robots configuration in place, and with analytics only if you want it. You get a walkthrough of how everything works and how to make changes.",
              },
            ].map((item) => (
              <li key={item.step} className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <span
                  className="hero-heading shrink-0 font-black leading-none"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                >
                  {item.step}
                </span>
                <div>
                  <h3
                    className="font-medium uppercase leading-tight text-[#D7E2EA]"
                    style={{ fontSize: "clamp(1.05rem, 2vw, 1.4rem)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 font-light leading-relaxed text-[#D7E2EA]/70">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </ServiceSection>

        <ServiceSection
          id="local-services"
          eyebrow="Local services"
          heading="What a website creator in Kalaburagi can do for your business"
          tone="light"
        >
          <p>
            Searching for a website creator in Kalaburagi usually means one of
            three things. You may need a site built from scratch. You may have
            a site already and want it rebuilt, redesigned or made faster. Or
            you may need someone who can maintain what you have and keep it
            current. All three are part of what I do, and the honest difference
            between them is how much of the work is new construction versus
            improvement.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Website creation from scratch
          </h3>
          <p>
            A complete build for a business that has no online presence yet.
            That covers strategy, page structure, copy direction, visual
            design, responsive development, the search engine groundwork and
            the launch itself, so you end up with a site you can actually
            maintain rather than a set of files you cannot.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Redesign and rebuild of an existing site
          </h3>
          <p>
            If you already have a website that feels dated, slow or
            confusing, it can usually be improved faster and for less than a
            full rebuild. I audit what is there, explain what is genuinely
            holding it back and rebuild the parts that matter, keeping
            whatever already works. If the underlying code is poor, I will
            tell you honestly whether patching it is worth it or a rewrite
            would serve you better.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Speed, mobile and search fixes
          </h3>
          <p>
            Often the most valuable work is the least visible. A site that
            loads in three seconds instead of nine, renders properly on a
            phone, has the correct metadata, and is actually indexed by
            Google will usually outperform a redesign. If that is all you
            need, it is also the least expensive place to start.
          </p>
          <h3
            className="pt-6 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Ongoing maintenance and updates
          </h3>
          <p>
            A website is not a finished object. It needs content updates,
            dependency updates, uptime monitoring and occasional additions.
            I offer ongoing support for clients who would rather not manage
            that themselves, and a proper handover for clients who would
            rather do it in house.
          </p>
        </ServiceSection>

        <ServiceSection
          id="local-seo"
          eyebrow="Local search"
          heading="Being findable in Kalaburagi and nearby"
        >
          <p>
            Local SEO starts long before the website is built. It starts with
            making sure your business name, address and phone number are
            written the same way everywhere they appear, whether that is the
            website, the Google Business Profile, a directory listing or a
            printed receipt. Inconsistency there is one of the biggest
            avoidable causes of a local business being invisible in map
            results.
          </p>
          <p>
            On the site itself, I make sure the address and contact details
            appear in real, readable text on a dedicated contact area, that
            each service area you serve is described properly rather than
            listed as a wall of place names, and that a location map is
            embedded accessibly. I also generate a clean XML sitemap, set up
            structured data describing the business honestly, and build
            internal links that make the site's structure obvious to a
            crawler.
          </p>
          <p>
            Being honest about the limits: technical SEO and on-page content
            are what I control. Ranking also depends on how competitive the
            search term is, whether you have reviews, and whether other
            websites in the area link to yours. I will give you an honest
            picture of the effort involved rather than promising a position
            that no one can guarantee.
          </p>
        </ServiceSection>

        <FaqSection entries={FAQS} />

        <RelatedServices
          links={[
            {
              href: "/business-website-development",
              title: "Business Website Development",
              description:
                "Company sites for studios, agencies and professional services, focused on credibility and conversions.",
            },
            {
              href: "/restaurant-website-design",
              title: "Restaurant Website Design",
              description:
                "Menus, reservations and ordering experiences built for mobile and tuned for local search.",
            },
            {
              href: "/3d-web-development",
              title: "3D Web Development",
              description:
                "Interactive WebGL scenes and scroll-driven animation that still load fast and stay indexable.",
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
          title="Let's talk about your website"
          body="Tell me about your business and what you want the site to do for you. If you are in or around Kalaburagi we can meet in person, and either way you will get a clear plan, a fixed quote and a timeline."
          primaryLabel="Get a quote"
          secondaryLinks={[
            { label: "Business websites", href: "/business-website-development" },
            { label: "Restaurant sites", href: "/restaurant-website-design" },
          ]}
        />
      </main>

      <FaqSchema entries={FAQS} />

      <SiteFooter />
    </>
  );
}
