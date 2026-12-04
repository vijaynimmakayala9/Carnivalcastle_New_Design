export default function Loading() {
  return (
    <div role="status" className="mx-auto max-w-7xl px-5 py-16">
      <span className="sr-only">Loading page</span>
      <div className="h-12 w-2/3 rounded-xl bg-light-lavender motion-safe:animate-pulse" />
      <div className="mt-6 h-48 rounded-2xl bg-light-lavender motion-safe:animate-pulse" />
    </div>
  );
}
