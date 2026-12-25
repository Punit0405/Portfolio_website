"use client";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { contact, site } from "@/data";
import { Section } from "./Section";
import { SocialLinks } from "./SocialLinks";

type Status = { kind: "idle" | "sending" | "sent" | "error"; text?: string };

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: site.location, href: "" },
];

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      if (body.sent) {
        form.reset();
        setStatus({ kind: "sent", text: "Message sent. Thank you, I'll get back to you." });
        return;
      }
      // No email service set up: hand the message to the visitor's mail app.
      const text = `${data.message}\n\n${data.name}\n${data.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${data.name}`)}&body=${encodeURIComponent(text)}`;
      setStatus({ kind: "sent", text: `Your mail app should open with the message ready to send. If it doesn't, write to ${site.email}.` });
    } catch (err) {
      const reason = err instanceof Error && err.message ? err.message : "The message could not be sent.";
      setStatus({ kind: "error", text: `${reason} You can also write to ${site.email}.` });
    }
  }

  return (
    <Section heading={contact.heading} intro={contact.intro}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <div className="card reveal flex min-w-0 flex-col justify-between gap-10 p-6 md:p-9">
          <ul className="space-y-6">
            {details.map((d, i) => (
              <li key={d.label} className="flex items-center gap-4" style={{ "--tone": `var(--c${i + 1})` } as React.CSSProperties}>
                <span className="icon-box"><d.icon size={20} aria-hidden /></span>
                <div className="min-w-0">
                  <p className="text-sm text-soft">{d.label}</p>
                  {d.href ? <a href={d.href} className="font-semibold [overflow-wrap:anywhere] hover:text-accent">{d.value}</a> : <p className="font-semibold">{d.value}</p>}
                </div>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
        <form onSubmit={submit} className="card reveal min-w-0 space-y-5 p-6 md:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-semibold">Your name<input name="name" required maxLength={100} autoComplete="name" className="field" /></label>
            <label className="block font-semibold">Your email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field" /></label>
          </div>
          <label className="block font-semibold">Your message<textarea name="message" required maxLength={5000} rows={5} className="field" /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button disabled={status.kind === "sending"} className="btn btn-glow">{status.kind === "sending" ? "Sending..." : contact.button}<Send size={17} aria-hidden /></button>
          <p role="status" className={`min-h-6 ${status.kind === "error" ? "font-semibold text-accent" : "text-soft"}`}>{status.text}</p>
        </form>
      </div>
    </Section>
  );
}
