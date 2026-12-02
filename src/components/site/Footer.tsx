import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-hero text-hero-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm">Building software that works for you. Based in Accra, Ghana.</p>
        </div>
        <FooterColumn
          title="Explore"
          links={[
            ["What we build", "/#services"],
            ["How we work", "/#approach"],
            ["About", "/#about"],
          ]}
        />
        <FooterColumn
          title="Legal"
          links={[
            ["Privacy policy", "/privacy/"],
            ["Terms of service", "/terms/"],
            ["Cookie notice", "/cookies/"],
          ]}
        />
        <FooterColumn
          title="Get in touch"
          links={[
            ["Start a conversation", "/#contact"],
            ["hashtechsinc@gmail.com", "mailto:hashtechsinc@gmail.com"],
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs">
          <span>© 2026 Hashtechs. Accra, Ghana.</span>
          <span>Local preview: placeholder content and temporary photos are marked.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mono-label text-white">{title}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="underline-offset-4 hover:text-white hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
