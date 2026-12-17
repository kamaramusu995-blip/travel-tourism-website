"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { getDestination } from "@/lib/destinations";
import type { Category } from "@/lib/destinations";
import type { GalleryItem } from "@/lib/gallery";
import Picture from "./Picture";

/**
 * Image gallery with a category filter and a full-screen viewer.
 * The viewer uses the browser's built-in <dialog> element, which handles
 * focus and the Escape key for us. Arrow keys move between pictures.
 */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Category | "">("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const shown = useMemo(() => (filter ? items.filter((i) => i.category === filter) : items), [items, filter]);
  const filterOptions = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  // Open or close the dialog when openIndex changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) dialog.close();
  }, [openIndex]);

  function step(direction: 1 | -1) {
    setOpenIndex((i) => (i === null ? i : (i + direction + shown.length) % shown.length));
  }

  const current = openIndex !== null ? shown[openIndex] : null;
  const currentPlace = current ? getDestination(current.destinationSlug) : undefined;

  return (
    <>
      <div className="chip-row gallery-filter" role="group" aria-label="Filter pictures">
        <button type="button" className="chip" aria-pressed={filter === ""} onClick={() => setFilter("")}>
          All
        </button>
        {filterOptions.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <ul className="gallery-grid">
        {shown.map((item, index) => (
          <li key={item.id} className={`gallery-item ${index % 5 === 0 ? "span-wide" : ""}`}>
            <button type="button" className="gallery-open" onClick={() => setOpenIndex(index)}>
              <Picture
                image={item.image}
                credit={item.credit}
                scene={item.scene}
                variant={item.variant}
                alt={item.caption}
                sizes="(min-width: 900px) 33vw, 50vw"
              />
              <span className="gallery-caption">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.caption : "Picture viewer"}
        onClose={() => setOpenIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        // Clicking the dark backdrop (outside the picture) closes the viewer.
        onClick={(e) => e.target === dialogRef.current && setOpenIndex(null)}
      >
        {current ? (
          <figure>
            <Picture
              image={current.image}
              credit={current.credit}
              scene={current.scene}
              variant={current.variant}
              alt={current.caption}
              className="lightbox-picture"
            />
            <figcaption>
              <span>{current.caption}</span>
              {currentPlace ? (
                <Link href={`/destinations/${currentPlace.slug}`} onClick={() => setOpenIndex(null)}>
                  About {currentPlace.name}
                </Link>
              ) : null}
              <span className="lightbox-count">
                {(openIndex ?? 0) + 1} of {shown.length}
              </span>
            </figcaption>
            <div className="lightbox-controls">
              <button type="button" className="button button-secondary" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" className="button button-secondary" onClick={() => step(1)}>
                Next
              </button>
              <button type="button" className="button" onClick={() => setOpenIndex(null)} autoFocus>
                Close
              </button>
            </div>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
