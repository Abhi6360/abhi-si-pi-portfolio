import Link from "next/link";

export default function NotFound() {
  return (
    <main className="runtime-fallback">
      <div className="runtime-fallback-card">
        <span className="eyebrow-mono">404 / ROUTE NOT FOUND</span>
        <h1>This engineering page does not exist.</h1>
        <p>The requested address may have changed. Return to the professional profile and use the primary navigation.</p>
        <Link className="button button-primary" href="/">Return to portfolio ↗</Link>
      </div>
    </main>
  );
}
