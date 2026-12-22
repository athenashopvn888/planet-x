import { loadFleetArticles } from "./lib/fleet/articles";
import { SHOW_CIGARETTES, isCigarettePath } from "./lib/siteConfig";
const withoutCigaretteUrls = (entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
  SHOW_CIGARETTES ? entries : entries.filter((entry) => !isCigarettePath(new URL(entry.url).pathname));

import { getLiveMenu } from "./lib/liveMenu";
import type { MetadataRoute } from "next";
import { DELIVERY_GUIDE_REGISTRY } from "./lib/deliveryGuideRegistry";
import { TIER_CONFIG, CATEGORY_CONFIG } from "./lib/products";
import { SEO_PAGES } from "./lib/seoPages";
import { MESH } from "./lib/seoMesh";
import { storeClaimsOpen24Hours } from "./lib/storeNap";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { GUIDE_REGISTRY } from "./lib/guideRegistry";

// Products come from the same loader as /api/tv-data on every request.
export const dynamic = "force-dynamic";

// ONE product loader (same as /api/tv-data), filled per request by __loadMenuData(). Grok 2026-10-09.
let __menu!: Awaited<ReturnType<typeof getLiveMenu>>;
async function __loadMenuData(): Promise<void> {
  __menu = await getLiveMenu();

}

const BASE = "https://www.theplanetx.ca";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await __loadMenuData();
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/weed-dispensary-north-york`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...(storeClaimsOpen24Hours()
      ? [{ url: `${BASE}/24-hour-islington-steeles-dispensary`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.85 }]
      : []),
    { url: `${BASE}/cannabis-delivery-islington-steeles`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}${MESH.nativeCigs}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}${MESH.nicotineVape}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/vape-shop-islington-steeles`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/hours`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/delivery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
  ];

  /* Tier pages */
  const tierPages: MetadataRoute.Sitemap = Object.values(TIER_CONFIG).map((t) => ({
    url: `${BASE}/${t.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  /* Item category pages */
  const itemPages: MetadataRoute.Sitemap = Object.values(CATEGORY_CONFIG).map((c) => ({
    url: `${BASE}/items/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  /* Flower detail pages */
  const flowerPages: MetadataRoute.Sitemap = __menu.flowers.map((f) => ({
    url: `${BASE}/flower/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  /* Item detail pages */
  const itemDetailPages: MetadataRoute.Sitemap = __menu.items.map((i) => ({
    url: `${BASE}/item/${i.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  /* SEO landing pages */
  const redirectedSeoPages = new Set([
    "weed-store-near-north-york",
    "dispensary-near-me-islington-steeles",
    "islington-steeles-weed-dispensary",
  ]);
  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.filter((p) => !redirectedSeoPages.has(p.slug)).map((p) => ({
    url: `${BASE}/info/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const resourcePages: MetadataRoute.Sitemap = RESOURCE_PAGES.map((page) => ({
    url: page.slug ? `${BASE}/resources/${page.slug}` : `${BASE}/weed-resources`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: page.slug ? 0.65 : 0.75,
  }));

  const terpenesArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/terpenes-on-cannabis-labels`,
      lastModified: "2026-10-26",
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const spectrumArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/full-spectrum-vs-broad-spectrum-vs-isolate`,
      lastModified: "2026-11-02",
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const hydroSoilArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/hydro-vs-soil-weed`,
      lastModified: "2026-11-16",
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const droArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-does-dro-mean-weed`,
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const hazeArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-does-haze-mean-weed`,
      lastModified: "2026-12-22",
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = [...GUIDE_REGISTRY, ...DELIVERY_GUIDE_REGISTRY].map((guide) => ({
    url: `${BASE}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const guideIndex: MetadataRoute.Sitemap = [
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      const codedSlugs = new Set(RESOURCE_PAGES.map((page) => page.slug));
      fleetArticlePages = loaded.articles.filter((article) => !codedSlugs.has(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }

  return withoutCigaretteUrls([
    ...guideIndex,
    ...guidePages,
    ...staticPages, ...tierPages, ...itemPages, ...flowerPages, ...itemDetailPages, ...seoPages, ...resourcePages, ...terpenesArticle, ...spectrumArticle, ...hydroSoilArticle, ...droArticle, ...hazeArticle, ...fleetArticlePages]);
}
