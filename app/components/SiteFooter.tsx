import Link from "next/link";
import { getSiteName } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-sand)] bg-[var(--bg-charcoal)] text-[var(--text-sand)] pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight"
          >
            {getSiteName()}
          </Link>
          <p className="text-[var(--text-sand-muted)] text-sm">
            A fictional anime streaming demo — all titles, data, and streams are synthetic.
          </p>
        </div>

        <nav className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10 border-t border-[var(--border-sand)] pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-sand-muted)] mb-4">Explore</p>
            <ul className="space-y-3">
              <li><Link href="/browse" className="text-sm hover:text-[var(--text-sand)] transition-colors">Browse catalogue</Link></li>
              <li><Link href="/news" className="text-sm hover:text-[var(--text-sand)] transition-colors">Anime Newsroom</Link></li>
              <li><Link href="/you" className="text-sm hover:text-[var(--text-sand)] transition-colors">Your profile</Link></li>
              <li><Link href="/about" className="text-sm hover:text-[var(--text-sand)] transition-colors">About Anime Voyage</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-sand-muted)] mb-4">Legal &amp; Privacy</p>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-sm hover:text-[var(--text-sand)] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/about" className="text-sm hover:text-[var(--text-sand)] transition-colors">Privacy notice</Link></li>
              <li><Link href="/about" className="text-sm hover:text-[var(--text-sand)] transition-colors">Cookie &amp; Embed notice</Link></li>
              <li><Link href="/about" className="text-sm hover:text-[var(--text-sand)] transition-colors">Copyright &amp; Takedown</Link></li>
            </ul>
          </div>
        </nav>

        <div className="border-t border-[var(--border-sand)] mt-10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[var(--text-sand-muted)] text-xs">2024 Anime Voyage. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[var(--text-sand-muted)]">
            <span className="text-xs">JA</span>
            <span className="text-xs">HI</span>
            <span className="text-xs">TA</span>
            <span className="text-xs">TE</span>
            <span className="text-xs font-semibold text-[var(--text-sand)]">EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}