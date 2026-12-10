import { useState, useEffect, type ReactNode } from "react";

export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light" | "system">(
    "system"
  );

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === "system") {
        return "light";
      }
      if (prev === "light") {
        return "dark";
      }
      return "system";
    });
  };

  useEffect(() => {
    const setThemeFromSystem = () => {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
    };
    setThemeFromSystem();
    const onChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? "dark" : "light");
    };
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, []);

  const className = theme === "dark" ? "dark" : theme === "light" ? "light" : "";

  return { theme, toggleTheme, className };
}