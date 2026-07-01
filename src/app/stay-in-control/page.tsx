import type { Metadata } from "next";
import {
  Clock,
  HeartHandshake,
  Phone,
  PiggyBank,
  ShieldCheck,
} from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Stay in control — responsible gambling resources",
  description:
    "Tools, GamStop information and free support for UK players who want to stay in control.",
};

export default function StayInControlPage() {
  const resources = [
    {
      icon: <PiggyBank className="size-5" />,
      title: "Deposit limits",
      text: "UK-licensed sites must let you cap spending daily, weekly and monthly.",
    },
    {
      icon: <Clock className="size-5" />,
      title: "Session reminders",
      text: "Timers and reality checks highlight how long you have been playing.",
    },
    {
      icon: <ShieldCheck className="size-5" />,
      title: "Cool-off breaks",
      text: "Request a temporary pause from 24 hours to several weeks at any time.",
    },
  ];

  const faqs = [
    {
      q: "When should I seek help?",
      a: "Warning signs include betting beyond your means, chasing losses, hiding activity from others or feeling restless when not playing. Support is free and confidential.",
    },
    {
      q: "Time-out vs GamStop — what differs?",
      a: "A time-out applies to one operator for a shorter window. GamStop blocks every participating UKGC site nationally for six months, one year, five years or indefinitely.",
    },
    {
      q: "Can I end GamStop early?",
      a: "Fixed-term exclusions expire automatically. Indefinite blocks require a waiting period and an active request to lift.",
    },
    {
      q: "Is support free?",
      a: "Yes. The National Gambling Helpline and GamCare provide confidential advice at no charge. GamStop registration is also free.",
    },
  ];

  return (
    <>
      <PageBanner
        eyebrow="Wellbeing"
        title="Keep gambling a choice you control"
        description="Most UK players enjoy casinos without harm. If it starts to feel compulsive, practical tools and professional support can help."
      />

      <section className="mx-auto max-w-5xl px-6 md:px-10 py-14">
        <div className="space-y-3">
          {resources.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 border border-border bg-card p-5 sm:flex-row sm:items-center"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                {item.icon}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          id="helplines"
          className="mt-12 scroll-mt-24 border-2 border-secondary/40 bg-secondary/5 p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-secondary">
                <HeartHandshake className="size-5" />
                <span className="text-sm font-bold uppercase tracking-wider">
                  Immediate support
                </span>
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold">
                National Gambling Helpline
              </h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                Confidential advisers are available for you and family members — 24 hours
                a day.
              </p>
            </div>
            <a
              href="tel:08088020133"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-secondary px-6 py-3 font-display text-lg font-semibold text-secondary-foreground"
            >
              <Phone className="size-5" /> 0808 8020 133
            </a>
          </div>
        </div>

        <div id="gamstop" className="mt-12 scroll-mt-24 space-y-4">
          <h2 className="font-display text-3xl font-semibold">GamStop explained</h2>
          <p className="leading-relaxed text-foreground/90">
            GamStop is the UK&apos;s free self-exclusion service. Register in minutes to block
            access to all participating UKGC operators — for six months, one year, five years
            or indefinitely. Visit{" "}
            <a
              href="https://www.gamstop.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              gamstop.co.uk
            </a>{" "}
            to enrol.
          </p>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-3xl font-semibold">Questions answered</h2>
          <Accordion type="single" collapsible className="mt-6 space-y-2">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="font-display">{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
