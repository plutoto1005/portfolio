import { HeroSection } from "@/components/portfolio/HeroSection";
import { StatementSection } from "@/components/portfolio/StatementSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { ServiceDirectory } from "@/components/portfolio/ServiceDirectory";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import {
  ItemListSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { SERVICE_DIRECTORY } from "@/lib/site";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#0C0C0C]">
      <PersonSchema />
      <WebSiteSchema />
      <ProfessionalServiceSchema />
      <ItemListSchema
        name="Services by Sudarshan"
        items={SERVICE_DIRECTORY.map((item) => ({
          name: item.label,
          path: item.href,
        }))}
      />
      <HeroSection />
      <StatementSection />
      <AboutSection />
      <ServicesSection />
      <ServiceDirectory />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
