"use client";

import { useLanguage } from "@/lib/i18n";
import { PhoneRow } from "@/components/lp/phone-row";
import { screen, type ScreenName } from "@/lib/screens";

// Real screens of the student and parent app (sample data), in the order of the captions, in the visitor's language.
const SCREENS: ScreenName[] = [
  "student-home", "student-mistakes", "student-goals", "student-certificate", "parent-child", "reciters", "ayah-share",
];

/** The student and parent apps. */
export function Apps() {
  const { t, language } = useLanguage();
  return <PhoneRow id="apps" texts={t.lp.apps} shots={SCREENS.map((name) => screen(name, language))} />;
}
