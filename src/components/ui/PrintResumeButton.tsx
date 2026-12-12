"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 border border-border-subtle px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:border-text-primary"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      Print / Save PDF
    </button>
  );
}
