import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { OutboundLink } from "@/components/outbound-link";
import { BriefingPreview } from "@/components/briefing-preview";
import {
  briefingBySlug,
  briefings,
  type ContentBlock,
} from "@/data/briefings";
import { brands } from "@/data/brands";
import { formatUkDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return briefings.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const briefing = briefingBySlug(slug);
  if (!briefing) return { title: "Briefing not found" };
  return {
    title: briefing.title,
    description: briefing.excerpt,
    openGraph: {
      type: "article",
      title: briefing.title,
      description: briefing.excerpt,
      publishedTime: briefing.date,
    },
  };
}

export default async function BriefingArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const briefing = briefingBySlug(slug);
  if (!briefing) notFound();

  const related = briefings
    .filter((a) => a.slug !== briefing.slug && a.category === briefing.category)
    .slice(0, 2);
  const fallback = briefings.filter((a) => a.slug !== briefing.slug).slice(0, 2);
  const relatedBriefings = related.length ? related : fallback;
  const topBrand = brands[0];

  return (
    <>
      <section className="border-b border-border">
        <div className={cn("bg-gradient-to-br px-6 py-14 md:px-10", briefing.cover)}>
          <div className="mx-auto max-w-3xl">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-sm text-foreground/80 hover:text-primary"
            >
              <ChevronLeft className="size-4" /> Back to guides
            </Link>
            <Badge className="mt-6" variant="secondary">
              {briefing.category}
            </Badge>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              {briefing.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span>{briefing.author}</span>
              <span aria-hidden>·</span>
              <span>{formatUkDate(briefing.date)}</span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-4" /> {briefing.readingTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 md:px-10 py-12">
        <p className="text-lg leading-relaxed text-foreground/90">{briefing.excerpt}</p>
        <div className="mt-8 space-y-5">
          {briefing.content.map((block, i) => (
            <BlockRenderer key={i} block={block} />
          ))}
        </div>

        <Separator className="my-10" />

        <div className="panel-left p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Desk recommendation
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold">
            Explore {topBrand.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {topBrand.bonus.headline} — {topBrand.bonus.sub}. Set limits and play
            responsibly.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <OutboundLink slug={topBrand.slug}>Visit {topBrand.name}</OutboundLink>
            <Link
              href="/top-picks"
              className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
            >
              Compare top picks
            </Link>
          </div>
          <p className="mt-3 text-[10px] text-muted-foreground">18+ · Ad · T&Cs apply</p>
        </div>
      </article>

      <section className="border-t border-border bg-muted/30 py-14">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <h2 className="font-display text-2xl font-semibold">Related briefings</h2>
          <div className="mt-6 space-y-4">
            {relatedBriefings.map((b) => (
              <BriefingPreview key={b.slug} briefing={b} variant="minimal" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="pt-4 font-display text-2xl font-semibold">{block.text}</h2>
      );
    case "p":
      return <p className="leading-relaxed text-foreground/90">{block.text}</p>;
    case "ul":
      return (
        <ul className="space-y-2 border-l-2 border-primary/30 pl-4">
          {block.items.map((item) => (
            <li key={item} className="text-foreground/90">
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-4 border-copper bg-muted/50 p-5 font-display text-lg italic">
          <Quote className="mb-2 size-5 text-copper" />
          {block.text}
        </blockquote>
      );
    default:
      return null;
  }
}
