import type { Metadata } from "next";
import AdminLogin, { LogoutButton } from "@/components/AdminLogin";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";
import { getDestination } from "@/lib/destinations";
import { listEnquiries } from "@/lib/enquiry-store";
import { formatDate, formatDateTime } from "@/lib/format";
import { getPackage } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Booking enquiries",
  robots: { index: false, follow: false }, // Keep this page out of search engines.
};

// Always read fresh data; never cache this page.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!adminEnabled()) {
    return (
      <div className="container page narrow">
        <h1>Booking enquiries</h1>
        <div className="note-box">
          <h2>The staff page is switched off</h2>
          <p>
            Add <code>ADMIN_PASSWORD</code> (at least 8 characters) to <code>.env.local</code>, then restart{" "}
            <code>npm run dev</code>. On Vercel, add it under Settings, then Environment Variables.
          </p>
        </div>
      </div>
    );
  }

  if (!(await isAdmin())) {
    return (
      <div className="container page narrow">
        <h1>Booking enquiries</h1>
        <p className="lede">Sign in to see the enquiries sent through the website.</p>
        <AdminLogin />
      </div>
    );
  }

  const enquiries = await listEnquiries();

  return (
    <div className="container page">
      <header className="page-head admin-head">
        <div>
          <h1>Booking enquiries</h1>
          <p className="lede">
            {enquiries.length === 0
              ? "No enquiries yet."
              : `${enquiries.length} ${enquiries.length === 1 ? "enquiry" : "enquiries"}, newest first.`}
          </p>
        </div>
        <LogoutButton />
      </header>

      {enquiries.length === 0 ? (
        <div className="empty-state">
          <h2>No enquiries yet</h2>
          <p>Enquiries appear here as soon as someone sends the form on the Enquire page.</p>
          <a href="/enquire" className="button button-secondary">
            Open the enquiry form
          </a>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="enquiry-table">
            <thead>
              <tr>
                <th scope="col">Received</th>
                <th scope="col">Reference</th>
                <th scope="col">Name and contact</th>
                <th scope="col">Trip</th>
                <th scope="col">Message</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e) => (
                <tr key={e.id}>
                  <td data-label="Received">{formatDateTime(e.createdAt)}</td>
                  <td data-label="Reference" className="reference">
                    {e.id}
                  </td>
                  <td data-label="Name and contact">
                    <strong>{e.fullName}</strong>
                    <br />
                    <a href={`mailto:${e.email}?subject=Your enquiry ${e.id}`}>{e.email}</a>
                    {e.phone ? (
                      <>
                        <br />
                        <a href={`tel:${e.phone.replace(/[^+\d]/g, "")}`}>{e.phone}</a>
                      </>
                    ) : null}
                  </td>
                  <td data-label="Trip">
                    {getPackage(e.packageSlug)?.name ?? "Package not chosen"}
                    <br />
                    {getDestination(e.destinationSlug)?.name ?? "Destination not chosen"}
                    <br />
                    From {formatDate(e.travelDate)}, {e.travellers} {e.travellers === 1 ? "traveller" : "travellers"}
                  </td>
                  <td data-label="Message" className="message-cell">
                    {e.message}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
