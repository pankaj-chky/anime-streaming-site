"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Flag } from "lucide-react";

interface LanguageContextType {
  currentLanguage: "en" | "ja" | "hi" | "ta" | "te";
  setLanguage: (lang: "en" | "ja" | "hi" | "ta" | "te") => void;
  languages: Array<{ code: string; name: string; native: string }>;
}

export const defaultLanguages = [
  { code: "en", name: "English", native: "English" },
  { code: "ja", name: "Japanese", native: "日本語" },
  { code: "hi", name: "Hindi", native: "हिंदी" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
] as const;

export function LanguageToggle() {
  const [currentLanguage, setCurrentLanguage] = useState<"en" | "ja" | "hi" | "ta" | "te">(
    "en"
  );
  const [systemLanguage, setSystemLanguage] = useState<string>("");

  useEffect(() => {
    const checkStored = localStorage.getItem("chaloanime-language");
    if (checkStored) {
      setCurrentLanguage(checkStored as "en" | "ja" | "hi" | "ta" | "te");
    } else {
      const detected = navigator.languages
        ? navigator.languages[0].startsWith("ja")
          ? "ja"
          : navigator.languages[0].startsWith("hi")
            ? "hi"
            : navigator.languages[0].startsWith("ta")
              ? "ta"
              : navigator.languages[0].startsWith("te")
                ? "te"
                : "en"
        : "en";
      setSystemLanguage(detected);
      setCurrentLanguage(detected);
      localStorage.setItem("chaloanime-language", detected);
    }
  }, []);

  const switchLanguage = (lang: "en" | "ja" | "hi" | "ta" | "te") => {
    setCurrentLanguage(lang);
    localStorage.setItem("chaloanime-language", lang);
    document.documentElement.lang = lang;
    document.body.lang = lang;
  };

  const langData = defaultLanguages.find((l) => l.code === currentLanguage);

  return (
    <div className="flex items-center gap-2">
      {defaultLanguages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => switchLanguage(lang.code)}
          className={`rounded-full px-2.5 py-1.5 text-xs font-medium ${
            currentLanguage === lang.code
              ? "bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white"
              : "bg-none text-muted hover:text-ink transition-colors"
          }`}
          aria-label={lang.native}
        >
          <Flag className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>{lang.native}</span>
        </button>
      ))}
    </div>
  );
}