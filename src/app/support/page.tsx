import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & contact",
  description:
    "Reach the UK Casino Ranks 7 editorial desk with questions, corrections or feedback.",
};

export default function SupportPage() {
  return (
    <>
      <PageBanner
        eyebrow="Support"
        title="Message the editorial desk"
        description="Questions, factual corrections or story tips — we read every note and reply when we can."
        align="center"
      />

      <section className="mx-auto max-w-4xl px-6 md:px-10 py-14">
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <InfoChip
            icon={<Mail className="size-4" />}
            title="Email"
            text={site.email}
          />
          <InfoChip
            icon={<MessageSquare className="size-4" />}
            title="Corrections"
            text="Spot outdated bonus terms? Tell us and we will refresh the review."
          />
          <InfoChip
            icon={<ShieldCheck className="size-4" />}
            title="Gambling help"
            text="Call 0808 8020 133 for free, confidential support — 24/7."
          />
        </div>
        <ContactForm />
      </section>
    </>
  );
}

function InfoChip({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="border border-border bg-card p-4 text-center">
      <span className="mx-auto inline-flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-2 text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{text}</p>
    </div>
  );
}
