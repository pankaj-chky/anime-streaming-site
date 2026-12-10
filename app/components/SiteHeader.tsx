"use client";
import { useState } from "react";
import { Menu, X, Search, Home, Compass, Newspaper, Info, UserCircle } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Browse", icon: Compass },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/about", label: "About", icon: Info },
  { href: "/you", label: "You", icon: UserCircle },
];

export function SiteHeader({ sticky = false }: { sticky?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        border-b border-[var(--border-sand)]
        bg-[var(--bg-charcoal)] text-[var(--text-sand)]
        ${sticky ? "sticky" : ""}
      `}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold text-lg tracking-tighter uppercase letter-spacing-tight"
        >
          <img
            src="/anime-voyage-logo.svg"
            alt="Anime Voyage"
            className="h-8 w-auto block"
          />
          <span className="border-[var(--border-sand)] border px-2 py-[2px] uppercase text-[10px] font-bold tracking-wider hidden sm:block">
            Anime Voyage
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-sand)] bg-transparent text-[var(--text-sand)] uppercase text-[10px] font-bold tracking-wider hover:bg-[var(--border-sand)] transition-colors"
            aria-label="Open menu"
          >
            Open menu
          </button>

          <button className="flex h-9 w-9 items-center justify-center border border-[var(--border-sand)] bg-transparent text-[var(--text-sand)] hover:bg-[var(--border-sand)] transition-colors" aria-label="Search">
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[var(--bg-charcoal)] overflow-y-auto">
          <div className="border-b border-[var(--border-sand)] px-4 py-3 flex items-center justify-between">
            <button
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center border border-[var(--border-sand)] bg-transparent text-[var(--text-sand)] uppercase text-[10px] font-bold tracking-wider hover:bg-[var(--border-sand)] transition-colors"
            >
              Close
            </button>
          </div>

          <nav className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2 border border-[var(--border-sand)] text-[var(--text-sand)] text-sm font-medium uppercase tracking-tighter hover:bg-[var(--surface-charcoal)] transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[var(--border-sand)] px-4 py-4">
            <a
              href="/browse"
              className="inline-flex items-center gap-2 border border-[var(--accent-matte-pop)] bg-[var(--accent-matte-pop)] bg-[var(--bg-charcoal)] text-[var(--bg-charcoal)] px-3 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[var(--accent-matte-hover)] hover:border-[var(--accent-matte-hover)] transition-colors"
            >
              Start watching
            </a>
          </div>
        </div>
      )}
    </header>
  );
}