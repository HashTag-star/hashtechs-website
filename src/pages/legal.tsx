import { TriangleAlert } from "lucide-react"
import { LEGAL, type LegalPage } from "@/data/legal"

export default function Legal({ slug }: { slug: LegalPage["slug"] }) {
  const page = LEGAL[slug]
  return (
    <div className="border-b border-hairline">
      <article className="mx-auto max-w-6xl border-x border-hairline px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="mono-label text-brand">Legal</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{page.title}</h1>
          <p className="mono-label mt-3 text-slate">{page.updated}</p>
          <div role="note" className="mt-8 flex gap-3 rounded-lg border border-gold/50 bg-gold/10 p-4 text-sm">
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-charcoal" />
            <div>
              <p className="font-semibold">Draft: pending Legal &amp; Compliance review</p>
              <p className="mt-1 text-charcoal/80">{page.note ?? "This text was carried over from the earlier Hashtechs site and has not been re-checked for this version."}</p>
            </div>
          </div>
          <div className="prose-legal">
            {page.blocks.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>
              if (b.type === "p") return <p key={i}>{b.text}</p>
              if (b.type === "ul") return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
              return (
                <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label="Cookies table (scrolls sideways on small screens)">
                  <table>
                    <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                    <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )
            })}
          </div>
          <p className="mt-12"><a href="/" className="text-sm font-medium text-brand underline-offset-4 hover:underline">← Back to the site</a></p>
        </div>
      </article>
    </div>
  )
}
