"use client";
import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/lib/i18n";
import { MAIL } from "@/lib/copy";
import { setPose } from "@/lib/stage";

type State = "idle" | "sending" | "ok" | "fail";

export default function DemoForm() {
  const { t } = useCopy();
  const d = t.demo;
  const [state, setState] = useState<State>("idle");
  const [err, setErr] = useState<{ name?: boolean; email?: boolean }>({});
  const [mail, setMail] = useState("");
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => setPose("form"), []);
  useEffect(() => { if (state === "ok" || state === "fail") status.current?.focus(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const bad = { name: !v.name.trim(), email: !/^\S+@\S+\.\S+$/.test(v.email.trim()) };
    setErr(bad);
    if (bad.name || bad.email) { form.querySelector<HTMLInputElement>(bad.name ? "#name" : "#email")?.focus(); return; }
    setMail(`mailto:${MAIL}?subject=${encodeURIComponent(`${d.title}: ${v.company || v.name}`)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.company}\n${v.email}`)}`);
    setState("sending");
    try {
      const r = await fetch("/api/demo-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      setState(r.ok ? "ok" : "fail"); // success is shown only when the mail service accepted the message
    } catch { setState("fail"); }
  }

  return (
    <div className="page wrap">
      <div className="page-col">
        {state === "ok" ? (
          <div ref={status} tabIndex={-1} role="status" className="outline-none">
            <h1 className="display metal">{d.okTitle}</h1>
            <p className="soft mt-6 text-lg">{d.okBody}</p>
          </div>
        ) : (
          <>
            <h1 className="display metal">{d.title}</h1>
            <p className="soft mt-6 text-lg">{d.body}</p>
            <form className="form" onSubmit={submit} noValidate>
              <div className="two">
                <div className="field">
                  <label htmlFor="name">{d.name}</label>
                  <input id="name" name="name" autoComplete="name" maxLength={120} required aria-invalid={err.name || undefined} aria-describedby={err.name ? "e-name" : undefined} />
                  {err.name && <p id="e-name" className="err">{d.errName}</p>}
                </div>
                <div className="field">
                  <label htmlFor="email">{d.email}</label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required aria-invalid={err.email || undefined} aria-describedby={err.email ? "e-email" : undefined} />
                  {err.email && <p id="e-email" className="err">{d.errEmail}</p>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="company">{d.company} <small>{d.optional}</small></label>
                <input id="company" name="company" autoComplete="organization" maxLength={160} />
              </div>
              <div className="field">
                <label htmlFor="message">{d.message} <small>{d.optional}</small></label>
                <textarea id="message" name="message" maxLength={3000} />
              </div>
              <div className="trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
              {state === "fail" && (
                <div ref={status} tabIndex={-1} role="alert" className="fail">
                  <div><b className="font-medium">{d.failTitle}</b><br /><span className="soft">{d.failBody}</span> <a className="link" href={mail}>{d.mail}</a></div>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button className="btn" disabled={state === "sending"}>{state === "sending" ? d.sending : d.send}</button>
                <p className="faint">{d.note}</p>
              </div>
            </form>
          </>
        )}
        <p className="soft mt-12">{d.direct} <a className="link" href={`mailto:${MAIL}`}>{MAIL}</a></p>
      </div>
    </div>
  );
}
