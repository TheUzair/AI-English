"use client";

import { useTheme } from "next-themes";
import {
  MoonIcon,
  SunIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export function FooterThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  const themes = [
    { name: "light", icon: SunIcon, label: "Light" },
    { name: "system", icon: ComputerDesktopIcon, label: "System" },
    { name: "dark", icon: MoonIcon, label: "Dark" },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-md border border-border">
      {themes.map((themeOption) => {
        const Icon = themeOption.icon;
        const isActive = theme === themeOption.name;

        return (
          <button
            key={themeOption.name}
            onClick={() => setTheme(themeOption.name)}
            className={`flex items-center justify-center rounded-sm p-1 transition-all ${isActive
                ? "bg-primary text-primary-foreground shadow"
                : "text-muted-foreground hover:text-foreground hover:bg-muted-foreground/10"
              }`}
            title={themeOption.label}
            aria-label={`Switch to ${themeOption.label} theme`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
