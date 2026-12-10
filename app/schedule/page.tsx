import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Upcoming anime releases and simulcast schedule.",
};

export default function SchedulePage() {
  return (
    <div className="bg-charcoal min-h-screen text-sand p-4 sm:p-6">
      <nav className="flex items-center gap-4 text-sand-muted mb-8">
        <Link href="/" className="hover:text-sand transition-colors">Home</Link>
        <span>/</span>
        <span>Schedule</span>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight mb-6 text-sand">Schedule</h1>
      <p className="text-sand-muted max-w-2xl">
        Coming soon — simulcast schedule and upcoming release calendar.
      </p>
    </div>
  );
}
