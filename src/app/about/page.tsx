import type { Metadata } from "next";
import {
  BadgeCheck,
  FlaskConical,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us & scoring framework",
  description:
    "Learn how UK Casino Ranks 7 evaluates UK-licensed operators and maintains editorial independence.",
};

export default function AboutPage() {
  const timeline = [
    {
      year: "Launch",
      title: "Reader-first mission",
      text: `${site.name} debuted in ${site.established} to help British players cut through marketing noise and compare UKGC-licensed casinos with mock editorial data.`,
    },
    {
      year: "Step 1",
      title: "Licensed brands only",
      text: "Listings require an active UK Gambling Commission licence — no exceptions.",
    },
    {
      year: "Step 2",
      title: "Transparent funding",
      text: "Affiliate commissions keep the site free, yet they never dictate scores.",
    },
    {
      year: "Step 3",
      title: "Live account testing",
      text: "Reviewers register, deposit and play through each platform personally.",
    },
  ];

  const team = [
    {
      name: "Sarah Whitfield",
      role: "Lead editor",
      bio: "Former consumer journalist covering regulated entertainment and digital payments.",
    },
    {
      name: "Marcus Cole",
      role: "Casino analyst",
      bio: "Former dealer who now benchmarks libraries, RTP disclosures and UX quality.",
    },
    {
      name: "Research desk",
      role: "Verification",
      bio: "Maintains licence records, bonus terms and scheduled platform retests.",
    },
  ];

  return (
    <>
      <PageBanner
        eyebrow="About"
        title="Independent scoreboards for British players"
        description={`${site.name} exists to simplify choices among UKGC-licensed casinos — using mock data, plain language and a transparent scoring framework.`}
      />

      <section className="mx-auto max-w-5xl px-6 md:px-10 py-14">
        <div className="relative space-y-0 border-l-2 border-primary/30 pl-8">
          {timeline.map((item, i) => (
            <div key={item.title} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[calc(2rem+5px)] top-1 size-2.5 rounded-full bg-copper" />
              <p className="text-xs font-bold uppercase tracking-widest text-copper">
                {item.year}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              {i === timeline.length - 1 && (
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Target className="size-3.5" /> Framework continues below
                </span>
              )}
            </div>
          ))}
        </div>

        <div id="framework" className="mt-16 scroll-mt-24 panel-left p-8">
          <h2 className="flex items-center gap-2 font-display text-3xl font-semibold">
            <Scale className="size-6 text-primary" />
            How scoring works
          </h2>
          <p className="mt-4 leading-relaxed text-foreground/90">
            Reviews follow a fixed sequence: confirm the UKGC licence, open a real account,
            test deposits and gameplay, then evaluate support responsiveness.
          </p>
          <p className="mt-4 leading-relaxed text-foreground/90">
            Four weighted categories — security, performance, promotional fairness and
            catalogue quality — produce the final rating. We revisit listings whenever terms
            or platforms change materially.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { icon: <BadgeCheck className="size-5" />, label: "Licence verified" },
              { icon: <FlaskConical className="size-5" />, label: "Hands-on tests" },
              { icon: <ShieldCheck className="size-5" />, label: "No paid ranks" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 border border-border bg-card p-4 text-sm font-semibold"
              >
                <span className="text-primary">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-copper">
            <Users className="size-3.5" /> Editorial team
          </span>
          <div className="mt-8 divide-y divide-border border border-border bg-card">
            {team.map((person) => (
              <div key={person.name} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary font-display text-lg font-semibold text-primary-foreground">
                  {person.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{person.name}</h3>
                  <p className="text-sm font-semibold text-copper">{person.role}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
