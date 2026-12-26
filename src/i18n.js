import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import ua from "./locales/ua/translation.json";

const resources = {
  en: { translation: en },
  ua: { translation: ua },
};

// Ukrainian is the default. A manual choice is kept in sessionStorage, so it lasts
// for the current tab only (reloads included) and a new tab starts in Ukrainian.
const DEFAULT_LANGUAGE = "ua";
const STORAGE_KEY = "DR_KROK_i18nextLng";

const getSessionLanguage = () => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return resources[saved] ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng === "ua" ? "uk" : lng;
  try {
    sessionStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // Storage blocked: the choice still applies until the page reloads
  }
});

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getSessionLanguage(),
    supportedLngs: ["en", "ua"],
    nonExplicitSupportedLngs: true,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;


