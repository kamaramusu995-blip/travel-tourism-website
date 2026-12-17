import Link from "next/link";
import type { Destination } from "@/lib/destinations";
import Picture from "./Picture";

type Props = {
  destination: Destination;
  /** "large" is used for the lead item in a grid. */
  size?: "normal" | "large";
};

export default function DestinationCard({ destination: d, size = "normal" }: Props) {
  return (
    <article className={`destination-card ${size === "large" ? "is-large" : ""}`}>
      <Picture
        image={d.image}
        credit={d.imageCredit}
        scene={d.scene}
        alt={`Illustration of ${d.name}`}
        sizes={size === "large" ? "(min-width: 900px) 60vw, 100vw" : "(min-width: 900px) 30vw, 100vw"}
        className="destination-card-picture"
      />
      <div className="destination-card-body">
        <p className="destination-region">{d.region}</p>
        <h3>
          {/* The link covers the whole card (see .destination-card a::after). */}
          <Link href={`/destinations/${d.slug}`}>{d.name}</Link>
        </h3>
        <p>{d.summary}</p>
        <ul className="tags" aria-label="Type of place">
          {d.categories.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
