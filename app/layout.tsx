import type { Metadata, Viewport } from "next";
// Fonts are bundled from npm, so the site does not depend on Google Fonts.
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/source-sans-3/index.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name}: trips around Sierra Leone`,
    template: `%s | ${site.name}`,
  },
  description:
    "Explore Sierra Leone's beaches, rainforests, islands and heritage sites, compare travel packages and send a booking enquiry.",
};

export const viewport: Viewport = {
  themeColor: "#0C2A44",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        {/* Lets keyboard users jump past the navigation. */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
