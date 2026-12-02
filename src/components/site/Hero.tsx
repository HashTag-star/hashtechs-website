import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const BEATS = [
  ["Understand the work first.", "We ask better questions before we write any code."],
  ["Build for real conditions.", "Connectivity, devices and local payment flows shape the design."],
  ["Stay accountable after launch.", "Testing, handover and support are part of the job."],
];

/** Static picture used when 3D is unavailable (reduced motion, no WebGL, data saver, JS off, or any 3D failure). */
function HeroFallbackArt() {
  return (
    <svg className="fallback-art" viewBox="0 0 400 400" role="presentation" focusable="false">
      <circle cx="200" cy="200" r="176" fill="#F2F4F7" />
      <circle cx="200" cy="200" r="176" fill="none" stroke="#D4A017" strokeWidth="2" opacity=".5" />
      <g transform="translate(128 99) scale(4.2)">
        <rect x="6" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
        <rect x="22" y="0" width="6" height="48" rx="3" fill="#1A3A6B" />
        <rect x="0" y="12" width="34" height="6" rx="3" fill="#D4A017" />
        <rect x="0" y="30" width="34" height="6" rx="3" fill="#D4A017" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="story hero bg-hero text-hero-foreground" data-story="hero" aria-labelledby="hero-title">
      <div className="stage min-h-[92svh] px-5 pb-14 pt-28">
        <div className="scene" aria-hidden="true">
          <HeroFallbackArt />
        </div>
        <div className="story-copy mx-auto w-full max-w-6xl">
          <div className="max-w-xl">
            <p className="mono-label text-accent">Independent software studio · Accra, Ghana</p>
            <h1 id="hero-title" className="mt-4 text-[1.95rem] font-bold leading-[1.08] sm:text-6xl">
              Software for the way business moves.
            </h1>
            <p className="mt-4 max-w-md text-base text-hero-muted sm:mt-5 sm:text-lg">
              We plan and build digital products around the people, payments and working conditions they need to serve.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-7">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-magnetic>
                <a href="#contact">
                  Tell us what you’re building <ArrowRight />
                </a>
              </Button>
              <a href="#services" className="text-sm font-medium text-hero-muted underline-offset-4 hover:text-white hover:underline">
                Explore our capabilities
              </a>
            </div>
            <ol className="beats" aria-label="How we work, in three lines">
              {BEATS.map(([title, text]) => (
                <li key={title} className="beat border border-white/15 bg-white/[0.07]">
                  <strong className="block text-base">{title}</strong>
                  <span className="text-sm text-hero-muted">{text}</span>
                </li>
              ))}
            </ol>
            <p className="scroll-hint mono-label mt-5 text-hero-muted" aria-hidden="true">
              Scroll ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
