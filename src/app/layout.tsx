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
  metadataBase: new URL("https://sudarshan-mywebsite-0d96.vercel.app"),

  title: {
    default:
      "Website Creator in Kalaburagi | Business, Restaurant & 3D Websites",
    template: "%s | Sudarshan",
  },

  description:
    "Creative website developer in Kalaburagi building business websites, restaurant websites and interactive 3D experiences that load fast and rank well in Google.",

  alternates: { canonical: "https://sudarshan-mywebsite-0d96.vercel.app" },

  verification: {
    google: "GCehr-AOLObgOar4axivq49cfaFa0wZ6Nevdg7DuYoc",
  },
  other: {
    "msvalidate.01": "B00B4C39B0B999ADD497BBA5A57B1214",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sudarshan-mywebsite-0d96.vercel.app/",
    title: "Website Creator in Kalaburagi | Business, Restaurant & 3D Websites",
    description:
      "I build digital experiences that stand out. Business websites, restaurant websites, premium UI/UX and interactive 3D development by Sudarshan, a creative website developer in Kalaburagi.",
    siteName: "Sudarshan Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sudarshan - Creative Website Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Website Creator in Kalaburagi | Business, Restaurant & 3D Websites",
    description:
      "Business websites, restaurant websites and interactive 3D experiences built to be fast, memorable and search-ready.",
    images: ["/og-image.png"],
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
