import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Preloader } from "@/components/portfolio/Preloader"
import { SITE_URL } from "@/lib/site"

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: "Sudarshan | Creative Website Developer",

  description:
    "I build digital experiences that stand out. Explore my portfolio of modern websites, creative development, business, restaurant and 3D web experiences.",

  alternates: { canonical: SITE_URL },

  verification: {
    google: "GCehr-AOLObgOar4axivq49cfaFa0wZ6Nevdg7DuYoc",
  },
  other: {
    "msvalidate.01": "B00B4C39B0B999ADD497BBA5A57B1214",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "Sudarshan | Creative Website Developer",
    description:
      "I build digital experiences that stand out. Explore my portfolio of modern websites, creative development, business, restaurant and 3D web experiences.",
    siteName: "Sudarshan Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sudarshan | Creative Website Developer",
    description:
      "Business websites, restaurant websites and interactive 3D experiences built to be fast, memorable and search-ready.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/icon.jpg", type: "image/jpeg", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icon.jpg", sizes: "180x180" }],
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
          <Preloader />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
