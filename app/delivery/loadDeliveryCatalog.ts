import menu from "./delivery-menu.json";
import { DELIVERY_CATALOG_URL, DELIVERY_STORE_ID, resolveDeliveryMenu } from "./deliveryCatalog";

type DeliveryProduct = (typeof menu.products)[number];

const snapshot = menu.products;

/** Last live menu in this server process. A failed read uses it, then the shipped snapshot. */
let lastGood: DeliveryProduct[] | null = null;

export async function loadDeliveryCatalog(): Promise<DeliveryProduct[]> {
  try {
    const response = await fetch(DELIVERY_CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = null;
    }
    const decided = resolveDeliveryMenu<DeliveryProduct>({
      status: response.status,
      data,
      storeId: DELIVERY_STORE_ID,
      saved: lastGood,
      snapshot,
    });
    if (decided.saved && decided.saved !== lastGood) {
      lastGood = decided.saved;
      return decided.products;
    }
    if (lastGood && decided.products === lastGood) {
      console.warn("[delivery] catalog payload was not usable; serving the last good menu");
      return lastGood;
    }
    console.warn("[delivery] catalog payload was not usable; serving the shipped menu");
    return snapshot;
  } catch {
    if (lastGood && lastGood.length > 0) {
      console.warn("[delivery] catalog fetch failed; serving the last good menu");
      return lastGood;
    }
    console.warn("[delivery] catalog fetch failed; serving the shipped menu");
    return snapshot;
  }
}
