import type { Metadata } from "next";
import Link from "next/link";
import { getSiteName } from "@/lib/config";
export const metadata: Metadata = {
  title: { default: "You", template: "%s · Anime Voyage" },
};
export default function YouPage() {
  return (
    <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-parchment)]">
      <header className="border-b border-line bg-[var(--color-ink)]/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight">Anime Voyage</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold mb-4">You</h1>
        <p className="text-muted">Sign in to see your library, watch history, and personalized recommendations.</p>
        <div className="mt-8 flex flex-col gap-4">
          <Link href="/requests" className="btn-primary">
            Request an Anime
          </Link>
          <Link href="/browse" className="btn-ghost">
            Browse Catalogue
          </Link>
        </div>
      </main>
    </div>
  );
}