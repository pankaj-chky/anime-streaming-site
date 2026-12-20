import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomNav } from "@/components/BottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteName } from "@/lib/config";
export const metadata: Metadata = {
  title: "Anime Voyage",
  description: "Watch anime online",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden">
        <CookieConsent />
        <SiteHeader sticky={true} />
        <main className="min-h-screen relative z-0 pb-[4.5rem]">
          {children}
        </main>
        <BottomNav />
        <SiteFooter />
      </body>
    </html>
  );
}