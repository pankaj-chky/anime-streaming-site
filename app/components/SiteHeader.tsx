"use client";

import { useState, useEffect } from "react";
import { Menu, Search, Sun, Moon, UserCircle } from "lucide-react";
import Link from "next/link";

export function SiteHeader({ showBottomBar = false }: { showBottomBar?: boolean }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[#0c0f17]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Nav (desktop) */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white shadow-lg shadow-[#ff5c8a]/30">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">Chaloanime</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
              Home
            </Link>
            <Link href="/browse" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
              Browse
            </Link>
            <Link href="/schedule" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
              Schedule
            </Link>
            <Link href="/news" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
              News
            </Link>
            <Link href="/requests" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
              Requests
            </Link>
          </nav>
        </div>

        {/* Middle (desktop only): Search */}
        {!showBottomBar && (
          <div className="hidden md:flex items-center gap-4">
            <div
              onClick={setSearchOpen(true)}
              className="relative flex items-center gap-2 cursor-pointer"
            >
              <Search className="h-4 w-4 text-muted fill-current" aria-hidden="true" />
              <span className="text-sm font-medium hover:text-ink">Search</span>
            </div>
          </div>
        )}

        {/* Mobile menu trigger */}
        <button
          onClick={setNavOpen(true)}
          className="md:hidden p-2 rounded-lg hover:bg-[#161b22]"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5 fill-current" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile bottom bar (only when showBottomBar=true)}}
      {showBottomBar && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-line bg-[#0c0f17]/95 backdrop-blur-xl">
          <div className="mx-auto max-w-[1440px] px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="font-extrabold text-ink">Home</Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/browse" className="text-sm text-muted hover:text-ink">Browse</Link>
              <Link href="/schedule" className="text-sm text-muted hover:text-ink">Schedule</Link>
              <Link href="/library" className="text-sm text-muted hover:text-ink">Library</Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {navOpen && (
        <div className="fixed inset-0 bg-[#0c0f17]/95 backdrop-blur-zxl z-50 flex flex-col items-center pt-20">
          <button
            onClick={setNavOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-lg hover:bg-[#161b22]"
            aria-label="Close menu"
          >
            <Menu className="h-6 w-6 fill-current" aria-hidden="true" />
          </button>
          <nav className="flex flex-col gap-4 w-full max-w-xs">
            <Link href="/" className="text-2xl font-bold text-ink">Home</Link>
            <Link href="/browse" className="text-lg text-muted hover:text-ink">Browse</Link>
            <Link href="/schedule" className="text-lg text-muted hover:text-ink">Schedule</Link>
            <Link href="/library" className="text-lg text-muted hover:text-ink">Library</Link>
            <Link href="/news" className="text-lg text-muted hover:text-ink">News</Link>
            <Link href="/requests" className="text-lg text-muted hover:text-ink">Requests</Link>
            <button onClick={setNavOpen(false)} className="mt-4 w-full btn-primary">
              Continue
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}