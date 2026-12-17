/**
 * Travel packages.
 *
 * Prices are ILLUSTRATIVE ONLY for this practice project. The currency is set
 * in lib/site.ts.
 */
export type TravelPackage = {
  slug: string;
  name: string;
  /** Number of days, used for display and sorting. */
  days: number;
  /** Price per person, in whole units of the site currency. */
  pricePerPerson: number;
  summary: string;
  /** Slugs from lib/destinations.ts that this package visits. */
  destinationSlugs: string[];
  includes: string[];
  groupSize: string;
};

export const packages: TravelPackage[] = [
  {
    slug: "heritage-day",
    name: "Bunce Island heritage day",
    days: 1,
    pricePerPerson: 95,
    summary: "A guided boat trip to Bunce Island and back to Freetown by late afternoon.",
    destinationSlugs: ["bunce-island"],
    includes: ["Return boat transfer", "Heritage guide", "Lunch", "Bottled water"],
    groupSize: "2 to 12 people",
  },
  {
    slug: "peninsula-weekend",
    name: "Peninsula beaches weekend",
    days: 2,
    pricePerPerson: 180,
    summary: "Two days on the peninsula coast, staying at Tokeh with a day at River Number Two.",
    destinationSlugs: ["tokeh", "river-no-2"],
    includes: ["Road transport from Freetown", "1 night beachside stay", "Breakfast", "Canoe trip at River Number Two"],
    groupSize: "2 to 8 people",
  },
  {
    slug: "islands-escape",
    name: "Banana Islands escape",
    days: 3,
    pricePerPerson: 340,
    summary: "Three slow days of swimming, snorkelling and village walks on the Banana Islands.",
    destinationSlugs: ["banana-islands"],
    includes: ["Transport to Kent and boat crossing", "2 nights guesthouse stay", "All meals", "Snorkelling gear"],
    groupSize: "2 to 6 people",
  },
  {
    slug: "primates-and-rainforest",
    name: "Primates and rainforest",
    days: 4,
    pricePerPerson: 520,
    summary: "Tacugama's chimpanzees, then a journey south to the forest island of Tiwai.",
    destinationSlugs: ["tacugama", "tiwai-island"],
    includes: ["All road transport", "3 nights accommodation", "Sanctuary and island guides", "All meals"],
    groupSize: "2 to 8 people",
  },
  {
    slug: "bintumani-trek",
    name: "Bintumani summit trek",
    days: 5,
    pricePerPerson: 650,
    summary: "A guided trek to the highest point in Sierra Leone, camping on the way.",
    destinationSlugs: ["mount-bintumani"],
    includes: ["Road transport from Freetown", "Trek guides and porters", "Camping equipment", "All meals on the trek"],
    groupSize: "2 to 10 people",
  },
];

export function getPackage(slug: string): TravelPackage | undefined {
  return packages.find((p) => p.slug === slug);
}

/** Packages that include a given destination. */
export function packagesForDestination(destinationSlug: string): TravelPackage[] {
  return packages.filter((p) => p.destinationSlugs.includes(destinationSlug));
}
