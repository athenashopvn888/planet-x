export const DELIVERY_STORE_ID = "PX";
export const DELIVERY_CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog?store=PX";

/**
 * A non-empty, same-store, priced catalog is the menu.
 * A 50-product floor rejected the live 49-product catalog.
 * Version ids and import times are not store signals.
 */
export function validDeliveryProducts<T>(raw: unknown): T[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is T => isPricedDeliveryProduct(entry));
}

function isPricedDeliveryProduct(entry: unknown): boolean {
  if (!entry || typeof entry !== "object") return false;
  const product = entry as {
    publicProductId?: unknown;
    name?: unknown;
    tier?: unknown;
    images?: unknown;
    priceOptions?: unknown;
  };
  if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) return false;
  if (typeof product.name !== "string" || product.name.trim().length === 0) return false;
  if (typeof product.tier !== "string" || product.tier.length === 0) return false;
  if (!Array.isArray(product.images)) return false;
  if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) return false;
  return product.priceOptions.every((option) => {
    if (!option || typeof option !== "object") return false;
    const priceOption = option as { label?: unknown; price?: unknown };
    return typeof priceOption.label === "string" && priceOption.label.length > 0 && typeof priceOption.price === "number" && Number.isFinite(priceOption.price);
  });
}

export type DeliveryMenuDecision<T> = { products: T[]; saved: T[] | null };

/** A rejected read keeps the previous menu, then the shipped snapshot. */
export function resolveDeliveryMenu<T>(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  saved: T[] | null;
  snapshot: T[];
}): DeliveryMenuDecision<T> {
  const keepPrevious = (): DeliveryMenuDecision<T> => {
    if (input.saved && input.saved.length > 0) return { products: input.saved, saved: input.saved };
    return { products: input.snapshot, saved: null };
  };
  const { status, data, storeId } = input;
  if (!data || status < 200 || status >= 300 || data.ok === false || data.storeId !== storeId) return keepPrevious();
  const products = validDeliveryProducts<T>(data.products);
  if (products.length === 0) return keepPrevious();
  return { products, saved: products };
}
