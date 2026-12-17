"use client";

import { useRef, useState } from "react";
import { destinations, getDestination } from "@/lib/destinations";
import { validateEnquiry, todayISO, type EnquiryField, type FieldErrors } from "@/lib/enquiry-schema";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import { getPackage, packages } from "@/lib/packages";

type Values = Record<EnquiryField, string>;

type Props = {
  defaultPackage?: string;
  defaultDestination?: string;
};

/** The order fields appear in, used to focus the first one with an error. */
const FIELD_ORDER: EnquiryField[] = [
  "fullName",
  "email",
  "phone",
  "packageSlug",
  "destinationSlug",
  "travelDate",
  "travellers",
  "message",
];

/** Short names used in the error summary at the top of the form. */
const FIELD_LABELS: Record<EnquiryField, string> = {
  fullName: "Full name",
  email: "Email address",
  phone: "Phone number",
  packageSlug: "Package",
  destinationSlug: "Destination",
  travelDate: "Travel date",
  travellers: "Number of travellers",
  message: "Message",
};

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; id: string; createdAt: string; values: Values }
  | { kind: "failed"; message: string };

/**
 * Booking enquiry form.
 *
 * Validation happens in three moments:
 *  - when a visitor leaves a field (only for fields they have touched),
 *  - when they press "Send enquiry" (all fields),
 *  - on the server, which has the final say.
 */
export default function EnquiryForm({ defaultPackage = "", defaultDestination = "" }: Props) {
  const emptyValues: Values = {
    fullName: "",
    email: "",
    phone: "",
    packageSlug: getPackage(defaultPackage) ? defaultPackage : "",
    destinationSlug: getDestination(defaultDestination) ? defaultDestination : "",
    travelDate: "",
    travellers: "2",
    message: "",
  };

  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function update(field: EnquiryField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field has an error, re-check it as the visitor types so the
    // message disappears as soon as it is fixed.
    if (errors[field]) {
      const result = validateEnquiry(next);
      setErrors((prev) => ({ ...prev, [field]: result.success ? undefined : result.errors[field] }));
    }
  }

  function blur(field: EnquiryField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const result = validateEnquiry(values);
    setErrors((prev) => ({ ...prev, [field]: result.success ? undefined : result.errors[field] }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = validateEnquiry(values);
    if (!result.success) {
      setErrors(result.errors);
      setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
      setShowSummary(true);
      // Move focus to the error summary so keyboard and screen-reader users hear it.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setShowSummary(false);
    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 422 && data.errors) {
        // The server found problems the browser missed.
        setErrors(data.errors);
        setShowSummary(true);
        setStatus({ kind: "idle" });
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      if (!response.ok) {
        throw new Error(data.message ?? "Your enquiry could not be sent.");
      }

      setStatus({ kind: "sent", id: data.id, createdAt: data.createdAt, values });
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (error) {
      setStatus({
        kind: "failed",
        message:
          error instanceof Error && error.message !== "Failed to fetch"
            ? error.message
            : "Your enquiry could not be sent. Check your internet connection and try again.",
      });
    }
  }

  function startAgain() {
    setValues(emptyValues);
    setErrors({});
    setTouched({});
    setStatus({ kind: "idle" });
  }

  /* -------------------------- Success screen -------------------------- */
  if (status.kind === "sent") {
    const v = status.values;
    const pkg = getPackage(v.packageSlug);
    const place = getDestination(v.destinationSlug);
    return (
      <div className="form-result" ref={resultRef} tabIndex={-1}>
        <h2>Enquiry sent</h2>
        <p>
          Thank you, {v.fullName.split(" ")[0]}. We will reply to <strong>{v.email}</strong> within two working days.
        </p>
        <dl className="result-details">
          <div>
            <dt>Reference</dt>
            <dd className="reference">{status.id}</dd>
          </div>
          <div>
            <dt>Received</dt>
            <dd>{formatDateTime(status.createdAt)}</dd>
          </div>
          <div>
            <dt>Trip</dt>
            <dd>
              {pkg ? pkg.name : place ? place.name : "Not decided yet"}, from {formatDate(v.travelDate)}, for{" "}
              {v.travellers === "1" ? "1 traveller" : `${v.travellers} travellers`}
            </dd>
          </div>
        </dl>
        <p>Keep the reference number in case you need to contact us about this enquiry.</p>
        <button type="button" className="button button-secondary" onClick={startAgain}>
          Send another enquiry
        </button>
      </div>
    );
  }

  /* ------------------------------ Form ------------------------------- */
  const errorList = FIELD_ORDER.filter((f) => errors[f]);
  const fieldProps = (field: EnquiryField) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field],
    onBlur: () => blur(field),
    "aria-invalid": Boolean(touched[field] && errors[field]) || undefined,
    "aria-describedby": touched[field] && errors[field] ? `enquiry-${field}-error` : undefined,
  });
  const errorFor = (field: EnquiryField) =>
    touched[field] && errors[field] ? (
      <p className="field-error" id={`enquiry-${field}-error`}>
        {errors[field]}
      </p>
    ) : null;

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      {showSummary && errorList.length > 0 ? (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert">
          <h2>Check the {errorList.length === 1 ? "highlighted field" : `${errorList.length} highlighted fields`}</h2>
          <ul>
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#enquiry-${f}`}>
                  {FIELD_LABELS[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {status.kind === "failed" ? (
        <div className="error-summary" role="alert">
          <h2>Enquiry not sent</h2>
          <p>{status.message}</p>
        </div>
      ) : null}

      <fieldset>
        <legend>Your details</legend>

        <div className="field">
          <label htmlFor="enquiry-fullName">Full name</label>
          {errorFor("fullName")}
          <input type="text" autoComplete="name" onChange={(e) => update("fullName", e.target.value)} {...fieldProps("fullName")} />
        </div>

        <div className="field-pair">
          <div className="field">
            <label htmlFor="enquiry-email">Email address</label>
            {errorFor("email")}
            <input type="email" autoComplete="email" inputMode="email" onChange={(e) => update("email", e.target.value)} {...fieldProps("email")} />
          </div>

          <div className="field">
            <label htmlFor="enquiry-phone">
              Phone number <span className="optional">(optional)</span>
            </label>
            {errorFor("phone")}
            <input type="tel" autoComplete="tel" placeholder="+232 76 000 000" onChange={(e) => update("phone", e.target.value)} {...fieldProps("phone")} />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Your trip</legend>

        <div className="field-pair">
          <div className="field">
            <label htmlFor="enquiry-packageSlug">Package</label>
            {errorFor("packageSlug")}
            <select onChange={(e) => update("packageSlug", e.target.value)} {...fieldProps("packageSlug")}>
              <option value="">Not sure yet</option>
              {packages.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({formatPrice(p.pricePerPerson)} per person)
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="enquiry-destinationSlug">Destination you are most interested in</label>
            {errorFor("destinationSlug")}
            <select onChange={(e) => update("destinationSlug", e.target.value)} {...fieldProps("destinationSlug")}>
              <option value="">Not sure yet</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-pair">
          <div className="field">
            <label htmlFor="enquiry-travelDate">Travel date</label>
            {errorFor("travelDate")}
            <input type="date" min={todayISO()} onChange={(e) => update("travelDate", e.target.value)} {...fieldProps("travelDate")} />
          </div>

          <div className="field">
            <label htmlFor="enquiry-travellers">Number of travellers</label>
            {errorFor("travellers")}
            <input type="number" min={1} max={20} inputMode="numeric" onChange={(e) => update("travellers", e.target.value)} {...fieldProps("travellers")} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="enquiry-message">Message</label>
          <p className="field-hint" id="enquiry-message-hint">
            Tell us what you would like to do, any dates that are flexible, and anything we should know.
          </p>
          {errorFor("message")}
          <textarea
            rows={6}
            maxLength={1000}
            onChange={(e) => update("message", e.target.value)}
            {...fieldProps("message")}
            aria-describedby={["enquiry-message-hint", touched.message && errors.message ? "enquiry-message-error" : ""]
              .filter(Boolean)
              .join(" ")}
          />
          <p className="char-count" aria-live="polite">
            {values.message.length} of 1,000 characters
          </p>
        </div>
      </fieldset>

      {/* Spam trap: hidden from people, but bots fill it in. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <button type="submit" className="button button-primary" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending enquiry…" : "Send enquiry"}
      </button>
    </form>
  );
}
