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

const PATH = "/3d-web-development";

export const metadata: Metadata = buildPageMetadata({
  title: "3D Web Development | Interactive Experiences",
  description:
    "3D web development with WebGL scenes, product visualisers, scroll-driven animation and interactive storytelling that performs.",
  path: PATH,
});

const FAQS = [
  {
    question: "Does a 3D website load slowly and hurt my SEO?",
    answer:
      "Not if it is built properly. The usual cause of a slow 3D site is loading a heavy model and its textures before anything else renders. I use progressive loading, compressed geometry and textures, and I render the essential content and layout first so the page is readable while the scene is still arriving. The text, headings and links are real HTML, which means crawlers index them normally.",
  },
  {
    question: "Will it work on phones and low-powered devices?",
    answer:
      "Yes, with a deliberate fallback. I detect the device's graphics capability and render an appropriate version, a lighter scene, a still image or a simplified interaction. I also cap the frame rate and reduce quality on mobile so the experience stays smooth rather than becoming the reason someone leaves.",
  },
  {
    question: "Do I need to prepare 3D models or images?",
    answer:
      "Not necessarily. If you have an existing product model, I can optimise it for the web by decimating the geometry and compressing the textures. If you only have photographs, that is often enough, because a good lighting and material treatment on a flat image reads as convincing depth. I will tell you honestly what will and will not work for your particular assets.",
  },
  {
    question: "Is 3D worth it for a small business?",
    answer:
      "It depends on what the 3D is doing. Adding a decorative spinning object to a brochure site is rarely worth the complexity. Using it to show a product from every angle, to explain how something works, or to make a brand genuinely memorable usually is. I will tell you plainly if a lighter approach would serve you better.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Three.js for the 3D rendering, React Three Fiber where the scene needs to interact with React state, GSAP and ScrollTrigger for scroll-driven choreography, and Framer Motion for interface animation. All of it is delivered as a standard Next.js application, so the site remains fast, indexable and maintainable.",
  },
];

export default function ThreeDWebDevelopmentPage() {
  return (
    <>
      <WebPageSchema
        name="3D Web Development & Interactive Experiences"
        description="3D web development with WebGL scenes, product visualisers, scroll-driven animation and interactive storytelling that gives your brand a memorable, high-performance digital presence."
        path="/3d-web-development"
        type="WebPage"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "3D Web Development", path: "/3d-web-development" }]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ServiceSchema
        name="3D Web Development"
        description="Interactive 3D websites, WebGL product visualisers and scroll-driven web animation built for performance and search visibility."
        path={PATH}
        serviceType="3D Web Development"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "3D Web Development", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "3D Web Development", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <ServiceHero
          eyebrow="Service"
          title="3D web development"
          highlighted="and interactive experiences"
          intro="Most websites are read. A good 3D website is explored. As a web creator, I build interactive 3D scenes, product visualisers and scroll-driven experiences that give a brand something to remember, while keeping the page genuinely fast, accessible and fully indexable by search engines."
          meta={[
            { label: "Core tech", value: "Three.js and WebGL" },
            { label: "Motion", value: "GSAP and ScrollTrigger" },
            { label: "Fallbacks", value: "Mobile and low-power aware" },
          ]}
        >
          <ContactButton href="/#contact" label="Discuss a 3D build" />
        </ServiceHero>

        <ServiceSection
          id="capabilities"
          eyebrow="Capabilities"
          heading="What a 3D build can actually do"
        >
          <p>
            The useful question is never whether three dimensions look good. It
            is whether depth communicates something that flat images cannot.
            A product can be rotated and opened to show what is inside. A
            process can be shown as a sequence rather than a paragraph. A
            building can be presented at any time of day. When the 3D is doing
            real work, the visitor understands the offer faster than any
            layout of text and pictures.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#D7E2EA]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Typical projects
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#D7E2EA]/40">
            <li>
              <strong className="font-medium">Product visualisers</strong> that
              let a customer rotate, zoom and configure a product before
              enquiring.
            </li>
            <li>
              <strong className="font-medium">Interactive showrooms</strong>{ " "}
              where a collection is browsed in a rendered space rather than a
              flat grid.
            </li>
            <li>
              <strong className="font-medium">Scroll-driven storytelling</strong>{" "}
              where the camera moves through a scene as the visitor scrolls
              through the narrative.
            </li>
            <li>
              <strong className="font-medium">3D hero sections</strong> with
              responsive lighting, depth of field and subtle parallax that give
              a site an immediate sense of craft.
            </li>
            <li>
              <strong className="font-medium">Data-driven scenes</strong> that
              visualise real information as an explorable object rather than a
              static chart.
            </li>
            <li>
              <strong className="font-medium">Configurators</strong> for
              furniture, lighting or interiors, where choices update the scene
              live.
            </li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="animation"
          eyebrow="Animation"
          heading="Motion with a job to do"
          tone="light"
        >
          <p>
            Animation is not decoration and it is not a timer. Every movement
            on the site should either direct attention, explain a change or
            make an interaction feel physical. I choreograph scroll sequences
            with GSAP so the camera, the copy and the scene move together as
            one continuous piece, and I use Framer Motion for interface-level
            interaction so a menu, a filter and a form all respond in the same
            visual language.
          </p>
          <p>
            Critically, all of this respects the visitor's preferences. The
            system detects reduced motion and scales the choreography down to
            something calm rather than removing the experience entirely, and
            keyboard users can reach every interactive element without needing
            to drag a scene around. An impressive experience that excludes
            people is not a good experience.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            How the scene is kept fast
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#0C0C0C]/40">
            <li>
              Geometry is decimated and textures compressed before they reach
              the browser, keeping the download small.
            </li>
            <li>
              Models load progressively, so the site is usable while the scene
              is still arriving.
            </li>
            <li>
              Textures are resized to what the screen actually needs, not to
              the source file size.
            </li>
            <li>
              Rendering is paused when the scene is off screen, so a background
              tab is not burning battery.
            </li>
            <li>
              Pixel ratio is capped and the frame rate is limited, which makes
              a large difference on a mid-range phone.
            </li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="seo"
          eyebrow="Search and accessibility"
          heading="Interactive, and still readable by everyone"
        >
          <p>
            A common worry is that a canvas-heavy page is invisible to search
            engines. It is, if the site is built that way. In every 3D build I
            keep the content in real semantic HTML: the heading hierarchy, the
            explanatory copy, the service descriptions and the links all exist
            as normal text that crawlers and screen readers can reach. The 3D
            scene is an enhancement layered on top of that content, never a
            replacement for it.
          </p>
          <p>
            The same principle applies to performance. Each page ships its
            critical content and layout first, then loads the scene in the
            background, which protects Core Web Vitals and keeps the site
            usable on a slow connection. I also provide static fallbacks for
            devices that cannot run WebGL at all, so nobody hits a blank
            screen.
          </p>
        </ServiceSection>

        <FaqSection entries={FAQS} />

        <RelatedServices
          links={[
            {
              href: "/business-website-development",
              title: "Business Website Development",
              description:
                "Company sites with premium UI/UX and search-friendly structure, built to convert visitors into enquiries.",
            },
            {
              href: "/restaurant-website-design",
              title: "Restaurant Website Design",
              description:
                "Menus, reservations and ordering experiences built around how people actually choose somewhere to eat.",
            },
            {
              href: "/web-developer-kalaburagi",
              title: "Local SEO & Web Development",
              description:
                "Local collaboration, hosting and ongoing support for businesses and studios.",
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
          title="Let's make the site worth remembering"
          body="Tell me what you sell and what you want the visitor to do. I will be straight with you about whether 3D is the right tool, what it will cost in build time, and how to keep it fast."
          primaryLabel="Start a 3D project"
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
