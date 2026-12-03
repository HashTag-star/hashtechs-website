import { useEffect, useRef, useState } from "react"
import { CheckCircle2, MessageCircle } from "lucide-react"
import { CONTACT, EMAIL, WA, WHATSAPP_DISPLAY, whatsappText } from "@/data/content"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CodeBlock } from "./code-block"

type V = { name: string; email: string; reason: string; message: string }
type Errors = Partial<Record<keyof V, string>>

/**
 * Same behaviour and wording as the live site: no backend. With JavaScript the form validates, then opens wa.me with
 * name, email, reason and message as the pre-written text; the visitor still presses Send in WhatsApp.
 * New here: a live preview of exactly that pre-written text, in a code window.
 */
export function ContactForm() {
  // Fields are uncontrolled (as on the live site) and read at submit, so text typed before the script loads is kept.
  // `v` only feeds the live message preview.
  const [v, setV] = useState<V>({ name: "", email: "", reason: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [doneUrl, setDoneUrl] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)
  const status = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => { if (doneUrl) status.current?.focus() }, [doneUrl])
  useEffect(() => { if (attempt > 0) form.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus() }, [attempt])
  const read = (f: HTMLFormElement | null): V => {
    const val = (id: string) => String((f?.elements.namedItem(id) as HTMLInputElement | null)?.value ?? "")
    return { name: val("contact-name"), email: val("contact-email"), reason: val("contact-reason"), message: val("contact-message") }
  }
  // Pick up anything already in the fields when the script takes over.
  useEffect(() => { setV(read(form.current)) }, [])

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const raw = read(e.currentTarget)
    const t = { name: raw.name.trim(), email: raw.email.trim(), reason: raw.reason.trim(), message: raw.message.trim() }
    const next: Errors = {}
    if (!t.name) next.name = "Please tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email)) next.email = "Please enter a valid work email, like name@company.com."
    if (!t.reason) next.reason = "Please choose a reason for getting in touch."
    if (t.message.length < 10) next.message = "Please write a few words about what you’d like to build (at least 10 characters)."
    setErrors(next)
    if (Object.keys(next).length) { setAttempt((n) => n + 1); return }
    const url = `${WA}?text=${encodeURIComponent(whatsappText(t))}`
    setDoneUrl(url)
    const w = window.open(url, "_blank")
    if (w) w.opener = null
  }

  const preview = whatsappText({
    name: v.name.trim() || "…", email: v.email.trim() || "…", reason: v.reason || "…", message: v.message.trim() || "…",
  })

  if (doneUrl)
    return (
      <div ref={status} tabIndex={-1} role="status" className="rounded-xl border border-hairline bg-white p-6 outline-none">
        <CheckCircle2 aria-hidden className="size-6 text-brand" />
        <p className="mt-3 font-semibold">Your WhatsApp message is ready.</p>
        <p className="mt-2 text-sm text-slate">
          WhatsApp should open a chat with Hashtechs ({WHATSAPP_DISPLAY}) with your message already written. Your message goes through your WhatsApp
          chat, and it is only sent when you press Send there. This website has not sent or stored anything.
        </p>
        <p className="mt-2 text-sm text-slate">
          If WhatsApp did not open,{" "}
          <a className="font-medium text-brand underline underline-offset-4" href={doneUrl} target="_blank" rel="noopener noreferrer">open the WhatsApp chat</a>
          , or email us at <a className="font-medium text-brand underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    )

  return (
    <div className="grid gap-4">
      <form ref={form} action={WA} method="get" target="_blank" onSubmit={onSubmit} onInput={(e) => setV(read(e.currentTarget))} onChange={(e) => setV(read(e.currentTarget))} noValidate className="grid gap-5 rounded-xl border border-hairline bg-white p-6">
        <Field id="contact-name" label="Your name" error={errors.name}>
          <Input id="contact-name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} className="h-10" />
        </Field>
        <Field id="contact-email" label="Work email" error={errors.email}>
          <Input id="contact-email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} className="h-10" />
        </Field>
        <Field id="contact-reason" label="Reason for getting in touch" error={errors.reason}>
          <select id="contact-reason" required defaultValue="" aria-invalid={!!errors.reason} aria-describedby={errors.reason ? "contact-reason-error" : undefined}
            className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm">
            <option value="" disabled>Choose one</option>
            {CONTACT.reasons.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field id="contact-message" label="What would you like to build?" error={errors.message}>
          <Textarea id="contact-message" name="text" rows={5} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        </Field>
        <Button type="submit" size="lg" className="h-11 bg-gold text-charcoal hover:bg-gold/90"><MessageCircle /> Chat on WhatsApp</Button>
        <p className="text-sm text-slate">
          This opens WhatsApp with your message written out, ready for you to send to Hashtechs from your own WhatsApp chat. This website does not send or store anything. Prefer email? Write to{" "}
          <a className="font-medium text-brand underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </form>
      <CodeBlock label="Message preview" live files={[{ name: "whatsapp-message.txt", code: preview, lang: "text" }]} />
    </div>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  )
}
