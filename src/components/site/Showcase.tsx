const BEATS = [
  ["Customers", "Clear, usable experiences."],
  ["Everyday work", "Tools that fit the process, not the other way round."],
  ["Reliable systems", "Quality built in from day one."],
];

/** Static system map: shown when 3D is unavailable. Same idea as the 3D scene, flat. */
function ShowcaseFallbackArt() {
  const nodes: [number, number, string][] = [
    [200, 62, "#2E5AA8"],
    [326, 290, "#D4A017"],
    [74, 290, "#1A3A6B"],
  ];
  return (
    <svg className="fallback-art" viewBox="0 0 400 400" role="presentation" focusable="false">
      {nodes.map(([x, y], i) => (
        <line key={i} x1="200" y1="200" x2={x} y2={y} stroke="#1A3A6B" strokeWidth="3" opacity=".35" />
      ))}
      {nodes.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="34" fill={c} />
      ))}
      <circle cx="200" cy="200" r="62" fill="#ffffff" stroke="#1A3A6B" strokeWidth="3" />
      <g transform="translate(184 170) scale(.96)">
        <rect x="6" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
        <rect x="22" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
        <rect x="0" y="12" width="34" height="6" rx="3" fill="#D4A017" />
        <rect x="0" y="30" width="34" height="6" rx="3" fill="#D4A017" />
      </g>
    </svg>
  );
}

export function Showcase() {
  return (
    <section id="system" className="story showcase bg-secondary" data-story="showcase" aria-labelledby="system-title">
      <div className="stage min-h-[80svh] px-5 py-20">
        <div className="scene" aria-hidden="true">
          <ShowcaseFallbackArt />
        </div>
        <div className="story-copy mx-auto w-full max-w-6xl">
          <div className="max-w-md">
            <p className="mono-label text-primary">A practical system</p>
            <h2 id="system-title" className="mt-3 text-3xl font-bold sm:text-4xl">
              Software that connects people, work and trust.
            </h2>
            <p className="mt-4 text-muted-foreground">
              At the centre is useful software: designed, built and supported. Three things sit around it.
            </p>
            <ol className="beats" aria-label="What the software connects">
              {BEATS.map(([title, text], i) => (
                <li key={title} className="beat border bg-card">
                  <span className="mono-label text-primary">0{i + 1} / </span>
                  <strong>{title}</strong>
                  <span className="block text-sm text-muted-foreground">{text}</span>
                </li>
              ))}
            </ol>
            <p className="scroll-hint mono-label mt-5 text-muted-foreground" aria-hidden="true">
              Scroll ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
