import { en } from "@/i18n/en";
import { te } from "@/i18n/te";
import { siteConfig } from "@/config/site";

const dictionaries = {
  en,
  te,
};

export function getDictionary(lang = siteConfig.defaultLang) {
  return dictionaries[lang] || dictionaries.en;
}

export function getLabel(dict, path) {
  return path
    .split(".")
    .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : path), dict);
}
