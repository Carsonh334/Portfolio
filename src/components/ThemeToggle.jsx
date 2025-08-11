import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-lg border px-3 py-2 text-sm transition
                 border-blue-200 text-blue-700 hover:bg-blue-50
                 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {dark ? "🌞 Light" : "🌙 Dark"}
    </button>
  );
}
