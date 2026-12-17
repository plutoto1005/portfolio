import { HeroSection } from "@/components/portfolio/HeroSection";
import { StatementSection } from "@/components/portfolio/StatementSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { ServiceDirectory } from "@/components/portfolio/ServiceDirectory";
import { InsightsSection } from "@/components/portfolio/InsightsSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import {
  ItemListSchema,
  PersonSchema,
  ProfessionalServiceSchema,
  WebPageSchema,
  WebSiteSchema,
} from "@/components/seo/JsonLd";
import { SERVICE_DIRECTORY } from "@/lib/site";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#0C0C0C]">
      <WebPageSchema
        name="Creative Website Developer | Business, Restaurant & 3D Websites"
        description="Creative website developer building business websites, restaurant websites and interactive 3D experiences that load fast and rank well in Google."
        path="/"
        type="CollectionPage"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />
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
      <InsightsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
