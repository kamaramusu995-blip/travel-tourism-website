import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page narrow">
      <h1>Page not found</h1>
      <p className="lede">The address may be mistyped, or the page may have moved.</p>
      <p>
        <Link href="/destinations" className="button button-primary">
          Browse destinations
        </Link>
      </p>
    </div>
  );
}
