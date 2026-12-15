"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n";
import type { Language } from "@/lib/site";
import { BackToTop, SmoothScroll } from "@/components/lp/smooth-scroll";

/** What every page needs on the client: its language (from the address), the motion settings, smooth scrolling and
 *  the button back to the top. */
export function Providers({ language, children }: { language: Language; children: ReactNode }) {
  return (
    <LanguageProvider language={language}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <SmoothScroll />
      <BackToTop />
    </LanguageProvider>
  );
}
