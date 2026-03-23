import { navItems } from "@/config/navigation";
import { site } from "@/config/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-green)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3 sm:gap-8 sm:px-6">
        <div>
          <p className="font-serif text-xl font-semibold">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
            {site.footer.blurb}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
            Quick links
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-white/90 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
            Contact
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/90">
            {site.locationLine}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 inline-block text-sm text-white/90 underline-offset-4 transition hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
      <div className="border-t border-white/15 py-6 text-center text-xs text-white/65">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
