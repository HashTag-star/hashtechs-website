import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { NAV } from "./nav";

/**
 * The phone menu panel. Lazy-loaded the first time the menu button is touched, so its dialog code is not part of the
 * first page load. Focus goes back to the menu button when it closes.
 */
export default function MobileMenu({
  open,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: () => HTMLElement | null;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[18rem]"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          returnFocusTo()?.focus();
        }}
      >
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {NAV.map((n) => (
            <SheetClose asChild key={n.href}>
              <a href={n.href} className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted">
                {n.label}
              </a>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <Button asChild className="mt-3 bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="/#contact">Start a conversation</a>
            </Button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
