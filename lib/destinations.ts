/**
 * Destination data.
 *
 * The site reads destinations from this file rather than a database because
 * they rarely change. To add a destination, copy one object, give it a new
 * unique `slug`, and it appears on every page automatically.
 */

/** The look used for the illustration when no photo is supplied. */
export type SceneKind = "beach" | "island" | "forest" | "mountain" | "fort" | "river";

export type Region =
  | "Western Area"
  | "Northern Province"
  | "Southern Province"
  | "Eastern Province";

export type Category = "Beach" | "Wildlife" | "History" | "Island" | "Mountain" | "Rainforest";

export type Destination = {
  slug: string;
  name: string;
  region: Region;
  categories: Category[];
  /** One sentence shown on cards. */
  summary: string;
  /** Longer text for the destination page. */
  description: string[];
  highlights: string[];
  bestTime: string;
  /** Rough travel time, for planning only. */
  gettingThere: string;
  scene: SceneKind;
  /**
   * Optional photo in /public/images, e.g. "/images/tokeh.jpg".
   * Only use photos you took yourself or that are licensed for reuse,
   * and fill in `imageCredit`.
   */
  image?: string;
  imageCredit?: string;
  featured?: boolean;
};

export const destinations: Destination[] = [
  {
    slug: "tacugama",
    name: "Tacugama Chimpanzee Sanctuary",
    region: "Western Area",
    categories: ["Wildlife", "Rainforest"],
    summary: "Rescued chimpanzees in the forested hills above Freetown.",
    description: [
      "Tacugama cares for chimpanzees rescued from the pet trade and habitat loss. It sits inside the Western Area Peninsula forest, close enough to Freetown for a morning visit.",
      "Guided tours explain the sanctuary's rescue and conservation work. Some visitors stay overnight in the eco-lodges to hear the forest at dawn.",
    ],
    highlights: ["Guided sanctuary tour", "Forest walks", "Overnight eco-lodges"],
    bestTime: "November to April (dry season)",
    gettingThere: "About 45 minutes by road from central Freetown",
    scene: "forest",
    featured: true,
  },
  {
    slug: "bunce-island",
    name: "Bunce Island",
    region: "Western Area",
    categories: ["History", "Island"],
    summary: "Ruins of an 18th-century slave-trading fort in the Sierra Leone River.",
    description: [
      "Bunce Island was a British slave-trading post from which enslaved Africans were shipped across the Atlantic, including to the rice-growing coasts of South Carolina and Georgia.",
      "The stone ruins are a place of remembrance. Many visitors from the African diaspora come to trace family history. A guide explains the site's past on the walk around the fort.",
    ],
    highlights: ["Boat trip up the Sierra Leone River", "Guided walk through the fort ruins", "Links to Gullah Geechee heritage"],
    bestTime: "November to April, when the river is calmer",
    gettingThere: "Boat from Freetown, roughly 1 hour each way",
    scene: "fort",
    featured: true,
  },
  {
    slug: "banana-islands",
    name: "Banana Islands",
    region: "Western Area",
    categories: ["Island", "Beach"],
    summary: "Quiet islands off the peninsula with clear water and old stone ruins.",
    description: [
      "The Banana Islands lie off the southern tip of the Freetown Peninsula. Dublin and Ricketts are the main villages, joined by a short walk.",
      "Days here are slow: swimming and snorkelling off the rocks, fishing trips with local boatmen and walks past ruins from the colonial era.",
    ],
    highlights: ["Snorkelling", "Village walks", "Fresh fish suppers"],
    bestTime: "November to April",
    gettingThere: "Road to Kent, then a short boat crossing",
    scene: "island",
    featured: true,
  },
  {
    slug: "river-no-2",
    name: "River Number Two Beach",
    region: "Western Area",
    categories: ["Beach"],
    summary: "White sand where a river meets the Atlantic, backed by green hills.",
    description: [
      "River Number Two is one of the best-known beaches on the peninsula. A freshwater river crosses the sand into the sea, with forested hills behind.",
      "The beach is managed by the local community. Visitors can take a canoe up the river to a small waterfall.",
    ],
    highlights: ["Canoe trip upriver", "Swimming", "Beachside grilled fish"],
    bestTime: "November to April",
    gettingThere: "About 1 hour by road from Freetown",
    scene: "beach",
    featured: true,
  },
  {
    slug: "tokeh",
    name: "Tokeh Beach",
    region: "Western Area",
    categories: ["Beach"],
    summary: "A long, wide beach on the peninsula, good for a weekend away.",
    description: [
      "Tokeh is a broad stretch of sand along the peninsula coast road, with places to stay close to the water.",
      "It is an easy base for exploring the other peninsula beaches by car.",
    ],
    highlights: ["Long beach walks", "Sunsets over the Atlantic", "Base for peninsula beaches"],
    bestTime: "November to April",
    gettingThere: "About 1 hour 15 minutes by road from Freetown",
    scene: "beach",
  },
  {
    slug: "tiwai-island",
    name: "Tiwai Island Wildlife Sanctuary",
    region: "Southern Province",
    categories: ["Wildlife", "Rainforest", "Island"],
    summary: "A rainforest island on the Moa River, home to many primate species.",
    description: [
      "Tiwai is a forested island in the Moa River, run with the surrounding communities. It is known for its primates, including chimpanzees and several kinds of colobus monkey.",
      "Guided forest walks and canoe trips on the river give the best chance of seeing wildlife. The shy pygmy hippopotamus also lives in the area.",
    ],
    highlights: ["Primate-watching walks", "Canoe trips on the Moa River", "Night walks"],
    bestTime: "December to April",
    gettingThere: "A long day's drive from Freetown via Bo and Kenema",
    scene: "river",
    featured: true,
  },
  {
    slug: "gola-rainforest",
    name: "Gola Rainforest National Park",
    region: "Eastern Province",
    categories: ["Rainforest", "Wildlife"],
    summary: "A large lowland rainforest on the Liberian border, rich in birdlife.",
    description: [
      "Gola is one of the largest areas of lowland rainforest left in the region. The national park borders Liberia.",
      "Birdwatchers come for rare species such as the white-necked picathartes. Trails lead through tall forest with forest elephants, primates and duikers.",
    ],
    highlights: ["Birdwatching with local guides", "Forest trails", "Community visits"],
    bestTime: "December to April",
    gettingThere: "A long day's drive from Freetown via Kenema",
    scene: "forest",
  },
  {
    slug: "mount-bintumani",
    name: "Mount Bintumani",
    region: "Northern Province",
    categories: ["Mountain"],
    summary: "The highest peak in Sierra Leone, reached on a multi-day trek.",
    description: [
      "Bintumani rises in the Loma Mountains of the north-east. It is the highest point in the country.",
      "The trek passes through villages, grassland and montane forest. It takes several days with local guides and porters, and rewards walkers with wide views at the summit.",
    ],
    highlights: ["Summit trek with local guides", "Camping under the stars", "Village stays"],
    bestTime: "December to March",
    gettingThere: "A full day's drive from Freetown, then trekking",
    scene: "mountain",
  },
];

/** Every region, in the order shown in filters. */
export const regions: Region[] = [
  "Western Area",
  "Northern Province",
  "Southern Province",
  "Eastern Province",
];

/** Every category, in the order shown in filters. */
export const categories: Category[] = ["Beach", "Island", "Wildlife", "Rainforest", "History", "Mountain"];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
