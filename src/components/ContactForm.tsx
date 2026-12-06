"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { company } from "@/content/company";

type Values = { name: string; email: string; phone: string; companyName: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", email: "", phone: "", companyName: "", subject: "", message: "" };

/**
 * Optional hosted form endpoint (e.g. Formspree). It is a PUBLIC URL, not a secret.
 * If it is not configured, the form opens the visitor's email app with a pre-filled message to the primary address.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13 || !/^[+()\d\s-]+$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number (10–13 digits).";
  if (v.subject.trim().length < 3) e.subject = "Please enter a subject.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

export function ContactForm() {
  const router = useRouter();
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");
  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent"); setV(empty);
        router.push("/thank-you/"); // only after the endpoint has actually accepted the enquiry
      } catch { setStatus("error"); }
      return;
    }
    const body = [`Name: ${v.name}`, `Email: ${v.email}`, `Phone: ${v.phone}`, ...(v.companyName ? [`Company: ${v.companyName}`] : []), "", v.message].join("\n");
    window.location.href = `mailto:${company.email.primary}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  }

  const field = "mt-2 w-full border border-forest-800/25 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:border-gold-600";
  const Err = ({ id, msg }: { id: string; msg?: string }) => (msg ? <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-red-700">{msg}</p> : null);
  const aria = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `f-${k}-err` : undefined });

  if (status === "sent")
    return (
      <div role="status" className="border border-gold-500/50 bg-white p-8">
        <CheckCircle2 className="text-forest-700" size={32} aria-hidden />
        <h3 className="mt-4 text-2xl font-bold text-forest-800">Thank you – your enquiry has been sent.</h3>
        <p className="mt-2 text-ink-soft">Our team will get back to you shortly.</p>
        <button type="button" className="btn btn-outline-dark mt-6" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 border border-forest-800/15 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="f-name" className="text-sm font-semibold text-forest-800">Full name *</label>
          <input id="f-name" name="name" autoComplete="name" required value={v.name} onChange={set("name")} className={field} {...aria("name")} /><Err id="f-name" msg={errors.name} /></div>
        <div><label htmlFor="f-email" className="text-sm font-semibold text-forest-800">Email address *</label>
          <input id="f-email" name="email" type="email" autoComplete="email" required value={v.email} onChange={set("email")} className={field} {...aria("email")} /><Err id="f-email" msg={errors.email} /></div>
        <div><label htmlFor="f-phone" className="text-sm font-semibold text-forest-800">Phone number *</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" required value={v.phone} onChange={set("phone")} className={field} {...aria("phone")} /><Err id="f-phone" msg={errors.phone} /></div>
        <div><label htmlFor="f-companyName" className="text-sm font-semibold text-forest-800">Company name <span className="font-normal text-ink-soft">(optional)</span></label>
          <input id="f-companyName" name="company" autoComplete="organization" value={v.companyName} onChange={set("companyName")} className={field} /></div>
      </div>
      <div><label htmlFor="f-subject" className="text-sm font-semibold text-forest-800">Subject *</label>
        <input id="f-subject" name="subject" required value={v.subject} onChange={set("subject")} placeholder="e.g. Manpower requirement for our factory" className={field} {...aria("subject")} /><Err id="f-subject" msg={errors.subject} /></div>
      <div><label htmlFor="f-message" className="text-sm font-semibold text-forest-800">Message *</label>
        <textarea id="f-message" name="message" rows={6} required value={v.message} onChange={set("message")} className={field} {...aria("message")} /><Err id="f-message" msg={errors.message} /></div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-forest disabled:opacity-60"><Send size={16} aria-hidden /> {status === "sending" ? "Sending…" : ENDPOINT ? "Send Enquiry" : "Send via Email"}</button>
        {!ENDPOINT && <p className="text-sm text-ink-soft">This opens your email app with the message ready to send to {company.email.primary}.</p>}
      </div>
      {status === "mailto" && <p role="status" className="text-sm text-forest-700">Your email app should now be open. If it did not open, write to <a className="underline" href={`mailto:${company.email.primary}`}>{company.email.primary}</a> directly.</p>}
      {status === "error" && <p role="alert" className="text-sm text-red-700">Sorry, we could not send your message. Please email <a className="underline" href={`mailto:${company.email.primary}`}>{company.email.primary}</a> or call {company.phones.map((p) => p.display).join(" / ")}.</p>}
    </form>
  );
}
