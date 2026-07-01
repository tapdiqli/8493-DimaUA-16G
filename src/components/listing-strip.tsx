"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useGclid } from "@/components/gclid-provider";
import { ScoreRing } from "@/components/score-ring";
import type { CasinoListing } from "@/data/listings";
import { cn } from "@/lib/utils";

function ListingCard({
  listing,
  rank,
  score,
}: {
  listing: CasinoListing;
  rank: number;
  score: number;
}) {
  const { withGclid } = useGclid();
  const base = listing.partnerUrl;
  const [linkUrl, setLinkUrl] = useState(base);

  useEffect(() => {
    setLinkUrl(withGclid(base));
  }, [withGclid, base]);

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      data-brand={listing.id}
      className="panel-left group flex w-full flex-col gap-3 p-5 md:w-auto md:min-w-[300px] md:max-w-[320px] md:shrink-0 md:snap-start"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-3xl font-bold text-primary/40 transition-colors group-hover:text-primary">
          {String(rank).padStart(2, "0")}
        </span>
        <ScoreRing score={score} size={40} />
      </div>
      <Image
        src={listing.logo}
        alt={`${listing.name} logo`}
        width={130}
        height={36}
        unoptimized
        className="h-8 w-auto object-contain"
      />
      <p className="text-sm font-semibold leading-snug">{listing.bonusText}</p>
      <span
        className={cn(
          buttonVariants({ size: "sm" }),
          "mt-auto w-full bg-primary text-primary-foreground"
        )}
      >
        View offer <ExternalLink className="size-3.5" />
      </span>
      <span className="text-center text-[10px] text-muted-foreground">
        18+ · Ad · T&Cs apply
      </span>
    </a>
  );
}

export function ListingStrip({ listings }: { listings: CasinoListing[] }) {
  const sorted = [...listings].sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col gap-4 md:flex-row md:overflow-x-auto md:pb-2 md:snap-x md:snap-mandatory md:[-ms-overflow-style:none] md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden">
      {sorted.map((listing, i) => {
        const score = Math.max(4.6, 4.9 - i * 0.1);
        return (
          <ListingCard
            key={listing.id}
            listing={listing}
            rank={i + 1}
            score={score}
          />
        );
      })}
    </div>
  );
}
