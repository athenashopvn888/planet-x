'use client';

import { usePathname } from "next/navigation";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";
import styles from "./SixRedLeafTopBanner.module.css";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/tv" || pathname === "/tv2" || pathname.startsWith("/tv/") || pathname.startsWith("/tv2/");
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const srl = useSixRedLeafBannerConfig();
  if (isTvBoardPath(pathname)) return null;
  if (!srl.visible) return null;

  return (
    <aside className={styles.banner} data-sixredleaf-top-banner="" aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)">
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <span className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.desktopImage}
            src={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
            alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
            width={1440}
            height={480}
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.mobileImage}
            src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
            alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
            width={800}
            height={800}
            decoding="async"
          />
        </span>
      </a>
    </aside>
  );
}
