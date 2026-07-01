import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScoreRing } from "@/components/score-ring";
import { OutboundLink } from "@/components/outbound-link";
import { CasinoTile } from "@/components/casino-tile";
import { brandBySlug, brands } from "@/data/brands";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return { title: "Brand not found" };
  return {
    title: `${brand.name} review — offer, platform & verdict`,
    description: brand.reviewIntro,
  };
}

export default async function BrandReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();

  const alternatives = brands.filter((b) => b.slug !== brand.slug).slice(0, 2);

  return (
    <>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-6 md:px-10 py-8 md:py-12">
          <Link
            href="/top-picks"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            <ChevronLeft className="size-4" /> Back to top picks
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_240px]">
            <div>
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={200}
                height={54}
                unoptimized
                className="h-12 w-auto object-contain"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <ScoreRing score={brand.rating} size={52} />
                <span className="font-display text-xl font-semibold">
                  {brand.rating.toFixed(1)} / 5
                </span>
                {brand.highlight && <Badge variant="secondary">{brand.highlight}</Badge>}
              </div>
              <p className="mt-4 max-w-xl text-muted-foreground">{brand.reviewIntro}</p>
            </div>

            <aside className="panel-copper p-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Opening package
              </p>
              <p className="mt-2 font-display text-xl font-semibold">{brand.bonus.headline}</p>
              <p className="mt-1 text-sm text-muted-foreground">{brand.bonus.sub}</p>
              <OutboundLink slug={brand.slug} className="mt-5 w-full">
                Join {brand.name}
              </OutboundLink>
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                18+ · Ad · T&Cs apply
              </p>
            </aside>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-6 md:px-10 py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_220px]">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                {brand.name} — editorial review
              </h2>
              {brand.reviewBody.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-foreground/90">
                  {p}
                </p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="panel-left p-5">
                <h3 className="font-display text-lg font-semibold text-primary">Strengths</h3>
                <ul className="mt-3 space-y-2">
                  {brand.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel-violet p-5">
                <h3 className="font-display text-lg font-semibold text-violet">Drawbacks</h3>
                <ul className="mt-3 space-y-2">
                  {brand.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm">
                      <Minus className="mt-0.5 size-4 shrink-0 text-violet" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">
                Ready to explore {brand.name}?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Create an account to claim the opening package. Set limits first and gamble
                only with disposable income.
              </p>
              <OutboundLink slug={brand.slug} variant="secondary" className="mt-4">
                Visit {brand.name}
              </OutboundLink>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-8 lg:h-fit">
            <div className="border border-border bg-card p-5">
              <h3 className="font-display font-semibold">Quick facts</h3>
              <Separator className="my-3" />
              <FactRow label="Score" value={`${brand.rating.toFixed(1)}/5`} />
              <FactRow label="Founded" value={`${brand.established}`} />
              {brand.minDeposit && <FactRow label="Min. stake" value={brand.minDeposit} />}
            </div>
            <div className="border border-border bg-card p-5">
              <h3 className="font-display font-semibold">Highlights</h3>
              <Separator className="my-3" />
              <ul className="space-y-2">
                {brand.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-border bg-muted/30 py-14">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <h2 className="font-display text-2xl font-semibold">Compare alternatives</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {alternatives.map((b) => (
              <CasinoTile key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
