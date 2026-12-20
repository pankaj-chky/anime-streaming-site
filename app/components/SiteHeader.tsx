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
        fixed inset-x-0 top-0 z-[60]
        bg-[var(--text-sand)]
        text-[var(--bg-charcoal)]
        border-b border-[var(--border-sand)]
        ${sticky ? "sticky" : ""}
        header-grain
      `}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 header-inner">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold text-lg tracking-tighter uppercase letter-spacing-tight"
        >
          <img
            src="/anime-voyage-logo.png"
            alt="Anime Voyage"
            className="h-10 sm:h-18 w-auto block"
          />
          <span className="border-[var(--border-sand)] border px-2 py-[2px] uppercase text-[10px] font-bold tracking-wider hidden sm:block">
            Anime Voyage
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setOpen(!open)}
            className="text-[var(--bg-charcoal)] hover:text-[var(--accent-matte-pop)] transition-colors"
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
          <button className="text-[var(--bg-charcoal)] hover:text-[var(--accent-matte-pop)] transition-colors" aria-label="Search">
            <Search size={18} strokeWidth={2} />
          </button>
          <Link
            href="/login"
            className="px-3 py-1.5 bg-[var(--bg-charcoal)] text-[var(--text-sand)] text-xs font-bold uppercase rounded border border-[var(--border-sand)] hover:bg-charcoal hover:text-[var(--accent-matte-pop)] transition-colors whitespace-nowrap"
          >
            SIGN IN
          </Link>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-x-0 top-full z-[60] bg-[var(--text-sand)] border-b border-[var(--border-sand)] header-grain overflow-hidden"
        >
          <div className="flex flex-col gap-1 px-4 sm:px-6 py-4 header-inner">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 border border-[var(--border-sand)] text-sm font-medium uppercase tracking-tight text-[var(--bg-charcoal)] hover:bg-charcoal hover:text-[var(--text-sand)] transition-colors"
                >
                  <span>{link.label}</span>
                  <link.icon size={14} strokeWidth={2} />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}