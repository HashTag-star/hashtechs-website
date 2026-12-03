// All copy is carried over word for word from the live site source
// (repo-hashtechs, branch v3/site-rebuild, commit 4e4fb0d = https://hashtechs-website.vercel.app on 3 Dec 2026).
// Nothing is added: no claims, prices, client names, numbers or testimonials.

export const EMAIL = "hashtechsinc@gmail.com"
export const WHATSAPP_NUMBER = "233509642787" // international format, no "+", for wa.me
export const WHATSAPP_DISPLAY = "+233 50 964 2787"
export const WA = `https://wa.me/${WHATSAPP_NUMBER}`

export const PREVIEW_BANNER = {
  strong: "Preview.",
  text: 'Items marked "Placeholder" are not final copy, and photos marked "Temporary photo" are Unsplash stand-ins.',
}

export const NAV = [
  { href: "/#services", label: "What we build" },
  { href: "/#approach", label: "How we work" },
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
]

export const HERO = {
  eyebrow: "Independent software studio · Accra, Ghana",
  title: "Software for the way business moves.",
  text: "We plan and build digital products around the people, payments and working conditions they need to serve.",
  cta: "Tell us what you’re building",
  secondary: "Explore our capabilities",
  beatsLabel: "How we work, in three lines",
  beats: [
    ["Understand the work first.", "We ask better questions before we write any code."],
    ["Build for real conditions.", "Connectivity, devices and local payment flows shape the design."],
    ["Stay accountable after launch.", "Testing, handover and support are part of the job."],
  ] as [string, string][],
}

export const INTRO = {
  eyebrow: "Local context, thoughtful engineering",
  title: "Good software starts by understanding the work.",
  p1: "We’re a software engineering studio based in Accra. We help teams turn a real business need into digital tools people can use with confidence.",
  p2: "That means asking better questions before writing code, designing for the conditions your customers have, and staying accountable after launch.",
  link: "Our approach",
}

export const SERVICES = {
  eyebrow: "What we build",
  title: "From the first sketch to the system in use.",
  text: "Bring us a clear brief or an early idea. We’ll help you work out what to build, how to build it, and what it takes to keep it working.",
  items: [
    { kicker: "Products", title: "Web & mobile software", text: "Customer-facing products and internal tools, shaped around your users and operations." },
    { kicker: "Connections", title: "APIs & integrations", text: "Connect platforms, payment providers and business systems with care." },
    { kicker: "Experience", title: "Product design", text: "Research, structure and accessible interfaces that make the next step clear." },
    { kicker: "Foundation", title: "Quality & delivery", text: "Testing, deployment and operational support to help your product stay dependable." },
  ],
}

export const SYSTEM = {
  eyebrow: "A practical system",
  title: "Software that connects people, work and trust.",
  text: "At the centre is useful software: designed, built and supported. Three things sit around it.",
  beatsLabel: "What the software connects",
  beats: [
    ["Customers", "Clear, usable experiences."],
    ["Everyday work", "Tools that fit the process, not the other way round."],
    ["Reliable systems", "Quality built in from day one."],
  ] as [string, string][],
}

export const CONTEXT = {
  eyebrow: "Design for real conditions",
  title: "The details are the difference.",
  items: [
    { title: "Network realities", text: "Plan for changing connectivity, device limits and the moments a user needs to pick up where they left off." },
    { title: "Local payment flows", text: "Make payment choices, confirmations and hand-offs understandable from the first tap." },
    { title: "Work as it happens", text: "Fit the tool to the people and steps involved, rather than forcing a process to fit the software." },
  ],
}

export const APPROACH = {
  eyebrow: "The working rhythm",
  title: "Clear before clever, one step at a time.",
  text: "Every engagement is different. These steps are a starting point for making the work understandable and keeping expectations aligned.",
  steps: [
    ["01", "Understand", "We learn what is happening today, who needs the change and what a useful result would look like."],
    ["02", "Agree", "We define a sensible first scope, the responsibilities on each side, and a written plan before delivery begins."],
    ["03", "Shape", "We map the experience and technical approach, then check the important decisions with you before they become expensive to change."],
    ["04", "Build & check", "We work in reviewable pieces, test the important paths and share progress so questions surface early."],
    ["05", "Launch & support", "We prepare the release, hand over what your team needs and agree on follow-up support."],
  ] as [string, string, string][],
}

export const WORK = {
  eyebrow: "Work, with permission",
  title: "Good work deserves a clear story.",
  badge: "Placeholder",
  h3: "No borrowed success stories.",
  text: "We’ll publish actual projects, with client approval and enough detail to be useful. Until then, explore the kinds of problems we can help solve. The photo beside this text is a temporary stand-in, not a client project.",
  link: "Explore our capabilities",
}

export const VALUES = {
  eyebrow: "What guides us",
  title: "Good work is a way of working.",
  items: [
    ["Ship quality", "Working software over slide decks."],
    ["Be plain", "Clear words, clear code, clear invoices."],
    ["Own your lane", "One job, done well; ask for help when stuck."],
    ["Respect the client", "Their time, their money, their data."],
  ] as [string, string][],
}

export const CONTACT = {
  eyebrow: "Start here",
  title: "Tell us what needs to work better.",
  text: "Share the problem, the idea, or the thing that’s slowing your team down. We’ll take it from there.",
  reasons: ["A new project", "Help with an existing system", "A partnership", "Something else"],
}

export const FOOTER = {
  line: "Building software that works for you. Based in Accra, Ghana.",
  columns: [
    { title: "Explore", links: [["What we build", "/#services"], ["How we work", "/#approach"], ["About", "/#about"]] },
    { title: "Legal", links: [["Privacy policy", "/privacy/"], ["Terms of service", "/terms/"], ["Cookie notice", "/cookies/"]] },
    { title: "Get in touch", links: [["Start a conversation", "/#contact"], [EMAIL, `mailto:${EMAIL}`]] },
  ] as { title: string; links: [string, string][] }[],
  copyright: "© 2026 Hashtechs. Accra, Ghana.",
  previewNote: "Local preview: placeholder content and temporary photos are marked.",
}

/** Builds the pre-written WhatsApp text (same format as the live site). */
export function whatsappText(v: { name: string; email: string; reason: string; message: string }) {
  return `Hello Hashtechs,\n\nName: ${v.name}\nEmail: ${v.email}\nReason: ${v.reason}\n\n${v.message}`
}
