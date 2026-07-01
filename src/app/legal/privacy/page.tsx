import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How UK Casino Ranks 7 handles information on this mock editorial website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy policy"
        description="We respect your privacy. This mock site collects nothing beyond what your browser sends by default."
        align="center"
      />
      <section className="mx-auto max-w-3xl px-6 md:px-10 py-14">
        <div className="space-y-8 text-foreground/90">
          <Block title="Who is responsible?">
            <p>
              {site.name} ({site.domain}) is presented as a mock editorial property. Contact{" "}
              {site.email} with any queries about this demonstration site.
            </p>
          </Block>
          <Block title="Information we collect">
            <p>This demonstration website does not connect to external APIs. We do not:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Transmit contact form submissions to a server.</li>
              <li>Store marketing click identifiers or tracking pixels.</li>
              <li>Use Cloudflare or third-party analytics integrations.</li>
            </ul>
            <p className="mt-3">
              Standard web server logs (IP address, browser type) may exist if you deploy this
              project — configure hosting privacy settings accordingly.
            </p>
          </Block>
          <Block title="How data is used">
            <p>
              Any information entered into the mock contact form stays in your browser session
              only. We do not sell personal information.
            </p>
          </Block>
          <Block title="Your rights">
            <p>
              For a production deployment, you may request access, correction or deletion of
              personal data by emailing {site.email}, or lodge a complaint with the ICO.
            </p>
          </Block>
          <p className="text-sm text-muted-foreground">Last updated: July 2026.</p>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3 border-l-4 border-primary pl-5">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
