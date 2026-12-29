import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const bannerConfig = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const css = fs.readFileSync("app/components/SixRedLeafTopBanner.module.css", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");
const layout = fs.readFileSync("app/layout.tsx", "utf8");
const tvLayout = fs.readFileSync("app/tv/layout.tsx", "utf8");
const tv2Layout = fs.readFileSync("app/tv2/layout.tsx", "utf8");

test("SixRedLeaf banner is a client component with TV board exclusion", () => {
  assert.match(banner, /^'use client';/m);
  assert.match(banner, /usePathname/);
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /return null/);
});

test("SixRedLeaf banner uses sponsored link and CLS-safe images", () => {
  assert.match(banner, /useSixRedLeafBannerConfig\(\)/);
  assert.match(banner, /!srl\.visible/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /srl\.desktopImage \?\? "\/images\/sixredleaf-delivery-desktop\.webp"/);
  assert.match(banner, /srl\.mobileImage \?\? "\/images\/sixredleaf-delivery-mobile\.webp"/);
  assert.match(bannerConfig, /"use client";/);
  assert.match(bannerConfig, /https:\/\/sixredleaf.com\/delivery/);
  assert.match(bannerConfig, /fleet_banner_config\?id=eq\.srl_top_banner/);
  assert.match(bannerConfig, /const HIDDEN_CONFIG[\s\S]*visible:\s*false/);
  assert.match(bannerConfig, /useState<SixRedLeafBannerConfig>\(HIDDEN_CONFIG\)/);
  assert.match(bannerConfig, /row\.enabled !== true/);
  assert.match(bannerConfig, /setConfig\(HIDDEN_CONFIG\)/);
  assert.doesNotMatch(bannerConfig, /fail-open/);
  assert.match(banner, /target="_blank"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery \(Sponsored\)"/);
  assert.match(banner, /alt="Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)"/);
  assert.match(banner, /width=\{1440\}/);
  assert.match(banner, /height=\{480\}/);
  assert.match(banner, /width=\{800\}/);
  assert.match(banner, /height=\{800\}/);
  assert.match(banner, /\/images\/sixredleaf-delivery-desktop\.webp/);
  assert.match(banner, /\/images\/sixredleaf-delivery-mobile\.webp/);
});

test("SixRedLeaf banner sits below the store navigator on public pages", () => {
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
  assert.ok(navbar.indexOf('id="main-nav"') < navbar.indexOf("<SixRedLeafTopBanner />"));
  assert.doesNotMatch(layout, /SixRedLeafTopBanner/);
  assert.doesNotMatch(tvLayout, /SixRedLeafTopBanner/);
  assert.doesNotMatch(tv2Layout, /SixRedLeafTopBanner/);
});

test("SixRedLeaf banner stays hidden unless the fleet switch explicitly enables this store", async () => {
  const { parseSixRedLeafBannerConfig } = await import("../app/components/useSixRedLeafBannerConfig.ts");

  assert.equal(parseSixRedLeafBannerConfig(null).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ href: "https://example.com" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "PLX" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["PLX01"] }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["planet-x"] }]).visible, false);

  const shown = parseSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: ["OTHER"],
      href: " https://sixredleaf.com/custom ",
      desktop_image: " https://cdn.example/desktop.webp ",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");
});

test("SixRedLeaf banner is contained, rounded, and swaps at 768px", () => {
  assert.match(css, /max-width:\s*1200px/);
  assert.match(css, /border-radius:\s*12px/);
  assert.match(css, /overflow:\s*hidden/);
  assert.match(css, /@media \(min-width: 768px\)/);
  assert.ok(fs.existsSync("public/images/sixredleaf-delivery-desktop.webp"));
  assert.ok(fs.existsSync("public/images/sixredleaf-delivery-mobile.webp"));
});
