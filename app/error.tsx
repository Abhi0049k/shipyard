"use client";

/** Route-level error boundary with a friendly fallback and retry action. */
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="container">
      <div className="status" role="alert">
        <h1 className="status-title">Something went wrong</h1>
        <p className="status-sub">We could not load this page right now.</p>
        <button type="button" className="status-btn" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
