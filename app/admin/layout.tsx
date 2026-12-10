import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Film,
  LayoutDashboard,
  LayoutTemplate,
  MessageSquarePlus,
  Newspaper,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getCurrentSession } from "@/server/auth/session";
import { Badge } from "@/components/ui/primitives";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/anime", label: "Anime & episodes", icon: Film },
  { href: "/admin/streaming", label: "Streaming & rights", icon: ShieldCheck },
  { href: "/admin/homepage", label: "Homepage & lists", icon: LayoutTemplate },
  { href: "/admin/news", label: "Newsroom", icon: Newspaper },
  { href: "/admin/requests", label: "Requests", icon: MessageSquarePlus },
  { href: "/admin/users", label: "Users & reports", icon: Users },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in?next=/admin");

  if (session.role !== "ADMIN" && session.role !== "MODERATOR") {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-accent-text" aria-hidden="true" />
        <h1 className="mt-3 text-2xl font-extrabold text-ink">403 · Staff access required</h1>
        <p className="mt-2 text-sm text-muted">
          Your account ({session.email}) has role <strong>{session.role}</strong>. Administrator or
          moderator permissions are required to open the Admin Console.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-10 items-center btn-primary rounded-lg px-4 text-xs font-bold"
        >
          Return to homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <Badge tone="live">{session.role}</Badge>
          <h1 className="text-xl font-extrabold text-ink">Operations Console</h1>
        </div>
        <span className="text-xs text-muted">{session.email}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto lg:flex-col">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-transparent px-3 text-xs font-semibold text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
              >
                <Icon className="h-4 w-4 text-muted" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="min-w-0 space-y-6">{children}</div>
      </div>
    </div>
  );
}
