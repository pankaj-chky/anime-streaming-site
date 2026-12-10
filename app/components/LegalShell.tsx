import type { ReactNode } from "react";

export function LegalShell({
  children,
  eyebrow,
  title,
}: {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
}) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      {eyebrow && <p className="text-xs font-semibold text-muted uppercase tracking-wider">{eyebrow}</p>}
      {title && <h1 className="mt-2 text-3xl font-extrabold text-ink">{title}</h1>}
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}