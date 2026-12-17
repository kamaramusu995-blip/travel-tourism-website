import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p>{site.tagline}.</p>
          <address>
            {site.location}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a>
          </address>
        </div>

        <nav aria-label="Footer">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer-note">
          Practice project for TpGroup Year 5 Engineers. Prices are illustrative and
          pictures are placeholder illustrations. © {new Date().getFullYear()} {site.name}.
        </p>
      </div>
    </footer>
  );
}
