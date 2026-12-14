// The app's screens on the page, in the visitor's language: Arabic in /lp/, the other languages in /lp/<language>/
// (same file names). Made with scripts/app-screens (a fake API with made-up people, never real data).
import type { Language } from "@/lib/site";

export type ScreenName =
  | "staff-grading" | "staff-assign" | "staff-record" | "staff-dashboard" | "staff-leaderboard" | "staff-join" | "staff-messages"
  | "student-home" | "student-mistakes" | "student-goals" | "student-certificate" | "parent-child" | "reciters" | "ayah-share"
  | "dashboard" | "dashboard-form";

type Size = { w: number; h: number };

const PHONE = { w: 540, h: 1000 };
const TALL = { w: 540, h: 1169 };
const DESKTOP = { w: 1220, h: 760 };

/**
 * Each picture's size in pixels. Some differ by language: the full-page phone screens, and the Russian and Uzbek
 * statistics and certificate, shot (2026-12-14) after the statistics became one page with a landscape certificate.
 */
const SIZES: Record<ScreenName, Size | Record<Language, Size>> = {
  "staff-grading": PHONE, "staff-assign": PHONE, "staff-record": PHONE, "staff-dashboard": PHONE,
  "staff-leaderboard": PHONE, "staff-join": PHONE, "staff-messages": PHONE,
  "student-home": { ar: { w: 540, h: 1960 }, en: { w: 540, h: 1367 }, tr: { w: 540, h: 1367 }, ru: { w: 540, h: 1334 }, uz: { w: 540, h: 1334 } },
  "student-mistakes": TALL,
  "student-goals": { ar: { w: 540, h: 1433 }, en: { w: 540, h: 1466 }, tr: { w: 540, h: 1505 }, ru: TALL, uz: TALL },
  "student-certificate": { ar: TALL, en: TALL, tr: TALL, ru: PHONE, uz: PHONE },
  "parent-child": TALL, "reciters": TALL, "ayah-share": TALL,
  "dashboard": DESKTOP, "dashboard-form": DESKTOP,
};

/** A screen of the app in this language: its address and size. */
export function screen(name: ScreenName, language: Language): { src: string; w: number; h: number } {
  const size = SIZES[name];
  const { w, h } = "w" in size ? size : size[language];
  return { src: language === "ar" ? `/lp/${name}.webp` : `/lp/${language}/${name}.webp`, w, h };
}
