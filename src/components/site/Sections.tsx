import { ArrowUpRight, Code2, Palette, PlugZap, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PHOTOS } from "@/data/photos";
import { TempPhoto } from "./Photo";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mono-label text-primary">{children}</p>;
}

export function Intro() {
  return (
    <section id="about" className="px-5 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <Eyebrow>Local context, thoughtful engineering</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Good software starts by understanding the work.</h2>
          <p className="mt-5 text-muted-foreground">
            We’re a software engineering studio based in Accra. We help teams turn a real business need into digital tools people can use with confidence.
          </p>
          <p className="mt-4 text-muted-foreground">
            That means asking better questions before writing code, designing for the conditions your customers have, and staying accountable after launch.
          </p>
          <Button asChild variant="link" className="mt-3 px-0">
            <a href="#approach">
              Our approach <ArrowUpRight />
            </a>
          </Button>
        </div>
        <TempPhoto photo={PHOTOS.about} />
      </div>
    </section>
  );
}

const SERVICES = [
  { icon: Code2, kicker: "Products", title: "Web & mobile software", text: "Customer-facing products and internal tools, shaped around your users and operations." },
  { icon: PlugZap, kicker: "Connections", title: "APIs & integrations", text: "Connect platforms, payment providers and business systems with care." },
  { icon: Palette, kicker: "Experience", title: "Product design", text: "Research, structure and accessible interfaces that make the next step clear." },
  { icon: ShieldCheck, kicker: "Foundation", title: "Quality & delivery", text: "Testing, deployment and operational support to help your product stay dependable." },
];

export function Services() {
  return (
    <section id="services" className="bg-muted/60 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>What we build</Eyebrow>
        <h2 className="mt-3 max-w-xl text-3xl font-bold sm:text-4xl">From the first sketch to the system in use.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Bring us a clear brief or an early idea. We’ll help you work out what to build, how to build it, and what it takes to keep it working.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, kicker, title, text }) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <Icon className="mb-2 size-6 text-primary" aria-hidden="true" />
                  <p className="mono-label text-muted-foreground">{kicker}</p>
                  <CardTitle className="text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{text}</CardDescription>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CONTEXT = [
  { photo: PHOTOS.about, title: "Network realities", text: "Plan for changing connectivity, device limits and the moments a user needs to pick up where they left off." },
  { photo: PHOTOS.mobile, title: "Local payment flows", text: "Make payment choices, confirmations and hand-offs understandable from the first tap." },
  { photo: PHOTOS.street, title: "Work as it happens", text: "Fit the tool to the people and steps involved, rather than forcing a process to fit the software." },
];

export function Context() {
  return (
    <section className="px-5 py-20" aria-labelledby="context-title">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Design for real conditions</Eyebrow>
        <h2 id="context-title" className="mt-3 text-3xl font-bold sm:text-4xl">The details are the difference.</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {CONTEXT.map((c) => (
            <li key={c.title}>
              <Card className="h-full overflow-hidden pt-0">
                <TempPhoto photo={c.photo} ratio="aspect-[16/10]" className="rounded-none border-0 border-b" sizes="(min-width: 768px) 30vw, 100vw" />
                <CardHeader>
                  <CardTitle>{c.title}</CardTitle>
                  <CardDescription>{c.text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  ["01", "Understand", "We learn what is happening today, who needs the change and what a useful result would look like."],
  ["02", "Agree", "We define a sensible first scope, the responsibilities on each side, and a written plan before delivery begins."],
  ["03", "Shape", "We map the experience and technical approach, then check the important decisions with you before they become expensive to change."],
  ["04", "Build & check", "We work in reviewable pieces, test the important paths and share progress so questions surface early."],
  ["05", "Launch & support", "We prepare the release, hand over what your team needs and agree on follow-up support."],
];

export function Approach() {
  return (
    <section id="approach" className="bg-muted/60 px-5 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>The working rhythm</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Clear before clever, one step at a time.</h2>
          <p className="mt-4 text-muted-foreground">
            Every engagement is different. These steps are a starting point for making the work understandable and keeping expectations aligned.
          </p>
          <TempPhoto photo={PHOTOS.code} className="mt-8" ratio="aspect-[16/10]" />
        </div>
        <ol className="grid gap-4">
          {STEPS.map(([n, title, text]) => (
            <li key={n}>
              <Card>
                <CardHeader>
                  <p className="mono-label text-primary">{n}</p>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WorkPreview() {
  return (
    <section id="work" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Work, with permission</Eyebrow>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Good work deserves a clear story.</h2>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
          <TempPhoto photo={PHOTOS.work} />
          <div>
            <Badge variant="outline" className="mb-3">Placeholder</Badge>
            <h3 className="text-xl font-bold">No borrowed success stories.</h3>
            <p className="mt-3 text-muted-foreground">
              We’ll publish actual projects, with client approval and enough detail to be useful. Until then, explore the kinds of problems we can help solve.
              The photo beside this text is a temporary stand-in, not a client project.
            </p>
            <Button asChild variant="link" className="mt-2 px-0">
              <a href="#services">
                Explore our capabilities <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const VALUES = [
  ["Ship quality", "Working software over slide decks."],
  ["Be plain", "Clear words, clear code, clear invoices."],
  ["Own your lane", "One job, done well; ask for help when stuck."],
  ["Respect the client", "Their time, their money, their data."],
];

export function Values() {
  return (
    <section className="bg-hero px-5 py-20 text-hero-foreground" aria-labelledby="values-title">
      <div className="mx-auto max-w-6xl">
        <p className="mono-label text-accent">What guides us</p>
        <h2 id="values-title" className="mt-3 text-3xl font-bold sm:text-4xl">Good work is a way of working.</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([t, d], i) => (
            <li key={t} className="rounded-xl border border-white/15 bg-white/[0.06] p-5">
              <span className="mono-label text-accent">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-hero-muted">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
