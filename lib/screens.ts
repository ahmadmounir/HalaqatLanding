// The app's screens on the page, in the visitor's language: Arabic in /lp/, English and Turkish in /lp/en/ and /lp/tr/
// (same file names). Russian and Uzbek have no captures yet: they show the English ones. Made with scripts/app-screens (a fake API with made-up people, never real data).
import type { Language } from "@/lib/site";

export type ScreenName =
  | "staff-grading" | "staff-assign" | "staff-record" | "staff-dashboard" | "staff-leaderboard" | "staff-join" | "staff-messages"
  | "student-home" | "student-mistakes" | "student-goals" | "student-certificate" | "parent-child" | "reciters" | "ayah-share"
  | "dashboard" | "dashboard-form";

const PHONE = { w: 540, h: 1000 };
const TALL = { w: 540, h: 1169 };
const DESKTOP = { w: 1220, h: 760 };

/** Each picture's size in pixels; the full-page phone screens differ in height by language. */
const SIZES: Record<ScreenName, { w: number; h: number } | Record<Captured, { w: number; h: number }>> = {
  "staff-grading": PHONE, "staff-assign": PHONE, "staff-record": PHONE, "staff-dashboard": PHONE,
  "staff-leaderboard": PHONE, "staff-join": PHONE, "staff-messages": PHONE,
  "student-home": { ar: { w: 540, h: 1960 }, en: { w: 540, h: 1367 }, tr: { w: 540, h: 1367 } },
  "student-mistakes": TALL,
  "student-goals": { ar: { w: 540, h: 1433 }, en: { w: 540, h: 1466 }, tr: { w: 540, h: 1505 } },
  "student-certificate": TALL, "parent-child": TALL, "reciters": TALL, "ayah-share": TALL,
  "dashboard": DESKTOP, "dashboard-form": DESKTOP,
};

/** The languages with their own captures; the others show the English ones. */
const CAPTURED = ["ar", "en", "tr"] as const;
type Captured = (typeof CAPTURED)[number];

const capturedLanguage = (language: Language): Captured =>
  (CAPTURED as readonly string[]).includes(language) ? (language as Captured) : "en";

/** A screen of the app in this language: its address and size. */
export function screen(name: ScreenName, language: Language): { src: string; w: number; h: number } {
  const shown = capturedLanguage(language);
  const size = SIZES[name];
  const { w, h } = "w" in size ? size : size[shown];
  return { src: shown === "ar" ? `/lp/${name}.webp` : `/lp/${shown}/${name}.webp`, w, h };
}
