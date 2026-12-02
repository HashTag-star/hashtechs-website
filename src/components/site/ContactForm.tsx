import { useEffect, useRef, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<"name" | "email" | "reason" | "message", string>>;

export const EMAIL = "hashtechsinc@gmail.com";
export const WHATSAPP_NUMBER = "233509642787"; // international format, no "+", for wa.me
export const WHATSAPP_DISPLAY = "+233 50 964 2787";
const WA = `https://wa.me/${WHATSAPP_NUMBER}`;

const REASONS = ["A new project", "Help with an existing system", "A partnership", "Something else"];

/** Builds the pre-written WhatsApp text. Exported so it can be checked. */
export function whatsappText(v: { name: string; email: string; reason: string; message: string }) {
  return `Hello Hashtechs,\n\nName: ${v.name}\nEmail: ${v.email}\nReason: ${v.reason}\n\n${v.message}`;
}

/**
 * Contact goes through the visitor's own WhatsApp. This site has no backend: it sends and stores nothing.
 * With JavaScript: validate, then open wa.me with name, email, reason and message as the pre-written text; the
 * visitor still has to press Send in WhatsApp. Without JavaScript: the form is a plain GET to wa.me and only the
 * message field (named "text", which wa.me uses as the pre-written text) is passed; the other fields have no
 * `name`, so the browser does not send them anywhere.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [doneUrl, setDoneUrl] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const status = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (doneUrl) status.current?.focus();
  }, [doneUrl]);

  // After a failed submit, move focus to the first invalid field (once the invalid state has rendered).
  useEffect(() => {
    if (attempt > 0) form.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [attempt]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget.elements;
    const val = (id: string) => String((el.namedItem(id) as HTMLInputElement | null)?.value ?? "").trim();
    const v = { name: val("contact-name"), email: val("contact-email"), reason: val("contact-reason"), message: val("contact-message") };
    const next: Errors = {};
    if (!v.name) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) next.email = "Please enter a valid work email, like name@company.com.";
    if (!v.reason) next.reason = "Please choose a reason for getting in touch.";
    if (v.message.length < 10) next.message = "Please write a few words about what you’d like to build (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      setAttempt((n) => n + 1);
      return;
    }
    const url = `${WA}?text=${encodeURIComponent(whatsappText(v))}`;
    setDoneUrl(url);
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
  }

  if (doneUrl)
    return (
      <div ref={status} tabIndex={-1} role="status" className="outline-none">
        <Alert>
          <CheckCircle2 />
          <AlertTitle>Your WhatsApp message is ready.</AlertTitle>
          <AlertDescription>
            <p>
              WhatsApp should open a chat with Hashtechs ({WHATSAPP_DISPLAY}) with your message already written. Your message goes
              through your WhatsApp chat, and it is only sent when you press Send there. This website has not sent or stored anything.
            </p>
            <p className="mt-2">
              If WhatsApp did not open,{" "}
              <a className="font-medium text-primary underline underline-offset-4" href={doneUrl} target="_blank" rel="noopener noreferrer">
                open the WhatsApp chat
              </a>
              , or email us at{" "}
              <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              .
            </p>
          </AlertDescription>
        </Alert>
      </div>
    );

  return (
    <form ref={form} action={WA} method="get" target="_blank" onSubmit={onSubmit} noValidate className="grid gap-5 rounded-xl border bg-card p-6 text-card-foreground">
      <Field id="contact-name" label="Your name" error={errors.name}>
        <Input id="contact-name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
      </Field>
      <Field id="contact-email" label="Work email" error={errors.email}>
        <Input id="contact-email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} />
      </Field>
      <Field id="contact-reason" label="Reason for getting in touch" error={errors.reason}>
        <select
          id="contact-reason"
          required
          defaultValue=""
          aria-invalid={!!errors.reason}
          aria-describedby={errors.reason ? "contact-reason-error" : undefined}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm"
        >
          <option value="" disabled>
            Choose one
          </option>
          {REASONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>
      <Field id="contact-message" label="What would you like to build?" error={errors.message}>
        <Textarea id="contact-message" name="text" rows={5} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
      </Field>
      <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-magnetic>
        <MessageCircle /> Chat on WhatsApp
      </Button>
      <p className="text-sm text-muted-foreground">
        This opens WhatsApp with your message written out, ready for you to send to Hashtechs from your own WhatsApp chat. This website
        does not send or store anything. Prefer email? Write to{" "}
        <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        .
      </p>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
