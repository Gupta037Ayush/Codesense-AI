
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("system");
  const [themeLoading, setThemeLoading] = useState(true);

  useEffect(() => {
    const applyTheme = () => {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      const isDark = theme === "dark" ||
        (theme === "system" && prefersDark);

      document.documentElement.classList.toggle("dark", isDark);
    };

    applyTheme();

    if (theme !== "system") return;

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    mediaQuery.addEventListener("change", applyTheme);

    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [theme]);

  useEffect(() => {
    const fetchTheme = async () => {
      try {
        const response = await api.get("/settings/preferences");
        setTheme(response.data.settings?.theme || "system");
      } catch (error) {
        console.error("Failed to load theme:", error);
      } finally {
        setThemeLoading(false);
      }
    };

    fetchTheme();
  }, []);

  const updateTheme = async (newTheme) => {
    const previousTheme = theme;
    setTheme(newTheme);

    try {
      await api.patch("/settings/preferences", {
        theme: newTheme,
      });
    } catch (error) {
      setTheme(previousTheme);
      throw error;
    }
  };

  return (
    <ThemeContext.Provider
      value={{ theme, updateTheme, themeLoading }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
