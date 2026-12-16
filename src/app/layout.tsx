import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sudarshan.portfolio"),
  title: "SUDARSHAN -- Creative Website Developer",
  description:
    "SUDARSHAN is a creative website developer building modern business websites, premium UI/UX, interactive 3D experiences and high-performance web experiences.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SUDARSHAN -- Creative Website Developer",
    description:
      "I build digital experiences that stand out. Modern business websites, premium UI/UX, interactive 3D and high-performance development.",
    url: "https://sudarshan.portfolio",
    siteName: "SUDARSHAN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SUDARSHAN -- Creative Website Developer",
    description: "I build digital experiences that stand out.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={kanit.variable}>
      <body className="antialiased">
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
