import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { resolveDeliveryMenu, validDeliveryProducts } from "../app/delivery/deliveryCatalog.ts";

const STORE = "PX";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Flower ${id}`,
    tier: "Exotics",
    images: [`https://athena-cannabis-images.vercel.app/products/delivery/v1/${id}.webp`],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(String(index + 1))),
    ...extra,
  };
}

const snapshot = [product("shipped")];

function decide(status: number, data: Record<string, unknown> | null, saved: ReturnType<typeof product>[] | null = null) {
  return resolveDeliveryMenu({ status, data, storeId: STORE, saved, snapshot });
}

test("a 49-product same-store priced catalog is the live menu", () => {
  const decided = decide(200, catalog(49));
  assert.equal(decided.products.length, 49);
  assert.equal(decided.saved?.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "1");
  assert.equal(decided.products[48]?.publicProductId, "49");
});

test("a failed fetch keeps the last good menu, then the shipped snapshot", () => {
  const live = decide(200, catalog(49));
  const failed = decide(500, null, live.saved);
  assert.equal(failed.products.length, 49);
  assert.equal(failed.products[0]?.publicProductId, "1");
  assert.equal(failed.saved, live.saved);

  const cold = decide(0, null, null);
  assert.equal(cold.products, snapshot);
  assert.equal(cold.saved, null);
  assert.equal(cold.products[0]?.publicProductId, "shipped");
});

test("another store, an empty list, and unpriced rows are not a new menu", () => {
  const live = decide(200, catalog(49));
  const otherStore = decide(200, { ok: true, storeId: "ZZZ99", products: [product("other-store")] }, live.saved);
  assert.equal(otherStore.products.length, 49);
  assert.ok(otherStore.products.every((item) => item.publicProductId !== "other-store"));

  const empty = decide(200, { ok: true, storeId: STORE, products: [] }, live.saved);
  assert.equal(empty.products.length, 49);

  const unpriced = validDeliveryProducts([
    product("ok"),
    { publicProductId: "x", name: "No price", tier: "Exotics", images: [], priceOptions: [] },
    { publicProductId: "", name: "Blank", tier: "Exotics", images: [], priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }] },
  ]);
  assert.deepEqual(unpriced.map((item) => item.publicProductId), ["ok"]);

  const coldOther = decide(200, { ok: true, storeId: "ZZZ99", products: [product("other-store")] }, null);
  assert.equal(coldOther.products, snapshot);
});

test("the delivery page no longer rejects a catalog under 50 products", () => {
  const content = readFileSync(new URL("../app/delivery/DeliveryContent.tsx", import.meta.url), "utf8");
  const loader = readFileSync(new URL("../app/delivery/loadDeliveryCatalog.ts", import.meta.url), "utf8");
  const parser = readFileSync(new URL("../app/delivery/deliveryCatalog.ts", import.meta.url), "utf8");
  assert.match(content, /resolveDeliveryMenu/);
  assert.match(loader, /lastGood/);
  assert.match(loader, /delivery-menu\.json/);
  assert.doesNotMatch(`${content}\n${loader}\n${parser}`, /MIN_PRODUCTS|products\.length >= 50/);
});
