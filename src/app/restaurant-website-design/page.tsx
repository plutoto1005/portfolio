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

const PATH = "/restaurant-website-design";

export const metadata: Metadata = buildPageMetadata({
  title: "Restaurant Website Design | Menus & Reservations",
  description:
    "Restaurant website design: photo-led menus, table reservations, online ordering, Google-friendly local SEO and a mobile experience built to fill tables.",
  path: PATH,
});

const FAQS = [
  {
    question: "Can customers book a table directly from the website?",
    answer:
      "Yes. I integrate a reservation flow that works on a phone without friction, whether that means a booking form, a WhatsApp handoff or a link into your existing reservation provider. Guests should be able to reserve in under a minute, and the whole flow is tested on mobile before launch.",
  },
  {
    question: "How do you handle the menu?",
    answer:
      "Menus are structured as separate pages by category, such as starters, mains and drinks, with prices, descriptions and clear dietary labelling. The menu loads fast, stays readable on a small screen and can be printed. If your menu changes often, I can set up a simple editable menu system so you do not need a developer for every price change.",
  },
  {
    question: "Will my restaurant show up in Google and local searches?",
    answer:
      "The site is built with local SEO in mind: consistent business details, a properly structured address and contact section, dish and amenity text that search engines can read, and a connection to your Google Business Profile. That combination is what makes a restaurant appear in the map pack and in searches like restaurants near me.",
  },
  {
    question: "Do you handle photos?",
    answer:
      "I can work with the photos you have and optimise them properly for fast loading, since badly compressed food photography is the most common reason a restaurant site feels slow. If you need new photography, I will be clear about what to shoot and can point you to what works, but the shoot itself is outside my scope.",
  },
  {
    question: "Can the site include online ordering?",
    answer:
      "Yes, though I would always pair an ordering button with a clear call to action for direct orders, because a forced marketplace middleman adds friction and fees. I can integrate your existing ordering provider or build a simple direct ordering flow for a focused menu.",
  },
];

export default function RestaurantWebsiteDesignPage() {
  return (
    <>
      <WebPageSchema
        name="Restaurant Website Design | Menus, Reservations & Ordering"
        description="Restaurant website design: photo-led menus, table reservations, online ordering, Google-friendly local SEO and a mobile experience built to fill tables."
        path="/restaurant-website-design"
        type="WebPage"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Restaurant Website Design", path: "/restaurant-website-design" }]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ServiceSchema
        name="Restaurant Website Design"
        description="Restaurant websites with photo-led menus, table reservations, online ordering and local SEO built to drive bookings and walk-ins."
        path={PATH}
        serviceType="Restaurant Website Design"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Restaurant Website Design", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Restaurant Website Design", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <ServiceHero
          eyebrow="Service"
          title="Restaurant website"
          highlighted="design"
          intro="A restaurant website has a narrow job: make someone hungry, answer the practical questions, and get them to book or order. I work as a website creator for restaurants, building sites that lead with food, work on a phone in one hand, and are structured so your venue appears when people nearby are searching for somewhere to eat tonight."
          meta={[
            { label: "Key features", value: "Menu, bookings, orders" },
            { label: "Typical timeline", value: "2 to 3 weeks" },
            { label: "Local search", value: "Google and map ready" },
          ]}
        >
          <ContactButton href="/#contact" label="Plan your restaurant site" />
        </ServiceHero>

        <ServiceSection
          id="pages"
          eyebrow="Page structure"
          heading="Pages built around the diner journey"
        >
          <p>
            The order in which a restaurant page is read matters more than the
            amount of content on it. Someone arriving from a Google search on a
            phone wants to know three things in the first few seconds: what
            this place serves, where it is, and how to get a table. So the home
            page leads with the food and the primary call to action, the menu
            is one click away rather than buried in a dropdown, and practical
            details such as hours, address, phone and directions sit above the
            fold.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#D7E2EA]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            The pages I typically build
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#D7E2EA]/40">
            <li>
              <strong className="font-medium">Home</strong> with a hero image
              of the signature dish, a short introduction and two clear
              actions: reserve a table and view the menu.
            </li>
            <li>
              <strong className="font-medium">Menu</strong> split into
              categories, with prices, short descriptions and dietary
              labelling, plus a downloadable printable version.
            </li>
            <li>
              <strong className="font-medium">Reservations</strong> with date,
              time, party size and a clear confirmation, or a smooth handoff
              to your existing booking platform.
            </li>
            <li>
              <strong className="font-medium">Our story</strong> covering the
              people behind the kitchen, the sourcing and the reason the
              restaurant exists.
            </li>
            <li>
              <strong className="font-medium">Private events and orders</strong>
              for large groups, set menus and takeaway or delivery.
            </li>
            <li>
              <strong className="font-medium">Visit us</strong> with the
              address, a map, opening hours split by day, phone number and
              parking or transport information.
            </li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="design"
          eyebrow="Design approach"
          heading="Food first, in every layout decision"
          tone="light"
        >
          <p>
            Restaurant design lives or dies on the photography, so the layout is
            built to give images room. Full-bleed food shots on the home page,
            an evenly paced grid on the menu, generous spacing between items
            so the page does not feel like a price list, and typography that
            stays legible when the screen is small and the table is busy.
          </p>
          <p>
            Colour is pulled from the venue itself, whether that is the warm
            timber of the dining room, the green of the branding or the colour
            of the signature dish. I keep the interface quiet so the food stays
            the loudest thing on the page, and I add just enough motion, a slow
            image reveal, a considered hover on the menu cards, to make the
            site feel alive without making anyone wait for it.
          </p>
          <h3
            className="pt-4 font-medium uppercase leading-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
          >
            Details that matter in a hospitality venue
          </h3>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#0C0C0C]/40">
            <li>
              Tap targets sized for a thumb, since most reservations are made
              on a phone at a table or on the way.
            </li>
            <li>
              A sticky call to action for booking, so the action is always one
              tap away no matter how far down the page you are.
            </li>
            <li>
              Opening hours broken down by day, because a restaurant that
              shows one generic set of hours loses trust immediately.
            </li>
            <li>
              A tasteful, lightweight cookie notice if the site uses
              analytics, since some regions require consent.
            </li>
            <li>
              A visible physical address and phone number on every page, which
              also helps local search.
            </li>
          </ul>
        </ServiceSection>

        <ServiceSection
          id="seo"
          eyebrow="Local search"
          heading="Being found when people search for somewhere to eat"
        >
          <p>
            Local discovery is how most restaurant websites earn their first
            booking. I structure the site so it can be read by search engines
            the way people search: what kind of food, in which area, with
            particular dishes, and open for what hours. That means consistent
            business information, descriptive dish names on the menu rather
            than codes, a location page with an embedded map, and a clean
            match with your Google Business Profile.
          </p>
          <p>
            Beyond the technical side, I make sure the site loads quickly on a
            mobile connection. A visitor on a patchy network in a car park is
            exactly the person you want to reach, so the images are compressed
            into modern formats, the critical content is not buried under
            large scripts, and the site keeps working with JavaScript
            disabled for the core information.
          </p>
        </ServiceSection>

        <FaqSection entries={FAQS} />

        <RelatedServices
          links={[
            {
              href: "/business-website-development",
              title: "Business Website Development",
              description:
                "Company sites for studios, agencies and professional services, built around credibility and enquiries.",
            },
            {
              href: "/3d-web-development",
              title: "3D Web Development",
              description:
                "Interactive 3D scenes and scroll-driven animation for menus, showrooms and product presentation.",
            },
            {
              href: "/web-developer-kalaburagi",
              title: "Local SEO & Web Development",
              description:
                "Hosting, support and search visibility for restaurants and local businesses.",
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
          title="Let's fill more tables"
          body="Share your menu, your location and how people currently book. I will come back with a structure and a plan for a restaurant site that works on a phone and gets found in local search."
          primaryLabel="Plan your restaurant site"
          secondaryLinks={[
            { label: "Business websites", href: "/business-website-development" },
            { label: "3D websites", href: "/3d-web-development" },
          ]}
        />
      </main>

      <FaqSchema entries={FAQS} />

      <SiteFooter />
    </>
  );
}
