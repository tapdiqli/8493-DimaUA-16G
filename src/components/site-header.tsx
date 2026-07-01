"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-6 md:px-10">
          <BrandLogo compact />

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  active(item.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>


          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="ml-auto inline-flex size-10 items-center justify-center rounded-md border border-border lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <nav className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-border bg-sidebar shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
              <BrandLogo compact onClick={() => setOpen(false)} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-md border border-border text-sidebar-foreground"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-4">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-4 py-3 text-base font-medium",
                    active(item.href)
                      ? "bg-primary/10 text-primary"
                      : "text-sidebar-muted"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-1 border-t border-border/60 pt-3">
                <Link
                  href="/stay-in-control"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-4 py-2.5 text-sm text-sidebar-muted"
                >
                  Stay in control
                </Link>
                <Link
                  href="/support"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-4 py-2.5 text-sm text-sidebar-muted"
                >
                  Support
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
