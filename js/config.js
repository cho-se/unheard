export const API_BASE_URL = "https://unheard-api.chose-idgf.workers.dev";

export const STORAGE_TOKEN_KEY = "unheard_token";
export const STORAGE_THEME_KEY = "unheard_theme_v2";
export const STORAGE_LANG_KEY = "unheard_lang";

export const ECOSYSTEM_LINKS = Object.freeze({
  unwritten: "https://cho-se.github.io/unwritten/",
  unheardLyrics: "https://cho-se.github.io/unheard-lyrics/",
  apkDownload: "https://github.com/cho-se/unheard/releases/latest",
  githubRepo: "https://github.com/cho-se/unheard",
});

export const AVATAR_PRESETS = Object.freeze([
  { id: "star-guitar", src: "./assets/avatars/star-guitar.svg", labelKey: "avatarStarGuitar" },
  { id: "vinyl", src: "./assets/avatars/vinyl.svg", labelKey: "avatarVinyl" },
  { id: "cassette", src: "./assets/avatars/cassette.svg", labelKey: "avatarCassette" },
  { id: "headphones", src: "./assets/avatars/headphones.svg", labelKey: "avatarHeadphones" },
  { id: "waveform", src: "./assets/avatars/waveform.svg", labelKey: "avatarWaveform" },
  { id: "note", src: "./assets/avatars/note.svg", labelKey: "avatarNote" },
]);

export function resolveAvatarSrc(avatarUrl, bustCache = false) {
  if (!avatarUrl) {
    return "./assets/avatars/star-guitar.svg";
  }
  const presetPrefix = "https://cho-se.github.io/unheard/assets/avatars/";
  if (avatarUrl.startsWith(presetPrefix)) {
    const file = avatarUrl.slice(presetPrefix.length);
    return `./assets/avatars/${file}`;
  }
  if (bustCache && avatarUrl.startsWith("http")) {
    const sep = avatarUrl.includes("?") ? "&" : "?";
    return `${avatarUrl}${sep}v=${Date.now()}`;
  }
  return avatarUrl;
}
