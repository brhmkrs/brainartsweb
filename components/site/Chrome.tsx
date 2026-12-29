"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/lib/i18n";
import type { Lang } from "@/lib/copy";
import { Emblem } from "./Logo";

function LangSwitch() {
  const { lang, setLang, t } = useCopy();
  return (
    <div className="lang" role="group" aria-label={t.nav.lang}>
      {(["tr", "en"] as Lang[]).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useCopy();
  const path = usePathname();
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => { bar.current!.dataset.solid = String(scrollY > 40); }; // direct, so it never waits for a 3D frame
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [open]);
  const links = [["/ozellikler", t.nav.features], ["/hakkinda", t.nav.about]] as const;
  return (
    <>
      <header className="bar" ref={bar}>
        <div className="wrap">
          <Link href="/" className="brand" aria-label={`BrainArts, ${t.nav.home}`} onClick={() => setOpen(false)}>
            <Emblem /><span className="metal">BRAINARTS</span>
          </Link>
          <nav className="links">
            {links.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined}>{l}</Link>)}
            <LangSwitch />
            <Link href="/demo" className="btn btn-sm">{t.nav.demo}</Link>
          </nav>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}>{open ? t.nav.close : t.nav.menu}</button>
        </div>
      </header>
      {open && (
        <nav id="sheet" className="sheet">
          {links.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}
          <Link href="/demo" onClick={() => setOpen(false)}>{t.nav.demo}</Link>
          <LangSwitch />
        </nav>
      )}
    </>
  );
}

export function Footer() {
  const { t } = useCopy();
  return (
    <footer className="foot">
      <div className="wrap">
        <span>{t.footer.rights}</span>
        <nav>
          <a href="https://www.linkedin.com/company/brainarts" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/BrainArts_" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://github.com/brhmkrs/brainartsweb" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
