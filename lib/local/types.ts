/*
 * Per-page local content layer.
 *
 * Why this exists: the city x service pages used to be generated from one
 * template with a handful of rotating sentences. Every page therefore shared
 * well over 70% of its main content with every other page, which is exactly
 * the "mass-produced page" pattern Google demotes.
 *
 * A page listed here stops using the template body and renders its own
 * researched content instead: its own facts about the town, its own section
 * mix, its own headings and its own FAQs. Pages that are not listed keep the
 * old template, so nothing 404s while the rewrite rolls out town by town.
 */

/* ── City research sheet ────────────────────────────────────────────────── */

export interface PermitFact {
  /* Exact department/board name, e.g. "Acton Building Department". */
  authority: string;
  /* Official page the claim came from. Required: no permit claim without a source. */
  sourceUrl: string;
  /* Short label for the link, e.g. "actonma.gov". */
  sourceLabel: string;
  /* One-sentence statements of what the rule actually says. */
  rules: string[];
}

export interface CityProfile {
  slug: string;
  /* "Middlesex County" */
  county: string;
  /* ZIP codes that cover the town. */
  zips: string[];
  /* Villages, districts and named areas inside the town. */
  areas: string[];
  /* Predominant housing stock and build eras, as prose. */
  housing: string;
  /* Soil, slope, drainage and water, as prose. */
  ground: string;
  /* Named landmarks, ponds, rivers, hills, conservation land. */
  landmarks: string[];
  /* Numbered routes and main roads. */
  roads: string[];
  /* Local rules that actually affect painting work (lead-safe rules, historic districts, HOA limits). */
  permits: PermitFact[];
}

/* ── Page sections ──────────────────────────────────────────────────────── */

export type LocalSection =
  /* Plain explanatory copy. */
  | { kind: 'prose'; heading: string; paragraphs: string[] }
  /* Problem/warning cards. */
  | { kind: 'cards'; heading: string; intro?: string; items: { title: string; text: string }[] }
  /* Ordered how-it-works or how-to-inspect walkthrough. */
  | { kind: 'steps'; heading: string; intro?: string; steps: { title: string; desc: string }[] }
  /* Material or method comparison. */
  | { kind: 'compare'; heading: string; intro?: string; columns: string[]; rows: string[][] }
  /* Homeowner checklist. */
  | { kind: 'checklist'; heading: string; intro?: string; items: string[] }
  /* Permit / regulation box, always with the official source. */
  | { kind: 'permit'; heading: string; intro?: string; permit: PermitFact }
  /* Season-by-season notes. */
  | { kind: 'seasons'; heading: string; intro?: string; items: { title: string; text: string }[] };

export interface LocalLink {
  label: string;
  href: string;
  /* Why this link is here, shown as helper text. */
  note?: string;
}

export interface LocalPage {
  /* "acton/interior-painting" */
  key: string;
  /* <= 60 characters, unique across the site. */
  title: string;
  /* <= 155 characters, unique across the site. */
  description: string;
  /* On-page H1, not necessarily equal to the title tag. */
  h1: string;
  /* Hero subheading. */
  lede: string;
  /* Opening paragraphs, written from the city research sheet. */
  intro: string[];
  /* 6+ sections, in this page's own order. At least 3 appear on no other page. */
  sections: LocalSection[];
  /* Questions real people in this town ask. Not repeated inside the region. */
  faqs: { q: string; a: string }[];
  /* 3-5 contextual internal links with their own anchor text. */
  links: LocalLink[];
}

export const localKey = (city: string, service: string) => `${city}/${service}`;
