"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LayerMap, Visual, VisualDefs } from "@/components/site/Visuals";
import { Star } from "@/components/site/Logo";
import { useCopy } from "@/lib/i18n";
import { LOBES } from "@/lib/copy";
import { setPose, type Pose } from "@/lib/stage";

export default function Home() {
  const { t } = useCopy();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Pose>("hero");

  useEffect(() => {
    root.current!.classList.add("live"); // without JS every chapter simply stays visible
    const els = [...root.current!.querySelectorAll<HTMLElement>("[data-pose]")];
    let last: Pose | null = null;
    const read = () => {
      const mid = innerHeight * 0.55;
      const hit = els.find((e) => { const r = e.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; }) ?? els[0];
      const p = hit.dataset.pose as Pose;
      if (p !== last) { 
        last = p;
        // shown directly, not through React state: text must never wait for a heavy 3D frame
        els.forEach((e) => { e.dataset.on = String(e === hit); });
        setPose(p);
        setActive(p);
      }
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, []);

  return (
    <div ref={root}>
      <VisualDefs />
      <div className="pane" data-show={(LOBES as string[]).includes(active)} aria-hidden="true" />
      <section className="hero wrap" data-pose="hero">
        <div>
          <h1 className="display metal">{t.hero.title}</h1>
          <p className="mt-5 text-2xl leading-snug font-medium">{t.hero.lead}</p>
          <p className="soft mt-4 text-lg">{t.hero.body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/demo" className="btn"><Star />{t.nav.demo}</Link>
            <a href="#layer" className="link">{t.hero.next}</a>
          </div>
        </div>
      </section>

      <section id="layer" className="layer wrap" data-pose="layer">
        <header>
          <h2 className="title metal">{t.layer.title}</h2>
          <p className="soft mt-4">{t.layer.body}</p>
          <dl>{t.layer.levels.map(([h, b]) => <div key={h}><dt>{h}</dt><dd>{b}</dd></div>)}</dl>
        </header>
        <LayerMap />
      </section>

      {LOBES.map((l) => (
        <section key={l} id={l} className="chapter wrap" data-pose={l}>
          <div className="note" data-leader={l}>
            <p className="part"><Star /><span>{t.lobes[l].part}, {t.lobes[l].role}</span></p>
            <h2 className="title metal">{t.lobes[l].title}</h2>
            <p className="soft mt-4">{t.lobes[l].body}</p>
            <Visual lobe={l} />
          </div>
        </section>
      ))}

      <section className="band" data-pose="ways">
        <div className="wrap">
          <h2 className="title metal w-fit">{t.ways.title}</h2>
          <ul className="ways">
            {t.ways.items.map(([h, b]) => <li key={h}><h3 className="sub">{h}</h3><p className="soft">{b}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="closing wrap" data-pose="close">
        <div>
          <h2 className="display metal">{t.closing.title}</h2>
          <p className="soft mt-4 mb-8 text-lg">{t.closing.body}</p>
          <Link href="/demo" className="btn"><Star />{t.nav.demo}</Link>
        </div>
      </section>

      <nav className="rail" data-show={(LOBES as string[]).includes(active)} aria-label={t.nav.sections}>
        {LOBES.map((l) => <a key={l} href={`#${l}`} aria-current={active === l}>{t.lobes[l].verb}</a>)}
      </nav>
    </div>
  );
}
