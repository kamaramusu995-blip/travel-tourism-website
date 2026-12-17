import Link from "next/link";
import DestinationCard from "@/components/DestinationCard";
import HeroScene from "@/components/HeroScene";
import PackageList from "@/components/PackageList";
import { destinations } from "@/lib/destinations";
import { packages } from "@/lib/packages";

export default function HomePage() {
  const featured = destinations.filter((d) => d.featured);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-content">
          <h1 id="hero-title" className="hero-title">
            Beaches, rainforest and history across Sierra Leone
          </h1>
          <p className="hero-lede">
            Find a place to go, compare our packages and send us an enquiry. We reply within two working days.
          </p>
          {/* A plain form: it works even before JavaScript loads. */}
          <form className="hero-search" action="/destinations" role="search">
            <label htmlFor="hero-q" className="visually-hidden">
              Search destinations
            </label>
            <input id="hero-q" name="q" type="search" placeholder="Search beaches, wildlife, islands…" />
            <button type="submit" className="button button-primary">
              Search
            </button>
          </form>
        </div>
        <HeroScene />
      </section>

      {/* ---------- Featured destinations ---------- */}
      <section className="section container" aria-labelledby="where-title">
        <div className="section-head">
          <h2 id="where-title">Where to go</h2>
          <Link href="/destinations">See all {destinations.length} destinations</Link>
        </div>
        <div className="feature-grid">
          {featured.map((d, i) => (
            <DestinationCard key={d.slug} destination={d} size={i === 0 ? "large" : "normal"} />
          ))}
        </div>
      </section>

      {/* ---------- Packages ---------- */}
      <section className="section section-tint" aria-labelledby="packages-title">
        <div className="container">
          <div className="section-head">
            <h2 id="packages-title">Packages</h2>
            <Link href="/packages">Compare all packages</Link>
          </div>
          <PackageList packages={packages.slice(0, 3)} showDetails={false} />
          <p className="small-print">Prices are per person and illustrative only.</p>
        </div>
      </section>

      {/* ---------- How booking works (a real sequence, so it is numbered) ---------- */}
      <section className="section container" aria-labelledby="how-title">
        <h2 id="how-title">How booking works</h2>
        <ol className="steps">
          <li>
            <h3>Send an enquiry</h3>
            <p>Tell us the package or place you like, when you want to travel and how many are coming.</p>
          </li>
          <li>
            <h3>Get a plan and price</h3>
            <p>We reply within two working days with a suggested plan and a confirmed price.</p>
          </li>
          <li>
            <h3>Confirm and travel</h3>
            <p>Once you are happy with the plan, we book transport, guides and places to stay.</p>
          </li>
        </ol>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <h2 id="cta-title">Not sure where to start?</h2>
          <p>Tell us what you enjoy and how long you have. We will suggest a trip that fits.</p>
          <Link href="/enquire" className="button button-primary">
            Send an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
