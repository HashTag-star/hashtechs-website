import { Home } from "@/pages/Home";
import { Legal } from "@/pages/Legal";

export type Page = "home" | "privacy" | "terms" | "cookies";

export const PAGE_META: Record<Page, { title: string; description: string; path: string }> = {
  home: { title: "Hashtechs: software for the way business moves", description: "Hashtechs is a software engineering studio in Accra, Ghana. Local preview.", path: "/" },
  privacy: { title: "Privacy Policy · Hashtechs", description: "How Hashtechs handles personal data (draft).", path: "/privacy/" },
  terms: { title: "Terms of Service · Hashtechs", description: "Terms for using the Hashtechs website (draft).", path: "/terms/" },
  cookies: { title: "Cookie Notice · Hashtechs", description: "Cookies on the Hashtechs website (draft).", path: "/cookies/" },
};

export function pageFromPath(pathname: string): Page {
  const seg = pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
  return seg === "privacy" || seg === "terms" || seg === "cookies" ? seg : "home";
}

export function App({ page }: { page: Page }) {
  return page === "home" ? <Home /> : <Legal slug={page} />;
}
