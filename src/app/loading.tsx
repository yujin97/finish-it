import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24">
      <div className="flex items-center gap-2.5 rounded-full border border-border/70 bg-card px-4 py-2 shadow-xs">
        <Spinner className="size-4 text-primary" />
        <span className="text-sm font-medium text-muted-foreground">
          Loading...
        </span>
      </div>
    </div>
  );
}
