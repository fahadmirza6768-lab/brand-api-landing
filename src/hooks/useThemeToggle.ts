"use client";

import { useMemo } from "react";
import { useThemeContext } from "@/app/components/theme/ThemeProvider";

export function useThemeToggle() {
  const { currentTheme, setTheme, toggleTheme } = useThemeContext();
  const activeTheme = currentTheme;
  const isDark = activeTheme === "dark";

  return useMemo(
    () => ({
      currentTheme,
      activeTheme,
      isDark,
      setTheme,
      toggleTheme,
    }),
    [activeTheme, currentTheme, isDark, setTheme, toggleTheme],
  );
}
