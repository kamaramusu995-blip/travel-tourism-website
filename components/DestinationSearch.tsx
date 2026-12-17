"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, destinations, regions, type Category, type Region } from "@/lib/destinations";
import { filterDestinations } from "@/lib/search";
import DestinationCard from "./DestinationCard";

type Props = {
  initialQuery?: string;
  initialRegion?: string;
  initialCategory?: string;
};

/**
 * Search box and filters for the Destinations page.
 * Results update as the visitor types. The current search is also kept in the
 * address bar, so a search can be bookmarked or shared.
 */
export default function DestinationSearch({ initialQuery = "", initialRegion = "", initialCategory = "" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [region, setRegion] = useState<Region | "">(
    regions.includes(initialRegion as Region) ? (initialRegion as Region) : "",
  );
  const [category, setCategory] = useState<Category | "">(
    categories.includes(initialCategory as Category) ? (initialCategory as Category) : "",
  );

  const results = useMemo(
    () => filterDestinations(destinations, { query, region, category }),
    [query, region, category],
  );

  // Keep the address bar in step with the filters (without reloading the page).
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (region) params.set("region", region);
    if (category) params.set("type", category);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [query, region, category]);

  const hasFilters = query.trim() !== "" || region !== "" || category !== "";

  function clearFilters() {
    setQuery("");
    setRegion("");
    setCategory("");
  }

  return (
    <div className="destination-search">
      {/* Works as a normal form too: pressing Enter just keeps the results. */}
      <form className="search-controls" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field field-search">
          <label htmlFor="destination-query">Search destinations</label>
          <input
            id="destination-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “beach”, “chimpanzees” or “Bo”"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="destination-region">Region</label>
          <select id="destination-region" value={region} onChange={(e) => setRegion(e.target.value as Region | "")}>
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="type-filter">
          <legend>Type of place</legend>
          <div className="chip-row">
            <button type="button" className="chip" aria-pressed={category === ""} onClick={() => setCategory("")}>
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className="chip"
                aria-pressed={category === c}
                onClick={() => setCategory(category === c ? "" : c)}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>
      </form>

      {/* Screen readers announce this line when the results change. */}
      <p className="result-count" aria-live="polite">
        {results.length === 1 ? "1 destination" : `${results.length} destinations`}
        {hasFilters ? (
          <>
            {" "}
            <button type="button" className="link-button" onClick={clearFilters}>
              Clear filters
            </button>
          </>
        ) : null}
      </p>

      {results.length > 0 ? (
        <div className="destination-grid">
          {results.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No destinations match your search</h2>
          <p>Check the spelling, try a broader word such as “beach” or “forest”, or clear the filters to see every destination.</p>
          <button type="button" className="button button-secondary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
