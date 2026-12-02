// Privacy and Terms: carried over word-for-word from the earlier Hashtechs site (hashtechs-website); only the contact
// email was changed to hashtechsinc@gmail.com. Cookie Notice: rewritten on 2 Dec 2026 to match a technical check of the
// built site (no cookies, no device storage, no third-party scripts; only Unsplash photos load from another service).
// DRAFT: per the brand kit, all client-facing copy must be reviewed by Legal & Compliance before publishing.
// Privacy sections 2 and 8 were aligned with the Cookie Notice on 2 Dec 2026 (no cookies, no analytics, no tracking).
// 2 Dec 2026: contact route changed to WhatsApp (wa.me link, nothing sent or stored by the site); Privacy 2, 4, 6 and
// Cookie Notice 5 updated to match.

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalPage = { slug: "privacy" | "terms" | "cookies"; title: string; updated: string; note?: string; blocks: LegalBlock[] };

const UPDATED = "Last updated: 30 November 2026 · Hashtechs, Accra, Ghana";

export const LEGAL: Record<LegalPage["slug"], LegalPage> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    updated: UPDATED,
    blocks: [
      { type: "p", text: 'This Privacy Policy explains how Hashtechs ("we", "us") collects, uses, stores, and protects personal data when you use our website and services, in line with the Ghana Data Protection Act, 2012 (Act 843).' },
      { type: "h2", text: "1. Who we are" },
      { type: "p", text: "Hashtechs is a software engineering company based in Accra, Ghana. Contact: hashtechsinc@gmail.com." },
      { type: "h2", text: "2. Data we collect" },
      { type: "ul", items: [
        "Contact details you choose to send us (name, email, reason for getting in touch and message). Our contact form does not send these to us or store them: it only opens WhatsApp with your message written out, and the message reaches us only if you send it from your own WhatsApp chat. You can also email us.",
        "Technical data: IP address, browser type and pages visited, as recorded in standard server logs. This website sets no cookies and uses no analytics or tracking.",
        "Client project data shared under a signed agreement (separate terms apply).",
      ] },
      { type: "h2", text: "3. Purposes" },
      { type: "p", text: "We use your data to respond to enquiries, deliver services, improve the website, and meet legal obligations. We do not sell personal data." },
      { type: "h2", text: "4. Legal basis" },
      { type: "p", text: "Consent (messages you choose to send us through WhatsApp or by email), contract performance (client work), and legitimate interest (site security and improvement)." },
      { type: "h2", text: "5. Retention" },
      { type: "p", text: "Enquiry data is kept for up to 24 months. Client data is kept for the duration of the engagement plus 6 years for accounting and legal records." },
      { type: "h2", text: "6. Third parties" },
      { type: "p", text: "We use hosting and email providers to operate the site. If you contact us through WhatsApp, your message is carried by WhatsApp (Meta), a service you choose to use, under WhatsApp's own terms and privacy policy. Data may be processed outside Ghana only where adequate protection exists. We require processors to protect your data." },
      { type: "h2", text: "7. Your rights" },
      { type: "p", text: "You may request access, correction, deletion, or restriction of your data, and withdraw consent at any time. Contact hashtechsinc@gmail.com. Complaints may be lodged with the Ghana Data Protection Commission." },
      { type: "h2", text: "8. Cookies" },
      { type: "p", text: "This website sets no cookies. See our Cookie Notice (/cookies/) for details." },
      { type: "h2", text: "9. Security" },
      { type: "p", text: "We apply reasonable technical and organisational measures to protect data. No method of transmission is 100% secure." },
      { type: "h2", text: "10. Changes" },
      { type: "p", text: 'We may update this policy. The "Last updated" date reflects the latest version.' },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    updated: UPDATED,
    blocks: [
      { type: "p", text: "These Terms govern your use of the Hashtechs website. By using the site, you agree to these terms." },
      { type: "h2", text: "1. Use of the site" },
      { type: "p", text: "You may use the site for lawful purposes only. Do not attempt to disrupt, scrape, or misuse the site or its content." },
      { type: "h2", text: "2. Content" },
      { type: "p", text: 'Content on this site is provided "as is" for information. Hashtechs does not warrant accuracy or completeness. Project details and case studies may be added or changed.' },
      { type: "h2", text: "3. Services" },
      { type: "p", text: "Software services are provided under separate written agreements (Master Services Agreement and Statement of Work). Website enquiries do not create a binding contract." },
      { type: "h2", text: "4. Intellectual property" },
      { type: "p", text: "Site content, branding, and code are owned by Hashtechs unless stated otherwise. You may not reuse them without written permission." },
      { type: "h2", text: "5. Limitation of liability" },
      { type: "p", text: "To the extent permitted by law, Hashtechs is not liable for indirect, incidental, or consequential damages arising from use of the site." },
      { type: "h2", text: "6. Governing law" },
      { type: "p", text: "These terms are governed by the laws of Ghana. Disputes are subject to the jurisdiction of the courts of Ghana." },
      { type: "h2", text: "7. Changes" },
      { type: "p", text: "We may update these terms. Continued use after changes constitutes acceptance." },
      { type: "h2", text: "8. Contact" },
      { type: "p", text: "Questions: hashtechsinc@gmail.com." },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Notice",
    updated: "Draft updated: 2 December 2026 · Hashtechs, Accra, Ghana",
    note: "Rewritten to match what this website actually does, based on a technical check of the site on 2 December 2026. Not yet reviewed by Legal & Compliance.",
    blocks: [
      { type: "p", text: "This notice explains whether this website uses cookies or similar technologies, and what your browser loads from other services when you visit." },
      { type: "h2", text: "1. What cookies are" },
      { type: "p", text: "Small text files stored on your device by your browser when you visit a site." },
      { type: "h2", text: "2. Cookies we use" },
      { type: "p", text: "This website does not set any cookies." },
      { type: "h2", text: "3. Other storage on your device" },
      { type: "p", text: "This website does not use local storage, session storage, IndexedDB, offline caches or service workers. Nothing is saved on your device by this website beyond your browser's normal caching of pages and files." },
      { type: "h2", text: "4. Content loaded from other services" },
      { type: "ul", items: [
        "Photos: some temporary photos are loaded directly from Unsplash (images.unsplash.com). When your browser loads them, Unsplash receives the technical details every web request carries, such as your IP address and browser type. In our check, Unsplash did not set cookies through these images.",
        "Fonts: our fonts (Inter and Roboto Mono) are stored on this website. No font service such as Google Fonts is used.",
        "We use no analytics, advertising, social media or tracking scripts.",
      ] },
      { type: "h2", text: "5. Links and the contact form" },
      { type: "p", text: "If you click a photographer credit, you leave this website for unsplash.com, which has its own cookie policy. The contact form only opens WhatsApp (wa.me) with your name, email, reason and message written out as a pre-written message. Those details go only into the WhatsApp link, which you choose to open, and they reach Hashtechs only if you press Send in your own WhatsApp chat. WhatsApp, run by Meta, has its own privacy and cookie policies. This website does not send or store your details, and sets no cookies when you use the form." },
      { type: "h2", text: "6. Changes" },
      { type: "p", text: "If we ever add cookies (for example for analytics), we will update this notice first and ask for your consent where the law requires it." },
      { type: "h2", text: "7. Contact" },
      { type: "p", text: "Questions: hashtechsinc@gmail.com." },
    ],
  },
};
