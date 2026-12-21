"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { content, type Lang } from "@/lib/content";

type Ctx = {
  lang: Lang;
  t: (typeof content)["id"];
  toggle: () => void;
};

const LanguageContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "twilight-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("id");

  // Baca preferensi setelah mount supaya HTML server dan client tetap sama.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") setLang(saved);
    } catch {
      /* storage tidak tersedia, pakai default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === "id" ? "en" : "id";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* abaikan */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, t: content[lang], toggle }), [lang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang harus dipakai di dalam <LanguageProvider>");
  return ctx;
}
