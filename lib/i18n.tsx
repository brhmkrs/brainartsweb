"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { copy, type Copy, type Lang } from "./copy";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Copy }>({ lang: "tr", setLang: () => {}, t: copy.tr });
export const useCopy = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("tr");
  useEffect(() => {
    // the server always renders Turkish; the stored choice is only known after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { if (localStorage.getItem("lang") === "en") set("en"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => {
    set(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  return <Ctx.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</Ctx.Provider>;
}
