import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Send a booking enquiry",
  description: "Tell us where and when you would like to travel, and we will reply with a plan and price.",
};

type Props = {
  // Links such as /enquire?package=islands-escape pre-select a package.
  searchParams: Promise<{ package?: string; destination?: string }>;
};

export default async function EnquirePage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <div className="container page">
      <header className="page-head">
        <h1>Send a booking enquiry</h1>
        <p className="lede">
          This is not a booking and you will not be charged. We use your answers to plan a trip and send you a price.
        </p>
      </header>

      <div className="enquire-layout">
        <EnquiryForm defaultPackage={params.package} defaultDestination={params.destination} />

        <aside className="plan-box" aria-labelledby="next-title">
          <h2 id="next-title">What happens next</h2>
          <ol className="next-steps">
            <li>We read your enquiry and check availability.</li>
            <li>We reply by email within two working days with a plan and price.</li>
            <li>You confirm, and we book your guides, transport and stays.</li>
          </ol>
          <h2>Prefer to talk?</h2>
          <p>
            Call <a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </aside>
      </div>
    </div>
  );
}
