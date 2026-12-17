import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PackageList from "@/components/PackageList";
import Picture from "@/components/Picture";
import { destinations, getDestination } from "@/lib/destinations";
import { packagesForDestination } from "@/lib/packages";

type Props = { params: Promise<{ slug: string }> };

/** Builds one page per destination when the site is built. */
export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).slug);
  return d ? { title: d.name, description: d.summary } : { title: "Destination not found" };
}

export default async function DestinationPage({ params }: Props) {
  const d = getDestination((await params).slug);
  if (!d) notFound(); // Shows app/not-found.tsx

  const related = packagesForDestination(d.slug);

  return (
    <article className="container page destination-page">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/destinations">Destinations</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{d.name}</span>
      </nav>

      <header className="destination-head">
        <h1>{d.name}</h1>
        <p className="lede">{d.summary}</p>
        <ul className="tags" aria-label="About this place">
          <li className="tag-region">{d.region}</li>
          {d.categories.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </header>

      <Picture
        image={d.image}
        credit={d.imageCredit}
        scene={d.scene}
        alt={`Illustration of ${d.name}`}
        priority
        className="destination-hero"
      />

      <div className="destination-layout">
        <div className="prose">
          {d.description.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <h2>Highlights</h2>
          <ul>
            {d.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <aside className="plan-box" aria-labelledby="plan-title">
          <h2 id="plan-title">Plan your visit</h2>
          <dl>
            <dt>Best time to go</dt>
            <dd>{d.bestTime}</dd>
            <dt>Getting there</dt>
            <dd>{d.gettingThere}</dd>
            <dt>Region</dt>
            <dd>{d.region}</dd>
          </dl>
          <Link href={`/enquire?destination=${d.slug}`} className="button button-primary">
            Enquire about this destination
          </Link>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="section-flush" aria-labelledby="related-title">
          <h2 id="related-title">Packages that include {d.name}</h2>
          <PackageList packages={related} />
        </section>
      ) : null}
    </article>
  );
}
