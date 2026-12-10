import type { Metadata } from "next";
import Link from "next/link";
import { getSiteName } from "@/lib/config";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const siteName = getSiteName();
  return (
    <LegalShell eyebrow="Platform" title={`About ${siteName}`}>
      <p>
        <strong>{siteName}</strong> is a mobile-first, installable PWA anime streaming, tracking,
        and discovery platform designed around the rhythm of the weekly broadcast schedule, with
        first-class support for Hindi, Tamil, Telugu, Japanese, and English audio &amp; subtitle
        metadata.
      </p>
      <h2>Licensed-first playback &amp; honesty principles</h2>
      <ul>
        <li>
          Every video stream requires an active, server-verified{" "}
          <code className="text-xs">rights_records</code> entry covering the viewer&apos;s region
          and time window. Unlicensed scraping or geo-bypass is strictly absent by design.
        </li>
        <li>
          All 46 demo anime series, 1,413 episode rows, and 6 seed newsroom articles in this
          environment are <strong>explicitly fictional and seed-generated</strong>. Demo streams are
          synthetic FFmpeg-generated HLS fixtures stored privately and served only through
          HMAC-SHA256 signed URLs.
        </li>
        <li>
          Counts across popularity, trending, member scores, and request votes are computed strictly
          from real PostgreSQL records — never invented.
        </li>
      </ul>
      <h2>Explore</h2>
      <p>
        Browse the{" "}
        <Link
          href="/browse"
          className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
        >
          catalogue
        </Link>
        , inspect the{" "}
        <Link
          href="/schedule"
          className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
        >
          7-day local-timezone schedule
        </Link>
        , read the manually authored{" "}
        <Link
          href="/news"
          className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
        >
          Newsroom
        </Link>
        , or upvote a title in{" "}
        <Link
          href="/requests"
          className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
        >
          Anime Requests
        </Link>
        .
      </p>
    </LegalShell>
  );
}
