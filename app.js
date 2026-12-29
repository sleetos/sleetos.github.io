// Direct Hugging Face CDN download URL for SleetOS 2.9.1 ISO
const ISO_DOWNLOAD_URL = "https://huggingface.co/datasets/SleetOS/iso/resolve/main/SleetOS-2.9.1-x86_64.iso?download=true";

const I18N = {
  ru: {
    nav_features: "Возможности",
    nav_preview: "Интерфейс",
    nav_specs: "Система",
    nav_download: "Скачать",
    nav_support: "Поддержка",
    nav_source: "Исходный код",
    nav_get: "Скачать ISO",
    hero_title: "Тихая мощь Arch Linux.",
    hero_sub: "Чистая минималистичная ОС весом 3.32 ГБ на базе Arch Linux и KDE Plasma 6 (Wayland). Готова к реальному железу, NVIDIA RTX 50-й серии и Dual-Boot с Windows 11 — без лишнего софта.",
    hero_download: "Скачать SleetOS 2.9.1",
    hero_source: "Исходный код (GitHub)",
    hero_verify: "Проверка SHA-256",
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
    f4_title: "Приложения и игры по клику",
    f4_desc: "Никакого лишнего хлама в образе. Discover (Flathub), AUR (<code>yay</code>) и Sleet Center позволяют поставить Steam, Discord, Telegram, VS Code или Wine за 1 клик.",
    f5_title: "Снимки и Secure Boot",
    f5_desc: "Встроенный Timeshift для резервных копий системы и полная совместимость с UEFI Secure Boot через <code>sbctl</code>.",
    f6_title: "Чистая эстетика",
    f6_desc: "Чисто-белый брендинг, курсор Bibata, шрифт JetBrainsMono Nerd Font, промпт Starship, полупрозрачный Konsole и ноль телеметрии.",
    dl_eyebrow: "Релиз",
    dl_title: "Скачать SleetOS 2.9.1",
    dl_meta: "Гибридный Live ISO · 3.32 ГБ · UEFI / BIOS / Ventoy",
    dl_desc: "Запишите образ на флешку через Ventoy, Rufus или BalenaEtcher — можно протестировать в Live-режиме без изменений диска или установить рядом с Windows 11.",
    dl_btn: "Скачать ISO (3.32 ГБ)",
    dl_releases: "Релизы GitHub",
    ver_title: "Проверка подлинности",
    ver_cmd_label: "Проверка через терминал",
    copy: "Копировать",
    copied: "Скопировано ✓",
    sup_eyebrow: "Поддержка и обратная связь",
    sup_title: "Нашли баг или нужна помощь?",
    sup_desc: "Сообщайте об ошибках, проблемах с железом и присылайте предложения на почту или в GitHub Issues.",
    sup_issues: "GitHub Issues",
    footer_text: "Минимализм на базе Arch Linux и KDE Plasma 6",
    footer_host: "Open Source · GitHub"
  },
  en: {
    nav_features: "Features",
    nav_preview: "Interface",
    nav_specs: "Specs",
    nav_download: "Download",
    nav_support: "Support",
    nav_source: "Source Code",
    nav_get: "Get ISO",
    hero_title: "The quiet power of Arch Linux.",
    hero_sub: "A clean, 3.32 GB minimalist desktop OS built on Arch Linux and KDE Plasma 6 (Wayland). Ready for real hardware, NVIDIA RTX 50-Series, and Windows 11 Dual-Boot — with zero preinstalled bloat.",
    hero_download: "Download SleetOS 2.9.1",
    hero_source: "Source Code (GitHub)",
    hero_verify: "SHA-256 Verify",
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
    f4_title: "Apps & Gaming on Demand",
    f4_desc: "Zero preinstalled clutter. Discover (Flathub), AUR (<code>yay</code>), and Sleet Center let you install Steam, Discord, Telegram, VS Code, or Wine in 1 click.",
    f5_title: "Snapshots & Secure Boot",
    f5_desc: "Built-in Timeshift system snapshots and full UEFI Secure Boot support with <code>sbctl</code> auto-signing.",
    f6_title: "Pure Minimalism",
    f6_desc: "Pure-white branding, Bibata cursor, JetBrainsMono Nerd Font, Starship prompt, translucent Konsole, and zero telemetry.",
    dl_eyebrow: "Release",
    dl_title: "Download SleetOS 2.9.1",
    dl_meta: "Hybrid Live ISO · 3.32 GB · UEFI / BIOS / Ventoy",
    dl_desc: "Drop the ISO onto Ventoy or flash with Rufus / BalenaEtcher — try the full Live desktop safely or install alongside Windows 11.",
    dl_btn: "Download ISO (3.32 GB)",
    dl_releases: "GitHub Releases",
    ver_title: "Verify Integrity",
    ver_cmd_label: "Verify in terminal",
    copy: "Copy",
    copied: "Copied ✓",
    sup_eyebrow: "Support & Feedback",
    sup_title: "Found a bug or need help?",
    sup_desc: "Report bugs, hardware compatibility issues, or send suggestions directly via email or GitHub Issues.",
    sup_issues: "GitHub Issues",
    footer_text: "Minimalism built on Arch Linux & KDE Plasma 6",
    footer_host: "Open Source · GitHub"
  }
};

const SHOTS = {
  sddm: { src: "assets/sddm.png", capKey: "cap_sddm", alt: "SleetOS Frosted SDDM Login Screen" },
  desktop: { src: "assets/desktop.png", capKey: "cap_desktop", alt: "SleetOS KDE Plasma 6 Desktop" }
};

function getSavedLang() {
  try {
    localStorage.removeItem("sleetos_lang");
    return localStorage.getItem("sleetos_lang_v2") || "en";
  } catch {
    return "en";
  }
}

let currentLang = getSavedLang();
let currentShot = "sddm";

function applyLang(lang) {
  currentLang = lang;
  try {
    localStorage.setItem("sleetos_lang_v2", lang);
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
if (isoBtn && ISO_DOWNLOAD_URL) {
  isoBtn.href = ISO_DOWNLOAD_URL;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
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
