import { useSyncExternalStore } from "react";

const systemDark = () => matchMedia("(prefers-color-scheme: dark)");

// The page follows the system theme until the visitor picks one, which lands in <html data-theme>.
export const currentTheme = () => document.documentElement.dataset.theme || (systemDark().matches ? "dark" : "light");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const media = systemDark();
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

// null on the server, where the theme is unknown
export const useTheme = () => useSyncExternalStore(subscribe, currentTheme, () => null);
