const byId = id => document.getElementById(id);

// The example under the header: the buttons hold prewritten translations.
const languageButtons = [...byId("langs").children];
const toneButtons = [...byId("tones").children];
let language = languageButtons[0];
let tone = toneButtons[0];

function showTranslation() {
  byId("say").lang = language.dataset.lang;
  byId("say").textContent = language.dataset[tone.dataset.tone];
  for (const button of [...languageButtons, ...toneButtons])
    button.setAttribute("aria-pressed", button === language || button === tone);
}

for (const button of languageButtons)
  button.addEventListener("click", () => { language = button; showTranslation(); });
for (const button of toneButtons)
  button.addEventListener("click", () => { tone = button; showTranslation(); });
showTranslation();

// Point the main button at the visitor's system. Phones and Macs keep the link to the list.
const agent = navigator.userAgent;
const release = "https://github.com/hakata-project/hakata/releases/latest/download/";
const system =
  /Windows NT/.test(agent) ? { label: "windows", file: "Hakata-win-Setup.exe" } :
  /Linux x86_64/.test(agent) && !/Android/.test(agent) ? { label: "linux", file: "Hakata.AppImage" } :
  null;
if (system) {
  byId("get").textContent = byId("get").dataset[system.label];
  byId("get").href = release + system.file;
}

// The page follows the system theme until the visitor picks one.
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function showTheme() {
  const theme = root.dataset.theme || (systemDark.matches ? "dark" : "light");
  byId("theme").setAttribute("aria-pressed", theme === "dark");
  for (const element of document.querySelectorAll("[data-scheme]"))
    element.media = element.dataset.scheme === theme ? "all" : "not all";
  return theme;
}

byId("theme").addEventListener("click", () => {
  root.dataset.theme = showTheme() === "dark" ? "light" : "dark";
  showTheme();
  localStorage.setItem("theme", root.dataset.theme);
});
systemDark.addEventListener("change", showTheme);
showTheme();

// Close the language list on a click outside it.
document.addEventListener("click", event => {
  if (!byId("languages").contains(event.target)) byId("languages").open = false;
});

// A language picked in the menu wins over the browser's one.
for (const link of byId("languages").querySelectorAll("a"))
  link.addEventListener("click", () => localStorage.setItem("language", link.lang));
