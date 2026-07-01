import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { brands } from "@/data/brands";
import { briefings } from "@/data/briefings";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes = [
    "",
    "/top-picks",
    "/guides",
    "/about",
    "/stay-in-control",
    "/support",
    "/legal/privacy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const brandRoutes = brands.map((b) => ({
    url: `${base}/top-picks/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const briefingRoutes = briefings.map((a) => ({
    url: `${base}/briefings/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...brandRoutes, ...briefingRoutes];
}
