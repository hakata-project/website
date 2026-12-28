import { useEffect } from "react";
import { currentTheme, useTheme } from "./useTheme";

export default function ThemeToggle({ label }: { label: string }) {
  const theme = useTheme();

  // the browser's own bars follow the picked theme too
  useEffect(() => {
    for (const meta of document.querySelectorAll<HTMLMetaElement>("meta[data-scheme]"))
      meta.media = meta.dataset.scheme === theme ? "all" : "not all";
  }, [theme]);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  return (
    <button
      type="button"
      id="theme"
      className="-mr-[11px] grid size-11 place-items-center rounded-[10px]"
      aria-label={label}
      aria-pressed={theme === null ? undefined : theme === "dark"}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
