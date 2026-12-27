import { STORAGE_THEME_KEY, ECOSYSTEM_LINKS } from "./config.js?v=20261227c";
import { detectInitialLanguage, applyTranslations, onLanguageChange } from "./i18n.js?v=20261227c";
import { initAccountSystem } from "./auth.js?v=20261227c";

const THEME_ICONS = {
  simple: "./assets/brand/icon-white.svg",
  m3: "./assets/brand/icon-m3.svg",
};

const THEME_COLORS = {
  simple: "#000000",
  m3: "#141218",
};

let themeSwitchTimer = null;

/**
 * Dynamically fits the Hero slogan ("Simple, para Todos.", etc.) so its rendered ink
 * spans the exact visual width of the "Unheard" wordmark and horizontal rule across
 * all 5 languages (ES, EN, PT, ID, RU), both themes (M3 / Simple), and all viewports.
 */
export function fitHeroSlogan() {
  const wordmark = document.getElementById("hero-wordmark");
  const slogan = document.getElementById("hero-slogan");
  const rule = document.querySelector("#hero-brand-lockup .brand-lockup__rule");
  if (!wordmark || !slogan) return;

  const targetWidth = wordmark.getBoundingClientRect().width;
  if (targetWidth <= 0) return;

  if (rule) {
    rule.style.width = `${targetWidth.toFixed(2)}px`;
  }

  const wordmarkFontSize = parseFloat(getComputedStyle(wordmark).fontSize) || 56;
  const text = (slogan.textContent || "").trim();
  const charCount = Array.from(text).length;
  const gaps = Math.max(1, charCount - 1);

  // Reset overrides to measure natural width at base proportional size
  let fontSize = Math.max(10.5, wordmarkFontSize * 0.285);
  slogan.style.letterSpacing = "0px";
  slogan.style.marginRight = "0px";
  slogan.style.fontSize = `${fontSize.toFixed(2)}px`;

  let naturalWidth = slogan.getBoundingClientRect().width;
  if (naturalWidth <= 0) return;

  // 1. If natural width is wider than (or too tight against) "Unheard", scale font-size down cleanly
  if (naturalWidth > targetWidth * 0.975) {
    fontSize = Math.max(9.5, fontSize * ((targetWidth * 0.965) / naturalWidth));
    slogan.style.fontSize = `${fontSize.toFixed(2)}px`;
    naturalWidth = slogan.getBoundingClientRect().width;
  } else {
    // 2. If natural width is much narrower, nudge font-size up moderately before adding letter-spacing
    const maxComfortableTracking = fontSize * 0.115;
    const maxTrackingGain = maxComfortableTracking * gaps;
    if (naturalWidth + maxTrackingGain < targetWidth) {
      const desiredNatural = targetWidth / (1 + 0.095 * (gaps / Math.max(1, charCount)) * (charCount / 14));
      const bumpedSize = Math.min(
        wordmarkFontSize * 0.355,
        fontSize * (Math.min(targetWidth * 0.92, desiredNatural) / naturalWidth)
      );
      if (bumpedSize > fontSize) {
        fontSize = bumpedSize;
        slogan.style.fontSize = `${fontSize.toFixed(2)}px`;
        naturalWidth = slogan.getBoundingClientRect().width;
      }
    }
  }

  // 3. Distribute remaining difference across character gaps, then refine once for kerning shifts
  const delta = targetWidth - naturalWidth;
  if (Math.abs(delta) > 0.2 && gaps > 0) {
    let tracking = delta / gaps;
    slogan.style.letterSpacing = `${tracking.toFixed(3)}px`;

    const inkWidth = slogan.getBoundingClientRect().width - tracking;
    const residual = targetWidth - inkWidth;
    if (Math.abs(residual) > 0.2) {
      tracking += residual / gaps;
      slogan.style.letterSpacing = `${tracking.toFixed(3)}px`;
    }
    slogan.style.marginRight = `${(-tracking).toFixed(3)}px`;
  }
}

function applyTheme(theme, animateTransition = false, persistChoice = false) {
  const validTheme = theme === "m3" ? "m3" : "simple";
  const root = document.documentElement;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animateTransition && !prefersReduced) {
    root.classList.add("is-theme-switching");
    clearTimeout(themeSwitchTimer);
    themeSwitchTimer = setTimeout(() => {
      root.classList.remove("is-theme-switching");
    }, 380);
  }

  root.setAttribute("data-theme", validTheme);
  if (persistChoice) {
    localStorage.setItem(STORAGE_THEME_KEY, validTheme);
  }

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

  requestAnimationFrame(() => {
    fitHeroSlogan();
  });
}

function initThemeSwitcher() {
  // Default theme is Simple unless user explicitly saved M3 Expressive
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  const initialTheme = saved === "m3" ? "m3" : "simple";
  applyTheme(initialTheme, false, false);

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTheme = btn.getAttribute("data-set-theme");
      const currentTheme = document.documentElement.getAttribute("data-theme");
      if (targetTheme && targetTheme !== currentTheme) {
        applyTheme(targetTheme, true, true);
      }
    });
  });
}

function initLanguageSelector() {
  const initialLang = detectInitialLanguage();
  applyTranslations(initialLang);

  onLanguageChange(() => {
    requestAnimationFrame(fitHeroSlogan);
  });

  const select = document.getElementById("lang-select");
  select?.addEventListener("change", (e) => {
    applyTranslations(e.target.value);
  });
}

function initHeroSloganObserver() {
  fitHeroSlogan();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitHeroSlogan();
    });
  }

  const wordmark = document.getElementById("hero-wordmark");
  if (wordmark && typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      fitHeroSlogan();
    });
    ro.observe(wordmark);
  } else {
    window.addEventListener("resize", fitHeroSlogan, { passive: true });
  }
}

function initGuideAccordions() {
  const triggers = document.querySelectorAll(".guide-accordion-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isCurrentlyOpen = btn.getAttribute("aria-expanded") === "true";
      const nextOpen = !isCurrentlyOpen;
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      btn.setAttribute("aria-expanded", String(nextOpen));
      btn.closest(".guide-item")?.classList.toggle("is-open", nextOpen);

      if (panel) {
        if (nextOpen) {
          panel.removeAttribute("inert");
        } else {
          panel.setAttribute("inert", "");
        }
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

function initSettingsPopover() {
  const menu = document.getElementById("settings-menu");
  const trigger = document.getElementById("settings-trigger-btn");
  const popover = document.getElementById("settings-popover");
  if (!menu || !trigger || !popover) return;

  let closeTimer = null;

  const setOpen = (open) => {
    clearTimeout(closeTimer);
    trigger.setAttribute("aria-expanded", String(open));
    trigger.classList.toggle("is-active", open);
    if (open) {
      popover.hidden = false;
      // Force layout reflow so CSS transition always plays smoothly
      void popover.offsetWidth;
      popover.classList.add("is-open");
    } else {
      popover.classList.remove("is-open");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      closeTimer = setTimeout(() => {
        if (trigger.getAttribute("aria-expanded") !== "true") {
          popover.hidden = true;
        }
      }, reduced ? 0 : 220);
    }
  };

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  document.addEventListener("pointerdown", (e) => {
    if (trigger.getAttribute("aria-expanded") === "true" && !menu.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      trigger.focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncEcosystemLinks();
  initThemeSwitcher();
  initLanguageSelector();
  initSettingsPopover();
  initHeroSloganObserver();
  initGuideAccordions();
  initAccountSystem();
});
