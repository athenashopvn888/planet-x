import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { jsonLdScript } from "../../lib/storeNap";
import styles from "./article.module.css";

const TITLE = "What Does Haze Mean in Weed? The Word That Works Like a Family Surname";
const CANONICAL = "https://www.theplanetx.ca/resources/what-does-haze-mean-weed";
const DESCRIPTION = "In a strain name, Haze usually signals a family of strains said to descend from an older strain called Haze.";
const ALLOWED_HREFS = new Set(["/resources/terpenes-on-cannabis-labels", "/resources/hydro-vs-soil-weed"]);

const ARTICLE_MARKDOWN = `# What Does Haze Mean in Weed? The Word That Works Like a Family Surname

Last checked: 2026-12-16

Scroll any strain list and you'll notice a pattern. Haze. Haze again. Super-something Haze. Fruit-name Haze. Train-name Haze. It shows up so often it starts to feel like a brand. It isn't. So, what does haze mean in weed? In a strain name, "Haze" usually signals a family of strains said to descend from an older strain called Haze. The word works like a surname on the menu: it tells you who the relatives are said to be, not exactly who you're meeting. The Planet x Cannabis lays out the record below, clear and checked. Adults 19+ only.

## What does "haze" mean in weed?

In weed, "haze" is a strain-name word that points to a family tied to an older strain simply called Haze. When you see "Haze" in a name, it's a signal about claimed ancestry, not a promise about any one product.

What the word does and doesn't tell you:

| "Haze" in a name does | "Haze" in a name doesn't |
|---|---|
| Hint at a claimed family connection | Guarantee a specific parentage |
| Help people group names together | Tell you how a product was grown |
| Give you a starting point for research | Replace reading the label |
| Show up across many strain names | Mean every Haze is alike |

It's not slang for smoke, either. The word looks like it might mean "cloudy" or "smoky," and in everyday English it does. In strain names, it's a family name.

## What is a Haze strain, and where did the name start?

A Haze strain is either the original strain called Haze or one of the many strains whose names borrow the word to signal a connection to it. The original sits at the root of the family tree.

Here's the record as Leafly's strain database tells it:

| When | What the record says |
|---|---|
| 1960s | Haze "first took root in Santa Cruz, California," per Leafly |
| Since then | Leafly says Haze has become "the proud parent of countless hybrids around the globe" |
| Today | Leafly also lists it as "Original Haze" |
| Checked on | 2026-12-15 (Leafly strain page, read by us) |

That's the documented part. Strain origin stories get retold a lot, and accounts don't always agree, so treat precise origin stories with some caution. The database itself is the source we're quoting, and we're quoting it carefully.

## Why are so many strains called Haze, and does the name tell you what you're getting?

So many strains are called Haze because the original was used widely in crossbreeding and its name became a recognizable family tag; but no, the name alone doesn't tell you exactly what you're getting.

Names spread for practical reasons. When a new strain is bred from a Haze parent, adding "Haze" to the name tells people where it came from, or where it's said to come from. Over time, that turns into a long list of Haze-named strains.

A few well-known names that use the word:

- **Haze** (the original)
- **Super Silver Haze**
- **Amnesia Haze**
- **Ghost Train Haze**
- **Pineapple Haze**
- **Purple Haze**

Those are names, nothing more. We're not claiming any of them are in store, and we're not ranking them.

Now the honest part. A name is a label someone chose. Two products with the same name from different growers can differ. That's why "name ≠ guarantee" is the rule worth remembering.

## How aroma words get attached to Haze names

Strain databases often attach aroma descriptions to names, and Haze is no exception. Leafly describes the original Haze's aroma as typically a spicy scent with hints of citrus and earthy sweetness.

Treat that as a description, not a promise:

- **It's described as,** not guaranteed. Aroma can vary from batch to batch.
- **It's about smell,** nothing else.
- **Your nose is the final check.** Open, sniff, decide.

If you want to know where aroma words come from, our guide to [terpenes on cannabis labels](/resources/terpenes-on-cannabis-labels) explains what you might see printed on the package.

## How to read a Haze name on a label

When you see "Haze" on a label, read it like a surname, then keep reading.

1. **Spot the family word.** "Haze" hints at a claimed connection.
2. **Read the rest of the name.** The other word is usually what makes it distinct.
3. **Check the label facts.** Product class, packaging date and lot number are facts.
4. **Note how it was grown, if listed.** Growing method is a separate topic; our [hydro vs soil](/resources/hydro-vs-soil-weed) explainer covers it.
5. **Use your senses.** Look and smell for yourself.

## Quick answers on what haze means in weed

- **What does haze mean in weed, in one line?** It's a family word in strain names, pointing back to an older strain called Haze.
- **Haze strains meaning?** Strains whose names signal a claimed link to that original.
- **Is every Haze the same?** No. Same family word, different strains.
- **Is Haze a type of smoke?** No. In strain names, it's a name.

## Look it up with us on Islington

What does haze mean in weed? A family surname, not a guarantee. Want to talk strain names and labels in person? The Planet x Cannabis is at 3005 Islington Ave in Toronto's Humber Summit area. Adults 19+ only.

Bring government-issued photo ID.`;

if (!ARTICLE_MARKDOWN.startsWith(`# ${TITLE}\n`)) {
  throw new Error("Article H1 does not match the title");
}
if (!ARTICLE_MARKDOWN.includes("Last checked: 2026-12-16")) {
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
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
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

export default function HazeMeaningWeedPage() {
  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd) }} />
      <Navbar />
      <article className={styles.article} data-article="what-does-haze-mean-weed">
        <ArticleBody markdown={ARTICLE_MARKDOWN} />
      </article>
      <Footer />
    </main>
  );
}
