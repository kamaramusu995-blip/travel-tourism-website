import { z } from "zod";
import { destinations } from "./destinations";
import { packages } from "./packages";

/**
 * Validation rules for the booking enquiry form.
 *
 * The SAME rules run in two places:
 *  1. In the browser (components/EnquiryForm.tsx), so visitors see errors
 *     straight away.
 *  2. On the server (app/api/enquiries/route.ts), because anyone can send
 *     data to the server without using our form. Never trust the browser alone.
 */

/** Today's date as "YYYY-MM-DD" in UTC (Freetown time is UTC). */
export function todayISO(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** Adds whole days to a "YYYY-MM-DD" date and returns a new "YYYY-MM-DD". */
function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Checks the text is a real calendar date (rejects "2027-02-31"). */
function isRealDate(value: string): boolean {
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

const packageSlugs = new Set(packages.map((p) => p.slug));
const destinationSlugs = new Set(destinations.map((d) => d.slug));

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Keep your name under 80 characters."),

  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .pipe(z.email("Enter an email address like name@example.com.")),

  // Optional: an empty string is allowed.
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || /^\+?[0-9 ()-]{7,20}$/.test(v),
      "Enter a phone number using digits and spaces, starting with + if it includes a country code.",
    ),

  // Optional: "" means "Not sure yet".
  packageSlug: z
    .string()
    .refine((v) => v === "" || packageSlugs.has(v), "Choose a package from the list."),

  // Optional: "" means "Not sure yet".
  destinationSlug: z
    .string()
    .refine((v) => v === "" || destinationSlugs.has(v), "Choose a destination from the list."),

  travelDate: z
    .string()
    .min(1, "Choose the date you would like to travel.")
    .refine(isRealDate, "Choose a valid date.")
    // One day of slack so visitors in time zones behind Freetown are not rejected.
    .refine((v) => v >= addDays(todayISO(), -1), "Choose a date that is today or later.")
    .refine((v) => v <= addDays(todayISO(), 730), "Choose a date within the next two years."),

  // Form inputs arrive as text, so convert to a number first.
  travellers: z.coerce
    .number()
    .int("Enter a whole number of travellers.")
    .min(1, "Enter at least 1 traveller.")
    .max(20, "For groups of more than 20, choose 20 and give the full number in your message."),

  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about your trip (at least 10 characters).")
    .max(1000, "Keep your message under 1,000 characters."),
});

/** The cleaned-up data after validation passes. */
export type EnquiryInput = z.infer<typeof enquirySchema>;

/** Field names, e.g. "fullName" | "email" | ... */
export type EnquiryField = keyof EnquiryInput;

/** Maps each field with a problem to its first error message. */
export type FieldErrors = Partial<Record<EnquiryField, string>>;

/** Validates raw form values and returns either clean data or error messages. */
export function validateEnquiry(
  raw: unknown,
): { success: true; data: EnquiryInput } | { success: false; errors: FieldErrors } {
  const result = enquirySchema.safeParse(raw);
  if (result.success) return { success: true, data: result.data };

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField | undefined;
    // Keep only the first message for each field.
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, errors };
}
