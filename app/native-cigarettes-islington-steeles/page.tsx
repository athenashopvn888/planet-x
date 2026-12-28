import { redirect } from "next/navigation";
import { getCigaretteSnapshot, toPublicCigaretteState } from "../lib/cigaretteFeed";
import CigaretteSeasonalNotice from "../components/CigaretteSeasonalNotice";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SeoMesh from "../components/SeoMesh";
import SafeImage from "../components/SafeImage";
import { faqPageJsonLd, jsonLdScript, storeNap } from "../lib/storeNap";
import { MESH, NATIVE_CIG_FAQS } from "../lib/seoMesh";
import { getLiveMenu } from "../lib/liveMenu";
import { getItemPriceDisplay } from "../lib/itemPricing";
import styles from "../visit/visit.module.css";
import localStyles from "./page.module.css";

const PAGE_URL = `${storeNap.origin}${MESH.nativeCigs}`;

export const metadata: Metadata = {
  title: { absolute: "Native Cigarettes Islington & Steeles | Planet X Cannabis" },
  description:
    "Adults 19+: Native cigarettes at The Planet X Cannabis, 3005 Islington Ave unit 1, Humber Summit. Check /items/cigarettes for the current shelf. No health claims.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Native Cigarettes Islington & Steeles | Planet X Cannabis",
    description:
      "Cigarette category for the unit 1 plaza door on Islington Avenue at Steeles Avenue West. Confirm the live menu before you visit.",
  },
};

export const dynamic = "force-dynamic";

function isCigaretteMenuItem(category: string | undefined) {
  const key = String(category || "").trim().toUpperCase();
  return key === "CIGARETTE" || key === "CIGARETTES";
}

function cigarettePriceLabel(price: string, sku: string) {
  const display = getItemPriceDisplay(price, sku).display;
  return display || "See live menu";
}

export default async function NativeCigarettesIslingtonSteelesPage() {
  if (!toPublicCigaretteState(await getCigaretteSnapshot()).web) redirect("/items/vapes");
  const { items } = await getLiveMenu();
  const cigaretteItems = items.filter((item) => isCigaretteMenuItem(item.category));
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: storeNap.origin },
      {
        "@type": "ListItem",
        position: 2,
        name: "Native Cigarettes Islington & Steeles",
        item: PAGE_URL,
      },
    ],
  };
  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqPageJsonLd(NATIVE_CIG_FAQS, PAGE_URL)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd) }}
      />
      <Navbar />
      <CigaretteSeasonalNotice sticky />
      <section className={styles.hero}>
        <p className={styles.kicker}>Islington &amp; Steeles · Humber Summit · Adults 19+</p>
        <h1>Native cigarettes at unit 1 on Islington &amp; Steeles</h1>
        <p>
          <strong>{storeNap.brand}</strong> keeps a retail cigarette category at{" "}
          {storeNap.addressLine}. This page owns that category for the Humber Summit plaza —
          the unit 1 door on the Islington Avenue frontage, where Steeles Avenue West meets the
          lot. It is a merchandise page for one walk-in. It is not a city tobacco directory,
          not a clinic, and not a cultural or Nation statement.
        </p>
        <address className={styles.nap}>
          <div>
            <strong>Store</strong>
            <div>{storeNap.brand}</div>
          </div>
          <div>
            <strong>Address</strong>
            <div>{storeNap.streetAddress}</div>
            <div>
              {storeNap.city}, {storeNap.region} {storeNap.postalCode}
            </div>
          </div>
          <div>
            <strong>Phone</strong>
            <div>
              <a href={`tel:${storeNap.phoneIntl}`}>{storeNap.phoneDisplay}</a>
            </div>
          </div>
          <div>
            <strong>Hours</strong>
            <div>{storeNap.hoursDetail}</div>
          </div>
        </address>
        <div className={styles.actions}>
          <Link className={styles.primary} href={MESH.cigsMenu}>
            Open the cigarette menu
          </Link>
          <Link className={styles.secondary} href={MESH.visit}>
            How to find unit 1
          </Link>
          <Link className={styles.secondary} href="/">
            Homepage visit hub
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${localStyles.wide}`}>
        <h2>Packs &amp; cartons only at unit 1</h2>
        <p>
          Cigarette sales at this Islington &amp; Steeles counter are packs and cartons only.
          Adults 19+ need valid photo ID. Read each live row as a pack or a carton, then match
          that unit at the plaza door.
        </p>
        <ul className={localStyles.visitFacts}>
          <li>
            Address: 3005 Islington Ave Unit 1, North York, ON M9L 2K9
          </li>
          <li>Hours: Open 24 hours daily ({storeNap.hoursDetail})</li>
          <li>
            Phone:{" "}
            <a href={`tel:${storeNap.phoneIntl}`}>{storeNap.phoneDisplay}</a>
          </li>
          <li>
            Pocket: Islington &amp; Steeles / {storeNap.neighbourhood}, North York
          </li>
        </ul>
        <p>
          Walk in at the unit 1 plaza entrance any hour the site lists. Corridor cannabis
          delivery from this same North York store is a separate dispatcher path for nearby
          Islington, Steeles, Humber Summit, and York University area streets — confirm the
          street on the{" "}
          <Link href={MESH.delivery}>Islington &amp; Steeles delivery</Link> page. For packs
          and cartons in hand, walk in or call{" "}
          <a href={`tel:${storeNap.phoneIntl}`}>{storeNap.phoneDisplay}</a>.
        </p>
      </section>

      <section
        className={`${styles.section} ${localStyles.wide}`}
        aria-labelledby="live-cigarette-menu-heading"
      >
        <h2 id="live-cigarette-menu-heading">Live Cigarette Product-Card Grid</h2>
        <p>
          These cards load the current CIGARETTE and CIGARETTES rows from the same live store
          menu used on <Link href={MESH.cigsMenu}>/items/cigarettes</Link>. Open a card for the
          item page. Names, pictures, and prices come from that feed. This page does not invent
          a brand, a price, or a stock count.
        </p>
        {cigaretteItems.length > 0 ? (
          <div className={localStyles.productGrid}>
            {cigaretteItems.map((item) => (
              <Link
                className={localStyles.productCard}
                href={`/item/${item.slug}`}
                key={item.sku}
              >
                <div className={localStyles.productMedia}>
                  {item.image ? (
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={localStyles.productImage}
                    />
                  ) : (
                    <span className={localStyles.productPlaceholder}>{item.name[0]}</span>
                  )}
                </div>
                <div className={localStyles.productBody}>
                  <strong className={localStyles.productName}>{item.name}</strong>
                  <span className={localStyles.productPrice}>
                    {cigarettePriceLabel(item.price, item.sku)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className={localStyles.fallback}>
            The live cigarette feed is empty or gated right now. Open{" "}
            <Link href={MESH.cigsMenu}>/items/cigarettes</Link> for the current category, or
            call <a href={`tel:${storeNap.phoneIntl}`}>{storeNap.phoneDisplay}</a> before you
            travel to 3005 Islington Ave Unit 1.
          </p>
        )}
      </section>

      <section className={styles.section}>
        <h2>The plaza counter, not a second shop</h2>
        <p>
          After you turn into the lot at 3005 Islington Ave, stay on the Islington-facing
          storefront until the door marked unit 1. That single bay is the cigarette counter
          this page describes. A pin that lands deeper in the plaza, or on a neighbouring
          unit, is the wrong door. Steeles Avenue West gets you to the intersection; it does
          not add another Planet X cigarette counter.
        </p>
        <p>
          The live names, pack sizes, and posted prices sit on{" "}
          <Link href={MESH.cigsMenu}>/items/cigarettes</Link>. Use that category as the
          planning list, then match the pack at the counter. This page does not freeze a
          brand lineup or a price. If one carton matters, call{" "}
          <a href={`tel:${storeNap.phoneIntl}`}>{storeNap.phoneDisplay}</a> before you leave
          Humber Summit.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Who walks in from Steeles West</h2>
        <p>
          Shoppers already on Islington Avenue, coming along Steeles Avenue West, or finishing
          a York University / Steeles West bus trip use this same unit 1 entrance. Adults 19+
          show government-issued photo ID. Staff can point at the current cigarette shelf the
          same way they point at flower. They do not give health advice.
        </p>
        <p>
          Listed hours are {storeNap.hoursDetail}. A late bus still uses the same plaza door.
          Selection overnight is confirmed on the shelf, not by this page. Open-now questions
          belong on the <Link href={MESH.hours24}>24-hour Islington &amp; Steeles</Link> guide.
          Plaza parking and the TTC walk from the stop belong on the{" "}
          <Link href={MESH.visit}>visit page</Link>. Nicotine vapes are a separate corridor
          page.
        </p>
        <p>
          This copy does not make health, ceremonial, or cultural claims. “Native cigarettes”
          is the retail category name only.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Cigarette questions for this corridor</h2>
        <div className={localStyles.faqDetails}>
          {NATIVE_CIG_FAQS.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
        <SeoMesh current={MESH.nativeCigs} heading="Mesh — hub, visit, geo, 24-hour, tiers" />
      </section>
      <Footer />
    </main>
  );
}
