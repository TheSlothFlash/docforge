"use client";

// ============================================================
// DocForge — ThemeToggle Component
// Toggle between light and dark mode
// ============================================================

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check stored preference or system preference
    const stored = localStorage.getItem("docforge-theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("docforge-theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      title={isDark ? "切换到亮色模式" : "切换到暗色模式"}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
