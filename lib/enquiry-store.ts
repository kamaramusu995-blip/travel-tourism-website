import "server-only";
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import postgres from "postgres";
import type { EnquiryInput } from "./enquiry-schema";

/**
 * Where booking enquiries are saved.
 *
 * - If DATABASE_URL is set (required on Vercel), enquiries go into Postgres.
 * - Otherwise they go into data/enquiries.json — handy on a laptop, but
 *   Vercel does NOT keep files written by the app, so never rely on this
 *   for the live site.
 *
 * Pages and API routes only call saveEnquiry() and listEnquiries(), so the
 * storage can change without touching them.
 */

export type Enquiry = EnquiryInput & {
  /** Reference shown to the visitor, e.g. "ENQ-261217-7KQ2". */
  id: string;
  /** When the enquiry was received, as an ISO timestamp. */
  createdAt: string;
};

/** Creates a short, readable reference such as "ENQ-261217-7KQ2". */
function newReference(now: Date): string {
  const date = now.toISOString().slice(2, 10).replaceAll("-", "");
  // Letters and digits that are hard to confuse (no 0/O, 1/I).
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = Array.from(randomBytes(4), (b) => alphabet[b % alphabet.length]).join("");
  return `ENQ-${date}-${random}`;
}

export async function saveEnquiry(input: EnquiryInput): Promise<Enquiry> {
  const now = new Date();
  const enquiry: Enquiry = { ...input, id: newReference(now), createdAt: now.toISOString() };

  if (process.env.DATABASE_URL) {
    await saveToPostgres(enquiry);
  } else {
    await saveToFile(enquiry);
  }
  return enquiry;
}

/** All enquiries, newest first. */
export async function listEnquiries(): Promise<Enquiry[]> {
  return process.env.DATABASE_URL ? listFromPostgres() : listFromFile();
}

/* ------------------------------------------------------------------ */
/* Postgres storage                                                    */
/* ------------------------------------------------------------------ */

// Reuse one connection pool while the server is running.
let sql: ReturnType<typeof postgres> | null = null;
let tableReady: Promise<unknown> | null = null;

function db() {
  if (!sql) {
    sql = postgres(process.env.DATABASE_URL as string, {
      max: 3,
      // Supabase's connection pooler needs prepared statements switched off.
      prepare: false,
    });
  }
  // Create the table the first time it is needed (see db/schema.sql).
  if (!tableReady) {
    tableReady = sql`
      create table if not exists enquiries (
        id               text primary key,
        created_at       timestamptz not null,
        full_name        text not null,
        email            text not null,
        phone            text not null default '',
        package_slug     text not null default '',
        destination_slug text not null default '',
        travel_date      date not null,
        travellers       integer not null,
        message          text not null
      )
    `;
  }
  return { sql, tableReady };
}

async function saveToPostgres(e: Enquiry): Promise<void> {
  const { sql, tableReady } = db();
  await tableReady;
  // Values are passed as parameters, which protects against SQL injection.
  await sql`
    insert into enquiries
      (id, created_at, full_name, email, phone, package_slug, destination_slug, travel_date, travellers, message)
    values
      (${e.id}, ${e.createdAt}, ${e.fullName}, ${e.email}, ${e.phone}, ${e.packageSlug},
       ${e.destinationSlug}, ${e.travelDate}, ${e.travellers}, ${e.message})
  `;
}

async function listFromPostgres(): Promise<Enquiry[]> {
  const { sql, tableReady } = db();
  await tableReady;
  const rows = await sql`
    select id, created_at, full_name, email, phone, package_slug, destination_slug,
           to_char(travel_date, 'YYYY-MM-DD') as travel_date, travellers, message
    from enquiries
    order by created_at desc
  `;
  return rows.map((r) => ({
    id: r.id,
    createdAt: new Date(r.created_at).toISOString(),
    fullName: r.full_name,
    email: r.email,
    phone: r.phone,
    packageSlug: r.package_slug,
    destinationSlug: r.destination_slug,
    travelDate: r.travel_date,
    travellers: r.travellers,
    message: r.message,
  }));
}

/* ------------------------------------------------------------------ */
/* File storage (development only)                                     */
/* ------------------------------------------------------------------ */

function filePath(): string {
  // Vercel only allows writing to /tmp, and wipes it often.
  if (process.env.VERCEL) {
    console.warn(
      "[enquiries] DATABASE_URL is not set, so enquiries are saved to /tmp and WILL BE LOST. Add DATABASE_URL in Vercel.",
    );
    return "/tmp/enquiries.json";
  }
  return path.join(process.cwd(), "data", "enquiries.json");
}

async function listFromFile(): Promise<Enquiry[]> {
  try {
    const text = await fs.readFile(filePath(), "utf8");
    const all = JSON.parse(text) as Enquiry[];
    return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    // No file yet means no enquiries yet.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

// Writes happen one at a time so two quick submissions cannot overwrite each other.
let writeQueue: Promise<void> = Promise.resolve();

function saveToFile(e: Enquiry): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    const file = filePath();
    const existing = await listFromFile();
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify([...existing, e], null, 2), "utf8");
  });
  return writeQueue;
}
