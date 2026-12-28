import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("native cigarettes Islington & Steeles LP keeps URL identity and adds the live SCC01 package", () => {
  const page = read("app/native-cigarettes-islington-steeles/page.tsx");
  const mesh = read("app/lib/seoMesh.ts");
  const sitemap = read("app/sitemap.ts");
  const home = read("app/HomePageClient.tsx");
  const footer = read("app/components/Footer.tsx");
  const items = read("app/items/[category]/page.tsx");
  const nativeSmokes = read("app/resources/resourceData.ts");

  assert.match(page, /title: \{ absolute: "Native Cigarettes Islington & Steeles \| Planet X Cannabis" \}/);
  assert.match(page, /<h1>Native cigarettes at unit 1 on Islington &amp; Steeles<\/h1>/);
  assert.match(page, /alternates: \{ canonical: PAGE_URL \}/);
  assert.match(page, /getLiveMenu/);
  assert.match(page, /CIGARETTE/);
  assert.match(page, /CIGARETTES/);
  assert.match(page, /\/item\/\$\{item\.slug\}/);
  assert.match(page, /MESH\.cigsMenu/);
  assert.match(page, /Packs &amp; cartons only/);
  assert.match(page, /packs and cartons only/i);
  assert.match(page, /3005 Islington Ave Unit 1, North York, ON M9L 2K9/);
  assert.match(page, /Open 24 hours daily/);
  assert.match(page, /tel:\$\{storeNap\.phoneIntl\}/);
  assert.match(page, /BreadcrumbList/);
  assert.match(page, /Native Cigarettes Islington & Steeles/);
  assert.match(page, /faqPageJsonLd\(NATIVE_CIG_FAQS, PAGE_URL\)/);
  assert.match(page, /<details /);
  assert.doesNotMatch(page, /loose cigarette|single cigarette|loose sales/i);
  assert.doesNotMatch(mesh, /loose cigarette|single cigarette|loose sales/i);

  const cigFaqs = mesh.split("export const NATIVE_CIG_FAQS")[1].split("export const GEO_FAQS")[0];
  assert.ok((cigFaqs.match(/q: "/g) || []).length >= 5);
  assert.match(cigFaqs, /packs and cartons only/);
  assert.match(cigFaqs, /Open 24 hours daily/);
  assert.match(cigFaqs, /live store menu/);
  assert.match(cigFaqs, /valid government photo ID/);
  assert.match(cigFaqs, /walk-in/);
  assert.match(cigFaqs, /Does unit 1 on Islington keep a Native cigarette shelf\?/);

  assert.match(sitemap, /MESH\.nativeCigs/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(home, /MESH\.nativeCigs/);
  assert.match(footer, /\/native-cigarettes-islington-steeles/);
  assert.match(items, /MESH\.nativeCigs/);
  assert.match(nativeSmokes, /native-smokes/);
});
