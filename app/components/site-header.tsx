"use client";

import { navItems } from "@/config/navigation";
import { routes } from "@/config/routes";
import { site } from "@/config/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

function IconMenu({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconClose({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Next.js can return `/` or no trailing slash; normalize for comparisons. */
function normalizePathname(pathname: string) {
  if (pathname === "" || pathname === "/") return "/";
  return pathname.endsWith("/") && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
}

function isActivePath(pathname: string, href: string) {
  const p = normalizePathname(pathname);
  if (href === routes.home) {
    return p === "/";
  }
  return p === href || p.startsWith(`${href}/`);
}

function linkClassName(active: boolean, mobile = false) {
  const base =
    "rounded-md text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-green)]";
  const desktop = active
    ? "font-semibold text-[var(--color-green)]"
    : "text-zinc-700 hover:text-[var(--color-green)]";
  const mob =
    "block w-full px-3 py-3 text-base " +
    (active
      ? "bg-[var(--color-green)] font-semibold text-white shadow-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-green)]"
      : "text-zinc-800 hover:bg-zinc-100");
  return mobile ? `${base} ${mob}` : `${base} ${desktop}`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-cream)] shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-6">
        <Link
          href={routes.home}
          className="font-serif text-xl font-semibold tracking-tight text-[var(--color-green)] transition-colors sm:text-2xl"
        >
          {site.name}
        </Link>

        <nav
          className="hidden items-center gap-x-7 md:flex"
          aria-label="Primary"
        >
          {navItems.map(({ href, label }) => {
            const active = isActivePath(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={linkClassName(active, false)}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[var(--color-green)] transition hover:bg-zinc-100 md:hidden"
          aria-expanded={menuOpen}
          aria-controls={panelId}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="sr-only">
            {menuOpen ? "Close navigation menu" : "Open navigation menu"}
          </span>
          {menuOpen ? (
            <IconClose className="h-6 w-6" />
          ) : (
            <IconMenu className="h-6 w-6" />
          )}
        </button>
      </div>

      <div
        id={panelId}
        hidden={!menuOpen}
        className="max-h-[min(70vh,calc(100dvh-var(--site-header-h)))] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-cream)] md:hidden"
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col px-5 py-4" aria-label="Primary">
          {navItems.map(({ href, label }) => {
            const active = isActivePath(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={linkClassName(active, true)}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
