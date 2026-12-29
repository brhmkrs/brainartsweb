"use client";
import { useEffect, useRef } from "react";
import { useCopy } from "@/lib/i18n";
import { LOBES } from "@/lib/copy";
import { setPose, type Pose } from "@/lib/stage";
import { Star } from "./Logo";

export default function Features() {
  const { t } = useCopy();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setPose("hero");
    const els = [...root.current!.querySelectorAll<HTMLElement>("[data-pose]")];
    const read = () => {
      if (scrollY < 80) return setPose("hero");
      const hit = els.find((e) => { const r = e.getBoundingClientRect(); return r.top <= innerHeight * 0.5 && r.bottom > innerHeight * 0.5; });
      if (hit) setPose(hit.dataset.pose as Pose);
    };
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);
  return (
    <div className="page wrap" ref={root}>
      <div className="page-col">
        <h1 className="display metal">{t.features.title}</h1>
        <p className="soft mt-6 mb-14 text-lg">{t.features.intro}</p>
        <div>
        {LOBES.map((l) => (
          <section key={l} className="feat" data-pose={l}>
            <h2 className="title metal" style={{ fontSize: "1.75rem" }}>{t.lobes[l].title}</h2>
            <p className="soft mt-3">{t.lobes[l].body}</p>
            <ul>{t.features.points[l].map((p) => <li key={p}><Star /><span>{p}</span></li>)}</ul>
          </section>
        ))}
        <section className="feat">
          <h2 className="sub">{t.features.more}</h2>
          <p className="soft mt-2">{t.features.moreBody}</p>
        </section>
        </div>
      </div>
    </div>
  );
}
