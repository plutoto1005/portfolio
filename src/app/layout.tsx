import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Preloader } from "@/components/portfolio/Preloader"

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
  verification: {
    google: "GCehr-AOLObgOar4axivq49cfaFa0wZ6Nevdg7DuYoc",
  },
  other: {
    "msvalidate.01": "B00B4C39B0B999ADD497BBA5A57B1214",
  },
  openGraph: {
    title: "SUDARSHAN -- Creative Website Developer",
    description:
      "I build digital experiences that stand out. Modern business websites, premium UI/UX, interactive 3D and high-performance development.",
    url: "https://sudarshan.portfolio",
    siteName: "SUDARSHAN",
    type: "website",
    images: [{ url: "/avatar.jpg", width: 1200, height: 1200, alt: "Sudarshan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SUDARSHAN -- Creative Website Developer",
    description: "I build digital experiences that stand out.",
    images: ["/avatar.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.jpg", type: "image/jpeg", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icon.jpg", sizes: "180x180" }],
  },};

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
          <Preloader />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
