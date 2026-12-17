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
    default: "Sudarshan | Creative Website Developer",
    template: "%s | Sudarshan",
  },

  description:
    "I'm Sudarshan, a creative website developer building modern, premium, interactive and visually stunning digital experiences.",

  alternates: { canonical: "/" },

  verification: {
    google: "GCehr-AOLObgOar4axivq49cfaFa0wZ6Nevdg7DuYoc",
  },
  other: {
    "msvalidate.01": "B00B4C39B0B999ADD497BBA5A57B1214",
  },

  openGraph: {
    type: "website",
    url: "https://sudarshan-mywebsite-0d96.vercel.app/",
    title: "Sudarshan | Creative Website Developer",
    description:
      "I build digital experiences that stand out. Explore my portfolio of modern websites, creative development and interactive digital experiences.",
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
    title: "Sudarshan | Creative Website Developer",
    description: "I build digital experiences that stand out.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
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
