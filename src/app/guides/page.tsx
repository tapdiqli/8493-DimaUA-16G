import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, GraduationCap, ShieldCheck, Smartphone } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { BriefingPreview } from "@/components/briefing-preview";
import { guideBriefings } from "@/data/briefings";

export const metadata: Metadata = {
  title: "Player guides & strategies",
  description:
    "Practical UK casino guides covering bonuses, mobile play, RTP, variance and safer gambling — written in clear English.",
};

export default function GuidesPage() {
  const pathways = [
    {
      icon: <GraduationCap className="size-5" />,
      step: "01",
      title: "First account checklist",
      text: "Verify licences, understand payments and learn essential terminology.",
      href: "/briefings/choosing-a-ukgc-casino-checklist",
    },
    {
      icon: <Smartphone className="size-5" />,
      step: "02",
      title: "Mobile benchmarks",
      text: "Identify handheld casinos that load quickly and surface controls easily.",
      href: "/briefings/mobile-casino-benchmarks",
    },
    {
      icon: <Compass className="size-5" />,
      step: "03",
      title: "RTP & variance",
      text: "Match slot profiles to your budget by understanding both metrics.",
      href: "/briefings/rtp-and-variance-primer",
    },
    {
      icon: <ShieldCheck className="size-5" />,
      step: "04",
      title: "Stay in control",
      text: "Limits, GamStop and free support when gambling stops feeling fun.",
      href: "/stay-in-control",
    },
  ];

  return (
    <>
      <PageBanner
        eyebrow="Guides"
        title="Knowledge beats impulse"
        description="Structured pathways covering the questions British players raise most. Follow a route or jump straight into a briefing."
      />

      <section className="mx-auto max-w-6xl px-6 md:px-10 py-12">
        <div className="space-y-0 border border-border bg-card">
          {pathways.map((path) => (
            <Link
              key={path.step}
              href={path.href}
              className="group flex flex-col gap-4 border-b border-border p-6 transition-colors last:border-b-0 hover:bg-muted/40 sm:flex-row sm:items-center"
            >
              <span className="font-display text-4xl font-bold text-primary/30">{path.step}</span>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                {path.icon}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-semibold">{path.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{path.text}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Open <ArrowRight className="size-4 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 md:px-10 pb-16">
        <h2 className="font-display text-2xl font-semibold">Full guide library</h2>
        <div className="mt-6">
          {guideBriefings.map((briefing) => (
            <BriefingPreview key={briefing.slug} briefing={briefing} variant="minimal" />
          ))}
        </div>
      </section>
    </>
  );
}
