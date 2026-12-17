import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { FadeIn } from "@/components/portfolio/FadeIn";
import {
  BreadcrumbSchema,
  ContactPageSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  WebPageSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { OWNER } from "@/lib/site";

const PATH = "/contact";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact | Website Creator Sudarshan",
  description:
    "Start a project with Sudarshan, a creative website developer building business, restaurant and 3D websites. Send your brief and get a clear plan back.",
  path: PATH,
});

export default function ContactPage() {
  return (
    <>
      <WebPageSchema
        name="Contact | Website Creator Sudarshan"
        description="Start a project with Sudarshan, a creative website developer building business, restaurant and 3D websites. Send your brief and get a clear plan back."
        path={PATH}
        type="WebPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: PATH },
        ]}
      />
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ContactPageSchema
        path={PATH}
        email={OWNER.email}
        name={OWNER.name}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: PATH },
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: PATH },
        ]}
      />

      <main className="w-full overflow-x-clip bg-[#0C0C0C]">
        <section className="bg-[#0C0C0C] px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-16 md:px-10 md:pb-16 md:pt-20">
          <div className="mx-auto max-w-4xl">
            <FadeIn y={20} delay={0}>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/45">
                Contact
              </p>
            </FadeIn>
            <FadeIn y={26} delay={0.08}>
              <h1
                className="mt-5 font-black uppercase leading-[1.02] tracking-tight"
                style={{ fontSize: "clamp(2.2rem, 6.5vw, 5rem)" }}
              >
                <span className="hero-heading block">Tell me about</span>{" "}
                <span className="mt-2 block text-[#D7E2EA]/75">
                  your project
                </span>
              </h1>
            </FadeIn>
            <FadeIn y={18} delay={0.16}>
              <p
                className="mt-8 max-w-[720px] font-light leading-relaxed text-[#D7E2EA]/75"
                style={{ fontSize: "clamp(1rem, 1.7vw, 1.25rem)" }}
              >
                I build business websites, restaurant websites and interactive
                3D experiences. Send a short brief with what you need, who
                you need to reach and what you want visitors to do next, and
                you will get a clear structure, timeline and plan back. Prefer
                email? Write to{" "}
                <a
                  href={`mailto:${OWNER.email}`}
                  className="underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {OWNER.email}
                </a>
                .
              </p>
            </FadeIn>
          </div>
        </section>

        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}
