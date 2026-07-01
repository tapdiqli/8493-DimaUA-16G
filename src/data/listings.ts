import { brands } from "@/data/brands";

export interface CasinoListing {
  id: string;
  name: string;
  logo: string;
  bonusText: string;
  partnerUrl: string;
  isMobile: boolean;
  order: number;
}

export const mockListings: CasinoListing[] = brands.map((brand, index) => ({
  id: `listing-${brand.slug}`,
  name: brand.name,
  logo: brand.logo,
  bonusText: brand.bonus.headline,
  partnerUrl: brand.url,
  isMobile: false,
  order: index + 1,
}));

export const heroContent = {
  pageTitle: "UK Casino Ranks 7 — scored picks & player briefings",
  headText: "Find standout UKGC-approved casino platforms",
  headParagraph:
    "We compare licensed operators using hands-on checks, plain-English breakdowns and weekly briefing notes for players in Great Britain.",
};

export function getListings(): CasinoListing[] {
  return [...mockListings].sort((a, b) => a.order - b.order);
}
