export const site = {
  name: "UK Casino Ranks 7",
  shortName: "UCR7",
  domain: "ukcasinoranks7.com",
  url: "https://ukcasinoranks7.com",
  tagline: "Independent scoreboards for UK-licensed casino brands",
  email: "team@ukcasinoranks7.com",
  established: 2025,
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Top Picks", href: "/top-picks" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Top casino picks", href: "/top-picks" },
      { label: "How-to guides", href: "/guides" },
      { label: "Who we are", href: "/about" },
      { label: "Get support", href: "/support" },
    ],
  },
  {
    title: "Wellbeing",
    items: [
      { label: "Stay in control", href: "/stay-in-control" },
      { label: "GamStop overview", href: "/stay-in-control#gamstop" },
      { label: "Help & helplines", href: "/stay-in-control#helplines" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Scoring framework", href: "/about#framework" },
    ],
  },
];

export const regulatoryLinks = [
  { label: "GamStop", href: "https://www.gamstop.co.uk/" },
  { label: "BeGambleAware", href: "https://www.begambleaware.org/" },
  { label: "GamCare", href: "https://www.gamcare.org.uk/" },
  { label: "Safer Gambling Standard", href: "https://www.safergamblingstandard.org.uk/" },
] as const;
