import type { Category, Destination, Region } from "./destinations";

export type DestinationFilters = {
  /** Free text typed by the visitor. */
  query: string;
  /** "" means any region. */
  region: Region | "";
  /** "" means any category. */
  category: Category | "";
};

/** Lower-cases and strips accents so "Tiwái" matches "tiwai". */
function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Filters destinations by search text, region and category.
 *
 * The search text is split into words, and every word must appear somewhere
 * in the destination's name, region, categories, summary or highlights.
 * So "beach western" finds beaches in the Western Area.
 */
export function filterDestinations(list: Destination[], filters: DestinationFilters): Destination[] {
  const words = normalise(filters.query).split(/\s+/).filter(Boolean);

  return list.filter((d) => {
    if (filters.region && d.region !== filters.region) return false;
    if (filters.category && !d.categories.includes(filters.category)) return false;
    if (words.length === 0) return true;

    const haystack = normalise(
      [d.name, d.region, d.categories.join(" "), d.summary, d.highlights.join(" ")].join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
}
