"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeToggle } from "@/hooks/useThemeToggle";
import { cn } from "../ui/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme } = useThemeToggle();
  const label = "Toggle color theme";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm shadow-shadow-color/10 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
