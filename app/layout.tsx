import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "lucide-react";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteName } from "@/lib/config";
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
        <CookieConsent />

        <SiteHeader showBottomBar={false} />

        <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}