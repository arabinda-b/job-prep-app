import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container narrow center">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="muted">The page you asked for does not exist.</p>
      <Link href="/" className="button button-primary">Go to the home page</Link>
    </section>
  );
}
