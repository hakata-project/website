import { useSyncExternalStore } from "react";

export const systemFiles = { windows: "Hakata-win-Setup.exe", linux: "Hakata.AppImage" };

// null for phones and Macs, which keep the link to the list
function detectSystem(): keyof typeof systemFiles | null {
  const agent = navigator.userAgent;
  if (/Windows NT/.test(agent)) return "windows";
  if (/Linux x86_64/.test(agent) && !/Android/.test(agent)) return "linux";
  return null;
}

// the system never changes while the page is open
const subscribe = () => () => {};

export const useSystem = () => useSyncExternalStore(subscribe, detectSystem, () => null);
