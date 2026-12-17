/**
 * Tests for the destination search.
 * Run with: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { destinations } from "../lib/destinations";
import { filterDestinations } from "../lib/search";

const none = { query: "", region: "", category: "" } as const;
const slugs = (list: { slug: string }[]) => list.map((d) => d.slug);

test("returns every destination when nothing is selected", () => {
  assert.equal(filterDestinations(destinations, none).length, destinations.length);
});

test("finds destinations by name, ignoring capital letters", () => {
  assert.deepEqual(slugs(filterDestinations(destinations, { ...none, query: "TIWAI" })), ["tiwai-island"]);
});

test("finds destinations by words in the summary", () => {
  const result = slugs(filterDestinations(destinations, { ...none, query: "chimpanzees" }));
  assert.ok(result.includes("tacugama"));
});

test("every word must match", () => {
  const result = filterDestinations(destinations, { ...none, query: "beach northern" });
  assert.equal(result.length, 0);
});

test("filters by region", () => {
  const result = filterDestinations(destinations, { ...none, region: "Eastern Province" });
  assert.deepEqual(slugs(result), ["gola-rainforest"]);
});

test("filters by type of place", () => {
  const result = filterDestinations(destinations, { ...none, category: "Mountain" });
  assert.deepEqual(slugs(result), ["mount-bintumani"]);
});

test("combines text, region and type", () => {
  const result = filterDestinations(destinations, { query: "island", region: "Western Area", category: "Beach" });
  assert.deepEqual(slugs(result), ["banana-islands"]);
});

test("ignores accents and extra spaces", () => {
  assert.deepEqual(slugs(filterDestinations(destinations, { ...none, query: "  tíwai  " })), ["tiwai-island"]);
});
