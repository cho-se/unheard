import { STORAGE_THEME_KEY, ECOSYSTEM_LINKS } from "./config.js";
import { detectInitialLanguage, applyTranslations } from "./i18n.js";
import { initAccountSystem } from "./auth.js";

const THEME_ICONS = {
  simple: "./assets/brand/icon-white.svg",
  m3: "./assets/brand/icon-m3.svg",
};

const THEME_COLORS = {
  simple: "#000000",
  m3: "#141218",
};

function applyTheme(theme) {
  const validTheme = theme === "m3" ? "m3" : "simple";
  document.documentElement.setAttribute("data-theme", validTheme);
  localStorage.setItem(STORAGE_THEME_KEY, validTheme);

  const iconSrc = THEME_ICONS[validTheme];
  document.querySelectorAll(".js-theme-brand-icon").forEach((img) => {
    img.setAttribute("src", iconSrc);
  });

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", THEME_COLORS[validTheme]);
  }

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    const active = btn.getAttribute("data-set-theme") === validTheme;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function initThemeSwitcher() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY) || "simple";
  applyTheme(saved);

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTheme = btn.getAttribute("data-set-theme");
      if (targetTheme) {
        applyTheme(targetTheme);
      }
    });
  });
}

function initLanguageSelector() {
  const initialLang = detectInitialLanguage();
  applyTranslations(initialLang);

  const select = document.getElementById("lang-select");
  select?.addEventListener("change", (e) => {
    applyTranslations(e.target.value);
  });
}

function initGuideAccordions() {
  const triggers = document.querySelectorAll(".guide-accordion-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      btn.setAttribute("aria-expanded", String(!expanded));
      btn.closest(".guide-item")?.classList.toggle("is-open", !expanded);
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });
}

function syncEcosystemLinks() {
  document.querySelectorAll('[data-link="apk"]').forEach((a) => {
    a.setAttribute("href", ECOSYSTEM_LINKS.apkDownload);
  });
  document.querySelectorAll('[data-link="lyrics"]').forEach((a) => {
    a.setAttribute("href", ECOSYSTEM_LINKS.unheardLyrics);
  });
  document.querySelectorAll('[data-link="unwritten"]').forEach((a) => {
    a.setAttribute("href", ECOSYSTEM_LINKS.unwritten);
  });
  document.querySelectorAll('[data-link="repo"]').forEach((a) => {
    a.setAttribute("href", ECOSYSTEM_LINKS.githubRepo);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncEcosystemLinks();
  initThemeSwitcher();
  initLanguageSelector();
  initGuideAccordions();
  initAccountSystem();
});
