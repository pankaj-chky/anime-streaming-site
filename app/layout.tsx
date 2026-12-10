import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomNav } from "@/components/BottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: getSiteName(),
  description: "A fictional anime streaming demo — all titles, data, and streams are synthetic.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CookieConsent />
        <SiteHeader sticky={true} />
        <main>{children}</main>
        <BottomNav />
        <SiteFooter />
      </body>
    </html>
  );
}