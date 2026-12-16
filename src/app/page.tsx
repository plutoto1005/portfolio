import { HeroSection } from "@/components/portfolio/HeroSection";
import { StatementSection } from "@/components/portfolio/StatementSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { ContactSection } from "@/components/portfolio/ContactSection";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <StatementSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <footer className="border-t border-[rgba(215,226,234,0.12)] bg-[#0C0C0C] px-5 py-8 text-center text-xs uppercase tracking-widest text-[#D7E2EA] opacity-60 sm:px-8 md:px-10">
        © {new Date().getFullYear()} Sudarshan -- Creative Website Developer
      </footer>
    </main>
  );
}
