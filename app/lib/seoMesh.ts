import { SHOW_CIGARETTES } from "./siteConfig";

/** Internal-link mesh for PLX01 Wave 1 Organic floor. Standalone brand only. */

export const MESH = {
  home: "/",
  visit: "/visit",
  geo: "/weed-dispensary-north-york/",
  hours24: "/24-hour-islington-steeles-dispensary",
  delivery: "/cannabis-delivery-islington-steeles",
  nativeCigs: "/native-cigarettes-islington-steeles",
  nicotineVape: "/nicotine-vape-islington-steeles",
  vapesMenu: "/items/vapes",
  cigsMenu: "/items/cigarettes",
  deliveryMenu: "/delivery",
  exotic: "/exotic-weed",
  premium: "/premium-weed",
  aaa: "/aaa-weed",
  aa: "/aa-weed",
  budget: "/budget-weed",
} as const;

export const TIER_MESH = [
  { key: "EXOTIC", href: MESH.exotic, label: "Exotic Weed" },
  { key: "PREMIUM", href: MESH.premium, label: "Premium Weed" },
  { key: "AAA+", href: MESH.aaa, label: "AAA+ Weed" },
  { key: "AA", href: MESH.aa, label: "AA Weed" },
  { key: "BUDGET", href: MESH.budget, label: "Budget Weed" },
] as const;

export const CORE_MESH = [
  { href: MESH.home, label: "Homepage visit hub" },
  { href: MESH.visit, label: "How to find unit 1" },
  { href: MESH.geo, label: "Weed dispensary Islington & Steeles" },
  { href: MESH.hours24, label: "24-hour Islington & Steeles" },
] as const;

const NATIVE_CIG_MESH = { href: MESH.nativeCigs, label: "Native cigarettes unit 1" } as const;

export const VERTICAL_MESH = [
  { href: MESH.delivery, label: "Cannabis delivery Islington & Steeles" },
  ...(SHOW_CIGARETTES ? [NATIVE_CIG_MESH] : []),
  { href: MESH.nicotineVape, label: "Nicotine vape Islington & Steeles" },
] as const;

export const TWENTY_FOUR_FAQS: { q: string; a: string }[] = [
  {
    q: "Is The Planet X Cannabis open 24 hours at Islington & Steeles?",
    a: "Yes. The Planet X Cannabis at 3005 Islington Ave unit 1, North York is open 24 hours a day, 7 days a week. The overnight door is the same unit 1 plaza entrance on the Islington and Steeles edge of Humber Summit.",
  },
  {
    q: "Can I walk into unit 1 after midnight?",
    a: "Yes. Adults 19+ with ID can walk in after midnight, on late Steeles West runs, and between night-shift changes. No appointment. If you need one specific SKU, call +1 (289) 217-2773 before you leave — overnight stock is not listed as a live claim on this page.",
  },
  {
    q: "Do overnight hours change on weekends or holidays?",
    a: "Listed hours stay Open 24 Hours a day, 7 days a week, including weekends. This page does not invent holiday closures. Call +1 (289) 217-2773 if a holiday trip is the only reason you are heading to unit 1.",
  },
  {
    q: "How do I reach the 24-hour door on late TTC runs?",
    a: "TTC buses run Islington Avenue and Steeles Avenue West, including trips toward York University / Steeles West. After you step off, walk to 3005 Islington Ave and use the plaza entrance marked unit 1. Parking, TTC, and the last hundred metres live on the how-to-reach page; NAP stays on the homepage.",
  },
  {
    q: "What flower can I browse overnight at Planet X?",
    a: "The same five flower tiers sit on the live menu around the clock: Exotic, Premium, AAA+, AA, and Budget. Pre-rolls, edibles, vapes, concentrates, cigarettes, and accessories are on that menu too. Confirm a particular item by phone or in store.",
  },
  {
    q: "Is this a downtown Toronto 24-hour dispensary?",
    a: "No. This is the North York / Humber Summit walk-in at 3005 Islington Ave unit 1, on Islington Avenue and Steeles Avenue West — not a downtown Toronto or city-wide landing. Stay on this neighbourhood pin for overnight hours.",
  },
  {
    q: "Is Planet X a dispensary open now near me in Humber Summit?",
    a: "If you are on Islington Avenue, Steeles Avenue West, or in Humber Summit and searching open now / near me, unit 1 is the 24-hour walk-in at 3005 Islington Ave. This is a corridor door, not a Toronto city-wide open-now page. NAP and the map stay on the homepage.",
  },
  {
    q: "Can I walk in now or should I request cannabis delivery instead?",
    a: "Adults 19+ can walk in any hour the site lists: Open 24 Hours. Corridor delivery from this same North York store is a separate path — confirm your street on the Islington & Steeles delivery page before you wait on a drop. Overnight stock is still confirmed by phone or in store.",
  },
  {
    q: "Is there a 24 hour dispensary near me on Steeles West?",
    a: "The Planet X Cannabis at 3005 Islington Ave unit 1 is the 24-hour door on the Islington and Steeles West edge of Humber Summit, North York. Hours listed on this site are Open 24 Hours a day, 7 days a week. This is not a downtown Toronto 24-hour page.",
  },
];

export const DELIVERY_FAQS: { q: string; a: string }[] = [
  {
    q: "Does The Planet X Cannabis deliver near Islington and Steeles?",
    a: "Yes. Delivery is coordinated from 3005 Islington Ave unit 1 when a driver can take the order. Plan around Islington Avenue, Steeles Avenue West, Humber Summit, and York University area streets — not a city-wide Toronto drop.",
  },
  {
    q: "What is the delivery minimum from unit 1?",
    a: "The live delivery menu lists a $60 product minimum. The dispatcher confirms the street, timing, and that minimum before anything leaves the North York store.",
  },
  {
    q: "How do I place a cannabis delivery order from this corridor?",
    a: "Browse the North York delivery menu, note the product names and weights, then use LIVE ORDER / Web Chat so the Planet X dispatcher can confirm availability. New customers complete the private selfie-with-ID step in chat. Adults 19+ only.",
  },
  {
    q: "Is this weed delivery across all of Toronto?",
    a: "No. This page only covers the Islington–Steeles / Humber Summit / North York corridor from unit 1. If your address sits outside that area, walk in instead — the store is Open 24 Hours.",
  },
  {
    q: "What if I would rather pick up at the 24-hour door?",
    a: "Walk in at 3005 Islington Ave unit 1. Overnight / open-now intent lives on the 24-hour Islington & Steeles page. How to find the plaza entrance lives on /visit. NAP stays on the homepage.",
  },
];

export const NATIVE_CIG_FAQS: { q: string; a: string }[] = [
  {
    q: "Does unit 1 on Islington keep a Native cigarette shelf?",
    a: "Yes. Adults 19+ can ask for the cigarette category at 3005 Islington Ave unit 1, the plaza door on the Islington frontage in Humber Summit. This page only explains that corridor shelf. The live mix is /items/cigarettes. Confirm a pack in the store or call +1 (289) 217-2773 before a special trip.",
  },
  {
    q: "Where should a Humber Summit shopper check today's cigarette mix?",
    a: "Open the cigarette category, then match the name you want at the unit 1 counter. This Islington & Steeles page does not lock a brand, a carton count, or a price. Plaza parking and the TTC notes live on the visit page.",
  },
  {
    q: "Does the Islington & Steeles cigarette page make a health or Nation claim?",
    a: "No. Native cigarettes here means the retail category at this one North York door. The page does not make health, ceremonial, or cultural claims, and it is not a clinic.",
  },
  {
    q: "Can a late Steeles West bus still stop for cigarettes at unit 1?",
    a: "The walk-in lists Open 24 Hours, so the door is the same unit 1 entrance overnight. Cigarette selection still has to be confirmed on the shelf. Bring photo ID. Adults 19+ only. Open-now hours live on the 24-hour Islington & Steeles page.",
  },
  {
    q: "Are cigarettes at the Islington & Steeles unit 1 counter sold as packs and cartons only?",
    a: "Yes. The Planet X Cannabis cigarette counter at 3005 Islington Ave Unit 1, North York, ON M9L 2K9 sells packs and cartons only. Adults 19+ need valid photo ID. Current pack and carton names sit on the live cigarette menu at /items/cigarettes.",
  },
  {
    q: "What hours and street address should a Humber Summit shopper use for native cigarettes?",
    a: "Walk into The Planet X Cannabis at 3005 Islington Ave Unit 1, North York, ON M9L 2K9. Listed hours are Open 24 hours daily. The plaza door is on the Islington Avenue frontage where Steeles Avenue West meets the lot in Humber Summit.",
  },
  {
    q: "Where do live cigarette prices and availability come from for this Islington & Steeles page?",
    a: "Names, pictures, and posted prices load from the same live store menu that fills /items/cigarettes. This page does not invent a brand, a price, or a stock count. If a card is missing, open /items/cigarettes or call +1 (289) 217-2773.",
  },
  {
    q: "Who can buy cigarette packs and cartons at 3005 Islington Ave Unit 1?",
    a: "Adults 19+ with valid government photo ID. Staff check ID at the unit 1 plaza door on Islington & Steeles in Humber Summit, including overnight visits.",
  },
  {
    q: "Should I walk in for packs and cartons, or use delivery from this North York store?",
    a: "Cigarette packs and cartons are sold at the 24-hour walk-in at 3005 Islington Ave unit 1. Corridor cannabis delivery from this same North York store is a separate path for nearby Islington, Steeles, Humber Summit, and York University area streets, with a $60 product minimum on the live delivery menu. Call +1 (289) 217-2773 to confirm a street or a named pack before you travel.",
  },
];

export const GEO_FAQS: { q: string; a: string }[] = [
  {
    q: "Is The Planet X Cannabis a weed dispensary for North York’s Humber Summit corridor?",
    a: "Yes. The walk-in is 3005 Islington Ave unit 1, North York, ON M9L 2K9 — Islington Avenue and Steeles Avenue West on the Humber Summit edge. This page owns neighbourhood weed-dispensary intent for that corridor. It is not a Toronto city landing.",
  },
  {
    q: "What streets does this North York weed dispensary page actually cover?",
    a: "Islington Avenue, Steeles Avenue West, Humber Summit, and trips toward York University / Steeles West. One pin: unit 1 at 3005 Islington Ave. Downtown Toronto and city-wide head terms stay off this URL.",
  },
  {
    q: "How is this weed dispensary page different from the 24-hour Islington & Steeles guide?",
    a: "This URL owns corridor weed-dispensary copy — who the walk-in is for and which flower tiers to start with. Overnight / open-now / 24h-near-me lives on the 24-hour Islington & Steeles page. NAP, hours, and the map stay on the homepage.",
  },
  {
    q: "Can I compare flower tiers before I walk into unit 1?",
    a: "Yes. Exotic, Premium, AAA+, AA, and Budget each have their own collection URL. This neighbourhood page points at those lanes; it does not replace them and does not claim live stock. Call +1 (289) 217-2773 for a named SKU.",
  },
  {
    q: "Who can shop at the Planet X weed dispensary on Islington?",
    a: "Adults 19+ with valid ID. This is a retail walk-in, not a medical cannabis clinic and not a prescription counter.",
  },
  {
    q: "Is this a medical cannabis clinic or prescription page?",
    a: "No. The Planet X Cannabis at unit 1 is an adult 19+ retail dispensary. This page does not offer medical advice, diagnoses, or prescriptions.",
  },
  {
    q: "Should I use this page or the Islington & Steeles delivery page?",
    a: "Use this page for the walk-in weed dispensary in Humber Summit. Corridor cannabis delivery is a separate neighbourhood URL. Confirm your street there before you wait on a drop. Prefer the door? Unit 1 is Open 24 Hours.",
  },
  {
    q: "Does a North York weed dispensary search mean a city-wide Toronto store?",
    a: "No. Planet X is one North York pin at 3005 Islington Ave unit 1. Stay on this neighbourhood corridor — not a downtown or city-wide Toronto dispensary page.",
  },
  {
    q: "Does the phrase Planet X weed name a specific strain at unit 1?",
    a: "No. The Planet X Cannabis is the store name. A phrase using the store name does not confirm a cultivar. Call +1 (289) 217-2773 if you need one item.",
  },
];

export const NICOTINE_VAPE_FAQS: { q: string; a: string }[] = [
  {
    q: "Which menu path lists nicotine vapes for the Islington & Steeles walk-in?",
    a: "Use /items/vapes for the nicotine category at 3005 Islington Ave unit 1. This Humber Summit page is the corridor owner. It does not replace the menu and it does not promise a named device is on the shelf tonight.",
  },
  {
    q: "Are nicotine devices at unit 1 the same shelf as THC disposables?",
    a: "No. Nicotine vapes stay under /items/vapes. THC and cannabis vapour products stay under /items/vape-disposables. Read the category before you ride up Islington for one format.",
  },
  {
    q: "Does the Humber Summit nicotine page publish a price or a puff-count promise?",
    a: "No. A puff count in a product name only tells listings apart. Open the item page, then confirm it at unit 1. This page does not state a price, a lifespan, or a strength ranking. Nicotine is addictive.",
  },
  {
    q: "Who can buy a nicotine vape at 3005 Islington Ave unit 1?",
    a: "Adults 19+ with government-issued photo ID. The listed walk-in hours are Open 24 Hours. This page does not make health or cessation claims.",
  },
  {
    q: "Is the Islington & Steeles nicotine page a Toronto-wide vape shop?",
    a: "No. It describes one plaza door in Humber Summit — Islington Avenue at Steeles Avenue West — not a city-wide Toronto vape landing. NAP and the map stay on the homepage.",
  },
];
