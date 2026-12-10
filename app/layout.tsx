import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { getSiteName } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Chaloanime", template: "%s · Chaloanime" },
};

const NAV = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse" },
  { href: "/schedule", label: "Schedule" },
  { href: "/news", label: "News" },
  { href: "/requests", label: "Requests" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteName = getSiteName();
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 border-b border-line bg-[#0c0f17]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white shadow-lg shadow-[#ff5c8a]/30">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">{siteName}</span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/sign-in" className="btn-primary text-xs">
                Sign in
              </Link>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white">
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span className="font-extrabold">{siteName}</span>
              </div>
              <p className="text-xs text-muted">
                A fictional anime streaming demo — all titles, data, and streams are synthetic.
              </p>
              <div className="flex gap-4 text-xs text-muted">
                <Link href="/about" className="hover:text-ink">About</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
