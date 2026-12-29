"use client";
import { useEffect } from "react";
import { useCopy } from "@/lib/i18n";
import { MAIL } from "@/lib/copy";
import { setPose } from "@/lib/stage";

export default function About() {
  const { t } = useCopy();
  useEffect(() => setPose("about"), []);
  return (
    <div className="page wrap">
      <div className="max-w-[37rem]">
        <h1 className="display metal">{t.about.title}</h1>
        <p className="mt-8 text-xl leading-normal">{t.about.lead}</p>
        <p className="soft mt-5">{t.about.body}</p>
        <h2 className="title metal mt-20 w-fit">{t.about.principlesTitle}</h2>
        <ul className="principles">
          {t.about.principles.map(([h, b]) => <li key={h}><h3 className="sub mb-1.5">{h}</h3><p className="soft">{b}</p></li>)}
        </ul>
        <p className="mt-20">{t.about.contact}: <a className="link" href={`mailto:${MAIL}`}>{MAIL}</a></p>
      </div>
    </div>
  );
}
