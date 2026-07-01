export type Brand = {
  slug: string;
  name: string;
  logo: string;
  url: string;
  rating: number;
  established: number;
  highlight?: string;
  accent: "emerald" | "copper" | "violet";
  bonus: {
    headline: string;
    sub: string;
  };
  freeSpins?: number;
  minDeposit?: string;
  features: string[];
  pros: string[];
  cons: string[];
  reviewIntro: string;
  reviewBody: string[];
};

export const brands: Brand[] = [
  {
    slug: "midnite",
    name: "Midnite",
    logo: "/partners/midnite-white.svg",
    url: "https://www.midnite.com/",
    rating: 4.8,
    established: 2018,
    highlight: "Reader favourite",
    accent: "emerald",
    bonus: {
      headline: "Wager £20, receive 150 bonus spins",
      sub: "New accounts must place £20 on Midnite Casino within 14 days of joining",
    },
    freeSpins: 150,
    minDeposit: "£20",
    features: [
      "Active UKGC licence",
      "150-spin welcome path",
      "Sportsbook and casino combined",
      "Smooth handheld browsing",
    ],
    pros: [
      "Generous spin-led welcome for newcomers",
      "Recognised British brand with sports crossover",
      "Polished mobile layout and navigation",
    ],
    cons: [
      "Spins expire after seven days once credited",
      "£20 stake required to unlock the package",
    ],
    reviewIntro:
      "Midnite remains a household name in UK betting, and its casino wing pairs that reputation with a spin-focused welcome that appeals to slot-first players.",
    reviewBody: [
      "Midnite has cultivated a loyal UK audience by merging sports wagering with a capable casino lobby. Sign-up is quick, and the interface prioritises thumb-friendly navigation on phones.",
      "The advertised path asks for a £20 wager on Midnite Casino within two weeks of registration. Qualifying players receive 150 spins at 10p each, with a seven-day window to use them — terms are visible before you opt in.",
      "The catalogue spans major slot providers and a respectable live-dealer section. Support holds up during busy evenings, and pages load reliably across common mobile browsers.",
    ],
  },
  {
    slug: "lottomart",
    name: "Lottomart",
    logo: "/partners/Lottomart_icon.svg",
    url: "https://lottomart.com/",
    rating: 4.7,
    established: 2017,
    highlight: "Standout mechanic",
    accent: "copper",
    bonus: {
      headline: "20 spins plus a Prize Wheel for up to 500 more",
      sub: "Opt in, wager £10+ on slots, then spin the wheel for extra rewards",
    },
    freeSpins: 20,
    minDeposit: "£10",
    features: [
      "Active UKGC licence",
      "Interactive Prize Wheel",
      "Lottery heritage with full casino",
      "Accessible £10 qualifying stake",
    ],
    pros: [
      "Prize Wheel adds upside beyond the base spins",
      "Lower £10 entry compared with many rivals",
      "Distinct lottery-rooted identity in a crowded market",
    ],
    cons: [
      "You must opt in before stakes count toward eligibility",
      "Wheel rewards and spins must be claimed within four days",
    ],
    reviewIntro:
      "Lottomart channels lottery energy into its casino product, wrapping a spin welcome inside a Prize Wheel that can unlock hundreds of additional rounds.",
    reviewBody: [
      "Lottomart differentiates itself through lottery heritage and a gamified welcome. After opting in, players stake at least £10 on slots to trigger the Prize Wheel alongside an initial batch of spins.",
      "Twenty starter spins are respectable, with meaningful upside if the wheel lands well. Unused spins should be played within 24 hours of claiming — procrastination costs value here.",
      "Popular slots are well represented, and performance on phones is dependable. Bonus wording is lengthy but transparent, which helps players judge fit before committing.",
    ],
  },
  {
    slug: "ivy-casino",
    name: "Ivy Casino",
    logo: "/partners/ivy-casino.svg",
    url: "http://ivycasino.com/",
    rating: 4.6,
    established: 2020,
    highlight: "Cash-match format",
    accent: "violet",
    bonus: {
      headline: "Up to £50 matched on your first deposit",
      sub: "25% match on £20+ opening deposit — 10x playthrough on selected titles",
    },
    minDeposit: "£20",
    features: [
      "Active UKGC licence",
      "Cash reward up to £50",
      "10x wagering on chosen games",
      "28 days to complete requirements",
    ],
    pros: [
      "Payout arrives as cash rather than locked bonus funds",
      "10x playthrough sits below many industry norms",
      "Four-week window gives room to clear conditions",
    ],
    cons: [
      "Welcome applies to first deposit only",
      "Playthrough limited to a defined game list",
    ],
    reviewIntro:
      "Ivy Casino keeps its opening offer simple: a deposit match that settles as spendable cash once wagering is satisfied — a format clarity-focused players tend to prefer.",
    reviewBody: [
      "Ivy Casino has expanded by avoiding convoluted bonus credit. Deposit £20 or more on your first funding event and earn a 25% match capped at £50, released as cash after requirements are met.",
      "The 10x wagering threshold applies on selected games — still leaner than many competitors. You have 28 days from the first deposit to finish playthrough and collect the reward.",
      "Navigation is uncomplicated, slots are curated rather than overwhelming, and live tables are growing steadily. One welcome per customer keeps expectations honest, and helpdesk replies arrive within sensible timeframes.",
    ],
  },
];

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);

export const brandUrl = (slug: string) => brandBySlug(slug)?.url ?? "#";
