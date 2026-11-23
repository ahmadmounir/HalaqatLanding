"use client";

import { useLanguage } from "@/lib/i18n";
import { PhoneRow } from "@/components/lp/phone-row";
import { screen, type ScreenName } from "@/lib/screens";

// Real screens of the app as a teacher and an administrator see them on a phone (made-up names and numbers),
// in the order of the captions, in the visitor's language. Made with scripts/app-screens (a fake API, never real data).
const SCREENS: ScreenName[] = [
  "staff-grading", "staff-assign", "staff-record", "staff-dashboard", "staff-leaderboard", "staff-join", "staff-messages",
];

/** The organization's own staff: teachers and administrators. */
export function Staff() {
  const { t, language } = useLanguage();
  return <PhoneRow id="staff" className="apps-staff" texts={t.lp.staff} shots={SCREENS.map((name) => screen(name, language))} />;
}
