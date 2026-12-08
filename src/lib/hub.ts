/**
 * Hub card list — one source of truth for what the hub shows and what the
 * piece route builds.
 *
 * Three rules live here, and nowhere else:
 *
 * 1. BUILT_SLUGS names every piece src/pages/pieces/[slug].astro builds a
 *    route for.
 *
 * 2. LINKED_SLUGS names every piece whose hub card carries an href. It is a
 *    subset of BUILT_SLUGS, so a card can never point at a page that was not
 *    built.
 *
 * 3. EXTRA_CARDS names every piece that has no .mdx file in
 *    src/content/pieces but must still appear on the hub. Without this the
 *    card would silently disappear the moment the piece stopped being a
 *    hand-written folder, which is exactly what happened to Where's Beyoncé
 *    on the previous hub: it had a page, and no card.
 *
 * GO-LIVE SET, ruled by AMA 2026-08-13, narrowed by AMA 2026-08-16.
 * Two pieces ship: concert-tax and fast-food-sodium. naming came off the live
 * list on 2026-08-16 and now sits where wheres-beyonce and gay-uncles already
 * sat — unfinished, and so no page and no card. There are no coming-soon cards
 * on the hub at all; the hub shows exactly the pieces you can read.
 *
 * The three unfinished .mdx files stay in src/content/pieces. They are not
 * deleted and not archived — they are work in progress. They are simply absent
 * from both lists, so nothing builds them and nothing points at them. Adding
 * one back is one line in each list.
 *
 * BUILT_SLUGS and LINKED_SLUGS are equal again, which restores the invariant
 * in both directions: a card can never point at a page that was not built,
 * and no page is built that nothing points at. They stayed separate only
 * while four pieces were built-but-unlinked, which ended with this ruling.
 */

/** Every piece with a built route. */
export const BUILT_SLUGS = [
  'concert-tax',
  'fast-food-sodium',
  // gay-uncles. Added 2026-09-16 (AMA ruled 09-15), when the piece was rebuilt
  // from _archive/legacy-2026-08-13/gay-uncles/index.new.html with its 3 charts,
  // 24 bar rows and 11 cards restored and status flipped to live. LINKED_SLUGS
  // is BUILT_SLUGS, so this also puts its card on the hub — the invariant above
  // holds in both directions and the hub goes from 3 cards to 4.
  'gay-uncles',
] as const;

/** Every piece whose hub card carries an href. Equal to BUILT_SLUGS. */
export const LINKED_SLUGS = BUILT_SLUGS;

const unbuilt = (LINKED_SLUGS as readonly string[]).filter(
  (slug) => !(BUILT_SLUGS as readonly string[]).includes(slug),
);
if (unbuilt.length > 0) {
  throw new Error(
    `LINKED_SLUGS points at pieces with no built route: ${unbuilt.join(', ')}`,
  );
}

export type HubCard = {
  slug: string;
  title: string;
  description: string;
  /** Footer stamp. Omitted when no source in the repo carries one. */
  stakes?: string;
  /** Second label, after stakes (D-115, D-123). Omitted where none is ruled. */
  secondary?: string;
  /** Publish date; the card shows its month and year (D-116, D-124). */
  published?: Date;
  /** Left border colour. Omitted when no source in the repo names a category. */
  category?: 'industry' | 'culture' | 'govt' | 'health';
};

/**
 * Cards with no .mdx behind them.
 *
 * Empty 2026-08-13 to 2026-08-27, when naming was added below. Where's
 * Beyoncé was the only prior entry; it now has
 * src/content/pieces/wheres-beyonce.mdx, so its card comes from the
 * collection like every other one and would be a duplicate here. The
 * mechanism stays because the failure it exists to prevent has not gone
 * away: a piece with a page and no card.
 *
 * That .mdx still carries no category and no stakes, for the reason this
 * entry recorded — the archived file names neither, so nothing is invented.
 */
export const EXTRA_CARDS: HubCard[] = [
  // naming. Cancelled as an Astro route 2026-08-26 and kept as static files
  // under public/naming/, so it has no .mdx the hub can read and no built
  // route — precisely the case this list exists for. Every field is copied
  // from src/content/pieces/naming.mdx, which stays parked and unbuilt:
  // title L2, description L3, category L5. Labels from D-115 (stakes and
  // secondary, matching naming.mdx). Date May 2026 per D-124; AMA gave the
  // month and year only, so the day is the first and is never displayed.
  {
    slug: 'naming',
    title: 'That Name Is So Ghetto',
    description: 'What 60 years of baby name data reveals about who gets to be "normal."',
    stakes: 'Culture & race',
    secondary: 'Bias',
    published: new Date('2026-05-01T00:00:00Z'),
    category: 'culture',
  },
];

export function isLinked(slug: string): boolean {
  return (LINKED_SLUGS as readonly string[]).includes(slug);
}

export const CATEGORY_CLASS: Record<string, string> = {
  industry: 'hub-card--industry',
  culture: 'hub-card--culture',
  govt: 'hub-card--govt',
  health: 'hub-card--health',
};
