import type { Metadata } from "next";
import Link from "next/link";
import PackageList from "@/components/PackageList";
import { packages } from "@/lib/packages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Travel packages and prices",
  description: "Compare guided trips around Sierra Leone, from one-day heritage visits to a five-day mountain trek.",
};

export default function PackagesPage() {
  // Shortest trips first.
  const sorted = [...packages].sort((a, b) => a.days - b.days);

  return (
    <div className="container page">
      <header className="page-head">
        <h1>Travel packages and prices</h1>
        <p className="lede">
          Every package includes local guides and transport from Freetown. Prices are per person in {site.currency}{" "}
          and are illustrative for this project.
        </p>
      </header>

      <PackageList packages={sorted} />

      <div className="note-box">
        <h2>Want something different?</h2>
        <p>
          We can change dates, combine packages or plan a private trip for your family or group.{" "}
          <Link href="/enquire">Send an enquiry</Link> and tell us what you have in mind.
        </p>
      </div>
    </div>
  );
}
