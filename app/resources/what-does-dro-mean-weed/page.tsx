import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { jsonLdScript } from "../../lib/storeNap";
import styles from "./article.module.css";

const TITLE = "Dro Meaning Weed: Two Letters Short of Hydro";
const CANONICAL = "https://www.theplanetx.ca/resources/what-does-dro-mean-weed";
const DESCRIPTION = "Dro is short for hydro, meaning cannabis grown hydroponically, and people also use it loosely for weed in general.";
const ALLOWED_HREFS = new Set(["/resources/hydro-vs-soil-weed", "/resources/terpenes-on-cannabis-labels"]);

const ARTICLE_MARKDOWN = `# Dro Meaning Weed: Two Letters Short of Hydro

Last checked: 2026-12-09

Slang loves a shortcut, and this one chopped a whole word down to its last syllable. Here's the dro meaning weed people use: "dro" is short for "hydro," meaning cannabis grown hydroponically, with roots in nutrient-rich water instead of soil. Over time, people also started using it loosely for weed in general. That's the record. The Planet x Cannabis lays out the timeline, what the word does and doesn't tell you, and how to read past it. For adults 19+.

## What does "dro" mean?

"Dro" means hydro: cannabis grown with hydroponics, a method that grows plants without soil, feeding them nutrients in water. Dictionary.com's slang entry describes it as shortened from hydroponics.

So when someone asks what does dro mean, the literal answer is a growing method. The casual answer, these days, can be "weed, generally." Both are in use.

Hydroponics itself is plain gardening vocabulary. One cannabis glossary defines it as growing plants with their roots in nutrient-rich water rather than soil. The word is older than the slang: Dictionary.com notes "hydroponics" is attested in the early 1900s, from Greek roots meaning roughly "water labor."

## Is dro the same as hydro weed, and does it tell you anything about quality?

Yes, "dro" and "hydro weed" are the same word at different lengths, and no, neither one tells you anything about quality. It's a growing-method word, not a grade.

That's the part people get wrong. Is dro hydro weed? Yes, in the literal sense. Is it automatically "better"? The word doesn't say that. A growing method describes how a plant was grown, nothing else.

Want the actual comparison between the two methods? Our [hydro vs soil guide](/resources/hydro-vs-soil-weed) covers it. We won't redo it here.

## Where does "dro" come from?

"Dro" comes from "hydro," which comes from "hydroponics." Dictionary.com's slang entry gives the path in steps. Here's that record as a timeline:

| When | What happened | Source | Checked on |
|---|---|---|---|
| Early 1900s | "Hydroponics" attested as a word | Dictionary.com slang entry | 2026-12-08 |
| 1960s | Cultivators applied hydroponics to cannabis | Dictionary.com slang entry | 2026-12-08 |
| 1980s | Hydroponic growing so common the two became practically synonymous; "hydro" for short | Dictionary.com slang entry | 2026-12-08 |
| 1990s | "Hydro" popular in hip-hop | Dictionary.com slang entry | 2026-12-08 |
| By 1997 | Clipped further to "dro" | Dictionary.com slang entry | 2026-12-08 |
| 2000s | "Dro" spread as shorthand for weed, whether hydroponic or not | Dictionary.com slang entry | 2026-12-08 |

That last row is the key to the dro slang today. The word started as a precise label and drifted into a general nickname.

## How is "dro" used now?

There are two ways you'll hear it:

1. **As a nickname for weed in general.** "Dro" as a casual swap for "weed," with no growing method implied.
2. **As a description.** "Dro weed," meaning flower grown hydroponically.

Context tells you which one. If someone's talking about how a plant was grown, it's the second. If they're just naming the stuff, it's the first.

## What hydroponics looks like, in plain words

You don't need a grow room to understand the word. Leafly's glossary describes hydroponic setups as a tray or chamber filled with nutrient-rich water, with the plant's roots either suspended in that water the whole time or flooded at intervals and then left to dry out. It names a few system types, like deep water culture, ebb and flow, and drip.

That's the picture behind the slang: no soil, roots and water instead. That's as far as we'll go here. This isn't a grow guide, and the comparison with soil already has its own page.

## Dro in a sentence

A few examples of the dro slang, so you can spot which sense is in play:

- "Got any dro?" Usually just means "Got any weed?" General slang.
- "This is dro weed." A claim about growing method: hydroponic.
- "Hydro or soil?" A real growing-method question, not slang at all.

If the sentence is about how something was grown, it's the literal sense. If it's just naming the stuff, it's the nickname. And in neither case does the word carry information about quality.

## What "dro" does and doesn't tell you

**What it can tell you:**

- In the literal sense, the plant was grown hydroponically.
- In the slang sense, the person is talking about weed.

**What it doesn't tell you:**

- Anything about quality, strength or grade.
- Whether the flower was really grown hydroponically, when it's used as general slang.
- Anything a package label would tell you.

## What about the label?

The label is where real product information lives, and the slang isn't on it. Health Canada's guide to reading a cannabis label lists what a label shows, like product class, THC and CBD, lot number, packaging date and storage conditions. Growing method isn't one of the items it lists.

So if a word like "hydro" shows up on a menu, treat it as a description of growing method and nothing more. For more on reading what a label actually says, see our guide to [terpenes on cannabis labels](/resources/terpenes-on-cannabis-labels).

## Dro meaning weed: quick answers

- **What does dro mean?** Short for "hydro," cannabis grown hydroponically.
- **Is dro hydro weed?** Literally, yes. Same word, shorter.
- **Is dro slang for weed in general?** Often, yes, since the 2000s.
- **Does dro mean better weed?** No. It's a growing-method word, not a grade.

## Record checked, word decoded

That's the dro meaning weed on the record: hydroponics, shortened to hydro, shortened again to dro, then stretched into a general nickname. It tells you about a growing method, not about quality. Curious about more shelf words? The Planet x Cannabis is at 3005 Islington Ave, Toronto, in Humber Summit. Adults 19+ only.

Bring government-issued photo ID.`;

if (!ARTICLE_MARKDOWN.startsWith(`# ${TITLE}\n`)) {
  throw new Error("Article H1 does not match the title");
}
if (!ARTICLE_MARKDOWN.includes("Last checked: 2026-12-09")) {
  throw new Error("Missing visible Last checked line");
}
if (DESCRIPTION.length > 155 || DESCRIPTION.split(".").filter(Boolean).length !== 1) {
  throw new Error("Meta description must be one sentence of at most 155 characters");
}

const linkedHrefs = [...ARTICLE_MARKDOWN.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]);
if (linkedHrefs.length !== 2 || linkedHrefs.some((href) => !ALLOWED_HREFS.has(href))) {
  throw new Error(`Unexpected article links: ${linkedHrefs.join(", ")}`);
}
if (ARTICLE_MARKDOWN.includes("3.5") || DESCRIPTION.includes("3.5") || TITLE.includes("3.5")) {
  throw new Error("Forbidden weight string");
}
if (/\/flower\/|\/items\/|we carry|Farmers Link/i.test(ARTICLE_MARKDOWN)) {
  throw new Error("Forbidden article claim or path");
}

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
    locale: "en_CA",
    siteName: "Planet X Cannabis",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": CANONICAL,
  },
  url: CANONICAL,
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  author: { "@type": "Organization", name: "The Planet x Cannabis" },
  publisher: { "@type": "Organization", name: "The Planet x Cannabis" },
};

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${index++}`;
    if (match[1] != null) nodes.push(<strong key={key}>{match[1]}</strong>);
    else if (match[2] != null) nodes.push(<em key={key}>{match[2]}</em>);
    else {
      const label = match[3] ?? "";
      const href = match[4] ?? "";
      if (!ALLOWED_HREFS.has(href)) throw new Error(`Unexpected article link: ${href}`);
      nodes.push(<Link key={key} href={href}>{label}</Link>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function cells(row: string) {
  return row.split("|").slice(1, -1).map((cell) => cell.trim());
}

function isSeparator(row: string) {
  const parsed = cells(row);
  return parsed.length > 0 && parsed.every((cell) => /^:?-+:?$/.test(cell));
}

function renderTable(rows: string[], key: string) {
  const parsed = rows.filter((row) => !isSeparator(row)).map(cells);
  const [head, ...bodyRows] = parsed;
  if (!head) return null;
  return (
    <table key={key}>
      <thead>
        <tr>
          {head.map((cell, index) => (
            <th key={index} scope="col">{inline(cell, `${key}-h${index}`)}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {bodyRows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{inline(cell, `${key}-r${rowIndex}c${cellIndex}`)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ArticleBody({ markdown }: { markdown: string }) {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push(<h3 key={index}>{inline(line.slice(4), `h3-${index}`)}</h3>);
      index += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(<h2 key={index}>{inline(line.slice(3), `h2-${index}`)}</h2>);
      index += 1;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(<h1 key={index}>{inline(line.slice(2), `h1-${index}`)}</h1>);
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[] = [];
      const key = `table-${index}`;
      while (index < lines.length && lines[index].startsWith("|")) {
        rows.push(lines[index]);
        index += 1;
      }
      blocks.push(renderTable(rows, key));
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      const key = `ul-${index}`;
      while (index < lines.length && lines[index].startsWith("- ")) {
        items.push(lines[index].slice(2));
        index += 1;
      }
      blocks.push(
        <ul key={key}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{inline(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      const key = `ol-${index}`;
      while (index < lines.length && /^\d+\. /.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\. /, ""));
        index += 1;
      }
      blocks.push(
        <ol key={key}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{inline(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }
    const paragraph = [line];
    const key = `p-${index}`;
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].startsWith("#") &&
      !lines[index].startsWith("|") &&
      !lines[index].startsWith("- ") &&
      !/^\d+\. /.test(lines[index])
    ) {
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push(
      <p key={key}>
        {paragraph.map((part, partIndex) => (
          <span key={partIndex}>
            {partIndex > 0 ? <br /> : null}
            {inline(part, `${key}-${partIndex}`)}
          </span>
        ))}
      </p>,
    );
  }
  return <>{blocks}</>;
}

export default function DroMeaningWeedPage() {
  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd) }} />
      <Navbar />
      <article className={styles.article} data-article="what-does-dro-mean-weed">
        <ArticleBody markdown={ARTICLE_MARKDOWN} />
      </article>
      <Footer />
    </main>
  );
}
