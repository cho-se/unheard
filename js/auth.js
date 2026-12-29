import {
  API_BASE_URL,
  STORAGE_TOKEN_KEY,
  AVATAR_PRESETS,
  resolveAvatarSrc,
} from "./config.js?v=20261228d";
import { t, onLanguageChange } from "./i18n.js?v=20261228d";

const USERNAME_RE = /^[A-Za-z0-9_]{3,20}$/;
const MAX_WEBP_BYTES = 50 * 1024;

let currentUser = null;
let selectedPreset = "star-guitar";
let pendingCustomWebpBlob = null;
let pendingCustomPreviewUrl = null;
let lastFocusedBeforeModal = null;
let modalCloseTimer = null;

/**
 * Compresses any browser-readable image into a square 128x128 .webp Blob (< 50 KB) using <canvas>.
 */
async function compressImageToWebp(file) {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("image_decode_failed"));
      el.src = bitmapUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("canvas_unavailable");
    }

    // Center-crop square
    const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const sx = ((img.naturalWidth || img.width) - side) / 2;
    const sy = ((img.naturalHeight || img.height) - side) / 2;

    ctx.fillStyle = "#0A0A0A";
    ctx.fillRect(0, 0, 128, 128);
    ctx.drawImage(img, sx, sy, side, side, 0, 0, 128, 128);

    const qualities = [0.86, 0.74, 0.6, 0.45, 0.3];
    for (const q of qualities) {
      const blob = await new Promise((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/webp", q)
      );
      if (blob && blob.type === "image/webp" && blob.size <= MAX_WEBP_BYTES) {
        return blob;
      }
    }
    throw new Error("webp_too_large");
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

function downloadKeyFile(username, token) {
  const lines = [
    "UNHEARD ACCOUNT KEY",
    "===================",
    `Username : @${username}`,
    `Token    : ${token}`,
    `Ecosystem: https://cho-se.github.io/unheard/`,
    "",
    "Keep this file safe. There is no email or password recovery.",
  ];
  const blob = new Blob([lines.join("\n") + "\n"], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "unheard-key.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyTextToClipboard(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }

  if (btn) {
    const prev = btn.textContent;
    btn.textContent = t("btnCopiedKey");
    btn.disabled = true;
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = t("btnCopyKey");
    }, 1800);
    return prev;
  }
}

function setStatusMessage(el, message, isError = true) {
  if (!el) return;
  if (!message) {
    el.hidden = true;
    el.textContent = "";
    el.classList.remove("is-error", "is-ok");
    return;
  }
  el.hidden = false;
  el.textContent = message;
  el.classList.toggle("is-error", isError);
  el.classList.toggle("is-ok", !isError);
}

function renderHeaderAccountButton() {
  const btn = document.getElementById("account-trigger-btn");
  if (!btn) return;

  btn.replaceChildren();

  if (currentUser) {
    btn.classList.add("has-session");
    const img = document.createElement("img");
    img.className = "account-chip-avatar";
    img.src = resolveAvatarSrc(currentUser.avatar_url, Boolean(currentUser._bust));
    img.alt = `@${currentUser.username}`;
    img.width = 24;
    img.height = 24;

    const span = document.createElement("span");
    span.className = "account-chip-handle";
    span.textContent = `@${currentUser.username}`;

    btn.append(img, span);
  } else {
    btn.classList.remove("has-session");
    const span = document.createElement("span");
    span.textContent = t("btnCreateAccount");
    btn.append(span);
  }
}

function renderPresetGrid() {
  const grid = document.getElementById("avatar-preset-grid");
  if (!grid) return;
  grid.replaceChildren();

  AVATAR_PRESETS.forEach((preset) => {
    const button = document.createElement("button");
    button.type = "button";
    const isSelected = !pendingCustomWebpBlob && selectedPreset === preset.id;
    button.className = `preset-avatar-btn${isSelected ? " is-selected" : ""}`;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(isSelected));
    button.setAttribute("aria-label", t(preset.labelKey));
    button.title = t(preset.labelKey);

    const img = document.createElement("img");
    img.src = preset.src;
    img.alt = t(preset.labelKey);
    img.width = 44;
    img.height = 44;

    button.appendChild(img);
    button.addEventListener("click", () => {
      selectedPreset = preset.id;
      clearPendingCustomPhoto();
      renderPresetGrid();
    });

    grid.appendChild(button);
  });
}

function clearPendingCustomPhoto() {
  pendingCustomWebpBlob = null;
  if (pendingCustomPreviewUrl) {
    URL.revokeObjectURL(pendingCustomPreviewUrl);
    pendingCustomPreviewUrl = null;
  }
  const previewWrap = document.getElementById("custom-photo-preview");
  const fileInput = document.getElementById("register-photo-input");
  if (previewWrap) previewWrap.hidden = true;
  if (fileInput) fileInput.value = "";
}

function showModalView(viewName) {
  const views = {
    auth: document.getElementById("modal-view-auth"),
    key: document.getElementById("modal-view-key"),
    profile: document.getElementById("modal-view-profile"),
  };
  Object.entries(views).forEach(([name, el]) => {
    if (el) el.hidden = name !== viewName;
  });
}

function switchAuthTab(tabName) {
  const tabReg = document.getElementById("tab-btn-register");
  const tabRes = document.getElementById("tab-btn-restore");
  const panelReg = document.getElementById("panel-register");
  const panelRes = document.getElementById("panel-restore");

  const isReg = tabName === "register";
  if (tabReg && tabRes && panelReg && panelRes) {
    tabReg.setAttribute("aria-selected", String(isReg));
    tabRes.setAttribute("aria-selected", String(!isReg));
    tabReg.classList.toggle("is-active", isReg);
    tabRes.classList.toggle("is-active", !isReg);
    panelReg.hidden = !isReg;
    panelRes.hidden = isReg;
  }

  setStatusMessage(document.getElementById("register-status"), "");
  setStatusMessage(document.getElementById("restore-status"), "");
}

function populateProfileView() {
  if (!currentUser) return;
  const token = localStorage.getItem(STORAGE_TOKEN_KEY) || "";
  const avatarImg = document.getElementById("profile-view-avatar");
  const handleEl = document.getElementById("profile-view-handle");
  const tokenCode = document.getElementById("profile-view-token");

  if (avatarImg) {
    avatarImg.src = resolveAvatarSrc(currentUser.avatar_url, Boolean(currentUser._bust));
    avatarImg.alt = `@${currentUser.username}`;
  }
  if (handleEl) {
    handleEl.textContent = `@${currentUser.username}`;
  }
  if (tokenCode) {
    tokenCode.textContent = token;
  }
  setStatusMessage(document.getElementById("profile-status"), "");
}

export function openAccountModal() {
  const backdrop = document.getElementById("account-modal-backdrop");
  if (!backdrop) return;

  clearTimeout(modalCloseTimer);
  lastFocusedBeforeModal = document.activeElement;
  backdrop.hidden = false;
  document.body.classList.add("modal-open");

  if (currentUser) {
    populateProfileView();
    showModalView("profile");
  } else {
    showModalView("auth");
    switchAuthTab("register");
  }

  requestAnimationFrame(() => {
    backdrop.classList.add("is-visible");
  });

  const closeBtn = document.getElementById("modal-close-btn");
  closeBtn?.focus();
}

export function closeAccountModal() {
  const backdrop = document.getElementById("account-modal-backdrop");
  if (!backdrop || backdrop.hidden) return;

  backdrop.classList.remove("is-visible");
  document.body.classList.remove("modal-open");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSimple = document.documentElement.getAttribute("data-theme") === "simple";
  const delay = prefersReduced ? 0 : isSimple ? 150 : 280;

  clearTimeout(modalCloseTimer);
  modalCloseTimer = setTimeout(() => {
    backdrop.hidden = true;
  }, delay);

  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  }
}

async function uploadAvatarBlob(token, blob) {
  const res = await fetch(`${API_BASE_URL}/api/profile/avatar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "image/webp",
    },
    body: blob,
  });
  if (!res.ok) {
    throw new Error("avatar_upload_failed");
  }
  return res.json();
}

export async function verifyExistingSession() {
  const savedToken = localStorage.getItem(STORAGE_TOKEN_KEY);
  if (!savedToken) {
    currentUser = null;
    renderHeaderAccountButton();
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/verify`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${savedToken}`,
      },
    });
    if (res.status === 401) {
      localStorage.removeItem(STORAGE_TOKEN_KEY);
      currentUser = null;
    } else if (res.ok) {
      currentUser = await res.json();
    }
  } catch {
    // Keep silent on transient offline state
  }
  renderHeaderAccountButton();
}

export function initAccountSystem() {
  renderPresetGrid();
  renderHeaderAccountButton();

  onLanguageChange(() => {
    renderPresetGrid();
    renderHeaderAccountButton();
    if (pendingCustomWebpBlob) {
      const noteEl = document.getElementById("custom-photo-note");
      if (noteEl) {
        const kb = Math.max(1, Math.round(pendingCustomWebpBlob.size / 1024));
        noteEl.textContent = t("photoReadyNote", { size: kb });
      }
    }
  });

  const triggerBtn = document.getElementById("account-trigger-btn");
  const closeBtn = document.getElementById("modal-close-btn");
  const backdrop = document.getElementById("account-modal-backdrop");

  triggerBtn?.addEventListener("click", openAccountModal);
  closeBtn?.addEventListener("click", closeAccountModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      closeAccountModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && !backdrop.hidden) {
      closeAccountModal();
    }
  });

  // Tabs
  document
    .getElementById("tab-btn-register")
    ?.addEventListener("click", () => switchAuthTab("register"));
  document
    .getElementById("tab-btn-restore")
    ?.addEventListener("click", () => switchAuthTab("restore"));

  // Custom photo input during registration
  const regPhotoBtn = document.getElementById("register-photo-btn");
  const regPhotoInput = document.getElementById("register-photo-input");
  const statusReg = document.getElementById("register-status");

  regPhotoBtn?.addEventListener("click", () => regPhotoInput?.click());
  regPhotoInput?.addEventListener("change", async () => {
    const file = regPhotoInput.files?.[0];
    if (!file) return;
    setStatusMessage(statusReg, "");

    try {
      const blob = await compressImageToWebp(file);
      clearPendingCustomPhoto();
      pendingCustomWebpBlob = blob;
      pendingCustomPreviewUrl = URL.createObjectURL(blob);

      const previewWrap = document.getElementById("custom-photo-preview");
      const previewImg = document.getElementById("custom-photo-img");
      const previewNote = document.getElementById("custom-photo-note");

      if (previewImg) previewImg.src = pendingCustomPreviewUrl;
      if (previewNote) {
        const kb = Math.max(1, Math.round(blob.size / 1024));
        previewNote.textContent = t("photoReadyNote", { size: kb });
      }
      if (previewWrap) previewWrap.hidden = false;
      renderPresetGrid();
    } catch (err) {
      const key =
        err instanceof Error && err.message === "webp_too_large"
          ? "errPhotoTooLarge"
          : "errPhotoProcess";
      setStatusMessage(statusReg, t(key), true);
    }
  });

  // Submit registration
  const regForm = document.getElementById("register-form");
  const regSubmitBtn = document.getElementById("register-submit-btn");

  regForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatusMessage(statusReg, "");

    const input = document.getElementById("register-username-input");
    const cleanUsername = (input?.value || "").trim().replace(/^@/, "");

    if (!USERNAME_RE.test(cleanUsername)) {
      setStatusMessage(statusReg, t("errInvalidUsername"), true);
      input?.focus();
      return;
    }

    if (regSubmitBtn) {
      regSubmitBtn.disabled = true;
      regSubmitBtn.textContent = t("btnSubmitting");
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cleanUsername,
          avatar_preset: selectedPreset,
        }),
      });

      if (res.status === 409) {
        setStatusMessage(statusReg, t("errUsernameTaken"), true);
        return;
      }
      if (res.status === 400) {
        setStatusMessage(statusReg, t("errInvalidUsername"), true);
        return;
      }
      if (!res.ok) {
        throw new Error("register_failed");
      }

      const data = await res.json();
      const token = data.token;
      localStorage.setItem(STORAGE_TOKEN_KEY, token);

      let finalUser = data.user || {
        id: data.id,
        username: data.username,
        avatar_url: data.avatar_url,
      };

      if (pendingCustomWebpBlob) {
        const avRes = await uploadAvatarBlob(token, pendingCustomWebpBlob);
        finalUser = {
          ...finalUser,
          avatar_url: avRes.avatar_url,
          _bust: true,
        };
      }

      currentUser = finalUser;
      clearPendingCustomPhoto();
      if (input) input.value = "";
      renderHeaderAccountButton();

      // Show one-time backup key screen
      const keyDisplay = document.getElementById("created-key-code");
      if (keyDisplay) keyDisplay.textContent = token;
      showModalView("key");
    } catch {
      setStatusMessage(statusReg, t("errNetwork"), true);
    } finally {
      if (regSubmitBtn) {
        regSubmitBtn.disabled = false;
        regSubmitBtn.textContent = t("btnSubmitRegister");
      }
    }
  });

  // Key backup actions (created view)
  document.getElementById("btn-copy-created-key")?.addEventListener("click", (e) => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY) || "";
    copyTextToClipboard(token, e.currentTarget);
  });

  document.getElementById("btn-download-created-key")?.addEventListener("click", () => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY) || "";
    if (currentUser && token) {
      downloadKeyFile(currentUser.username, token);
    }
  });

  document.getElementById("btn-finish-created-key")?.addEventListener("click", () => {
    closeAccountModal();
  });

  // Restore session form
  const resForm = document.getElementById("restore-form");
  const resStatus = document.getElementById("restore-status");
  const resSubmitBtn = document.getElementById("restore-submit-btn");

  resForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatusMessage(resStatus, "");

    const input = document.getElementById("restore-token-input");
    const rawToken = (input?.value || "").trim().toUpperCase();
    if (!rawToken) {
      setStatusMessage(resStatus, t("errInvalidToken"), true);
      input?.focus();
      return;
    }

    if (resSubmitBtn) {
      resSubmitBtn.disabled = true;
      resSubmitBtn.textContent = t("btnSubmitting");
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/verify`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${rawToken}`,
        },
      });

      if (res.status === 401) {
        setStatusMessage(resStatus, t("errInvalidToken"), true);
        return;
      }
      if (!res.ok) {
        throw new Error("verify_failed");
      }

      const user = await res.json();
      localStorage.setItem(STORAGE_TOKEN_KEY, rawToken);
      currentUser = user;
      if (input) input.value = "";
      renderHeaderAccountButton();
      populateProfileView();
      showModalView("profile");
    } catch {
      setStatusMessage(resStatus, t("errNetwork"), true);
    } finally {
      if (resSubmitBtn) {
        resSubmitBtn.disabled = false;
        resSubmitBtn.textContent = t("btnSubmitRestore");
      }
    }
  });

  // Profile view actions (update avatar, copy/download key, logout)
  const profPhotoBtn = document.getElementById("profile-photo-btn");
  const profPhotoInput = document.getElementById("profile-photo-input");
  const profStatus = document.getElementById("profile-status");

  profPhotoBtn?.addEventListener("click", () => profPhotoInput?.click());
  profPhotoInput?.addEventListener("change", async () => {
    const file = profPhotoInput.files?.[0];
    const token = localStorage.getItem(STORAGE_TOKEN_KEY);
    if (!file || !token || !currentUser) return;

    setStatusMessage(profStatus, "");
    profPhotoBtn.disabled = true;

    try {
      const blob = await compressImageToWebp(file);
      const updated = await uploadAvatarBlob(token, blob);
      currentUser = {
        ...currentUser,
        avatar_url: updated.avatar_url,
        _bust: true,
      };
      renderHeaderAccountButton();
      populateProfileView();
      setStatusMessage(profStatus, t("msgAvatarUpdated"), false);
    } catch (err) {
      const key =
        err instanceof Error && err.message === "webp_too_large"
          ? "errPhotoTooLarge"
          : err instanceof Error && err.message === "image_decode_failed"
          ? "errPhotoProcess"
          : "errNetwork";
      setStatusMessage(profStatus, t(key), true);
    } finally {
      profPhotoBtn.disabled = false;
      profPhotoInput.value = "";
    }
  });

  document.getElementById("btn-copy-profile-key")?.addEventListener("click", (e) => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY) || "";
    copyTextToClipboard(token, e.currentTarget);
  });

  document.getElementById("btn-download-profile-key")?.addEventListener("click", () => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY) || "";
    if (currentUser && token) {
      downloadKeyFile(currentUser.username, token);
    }
  });

  document.getElementById("btn-logout-account")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    currentUser = null;
    renderHeaderAccountButton();
    closeAccountModal();
  });

  verifyExistingSession();
}
