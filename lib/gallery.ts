import type { Category, SceneKind } from "./destinations";

/**
 * Gallery items.
 *
 * Each item is drawn as an illustration (see components/SceneArt.tsx) until a
 * real photo is added. To use a photo, put it in /public/images and set
 * `image` and `credit`.
 */
export type GalleryItem = {
  id: string;
  caption: string;
  destinationSlug: string;
  category: Category;
  scene: SceneKind;
  /** Changes the illustration so two items of the same kind look different. */
  variant: number;
  image?: string;
  credit?: string;
};

export const gallery: GalleryItem[] = [
  { id: "g1", caption: "Morning tide at River Number Two", destinationSlug: "river-no-2", category: "Beach", scene: "beach", variant: 0 },
  { id: "g2", caption: "Forest canopy at Tacugama", destinationSlug: "tacugama", category: "Wildlife", scene: "forest", variant: 1 },
  { id: "g3", caption: "Fort walls on Bunce Island", destinationSlug: "bunce-island", category: "History", scene: "fort", variant: 0 },
  { id: "g4", caption: "Boats off Dublin village, Banana Islands", destinationSlug: "banana-islands", category: "Island", scene: "island", variant: 1 },
  { id: "g5", caption: "Ridge line on the way to Bintumani", destinationSlug: "mount-bintumani", category: "Mountain", scene: "mountain", variant: 0 },
  { id: "g6", caption: "The Moa River at Tiwai", destinationSlug: "tiwai-island", category: "Wildlife", scene: "river", variant: 0 },
  { id: "g7", caption: "Sunset over Tokeh Beach", destinationSlug: "tokeh", category: "Beach", scene: "beach", variant: 2 },
  { id: "g8", caption: "Tall trees in Gola Rainforest", destinationSlug: "gola-rainforest", category: "Rainforest", scene: "forest", variant: 2 },
  { id: "g9", caption: "Ricketts village shoreline", destinationSlug: "banana-islands", category: "Island", scene: "island", variant: 0 },
  { id: "g10", caption: "Summit views from Bintumani", destinationSlug: "mount-bintumani", category: "Mountain", scene: "mountain", variant: 2 },
  { id: "g11", caption: "Canoe landing at Tiwai", destinationSlug: "tiwai-island", category: "Rainforest", scene: "river", variant: 1 },
  { id: "g12", caption: "River mouth at River Number Two", destinationSlug: "river-no-2", category: "Beach", scene: "beach", variant: 1 },
];
