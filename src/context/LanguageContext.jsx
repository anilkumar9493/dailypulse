"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { getDictionary, getLabel } from "@/i18n";

const LANG_STORAGE_KEY = "dailypulse_lang";

const LanguageContext = createContext({
  lang: siteConfig.defaultLang,
  dict: getDictionary(siteConfig.defaultLang),
  t: (path) => path,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(siteConfig.defaultLang);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && siteConfig.supportedLangs.includes(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setLang = (nextLang) => {
    if (!siteConfig.supportedLangs.includes(nextLang)) return;
    setLangState(nextLang);
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    document.documentElement.lang = nextLang;
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "te" : "en");
  };

  const dict = getDictionary(lang);
  const t = (path) => getLabel(dict, path);

  return (
    <LanguageContext.Provider value={{ lang, dict, t, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
