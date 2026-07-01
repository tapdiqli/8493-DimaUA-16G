import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { CasinoTile } from "@/components/casino-tile";
import { ListingStrip } from "@/components/listing-strip";
import { Badge } from "@/components/ui/badge";
import { brands } from "@/data/brands";
import { getListings, heroContent } from "@/data/listings";

export const metadata: Metadata = {
  title: `Top picks | ${heroContent.pageTitle}`,
  description:
    "UK Casino Ranks 7 lists the highest-scoring UK-licensed online casinos — evaluated on bonus clarity, platform quality and game selection.",
};

export default function TopPicksPage() {
  const listings = getListings();
  const ranked = [...brands].sort((a, b) => b.rating - a.rating);

  return (
    <>
      <PageBanner
        eyebrow="Top picks"
        title="Highest-scoring UK casinos for 2026"
        description="Each brand below holds a UK Gambling Commission licence and has been assessed using our mock editorial framework. Scores shift when terms or platforms change."
      >
        <div className="flex flex-wrap gap-3">
          <Badge variant="default">{listings.length} operators scored</Badge>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Info className="size-4" /> 18+ · Ad · T&Cs apply
          </span>
        </div>
      </PageBanner>

      <section className="mx-auto max-w-6xl px-6 md:px-10 pb-10">

        <div className="mt-14 space-y-4">
          <h2 className="font-display text-xl font-semibold">Timeline breakdown</h2>
          <p className="text-sm text-muted-foreground">
            Vertical reviews with bonus summaries and outbound links — mock data only.
          </p>
          <div className="mt-6 space-y-4">
            {ranked.map((brand, i) => (
              <CasinoTile key={brand.slug} brand={brand} rank={i + 1} layout="timeline" />
            ))}
          </div>
        </div>

        <div className="mt-14 panel-left p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">How to read the scoreboard</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Positions combine licensing checks, usability, promotional fairness and catalogue
            breadth. A higher slot does not guarantee personal fit — read individual reviews
            and only gamble with money you can afford to lose.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Need context? Visit our{" "}
            <Link href="/guides" className="font-semibold text-primary hover:underline">
              guides hub
            </Link>{" "}
            or{" "}
            <Link href="/support" className="font-semibold text-primary hover:underline">
              contact the desk
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
