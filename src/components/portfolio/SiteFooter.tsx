import Link from "next/link";
import { ROUTES } from "@/lib/site";
import { getPosts } from "@/lib/blog";

/**
 * Site-wide footer with a crawlable link list to every genuine public page.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const posts = getPosts().slice(0, 4);

  return (
    <footer className="border-t border-[rgba(215,226,234,0.12)] bg-[#0C0C0C] px-5 py-12 sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#D7E2EA]">
            Sudarshan
          </p>
          <p className="mt-4 font-light leading-relaxed text-[#D7E2EA]/60">
            Creative website developer building business websites, restaurant
            websites, premium UI/UX and interactive 3D experiences.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-8 sm:flex-row sm:gap-16">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/40">
              Pages
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    href={route.path}
                    className="font-light text-[#D7E2EA]/70 transition-colors hover:text-[#D7E2EA]"
                  >
                    {route.path === "/"
                      ? "Home"
                      : route.path === "/web-developer-kalaburagi"
                        ? "Local SEO & Web Development"
                        : route.path
                            .replace(/^\//, "")
                            .replace(/-/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/40">
              Insights
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link
                  href="/blog"
                  className="font-light text-[#D7E2EA]/70 transition-colors hover:text-[#D7E2EA]"
                >
                  All articles
                </Link>
              </li>
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-light text-[#D7E2EA]/55 transition-colors hover:text-[#D7E2EA]"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/40">
              Contact
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href="mailto:sudarshan.sr23@gmail.com"
                  className="font-light text-[#D7E2EA]/70 transition-colors hover:text-[#D7E2EA]"
                >
                  sudarshan.sr23@gmail.com
                </a>
              </li>
              <li className="font-light text-[#D7E2EA]/60">
                Available for projects worldwide
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-[rgba(215,226,234,0.08)] pt-6 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/45">
        © {year} Sudarshan. Creative Website Developer.
      </p>
    </footer>
  );
}
