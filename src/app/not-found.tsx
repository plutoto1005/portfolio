import Link from "next/link";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { SERVICE_DIRECTORY } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-screen w-full flex-col justify-center overflow-x-clip bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/45">
            Error 404
          </p>
          <h1
            className="mt-5 font-black uppercase leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 6.5vw, 4.5rem)" }}
          >
            <span className="hero-heading block">This page does not exist</span>
          </h1>
          <p className="mt-7 max-w-xl font-light leading-relaxed text-[#D7E2EA]/70">
            The link may be outdated or the page may have moved. Use the links
            below to get back to the work.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {SERVICE_DIRECTORY.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[rgba(215,226,234,0.15)] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/40"
                >
                  <span className="font-medium uppercase leading-tight text-[#D7E2EA]">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="flex items-center justify-between gap-4 rounded-2xl border border-[rgba(215,226,234,0.15)] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/40"
              >
                <span className="font-medium uppercase leading-tight text-[#D7E2EA]">
                  Insights
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/"
                className="flex items-center justify-between gap-4 rounded-2xl border border-[rgba(215,226,234,0.15)] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/40"
              >
                <span className="font-medium uppercase leading-tight text-[#D7E2EA]">
                  Home
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
