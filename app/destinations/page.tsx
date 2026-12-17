import type { Metadata } from "next";
import DestinationSearch from "@/components/DestinationSearch";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Search Sierra Leone's beaches, islands, rainforests, mountains and heritage sites.",
};

type Props = {
  // Next.js passes the address-bar query (?q=beach) as a Promise.
  searchParams: Promise<{ q?: string; region?: string; type?: string }>;
};

export default async function DestinationsPage({ searchParams }: Props) {
  const { q = "", region = "", type = "" } = await searchParams;

  return (
    <div className="container page">
      <header className="page-head">
        <h1>Destinations</h1>
        <p className="lede">
          From the beaches of the Freetown Peninsula to the rainforests of the east. Search by name or by what you
          would like to do.
        </p>
      </header>
      <DestinationSearch initialQuery={q} initialRegion={region} initialCategory={type} />
    </div>
  );
}
