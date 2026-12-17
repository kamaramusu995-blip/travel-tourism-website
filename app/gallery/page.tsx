import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Pictures from destinations around Sierra Leone.",
};

export default function GalleryPage() {
  return (
    <div className="container page">
      <header className="page-head">
        <h1>Gallery</h1>
        <p className="lede">Select a picture to see it larger. Use the arrow keys to move between pictures.</p>
      </header>
      <Gallery items={gallery} />
    </div>
  );
}
