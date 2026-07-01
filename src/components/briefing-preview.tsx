import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Briefing } from "@/data/briefings";
import { formatUkDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function BriefingPreview({
  briefing,
  variant = "compact",
}: {
  briefing: Briefing;
  variant?: "compact" | "wide" | "minimal";
}) {
  if (variant === "minimal") {
    return (
      <Link
        href={`/briefings/${briefing.slug}`}
        className="group flex items-start gap-4 border-b border-border py-5 transition-colors hover:bg-muted/30"
      >
        <span className="font-display text-3xl font-bold text-muted-foreground/40">
          {String(briefing.readingTime).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <Badge variant="outline" className="mb-2">
            {briefing.category}
          </Badge>
          <h3 className="font-display text-lg font-semibold group-hover:text-primary">
            {briefing.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {briefing.excerpt}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {formatUkDate(briefing.date)}
          </p>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    );
  }

  return (
    <Link
      href={`/briefings/${briefing.slug}`}
      className={cn(
        "group block border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md",
        variant === "wide" && "md:flex md:items-stretch"
      )}
    >
      <div
        className={cn(
          "bg-gradient-to-br p-6",
          briefing.cover,
          variant === "wide" ? "md:w-2/5" : "min-h-[120px]"
        )}
      >
        <Badge variant="secondary">{briefing.category}</Badge>
      </div>
      <div className={cn("flex flex-1 flex-col p-5", variant === "wide" && "md:justify-center")}>
        <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-primary">
          {briefing.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
          {briefing.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatUkDate(briefing.date)}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            {briefing.readingTime} min
          </span>
        </div>
      </div>
    </Link>
  );
}
