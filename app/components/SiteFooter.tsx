import Link from "next/link";
import { Play } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff5c8a] to-[#8a5cff] text-white">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <span className="font-extrabold">{getSiteName()}</span>
            </div>
            <p className="text-xs text-muted">
              A fictional anime streaming demo — all titles, data, and streams are synthetic.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/browse" className="hover:text-inline block text-sm text-muted transition-colors">Browse catalogue</Link>
              </li>
              <li>
                <Link href="/schedule" className="hover:text-inline block text-sm text-muted transition-colors">Weekly schedule</Link>
              </li>
              <li>
                <Link href="/genres" className="hover:text-inline block text-sm text-muted transition-colors">Genres</Link>
              </li>
              <li>
                <Link href="/seasons" className="hover:text-inline block text-sm text-muted transition-colors">Seasons</Link>
              </li>
            </ul>
          </div>

          {/* Community & Info */}
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider">Community &amp; Info</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/news" className="hover:text-inline block text-sm text-muted transition-colors">Anime Newsroom</Link>
              </li>
              <li>
                <Link href="/requests" className="hover:text-inline block text-sm text-muted transition-colors">Request an Anime</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-inline block text-sm text-muted transition-colors">About</Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-inline block text-sm text-muted transition-colors">Help &amp; Shortcuts</Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider">Legal &amp; Privacy</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="hover:text-inline block text-sm text-muted transition-colors">Terms</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-inline block text-sm text-muted transition-colors">Privacy</Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-inline block text-sm text-muted transition-colors">Cookie &amp; Embed Notice</Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-inline block text-sm text-muted transition-colors">Copyright &amp; Takedown</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-8 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <span>2024 Chaloanime. All rights reserved.</span>
          <div className="flex gap-6">
            <span>JA · HI · TA · TE · EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}