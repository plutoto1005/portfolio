import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";

type PageHeaderProps = {
  breadcrumbs: { name: string; path: string }[];
};

/**
 * Sticky top navigation used on every inner (service) page.
 */
export function PageHeader({ breadcrumbs }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(215,226,234,0.12)] bg-[#0C0C0C]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8 md:px-10">
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        >
          <Link
            href="/"
            className="text-sm font-black uppercase tracking-[0.25em] text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-base"
          >
            Sudarshan
          </Link>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {NAV_LINKS.filter((link) => link.href === "/blog").map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-sm"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[0.7rem] uppercase tracking-[0.2em] text-[#D7E2EA]/50">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-1">
                  {index > 0 && (
                    <ChevronRight
                      aria-hidden
                      className="h-3 w-3 text-[#D7E2EA]/30"
                    />
                  )}
                  {isLast ? (
                    <span aria-current="page" className="text-[#D7E2EA]/80">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="transition-colors hover:text-[#D7E2EA]"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </header>
  );
}
