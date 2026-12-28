import de from "./de.json";
import en from "./en.json";
import es from "./es.json";
import examplesByCode from "./example.json";
import fr from "./fr.json";
import ja from "./ja.json";
import ru from "./ru.json";
import zhCN from "./zh-CN.json";

// English is the reference: astro check fails on a dictionary that misses one of its keys.
export type Texts = typeof en;

export interface Language {
  code: string;
  name: string;
  folder: string;
  locale: string;
  texts: Texts;
}

export const languages: Language[] = [
  { code: "en", name: "English", folder: "", locale: "en_US", texts: en },
  { code: "de", name: "Deutsch", folder: "de", locale: "de_DE", texts: de },
  { code: "es", name: "Español", folder: "es", locale: "es_ES", texts: es },
  { code: "fr", name: "Français", folder: "fr", locale: "fr_FR", texts: fr },
  { code: "ja", name: "日本語", folder: "ja", locale: "ja_JP", texts: ja },
  { code: "ru", name: "Русский", folder: "ru", locale: "ru_RU", texts: ru },
  { code: "zh-CN", name: "简体中文", folder: "zh-cn", locale: "zh_CN", texts: zhCN },
];

export const pagePath = ({ folder }: Language) => (folder ? `/${folder}/` : "/");

export const examples: Record<string, { formal: string; informal: string }> = examplesByCode;

export function languageName(code: string, pageCode: string) {
  const name = new Intl.DisplayNames(pageCode, { type: "language" }).of(code)!;
  return name[0].toLocaleUpperCase(pageCode) + name.slice(1);
}
