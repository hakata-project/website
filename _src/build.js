// Builds index.html and <language>/index.html from template.html and the texts in <language>.json.
// Run after every change: node _src/build.js
const fs = require("fs");
const path = require("path");

const site = "https://gethakata.com/";
const output = path.join(__dirname, "..");

const languages = [
  { code: "en", name: "English", folder: "", locale: "en_US" },
  { code: "de", name: "Deutsch", folder: "de/", locale: "de_DE" },
  { code: "es", name: "Español", folder: "es/", locale: "es_ES" },
  { code: "fr", name: "Français", folder: "fr/", locale: "fr_FR" },
  { code: "ja", name: "日本語", folder: "ja/", locale: "ja_JP" },
  { code: "ru", name: "Русский", folder: "ru/", locale: "ru_RU" },
  { code: "zh-CN", name: "简体中文", folder: "zh-cn/", locale: "zh_CN" },
];

const read = name => fs.readFileSync(path.join(__dirname, name), "utf8");
const template = read("template.html");
const example = JSON.parse(read("example.json"));

function languageName(language, pageLanguage) {
  const name = new Intl.DisplayNames(pageLanguage, { type: "language" }).of(language);
  return name[0].toLocaleUpperCase(pageLanguage) + name.slice(1);
}

function exampleButton(target, pageLanguage) {
  const label = languageName(target, pageLanguage);
  const { formal, informal } = example[target];
  return `<button type="button" data-lang="${target}" data-formal="${formal}" data-informal="${informal}">${label}</button>`;
}

// Width and height from a lossless WebP file, so that the page does not jump while pictures load.
function pictureSize(code, name) {
  const file = fs.readFileSync(path.join(output, "site/shots", code, `${name}.webp`));
  const start = file.indexOf("VP8L");
  if (start < 0) throw new Error(`${code}/${name}.webp is not lossless`);
  const bits = file.readUInt32LE(start + 9);
  return `width="${(bits & 0x3FFF) + 1}" height="${(bits >> 14 & 0x3FFF) + 1}"`;
}

// The address without a language opens in the visitor's language: the one picked in the menu, else the browser's.
const redirect = `<script>
    {
      const folders = ${JSON.stringify(Object.fromEntries(languages.map(l => [l.code.slice(0, 2), l.folder])))};
      const saved = localStorage.getItem("language");
      const wanted = (saved ? [saved] : navigator.languages).map(code => code.slice(0, 2));
      const folder = folders[wanted.find(code => code in folders)];
      if (folder) location.replace(folder + location.hash);
    }
  </script>`;

function buildPage({ code, folder, locale }) {
  const root = folder ? "../" : "";
  const targets = ["en", "fr", "de", "es", "ja", "ru"].filter(target => target !== code).slice(0, 5);
  const { also, ...texts } = JSON.parse(read(`${code}.json`));
  const values = {
    ...texts,
    code, locale, root, site,
    url: site + folder,
    redirect: folder ? "" : redirect,
    short: code.slice(0, 2).toUpperCase(),
    also: also.map(group => `<div>
          <h3>${group.title}</h3>
          <ul>${group.items.map(item => `<li>${item}</li>`).join("")}</ul>
        </div>`).join("\n        "),
    alternates: languages.map(l => `<link rel="alternate" hreflang="${l.code}" href="${site}${l.folder}">`).join("\n  "),
    languageLinks: languages.map(l =>
      `<a href="${root}${l.folder || (root ? "" : "./")}" lang="${l.code}"${l.code === code ? ' aria-current="page"' : ""}>${l.name}</a>`).join("\n          "),
    quickSize: pictureSize(code, "quick-light"),
    mainSize: pictureSize(code, "main-light"),
    secretSize: pictureSize(code, "secret-dark"),
    wordsSize: pictureSize(code, "words-light"),
    contextSize: pictureSize(code, "context-light"),
    sourceLanguage: languageName(code.slice(0, 2), code),
    exampleSource: example[code].formal,
    exampleButtons: targets.map(target => exampleButton(target, code)).join("\n            "),
    exampleLanguage: targets[0],
    exampleTranslation: example[targets[0]].formal,
  };

  const page = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`${code}.json has no "${key}"`);
    return values[key];
  });
  fs.mkdirSync(path.join(output, folder), { recursive: true });
  fs.writeFileSync(path.join(output, folder, "index.html"), page);
}

languages.forEach(buildPage);

const urls = languages.map(l => `  <url><loc>${site}${l.folder}</loc></url>`).join("\n");
fs.writeFileSync(path.join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Built ${languages.length} pages`);
