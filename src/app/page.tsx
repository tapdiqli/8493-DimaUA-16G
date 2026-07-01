import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Layers,
  Scale,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CasinoTile } from "@/components/casino-tile";
import { ListingStrip } from "@/components/listing-strip";
import { brands } from "@/data/brands";
import { getListings, heroContent } from "@/data/listings";

export const metadata: Metadata = {
  title: heroContent.pageTitle,
};

export default function HomePage() {
  const listings = getListings();
  const topBrands = [...brands].sort((a, b) => b.rating - a.rating);

  const framework = [
    {
      icon: <Scale className="size-5" />,
      title: "Licence verification",
      text: "We only score operators holding an active UK Gambling Commission licence.",
    },
    {
      icon: <ClipboardCheck className="size-5" />,
      title: "Hands-on checks",
      text: "Reviewers open accounts, fund wallets and play through each platform.",
    },
    {
      icon: <BookOpen className="size-5" />,
      title: "Readable terms",
      text: "Wagering rules, expiry dates and stake caps translated into plain English.",
    },
    {
      icon: <Layers className="size-5" />,
      title: "Catalogue depth",
      text: "Slots, live tables and software partners weighed equally in every score.",
    },
  ];

  const faqs = [
    {
      q: "Is UK Casino Ranks 7 free to use?",
      a: "Yes. Readers never pay for access. We may earn affiliate commission when you join through outbound links, yet scores follow our checklist — not commercial deals.",
    },
    {
      q: "How often are scores refreshed?",
      a: "We revisit listings whenever bonus terms or platform quality shifts materially. Major updates are noted in our briefings section.",
    },
    {
      q: "Do operators pay for placement?",
      a: "No. Paid ranking slots are not offered. Weak support or opaque promotions will lower a score regardless of partnerships.",
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="aurora pointer-events-none absolute inset-0 -z-10" />
        <div className="grid-fade pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:px-10 ">
          <div className="flex flex-col justify-center py-5 md:py-10">
            <Badge variant="secondary" className="mb-5 w-fit">
              July 2026 update · Mock editorial data
            </Badge>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl">
              Find standout{" "}
              <span className="neon-text">UKGC-approved</span> casino platforms
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {heroContent.headParagraph}
            </p>
            <div className="mt-8 hidden md:flex flex-wrap gap-3">
              <Button asChild variant="outline" size="lg">
                <Link href="/guides">Browse guides</Link>
              </Button>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 md:px-10 py-12">
        <div className="hidden md:flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-copper">
              Featured listings
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              Swipe through this week&apos;s picks
            </h2>
          </div>
          <Link href="/top-picks" className="text-sm font-semibold text-primary hover:underline">
            Full scoreboard
          </Link>
        </div>
        <div className="md:mt-6">
          <ListingStrip listings={listings} />
        </div>
      </section>

      <section className="border-y border-border bg-card/50 py-14">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-copper">
            Scoring framework
          </p>
          <h2 className="mt-2 max-w-xl font-display text-3xl font-semibold">
            Four checkpoints behind every rating
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {framework.map((item) => (
              <div key={item.title} className="panel-left p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  {item.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 md:px-10 py-14">
        <h2 className="font-display text-2xl font-semibold">Editor&apos;s shortlist</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {topBrands.map((brand, i) => (
            <CasinoTile key={brand.slug} brand={brand} rank={i + 1} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 md:px-10 py-14">
        <h2 className="font-display text-2xl font-semibold">Common questions</h2>
        <Accordion type="single" collapsible className="mt-6 space-y-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
