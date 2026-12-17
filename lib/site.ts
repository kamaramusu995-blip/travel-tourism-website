/**
 * Site-wide settings in one place, so names, contact details and currency
 * can be changed without hunting through every page.
 *
 * "Salone Trails" is a made-up brand for this practice project.
 */
export const site = {
  name: "Salone Trails",
  tagline: "Trips around Sierra Leone, planned with you",
  email: "hello@salonetrails.example",
  phone: "+232 00 000 000",
  location: "Freetown, Sierra Leone",
  /** Currency used for every package price on the site. */
  currency: "USD",
} as const;

/** Main navigation links, used by the header and the footer. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/enquire", label: "Enquire" },
] as const;
