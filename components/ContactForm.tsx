"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;
type State = { s: "idle" | "loading" | "ok" | "err"; msg?: string; fallback?: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { name: string; email: string; message: string; consent: boolean }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid email address, for example name@company.com.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  if (!v.consent) e.consent = "Please tick the box to agree before sending.";
  return e;
}

export default function ContactForm() {
  const [st, setSt] = useState<State>({ s: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);

  function read(f: HTMLFormElement) {
    const d = new FormData(f);
    return {
      name: String(d.get("name") ?? ""),
      email: String(d.get("email") ?? ""),
      message: String(d.get("message") ?? ""),
      consent: d.get("consent") === "on",
      website: String(d.get("website") ?? ""),
    };
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const v = read(f);
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSt({ s: "err", msg: "Please fix the highlighted fields and try again." });
      const first = (["name", "email", "message", "consent"] as const).find((k) => found[k]);
      if (first) f.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      return;
    }
    setSt({ s: "loading" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        f.reset();
        setSt({ s: "ok", msg: "Thank you. Your message has been sent and we will reply on the next working day." });
      } else if (res.status === 503) {
        setSt({ s: "err", fallback: true, msg: "Online enquiries are not available right now, so your message was not sent. Please email us directly:" });
      } else {
        setSt({ s: "err", msg: json.message ?? "Your message could not be sent. Please check your details and try again." });
      }
    } catch {
      setSt({ s: "err", fallback: true, msg: "We could not send your message. Check your connection and try again, or email us directly:" });
    }
  }

  const bad = (k: keyof Errors) => (errors[k] ? true : undefined);

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-busy={st.s === "loading"}>
      <div className="fld">
        <label htmlFor="cf-name">Full name</label>
        <input id="cf-name" name="name" autoComplete="name" maxLength={100} aria-invalid={bad("name")} aria-describedby={errors.name ? "cf-name-e" : undefined} />
        {errors.name && <p className="ferr" id="cf-name-e">{errors.name}</p>}
      </div>
      <div className="fld">
        <label htmlFor="cf-email">Email address</label>
        <input id="cf-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={150} aria-invalid={bad("email")} aria-describedby={errors.email ? "cf-email-e" : undefined} />
        {errors.email && <p className="ferr" id="cf-email-e">{errors.email}</p>}
      </div>
      <div className="fld">
        <label htmlFor="cf-message">How can we help?</label>
        <textarea id="cf-message" name="message" maxLength={3000} aria-invalid={bad("message")} aria-describedby={errors.message ? "cf-message-e" : undefined} />
        {errors.message && <p className="ferr" id="cf-message-e">{errors.message}</p>}
      </div>
      <div className="fld">
        <label className="consent">
          <input name="consent" type="checkbox" aria-invalid={bad("consent")} />
          <span>I have read the <Link href="/terms" target="_blank">Terms of Use</Link> and <Link href="/terms#part-b-privacy-policy" target="_blank">Privacy Policy</Link> and agree that Elite Hive Kenya Ltd may use my details to respond to this enquiry.</span>
        </label>
        {errors.consent && <p className="ferr">{errors.consent}</p>}
      </div>
      <div style={{ display: "none" }} aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={`fm ${st.s === "err" ? "err" : st.s === "ok" ? "ok" : ""}`} role={st.s === "err" ? "alert" : "status"} aria-live="polite">
        {st.msg}
        {st.fallback && (<> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></>)}
      </div>
      <button className="sb" type="submit" disabled={st.s === "loading"}>{st.s === "loading" ? "Sending..." : "Send enquiry"}</button>
    </form>
  );
}
