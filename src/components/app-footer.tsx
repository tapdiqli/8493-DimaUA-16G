import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { footerNav, site } from "@/lib/site";

const regulatorySigns = [
  {
    src: "/signs/begambleaware.png",
    alt: "BeGambleAware",
    href: "https://www.begambleaware.org/",
  },
  {
    src: "/signs/gambling-therapy.png",
    alt: "Gambling Therapy",
    href: "https://www.gamblingtherapy.org/",
  },
  {
    src: "/signs/gbga.png",
    alt: "Gibraltar Betting and Gaming Association",
    href: "http://gbga.gi/",
  },
  {
    src: "/signs/gibraltar.png",
    alt: "Government of Gibraltar",
    href: "https://www.gibraltar.gov.gi/new/remote-gambling",
  },
  {
    src: "/signs/ibas.png",
    alt: "Independent Betting Adjudication Service",
    href: "https://www.ibas-uk.com/",
  },
  {
    src: "/signs/gamcare.png",
    alt: "GamCare",
    href: "https://www.gamcare.org.uk/",
  },
  {
    src: "/signs/gambling-commission.png",
    alt: "UK Gambling Commission",
    href: "https://www.gamblingcommission.gov.uk",
  },
] as const;

export function AppFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.name} publishes mock editorial scoreboards for UK-licensed casino
              brands. Affiliate links may earn commission without altering our scoring
              framework.
            </p>
            <p className="mt-4 inline-block rounded-sm border border-primary/25 bg-primary/5 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-primary">
              18+ · Gamble responsibly
            </p>
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {regulatorySigns.map((sign) => (
            <Link
              key={sign.alt}
              href={sign.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100"
            >
              <Image
                src={sign.src}
                alt={sign.alt}
                width={140}
                height={40}
                className="h-9 w-auto object-contain md:h-10"
              />
            </Link>
          ))}
        </div>

        <div className="mt-6 space-y-3 text-xs leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">Play within your limits.</strong> Only
            wager disposable income and set boundaries before you start. Free confidential
            support: National Gambling Helpline <strong>0808 8020 133</strong>. Self-exclude
            nationally via GamStop at gamstop.co.uk. Featured operators hold UKGC licences.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name} · {site.domain}
            </p>
            <div className="flex gap-4">
              <Link href="/legal/privacy" className="hover:text-primary">
                Privacy
              </Link>
              <Link href="/stay-in-control" className="hover:text-primary">
                Wellbeing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
