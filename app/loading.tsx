/** Route-level loading placeholder shown while a page segment loads. */
export default function Loading() {
  return (
    <main className="container">
      <div className="status" role="status" aria-live="polite">
        <p className="status-title">Loading ShipYard…</p>
        <p className="status-sub">Preparing the catalog for you.</p>
      </div>
    </main>
  );
}
