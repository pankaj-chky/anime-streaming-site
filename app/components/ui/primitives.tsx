import type { ReactNode } from "react";

export function Badge({
  children,
  tone,
  className,
}: {
  children: ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <span className={className ?? "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold"}>
      {children}
    </span>
  );
}