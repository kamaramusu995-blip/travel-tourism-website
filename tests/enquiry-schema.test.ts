/**
 * Tests for the booking enquiry validation rules.
 * Run with: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { todayISO, validateEnquiry } from "../lib/enquiry-schema";

/** Returns a date N days from today as "YYYY-MM-DD". */
function daysFromToday(n: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** A complete, valid enquiry. Each test changes one thing. */
const valid = {
  fullName: "Aminata Kamara",
  email: "aminata@example.com",
  phone: "+232 76 123 456",
  packageSlug: "islands-escape",
  destinationSlug: "banana-islands",
  travelDate: daysFromToday(30),
  travellers: "2",
  message: "We would like a quiet weekend with snorkelling.",
};

test("accepts a complete, valid enquiry", () => {
  const result = validateEnquiry(valid);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.travellers, 2, "travellers is converted from text to a number");
  }
});

test("accepts empty optional fields", () => {
  const result = validateEnquiry({ ...valid, phone: "", packageSlug: "", destinationSlug: "" });
  assert.equal(result.success, true);
});

test("trims spaces around the name and email", () => {
  const result = validateEnquiry({ ...valid, fullName: "  Musu  ", email: " musu@example.com " });
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.fullName, "Musu");
    assert.equal(result.data.email, "musu@example.com");
  }
});

test("rejects a missing name with a clear message", () => {
  const result = validateEnquiry({ ...valid, fullName: " " });
  assert.equal(result.success, false);
  if (!result.success) assert.equal(result.errors.fullName, "Enter your full name.");
});

test("rejects an invalid email address", () => {
  const result = validateEnquiry({ ...valid, email: "aminata@" });
  assert.equal(result.success, false);
  if (!result.success) assert.match(result.errors.email ?? "", /name@example\.com/);
});

test("rejects a phone number with letters", () => {
  const result = validateEnquiry({ ...valid, phone: "call me" });
  assert.equal(result.success, false);
  if (!result.success) assert.ok(result.errors.phone);
});

test("rejects a package that does not exist", () => {
  const result = validateEnquiry({ ...valid, packageSlug: "moon-trip" });
  assert.equal(result.success, false);
  if (!result.success) assert.equal(result.errors.packageSlug, "Choose a package from the list.");
});

test("rejects travel dates in the past", () => {
  const result = validateEnquiry({ ...valid, travelDate: daysFromToday(-10) });
  assert.equal(result.success, false);
  if (!result.success) assert.equal(result.errors.travelDate, "Choose a date that is today or later.");
});

test("accepts today as a travel date", () => {
  const result = validateEnquiry({ ...valid, travelDate: todayISO() });
  assert.equal(result.success, true);
});

test("rejects impossible dates such as 31 February", () => {
  const year = new Date().getUTCFullYear() + 1;
  const result = validateEnquiry({ ...valid, travelDate: `${year}-02-31` });
  assert.equal(result.success, false);
  if (!result.success) assert.equal(result.errors.travelDate, "Choose a valid date.");
});

test("rejects dates more than two years ahead", () => {
  const result = validateEnquiry({ ...valid, travelDate: daysFromToday(800) });
  assert.equal(result.success, false);
});

test("rejects 0 and more than 20 travellers", () => {
  for (const travellers of ["0", "21", "", "2.5"]) {
    const result = validateEnquiry({ ...valid, travellers });
    assert.equal(result.success, false, `travellers = "${travellers}" should fail`);
  }
});

test("rejects a message that is too short", () => {
  const result = validateEnquiry({ ...valid, message: "Hi" });
  assert.equal(result.success, false);
  if (!result.success) assert.ok(result.errors.message);
});

test("reports every problem at once, one message per field", () => {
  const result = validateEnquiry({});
  assert.equal(result.success, false);
  if (!result.success) {
    for (const field of ["fullName", "email", "travelDate", "travellers", "message"] as const) {
      assert.equal(typeof result.errors[field], "string", `${field} should have an error`);
    }
  }
});
