import { ECOSYSTEM_LINKS } from "./config.js?v=20270102a";
import { detectInitialLanguage, applyTranslations } from "./i18n.js?v=20270102a";
import { initAccountSystem } from "./auth.js?v=20270102a";

function initLinks() {
  const targets = {
    apk: ECOSYSTEM_LINKS.apkDownload,
    lyrics: ECOSYSTEM_LINKS.unheardLyrics,
    unwritten: ECOSYSTEM_LINKS.unwritten,
    repo: ECOSYSTEM_LINKS.githubRepo,
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    a.setAttribute("href", targets[a.dataset.link]);
  });
}

function initLanguage() {
  applyTranslations(detectInitialLanguage());
  document.getElementById("lang-select")?.addEventListener("change", (e) => {
    applyTranslations(e.target.value);
  });
}

/** The sample player changes between the three styles of the app. */
function initDemo() {
  const demo = document.getElementById("demo");
  const buttons = demo?.querySelectorAll("[data-look-btn]") ?? [];
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      demo.dataset.look = btn.dataset.lookBtn;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    });
  });
}

initLinks();
initLanguage();
initDemo();
initAccountSystem();
