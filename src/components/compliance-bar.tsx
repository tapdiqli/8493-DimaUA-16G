"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const KEY = "ucr7_compliance_dismissed";

export function ComplianceBar() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    try {
      setHidden(window.localStorage.getItem(KEY) === "1");
    } catch {
      setHidden(false);
    }
  }, []);

  if (hidden) return null;

  return (
    <div className="hidden md:block border-b border-primary/25 bg-sidebar text-foreground">
      <div className="mx-auto flex max-w-6xl items-start gap-3 px-6 py-2 text-xs sm:items-center sm:text-sm md:px-10">
        <span className="hidden size-2 shrink-0 rounded-full bg-primary shadow-[0_0_10px_var(--primary)] sm:block" />
        <p className="flex-1 text-muted-foreground">
          <strong className="text-primary">18+ only.</strong> Gamble within your means.
          National Gambling Helpline{" "}
          <strong className="text-foreground">0808 8020 133</strong> · Self-exclude via{" "}
          <strong className="text-foreground">GamStop</strong> at gamstop.co.uk
        </p>
        <button
          aria-label="Dismiss notice"
          onClick={() => {
            try {
              window.localStorage.setItem(KEY, "1");
            } catch {
              /* ignore */
            }
            setHidden(true);
          }}
          className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
