"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useLanguage } from "@/lib/i18n";
import { ArrowUp } from "@/components/lp/icons";

/**
 * Smooth scrolling on every page (the owner, 2026-12-15): the wheel glides (Lenis), and a link to a part of the same
 * page — the bar's sections, the footer, «جرّب التقييم», the logo — travels there instead of jumping. Touch keeps the
 * phone's own scrolling (only the links travel), and with "reduce motion" nothing is smoothed at all.
 *
 * Lenis moves the real page scroll, so sticky parts, `scroll-margin-top` under the bar and the rise-in observer keep
 * working. A horizontal swipe on the phone rows stays theirs (`allowNestedScroll`).
 */
let lenis: Lenis | null = null;

const reducedMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Longer trips take a little longer, never more than about a second and a half. */
const travelTime = (distance: number) => Math.min(1.5, 0.6 + Math.abs(distance) / 5000);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Travel to a point of the page (the booking story steps there, the menu's links). */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: travelTime(y - window.scrollY), easing: easeInOut });
  else window.scrollTo({ top: y, behavior: reducedMotion() ? "auto" : "smooth" });
}

function scrollToElement(el: HTMLElement) {
  if (lenis) {
    const distance = el.getBoundingClientRect().top;
    // Lenis takes the element's scroll-margin-top (the bar's height) into account
    lenis.scrollTo(el, { duration: travelTime(distance), easing: easeInOut });
  } else {
    el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }
}

/** Stops the wheel from moving the page while something covers it (the phone menu), and lets it go again. */
export function holdScroll(on: boolean) {
  if (lenis) {
    if (on) lenis.stop();
    else lenis.start();
  }
}

/** Back to the very top, and the address without a section (#pricing) so a reload starts at the top too. */
export function scrollToTop() {
  scrollToY(0);
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
}

export function SmoothScroll() {
  useEffect(() => {
    if (!reducedMotion()) {
      lenis = new Lenis({ autoRaf: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
    }

    // Links to this same page: travel instead of jumping. Ctrl / ⌘ / middle clicks, new tabs, downloads and links whose
    // own handler already acted (the language links) are left alone.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;

      if (!url.hash || url.hash === "#") {
        // The logo on its own page: back to the top rather than a reload
        e.preventDefault();
        scrollToTop();
        return;
      }
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      scrollToElement(target);
      if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);
      // Like a jump: the next Tab starts from the section, without showing a focus ring or scrolling again
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}

/**
 * The round button back to the top: it shows once the reader is past the first screen, and its gold ring fills as
 * they go down the page (the mark's gold spine). The ring is drawn without React re-rendering on every scroll.
 */
export function BackToTop() {
  const { t } = useLanguage();
  const [shown, setShown] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      button.current?.style.setProperty("--progress", max > 0 ? String(Math.min(1, y / max)) : "0");
      setShown(y > window.innerHeight * 0.9);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      ref={button}
      type="button"
      className={`to-top${shown ? " is-on" : ""}`}
      aria-label={t.lp.toTop}
      title={t.lp.toTop}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      onClick={(e) => {
        scrollToTop();
        // The button hides at the top, so the focus never stays on it: from the keyboard it goes to the logo (the next
        // Tab starts from the top), from a mouse or a finger it is simply let go.
        if (e.detail === 0) document.querySelector<HTMLElement>(".nav .logo")?.focus({ preventScroll: true });
        else e.currentTarget.blur();
      }}
    >
      <svg className="to-top-ring" viewBox="0 0 54 54" aria-hidden="true">
        <circle className="track" cx="27" cy="27" r="25" pathLength={100} />
        <circle className="fill" cx="27" cy="27" r="25" pathLength={100} />
      </svg>
      <ArrowUp className="to-top-arrow" />
    </button>
  );
}
