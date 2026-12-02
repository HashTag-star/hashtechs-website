import { Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

/** Honest marker shown at the very top: this is a preview with placeholders and temporary photos. */
export function PreviewBanner() {
  return (
    <Alert role="note" className="rounded-none border-x-0 border-t-0 bg-accent py-2 text-accent-foreground">
      <Info />
      <AlertDescription className="text-accent-foreground">
        <strong>Preview.</strong> Items marked "Placeholder" are not final copy, and photos marked "Temporary photo" are Unsplash stand-ins.
      </AlertDescription>
    </Alert>
  );
}
