// Draws the 1200 × 630 share pictures of /ru and /uz (public/og/hafiz-ru.jpg, hafiz-uz.jpg) in the layout of
// hafiz-en.jpg: the logo with HAFIZ, the eyebrow, the headline, the dashboard and a message card. See share-images.md.
//   node scripts/share-cards.mjs            (needs Google Chrome; BRAND_DIR = the workspace's brand folder)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const root = process.cwd();
const brand = process.env.BRAND_DIR ?? path.resolve(root, "../brand");
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const out = fs.mkdtempSync(path.join(os.tmpdir(), "hafiz-og-"));
const fonts = path.join(root, "node_modules/@fontsource/ibm-plex-sans/files").replace(/\\/g, "/");
const logo = fs.readFileSync(path.join(brand, "final/logo/sideLatin-onLight.svg"), "utf8").replace(/<\?xml[^>]*>/, "");
const tile = fs.readFileSync(path.join(root, "public/icon.svg"), "utf8");
// sharp comes with next (pnpm does not hoist it)
const sharp = createRequire(createRequire(path.join(root, "package.json")).resolve("next/package.json"))("sharp");

const T = {
  ru: {
    eyebrow: "Для школ Корана и халак",
    lines: ["Каждая сдача,", "каждый ученик —", "в одном месте."],
    org: "Школа «Ан-Нур»",
    nav: ["Панель", "Ученики", "Халаки", "Статистика", "Сообщения"],
    stats: [["148", "Учеников"], ["312", "Страниц"], ["94%", "Посещаемость"]],
    season: "Халаки в этом сезоне",
    bars: [["Абу Бакр", 86], ["Умар", 73], ["Аль-Фатих", 60], ["Усман", 48]],
    to: "Ученику", today: "Сегодня",
    msg: "Юсуф, завтра у вас сдача. Заучивание: Ан-Ниса 1–6. Повторение: Аль-Анфаль.",
    sent: "Доставлено · Telegram",
  },
  uz: {
    eyebrow: "Qur’on maktablari va halqalari uchun",
    lines: ["Har bir yod topshirish,", "har bir o‘quvchi —", "bir joyda."],
    org: "«Nur» maktabi",
    nav: ["Boshqaruv paneli", "O‘quvchilar", "Halqalar", "Statistika", "Xabarlar"],
    stats: [["148", "O‘quvchi"], ["312", "Sahifa"], ["94%", "Davomat"]],
    season: "Bu mavsumdagi halqalar",
    bars: [["Abu Bakr", 86], ["Umar", 73], ["Al-Fotih", 60], ["Usmon", 48]],
    to: "O‘quvchiga", today: "Bugun",
    msg: "Yusuf, yod topshirishingiz ertaga. Yodlash: Niso 1–6. Takrorlash: Anfol.",
    sent: "Yetkazildi · Telegram",
  },
};

const icon = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = [
  '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
];
const bell = icon('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>');
const check = icon('<path d="M20 6 9 17l-5-5"/>');

const face = (w, sub, range) => `@font-face{font-family:Plex;font-weight:${w};src:url("file:///${fonts}/ibm-plex-sans-${sub}-${w}-normal.woff2") format("woff2");unicode-range:${range};}`;
const RANGES = {
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  cyrillic: "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
};
const fontCss = [400, 600, 700].flatMap((w) => Object.entries(RANGES).map(([sub, r]) => face(w, sub, r))).join("\n");

for (const [lang, t] of Object.entries(T)) {
  const html = `<!doctype html><html lang="${lang}" dir="ltr"><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#f8f6f1;font-family:Plex,sans-serif;color:#14231d}
.card{position:relative;width:1200px;height:630px;overflow:hidden}
.ghost{position:absolute;right:-60px;top:-30px;width:520px;opacity:.05}
.ghost rect{fill:#0d3429}
.left{position:absolute;left:60px;top:0;bottom:0;width:500px;display:flex;flex-direction:column;justify-content:center}
.logo svg{width:206px;height:auto;display:block;margin-left:-8px}
.eyebrow{margin-top:44px;display:flex;align-items:center;gap:12px;color:#7d6224;font-size:15px;font-weight:600}
.eyebrow::before{content:"";width:22px;height:1.5px;background:#b69445}
h1{margin-top:22px;font-weight:700;color:#0d3429;letter-spacing:-.01em;line-height:1.14}
h1 span{display:block;width:max-content;white-space:nowrap}
h1 span:last-child{color:#1f6b4f}
.pill{margin-top:38px;align-self:flex-start;display:inline-flex;align-items:center;gap:10px;background:#0d3429;color:#fff;font-size:20px;font-weight:600;padding:11px 22px;border-radius:999px}
.pill i{width:9px;height:9px;border-radius:50%;background:#c9a85c}
.dash{position:absolute;left:588px;top:75px;width:540px;height:336px;background:#fff;border:1px solid #e6e1d6;border-radius:18px;box-shadow:0 18px 40px -18px rgba(13,52,41,.25);overflow:hidden}
.top{height:48px;display:flex;align-items:center;gap:10px;padding:0 16px;border-bottom:1px solid #eee9de;font-weight:600;font-size:14.5px;color:#0d3429}
.top .tile svg{width:24px;height:24px;display:block}
.top .bell{margin-left:auto;color:#4d5d55;position:relative}
.top .bell::after{content:"";position:absolute;right:0;top:0;width:6px;height:6px;border-radius:50%;background:#c9a85c}
.body{display:flex;height:288px}
.side{width:178px;border-right:1px solid #eee9de;padding:10px 9px}
.side div svg{flex:none}
.side div{display:flex;align-items:center;gap:9px;height:36px;padding:0 10px;border-radius:9px;font-size:13.5px;color:#4d5d55;white-space:nowrap}
.side div.on{background:#e8efe9;color:#0d3429;font-weight:600}
.main{flex:1;padding:20px 20px 0}
.stats{display:flex;border:1px solid #e6e1d6;border-radius:12px}
.stats div{flex:1;padding:12px 14px;border-left:1px solid #e6e1d6}
.stats div:first-child{border-left:0}
.stats b{display:block;font-size:22px;font-weight:600;color:#0d3429}
.stats small{font-size:12px;color:#4d5d55;white-space:nowrap}
.season{margin-top:22px;font-size:13px;font-weight:600;color:#0d3429}
.bar{display:flex;align-items:center;gap:10px;margin-top:15px;font-size:12.5px}
.bar span{width:84px;white-space:nowrap}
.bar u{flex:1;height:5px;background:#f1ebdd;border-radius:9px;position:relative;text-decoration:none}
.bar u i{position:absolute;inset:0 auto 0 0;background:#1f6b4f;border-radius:9px}
.bar em{font-style:normal;width:22px;text-align:right;color:#4d5d55}
.note{position:absolute;left:848px;top:378px;width:302px;background:#fff;border:1px solid #e6e1d6;border-radius:16px;box-shadow:0 22px 44px -20px rgba(13,52,41,.35);padding:16px}
.note .head{display:flex;gap:10px;align-items:center}
.note .head svg{width:26px;height:26px;display:block}
.note .head b{display:block;font-size:13px;color:#0d3429}
.note .head small{font-size:11.5px;color:#4d5d55}
.note .head .when{margin-left:auto;font-size:11.5px;color:#4d5d55;align-self:flex-start}
.note p{margin-top:14px;font-size:14px;line-height:1.6;color:#14231d}
.note .ok{margin-top:12px;display:flex;align-items:center;gap:6px;font-size:12px;color:#1f6b4f}
.note .ok svg{width:14px;height:14px}
</style></head><body><div class="card">
<div class="left">
  <div class="logo">${logo}</div>
  <div class="eyebrow">${t.eyebrow}</div>
  <h1 id="h">${t.lines.map((l) => `<span>${l}</span>`).join("")}</h1>
  <div class="pill" dir="ltr"><i></i>alhafiz.app</div>
</div>
<div class="dash">
  <div class="top"><span class="tile">${tile}</span>${t.org}<span class="bell">${bell}</span></div>
  <div class="body">
    <div class="side">${t.nav.map((n, i) => `<div class="${i === 0 ? "on" : ""}">${icon(ICONS[i])}${n}</div>`).join("")}</div>
    <div class="main">
      <div class="stats">${t.stats.map(([n, l]) => `<div><b>${n}</b><small>${l}</small></div>`).join("")}</div>
      <div class="season">${t.season}</div>
      ${t.bars.map(([n, v]) => `<div class="bar"><span>${n}</span><u><i style="width:${v}%"></i></u><em>${v}</em></div>`).join("")}
    </div>
  </div>
</div>
<div class="note">
  <div class="head">${tile}<div><b>Hafiz</b><small>${t.to}</small></div><span class="when">${t.today}</span></div>
  <p>${t.msg}</p>
  <div class="ok">${check}${t.sent}</div>
</div>
</div>
<script>
document.fonts.ready.then(() => {
  const h = document.getElementById("h");
  let size = 54;
  h.style.fontSize = size + "px";
  const widest = () => Math.max(...[...h.children].map((s) => s.getBoundingClientRect().width));
  while (widest() > 500 && size > 30) { size -= 1; h.style.fontSize = size + "px"; }
  document.title = "fit " + size;
});
</script></body></html>`;
  const page = path.join(out, `og-${lang}.html`);
  const png = path.join(out, `og-${lang}.png`);
  fs.writeFileSync(page, html);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=4000", `--screenshot=${png}`,
    "file:///" + page.replace(/\\/g, "/")], { stdio: "ignore" });
  const jpg = path.join(root, `public/og/hafiz-${lang}.jpg`);
  await sharp(png).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(jpg);
  console.log(jpg, fs.statSync(jpg).size, "bytes");
}
