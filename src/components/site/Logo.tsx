import { cn } from "@/lib/utils";

/** The Hashtechs hash mark: two blue vertical bars and two gold horizontal bars (brand kit). */
export function HashMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 48" className={className} aria-hidden="true" focusable="false">
      <rect x="6" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
      <rect x="22" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
      <rect x="0" y="12" width="34" height="6" rx="3" fill="#D4A017" />
      <rect x="0" y="30" width="34" height="6" rx="3" fill="#D4A017" />
    </svg>
  );
}

/** Mark + wordmark. `onDark` swaps the wordmark to white (brand kit dark-mode rule). */
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <a href="/" className={cn("inline-flex items-center gap-2.5 rounded-md", className)} aria-label="Hashtechs home">
      {onDark ? (
        // The brand blue is too dark to read on the dark hero, so the unmodified mark sits on a light tile.
        <span className="grid size-9 place-items-center rounded-lg bg-secondary">
          <HashMark className="h-6 w-auto" />
        </span>
      ) : (
        <HashMark className="h-7 w-auto" />
      )}
      <span className={cn("text-xl font-bold tracking-tight", onDark ? "text-white" : "text-foreground")}>Hashtechs</span>
    </a>
  );
}
