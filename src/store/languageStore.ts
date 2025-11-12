import { create } from "zustand";

export type Language = "en" | "ar";

export interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
}

const loadLanguage = (): Language => {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem("language-storage");
    return (stored as Language) || "en";
  } catch {
    return "en";
  }
};

const saveLanguage = (lang: Language) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("language-storage", lang);
  } catch {
    // Ignore storage errors
  }
};

const updateDocumentDirection = (lang: Language) => {
  if (typeof document !== "undefined") {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }
};

// Initialize on load
const initialLanguage = loadLanguage();
updateDocumentDirection(initialLanguage);

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: initialLanguage,
  isRTL: initialLanguage === "ar",
  setLanguage: (lang: Language) => {
    saveLanguage(lang);
    updateDocumentDirection(lang);
    set({ language: lang, isRTL: lang === "ar" });
  },
}));
