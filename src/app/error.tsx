"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // The digest is safe for support correlation; avoid exposing stack traces to visitors.
    if (process.env.NODE_ENV === "development") console.error("Portfolio route error:", error);
  }, [error]);

  return (
    <main className="runtime-fallback" role="alert">
      <div className="runtime-fallback-card">
        <AlertTriangle size={26} aria-hidden="true" />
        <span className="eyebrow-mono">PORTFOLIO / RECOVERY STATE</span>
        <h1>Something interrupted this page.</h1>
        <p>The portfolio could not complete this view. Your browser can retry without losing the rest of the site.</p>
        {error.digest && <small>Reference: {error.digest}</small>}
        <button className="button button-primary" onClick={() => reset()}>Retry page <RefreshCw size={15} /></button>
      </div>
    </main>
  );
}
