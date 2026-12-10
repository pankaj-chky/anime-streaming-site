import Link from "next/link";
import { Home, Compass, Calendar, BookOpen, UserCircle } from "lucide-react";

const BOTTOM_NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Browse", icon: Compass },
  { href: "/schedule", label: "Schedule", icon: Calendar },
  { href: "/library", label: "Library", icon: BookOpen },
  { href: "/you", label: "You", icon: UserCircle },
] as const;

export function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[50] border-t border-[var(--border-sand)] bg-[var(--bg-charcoal)] text-[var(--text-sand)]"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3">
        {BOTTOM_NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center justify-center gap-1 px-2 py-2 text-[var(--text-sand-muted)] text-[10px] uppercase tracking-widest font-bold hover:text-[var(--text-sand)] transition-colors"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}