import { TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { LEGAL, type LegalPage } from "@/data/legal";

export function Legal({ slug }: { slug: LegalPage["slug"] }) {
  const page = LEGAL[slug];
  return (
    <>
      <Header />
      <main id="main" className="px-5 py-14">
        <article className="legal mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold">{page.title}</h1>
          <p className="mono-label mt-2 text-muted-foreground">{page.updated}</p>
          <Alert className="mt-6">
            <TriangleAlert />
            <AlertTitle>Draft: pending Legal &amp; Compliance review</AlertTitle>
            <AlertDescription>{page.note ?? "This text was carried over from the earlier Hashtechs site and has not been re-checked for this version."}</AlertDescription>
          </Alert>
          {page.blocks.map((b, i) => {
            if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
            if (b.type === "p") return <p key={i}>{b.text}</p>;
            if (b.type === "ul")
              return (
                <ul key={i}>
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              );
            return (
              <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label="Cookies table (scrolls sideways on small screens)">
              <table>
                <thead>
                  <tr>
                    {b.head.map((h) => (
                      <th key={h} scope="col">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c) => (
                        <td key={c}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            );
          })}
          <p className="mt-10">
            <a href="/">← Back to the site</a>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
