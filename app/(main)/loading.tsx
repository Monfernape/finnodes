export default function WorkspaceLoading() {
  return (
    <div
      role="status"
      className="mx-auto flex w-full max-w-6xl flex-col gap-4"
    >
      <span className="sr-only">Loading page</span>
      <div
        aria-hidden="true"
        className="space-y-4 motion-safe:animate-pulse"
      >
        <div className="flex gap-2">
          <div className="h-11 w-36 rounded-lg border bg-card" />
          <div className="h-11 w-28 rounded-lg border bg-card" />
        </div>
        <div className="divide-y rounded-[14px] border bg-card">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex items-center justify-between gap-4 px-4 py-5">
              <div className="h-3 w-2/5 rounded bg-muted" />
              <div className="h-3 w-16 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
