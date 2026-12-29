// Set your direct ISO download link for SleetOS-2.9.1-x86_64.iso here
// (Note: GitHub Releases has a 2 GB file limit — Hugging Face Datasets, SourceForge, or Cloudflare R2 work great for 6.46 GB ISOs):
const ISO_DOWNLOAD_URL = "";

const I18N = {
  ru: {
    nav_features: "Возможности",
    nav_preview: "Интерфейс",
    nav_specs: "Система",
    nav_download: "Скачать",
    nav_get: "Скачать ISO",
    hero_title: "Тихая мощь Arch Linux.",
    hero_sub: "Минималистичная операционная система на базе Arch Linux и KDE Plasma 6 (Wayland). Готова к реальному железу, NVIDIA RTX 50-й серии, Dual-Boot с Windows 11 и играм прямо из коробки.",
    hero_download: "Скачать SleetOS 2.9.1",
    hero_verify: "SHA-256 и GPG",
    tab_sddm: "Экран входа (SDDM)",
    tab_desktop: "Рабочий стол (Plasma 6)",
    preview_hint: "Нажмите на скриншот, чтобы увеличить",
    cap_sddm: "Кастомная тема SDDM на Qt6 Wayland: размытый фон, матовое стекло, выбор раскладки и сессии.",
    cap_desktop: "Чистый рабочий стол KDE Plasma 6: минималистичная панель, иконки Papirus и фирменная кнопка SleetOS.",
    feat_eyebrow: "Философия",
    feat_title: "Всё нужное. Ничего лишнего.",
    f1_title: "Wayland и RTX 50-Series",
    f1_desc: "Открытый модуль <code>nvidia-open</code>, ранний KMS, тихий Plymouth и SDDM на <code>kwin_wayland</code> — мгновенный старт без чёрных экранов.",
    f2_title: "Графический Dual-Boot установщик",
    f2_desc: "Собственный Qt6-мастер установки: сам находит неразмеченное место рядом с Windows 11, настраивает GRUB, <code>os-prober</code> и swapfile.",
    f3_title: "Sleet Center",
    f3_desc: "Минималистичный центр управления: темы Dark / Nordic Light, 4 фирменных обоев, живые CPU/RAM/Disk, обновления и приложения в 1 клик.",
    f4_title: "Игры и программы Windows",
    f4_desc: "Wine 11 (WoW64 + <code>ntsync</code>), Steam, ProtonUp-Qt, Flatpak (Flathub) и AUR (<code>yay</code>) уже настроены из коробки.",
    f5_title: "Снимки и Secure Boot",
    f5_desc: "Встроенный Timeshift для резервных копий системы и полная совместимость с UEFI Secure Boot через <code>sbctl</code>.",
    f6_title: "Чистая эстетика",
    f6_desc: "Чисто-белый брендинг, курсор Bibata, шрифт JetBrainsMono Nerd Font, промпт Starship, полупрозрачный Konsole и ноль телеметрии.",
    dl_eyebrow: "Релиз",
    dl_title: "Скачать SleetOS 2.9.1",
    dl_meta: "Гибридный Live ISO · 6.46 ГБ · UEFI / BIOS / Ventoy",
    dl_desc: "Запишите образ на флешку через Ventoy, Rufus или BalenaEtcher — можно протестировать в Live-режиме без изменений диска или установить рядом с Windows 11.",
    dl_btn: "Скачать ISO (6.46 ГБ)",
    ver_title: "Проверка подлинности",
    ver_cmd_label: "Проверка через терминал",
    copy: "Копировать",
    copied: "Скопировано ✓",
    footer_text: "Минимализм на базе Arch Linux и KDE Plasma 6",
    footer_host: "SleetOS · GitHub Pages",
    modal_title: "Ссылка на ISO ещё не привязана",
    modal_body: "Загрузите <code>SleetOS-2.9.1-x86_64.iso</code> (6.46 ГБ) на зеркало (например, Hugging Face Dataset или SourceForge) и укажите прямую ссылку в константе <code>ISO_DOWNLOAD_URL</code> в файле <code>app.js</code>.",
    modal_ok: "Понятно"
  },
  en: {
    nav_features: "Features",
    nav_preview: "Interface",
    nav_specs: "Specs",
    nav_download: "Download",
    nav_get: "Get ISO",
    hero_title: "The quiet power of Arch Linux.",
    hero_sub: "A minimalist desktop OS built on Arch Linux and KDE Plasma 6 (Wayland). Ready for real hardware, NVIDIA RTX 50-Series, Windows 11 Dual-Boot, and gaming out of the box.",
    hero_download: "Download SleetOS 2.9.1",
    hero_verify: "SHA-256 & GPG",
    tab_sddm: "Login Screen (SDDM)",
    tab_desktop: "Desktop (Plasma 6)",
    preview_hint: "Click screenshot to enlarge",
    cap_sddm: "Custom Qt6 Wayland SDDM theme: blurred backdrop, frosted glass pill, keyboard layout and session switcher.",
    cap_desktop: "Clean KDE Plasma 6 desktop: minimalist bottom panel, Papirus icons, and pure-white SleetOS launcher.",
    feat_eyebrow: "Philosophy",
    feat_title: "Everything you need. Nothing you don't.",
    f1_title: "Wayland & RTX 50-Series",
    f1_desc: "Open kernel module <code>nvidia-open</code>, early KMS, silent Plymouth boot splash, and SDDM on <code>kwin_wayland</code>.",
    f2_title: "Graphical Dual-Boot Installer",
    f2_desc: "Custom Qt6 wizard automatically detects unallocated space alongside Windows 11, configures GRUB, <code>os-prober</code>, and swapfile.",
    f3_title: "Sleet Center",
    f3_desc: "Minimalist control center for Dark / Nordic Light themes, 4 curated wallpapers, live CPU/RAM/Disk telemetry, updates, and 1-click apps.",
    f4_title: "Gaming & Windows Apps",
    f4_desc: "Wine 11 (WoW64 + <code>ntsync</code>), Steam, ProtonUp-Qt, Flatpak (Flathub), and AUR (<code>yay</code>) preconfigured out of the box.",
    f5_title: "Snapshots & Secure Boot",
    f5_desc: "Built-in Timeshift system snapshots and full UEFI Secure Boot support with <code>sbctl</code> auto-signing.",
    f6_title: "Pure Minimalism",
    f6_desc: "Pure-white branding, Bibata cursor, JetBrainsMono Nerd Font, Starship prompt, translucent Konsole, and zero telemetry.",
    dl_eyebrow: "Release",
    dl_title: "Download SleetOS 2.9.1",
    dl_meta: "Hybrid Live ISO · 6.46 GB · UEFI / BIOS / Ventoy",
    dl_desc: "Drop the ISO onto Ventoy or flash with Rufus / BalenaEtcher — try the full Live desktop safely or install alongside Windows 11.",
    dl_btn: "Download ISO (6.46 GB)",
    ver_title: "Verify Integrity",
    ver_cmd_label: "Verify in terminal",
    copy: "Copy",
    copied: "Copied ✓",
    footer_text: "Minimalism built on Arch Linux & KDE Plasma 6",
    footer_host: "SleetOS · GitHub Pages",
    modal_title: "ISO download link not linked yet",
    modal_body: "Upload <code>SleetOS-2.9.1-x86_64.iso</code> (6.46 GB) to a mirror (e.g. Hugging Face Dataset or SourceForge) and paste the direct URL into <code>ISO_DOWNLOAD_URL</code> in <code>app.js</code>.",
    modal_ok: "Got it"
  }
};

const SHOTS = {
  sddm: { src: "assets/sddm.png", capKey: "cap_sddm", alt: "SleetOS Frosted SDDM Login Screen" },
  desktop: { src: "assets/desktop.png", capKey: "cap_desktop", alt: "SleetOS KDE Plasma 6 Desktop" }
};

function getSavedLang() {
  try {
    return localStorage.getItem("sleetos_lang") || "ru";
  } catch {
    return "ru";
  }
}

let currentLang = getSavedLang();
let currentShot = "sddm";

function applyLang(lang) {
  currentLang = lang;
  try {
    localStorage.setItem("sleetos_lang", lang);
  } catch {}
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  const capEl = document.getElementById("shot-caption");
  if (capEl) capEl.textContent = dict[SHOTS[currentShot].capKey];

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";
}

// Language toggle
document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLang(currentLang === "ru" ? "en" : "ru");
});

// Screenshot tabs
const shotImg = document.getElementById("shot-img");
const shotCap = document.getElementById("shot-caption");

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.getAttribute("data-shot");
    if (!key || !SHOTS[key] || key === currentShot) return;
    currentShot = key;
    document.querySelectorAll(".tab").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    shotImg.style.opacity = "0";
    setTimeout(() => {
      shotImg.src = SHOTS[key].src;
      shotImg.alt = SHOTS[key].alt;
      shotCap.textContent = I18N[currentLang][SHOTS[key].capKey];
      shotImg.style.opacity = "1";
    }, 150);
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

document.getElementById("shot-frame")?.addEventListener("click", () => {
  lightboxImg.src = SHOTS[currentShot].src;
  lightbox.hidden = false;
});

function closeLightbox() {
  lightbox.hidden = true;
}

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ISO download button
const isoBtn = document.getElementById("iso-download-btn");
const mirrorModal = document.getElementById("mirror-modal");
const modalClose = document.getElementById("modal-close");

if (ISO_DOWNLOAD_URL) {
  isoBtn.href = ISO_DOWNLOAD_URL;
  isoBtn.setAttribute("download", "SleetOS-2.9.1-x86_64.iso");
} else {
  isoBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    mirrorModal.hidden = false;
  });
}

modalClose?.addEventListener("click", () => { mirrorModal.hidden = true; });
mirrorModal?.addEventListener("click", (e) => {
  if (e.target === mirrorModal) mirrorModal.hidden = true;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    mirrorModal.hidden = true;
  }
});

// Copy buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const direct = btn.getAttribute("data-copy");
    const targetId = btn.getAttribute("data-copy-target");
    const text = direct || document.getElementById(targetId)?.textContent || "";
    try {
      await navigator.clipboard.writeText(text.trim());
      btn.textContent = I18N[currentLang].copied;
      setTimeout(() => {
        btn.textContent = I18N[currentLang].copy;
      }, 1600);
    } catch {}
  });
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

applyLang(currentLang);
