export default function Loading() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Loading…</span>
      <div className="h-10 w-56 animate-pulse rounded-md bg-line" />
      <div className="h-32 animate-pulse rounded-lg bg-line" />
      <div className="h-48 animate-pulse rounded-lg bg-line" />
    </div>
  );
}
