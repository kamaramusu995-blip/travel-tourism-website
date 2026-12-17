import Link from "next/link";
import { getDestination } from "@/lib/destinations";
import { formatDays, formatPrice } from "@/lib/format";
import type { TravelPackage } from "@/lib/packages";

type Props = {
  packages: TravelPackage[];
  /** Show the "What's included" list. Off on the home page to keep it short. */
  showDetails?: boolean;
};

/**
 * Packages as rows, like a fare table, so duration and price line up and
 * are easy to compare.
 */
export default function PackageList({ packages, showDetails = true }: Props) {
  return (
    <ul className="package-list">
      {packages.map((p) => (
        <li key={p.slug} className="package-row" id={p.slug}>
          <div className="package-main">
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <p className="package-places">
              Visits:{" "}
              {p.destinationSlugs.map((slug, i) => {
                const d = getDestination(slug);
                if (!d) return null;
                return (
                  <span key={slug}>
                    {i > 0 ? ", " : ""}
                    <Link href={`/destinations/${slug}`}>{d.name}</Link>
                  </span>
                );
              })}
            </p>
            {showDetails ? (
              <div className="package-includes">
                <h4>Included</h4>
                <ul>
                  {p.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="package-group">Group size: {p.groupSize}</p>
              </div>
            ) : null}
          </div>

          <dl className="package-facts">
            <div>
              <dt>Duration</dt>
              <dd>{formatDays(p.days)}</dd>
            </div>
            <div>
              <dt>Price per person</dt>
              <dd className="package-price">{formatPrice(p.pricePerPerson)}</dd>
            </div>
          </dl>

          <div className="package-action">
            <Link href={`/enquire?package=${p.slug}`} className="button button-secondary">
              Enquire about this package
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
