import type { Metadata } from "next";
import DeliveryContent, { type DeliveryMenuProduct } from "./DeliveryContent";
import menu from "./delivery-menu.json";
import { loadDeliveryCatalog } from "./loadDeliveryCatalog";

export const metadata: Metadata = {
  title: "North York Delivery Menu",
  description:
    "Browse The Planet X Cannabis delivery catalog for nearby North York, Islington, Steeles, Humber Summit, and York University area addresses. Confirm the street with the dispatcher before you wait on a drop.",
  alternates: { canonical: "https://www.theplanetx.ca/delivery" },
};

export default async function DeliveryPage() {
  const products = await loadDeliveryCatalog();
  const structuredData = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Planet X Cannabis Delivery Menu", url: "https://www.theplanetx.ca/delivery", mainEntity: { "@type": "ItemList", numberOfItems: menu.products.length, itemListElement: menu.products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name })) } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><DeliveryContent initialProducts={products as DeliveryMenuProduct[]} /></>;
}
