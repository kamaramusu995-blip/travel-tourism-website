import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/enquiry-schema";
import { saveEnquiry } from "@/lib/enquiry-store";

/**
 * POST /api/enquiries
 *
 * The Node.js back end for the booking enquiry form. It:
 *  1. reads the JSON sent by the form,
 *  2. drops obvious spam (the hidden "website" field),
 *  3. validates every field with the same rules as the browser,
 *  4. saves the enquiry with the date and time it arrived,
 *  5. replies with a reference number, or with error messages.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "The request body must be JSON." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the "website" field, but spam
  // bots fill every field. Pretend it worked so the bot learns nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ id: "ENQ-RECEIVED", createdAt: new Date().toISOString() }, { status: 201 });
  }

  const result = validateEnquiry(body);
  if (!result.success) {
    return NextResponse.json(
      { message: "Some fields need attention.", errors: result.errors },
      { status: 422 },
    );
  }

  try {
    const saved = await saveEnquiry(result.data);
    return NextResponse.json({ id: saved.id, createdAt: saved.createdAt }, { status: 201 });
  } catch (error) {
    console.error("[enquiries] Could not save enquiry:", error);
    return NextResponse.json(
      { message: "Your enquiry could not be saved. Try again in a few minutes, or email us instead." },
      { status: 500 },
    );
  }
}
