import { useRef, useState, type ComponentType } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { NAV } from "./nav";

export { NAV };

type MenuProps = { open: boolean; onOpenChange: (open: boolean) => void; returnFocusTo: () => HTMLElement | null };
let menuModule: Promise<{ default: ComponentType<MenuProps> }> | undefined;
// Fetched on first hover, focus or touch of the menu button, so it is usually ready before the tap lands.
const loadMenu = () => (menuModule ??= import("./MobileMenu"));

/** Sits over the dark hero on the home page, so it is transparent-on-dark there and solid on inner pages. */
export function Header({ overHero = false }: { overHero?: boolean }) {
  const tone = overHero ? "text-hero-muted hover:text-white" : "text-muted-foreground hover:text-foreground";
  const [MobileMenu, setMobileMenu] = useState<ComponentType<MenuProps> | null>(null);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const openMenu = () => {
    loadMenu()
      .then((m) => {
        setMobileMenu(() => m.default);
        setOpen(true);
      })
      .catch((err) => {
        // Offline or the chunk failed: allow a fresh try on the next tap.
        menuModule = undefined;
        console.warn("Menu could not load:", err);
      });
  };

  return (
    <header className={overHero ? "absolute inset-x-0 top-0 z-30" : "sticky top-0 z-30 border-b bg-background/95 backdrop-blur"}>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground focus:not-sr-only focus:absolute focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo onDark={overHero} />
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={`text-sm font-medium transition-colors ${tone}`}>
              {n.label}
            </a>
          ))}
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90" data-magnetic>
            <a href="/#contact">Start a conversation</a>
          </Button>
        </nav>

        <Button
          ref={button}
          variant={overHero ? "secondary" : "outline"}
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onPointerEnter={loadMenu}
          onTouchStart={loadMenu}
          onFocus={loadMenu}
          onClick={openMenu}
        >
          <Menu />
        </Button>
        {MobileMenu && <MobileMenu open={open} onOpenChange={setOpen} returnFocusTo={() => button.current} />}
      </div>
    </header>
  );
}
