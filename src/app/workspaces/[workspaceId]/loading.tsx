export default function Loading() {
  return (
    <div className="flex flex-1 flex-col gap-6 animate-pulse">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-8 w-52 rounded-lg bg-muted" />
          <div className="h-4 w-36 rounded-md bg-muted/80" />
        </div>
        <div className="h-9 w-32 rounded-md bg-muted" />
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
        {Array.from({ length: 3 }).map((__, colIdx) => (
          <div
            key={colIdx}
            className="flex flex-col gap-3 rounded-xl border border-border/60 bg-muted/40 p-3.5"
          >
            <div className="flex items-center justify-between px-1 py-1">
              <div className="flex items-center gap-2">
                <div className="size-2.5 rounded-full bg-muted-foreground/25" />
                <div className="h-4 w-20 rounded bg-muted-foreground/20" />
              </div>
              <div className="h-5 w-7 rounded-full bg-muted-foreground/15" />
            </div>

            <div className="flex flex-col gap-2.5">
              {Array.from({ length: colIdx === 0 ? 3 : 2 }).map(
                (__, cardIdx) => (
                  <div
                    key={cardIdx}
                    className="space-y-2.5 rounded-lg border border-border/60 bg-card p-3.5"
                  >
                    <div className="h-4 w-3/4 rounded bg-muted" />
                    <div className="h-3 w-full rounded bg-muted/70" />
                    <div className="h-3 w-2/3 rounded bg-muted/70" />
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
