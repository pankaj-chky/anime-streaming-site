import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";
import { getSiteName } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: "Terms of Service", template: "%s · Anime Voyage" },
};

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title={`Terms of Service · ${getSiteName()}`}
    >
      <p>Last updated: January 2025</p>
      <ol>
        <li>By accessing this website, you agree to comply with these terms of service.</li>
        <li>All content and anime titles are fictional and for demonstration purposes only.</li>
        <li>Unauthorized distribution or reproduction of content is prohibited.</li>
      </ol>
      <p>Anime Voyage is a fictional anime streaming demo platform. All titles, data, and streams are synthetic.</p>
      <div className="mt-6">
        <Link href="/about" className="btn-ghost text-sm">
          Back to About
        </Link>
      </div>
    </LegalShell>
  );
}