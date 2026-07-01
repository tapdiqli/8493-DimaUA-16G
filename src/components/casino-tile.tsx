"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useGclid } from "@/components/gclid-provider";
import { ScoreRing } from "@/components/score-ring";
import { brandUrl, type Brand } from "@/data/brands";
import { cn } from "@/lib/utils";

const accentPanel: Record<Brand["accent"], string> = {
  emerald: "panel-left",
  copper: "panel-copper",
  violet: "panel-violet",
};

const accentBadge: Record<Brand["accent"], "default" | "secondary" | "accent"> = {
  emerald: "default",
  copper: "secondary",
  violet: "accent",
};

function PartnerLink({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { withGclid } = useGclid();
  const base = brandUrl(slug);
  const [linkUrl, setLinkUrl] = useState(base);

  useEffect(() => {
    setLinkUrl(withGclid(base));
  }, [withGclid, base]);

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      data-brand={slug}
      className={className}
    >
      {children}
    </a>
  );
}

export function CasinoTile({
  brand,
  rank,
  layout = "card",
}: {
  brand: Brand;
  rank?: number;
  layout?: "card" | "timeline";
}) {
  if (layout === "timeline") {
    return (
      <article className={cn("relative flex gap-4 p-5", accentPanel[brand.accent])}>
        {typeof rank === "number" && (
          <div className="flex flex-col items-center gap-2">
            <span className="score-badge text-sm">{rank}</span>
            <div className="hidden h-full w-px bg-border sm:block" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              width={140}
              height={40}
              unoptimized
              className="h-9 w-auto object-contain"
            />
            <ScoreRing score={brand.rating} size={44} />
          </div>
          {brand.highlight && (
            <Badge variant={accentBadge[brand.accent]} className="mt-3">
              {brand.highlight}
            </Badge>
          )}
          <p className="mt-3 font-display text-lg font-semibold text-foreground">
            {brand.bonus.headline}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{brand.bonus.sub}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PartnerLink
              slug={brand.slug}
              className={cn(buttonVariants({ size: "sm" }), "bg-primary text-primary-foreground")}
            >
              Visit site <ExternalLink className="size-3.5" />
            </PartnerLink>
            <Link
              href={`/top-picks/${brand.slug}`}
              className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
            >
              Read review
            </Link>
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">18+ · Ad · T&Cs apply</p>
        </div>
      </article>
    );
  }

  return (
    <article className={cn("flex h-full flex-col p-5", accentPanel[brand.accent])}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          {typeof rank === "number" && (
            <span className="font-display text-sm font-bold text-primary">#{rank}</span>
          )}
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            width={120}
            height={36}
            unoptimized
            className="h-8 w-auto object-contain"
          />
        </div>
        <ScoreRing score={brand.rating} size={40} />
      </div>

      {brand.highlight && (
        <Badge variant={accentBadge[brand.accent]} className="mt-4 w-fit">
          {brand.highlight}
        </Badge>
      )}

      <p className="mt-4 flex-1 font-display text-base font-semibold leading-snug">
        {brand.bonus.headline}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{brand.bonus.sub}</p>

      <PartnerLink
        slug={brand.slug}
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-5 w-full bg-secondary text-secondary-foreground"
        )}
      >
        Play at {brand.name}
        <ExternalLink className="size-4" />
      </PartnerLink>
      <Link
        href={`/top-picks/${brand.slug}`}
        className="mt-2 text-center text-xs text-primary hover:underline"
      >
        Full {brand.name} breakdown
      </Link>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">
        18+ · Ad · T&Cs apply
      </p>
    </article>
  );
}
