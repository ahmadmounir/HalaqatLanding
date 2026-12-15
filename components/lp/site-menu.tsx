"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { LANGUAGES, LANGUAGE_INFO, LOGIN_URL, SIGNUP_URL, localePath } from "@/lib/site";
import { CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER, YOUTUBE_URL } from "@/lib/contact";
import { holdScroll } from "@/components/lp/smooth-scroll";
import { usePagePart } from "@/components/lp/site-header";
import { ArrowForward, Instagram, Mail, WhatsApp, YouTube } from "@/components/lp/icons";

export type MenuLink = { hash: string; label: string };

/**
 * The menu on a phone and a tablet (the owner, 2026-12-15, after Maragi's: «بيطلع شكله جدا فخم»). The bar's three lines
 * turn into a cross, the bar turns green, and the green panel drops from under it like a curtain; then the page's
 * parts rise in one after another, the one being read in gold, and last the sign-up, the languages and the contacts.
 *
 * While it is open the page behind does not scroll, Tab stays inside it and Escape closes it. A section's link closes
 * it at once, so the page can travel there behind the closing curtain (smooth-scroll.tsx catches the click).
 */
/** Gives the page back at once (before a click travels on: a held page would not move). */
export function letPageGo() {
  document.documentElement.classList.remove("menu-open");
  holdScroll(false);
}

export function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useLanguage();
  return (
    <button
      type="button"
      className={`burger${open ? " is-open" : ""}`}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? t.lp.nav.close : t.lp.nav.menu}
      onClick={onToggle}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

export function SiteMenu({ open, onClose, links }: { open: boolean; onClose: () => void; links: MenuLink[] }) {
  const { t, language, setLanguage, href } = useLanguage();
  const page = usePagePart();
  const panel = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const f = t.lp.footer;

  // Open: the page stands still, the part being read is found, the focus comes in. Closed: all of it is given back.
  useEffect(() => {
    if (!open) return;
    holdScroll(true);
    document.documentElement.classList.add("menu-open");

    const line = window.innerHeight * 0.4;
    let reading: string | null = null;
    for (const link of links) {
      const el = document.querySelector(link.hash);
      if (el && el.getBoundingClientRect().top <= line) reading = link.hash;
    }
    setCurrent(reading);
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        document.querySelector<HTMLElement>(".burger")?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      // Tab goes round the panel and the cross that closes it
      const items = [
        document.querySelector<HTMLElement>(".burger"),
        ...panel.current.querySelectorAll<HTMLElement>("a, button"),
      ].filter((el): el is HTMLElement => !!el);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // A wide screen has the links in the bar: the menu has no place there
    const wide = matchMedia("(min-width: 1101px)");
    const onWide = () => wide.matches && onClose();
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.classList.remove("menu-open");
      holdScroll(false);
    };
  }, [open, links, onClose]);

  const leave = () => {
    letPageGo();
    onClose();
  };

  const contacts = [
    { label: f.whatsapp, href: `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`, Icon: WhatsApp, external: true },
    { label: f.instagram, href: INSTAGRAM_URL, Icon: Instagram, external: true },
    { label: f.youtube, href: YOUTUBE_URL, Icon: YouTube, external: true },
    { label: f.email, href: `mailto:${CONTACT_EMAIL}`, Icon: Mail, external: false },
  ];

  return (
    <div
      id="site-menu"
      ref={panel}
      className={`menu${open ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={t.lp.nav.menu}
      inert={!open}
    >
      <nav className="menu-links" aria-label={t.lp.nav.sections}>
        {links.map((link, i) => (
          <a
            key={link.hash}
            href={`${href()}${link.hash}`}
            style={{ ["--i" as string]: i }}
            aria-current={current === link.hash ? "location" : undefined}
            onClick={leave}
          >
            <span>{link.label}</span>
            <ArrowForward className="flip" />
          </a>
        ))}
      </nav>

      <div className="menu-foot" style={{ ["--i" as string]: links.length }}>
        <a className="btn btn-gold menu-start" href={`${SIGNUP_URL}?plan=free&lang=${language}`}>
          {t.lp.nav.start}
        </a>
        <a className="menu-login" href={LOGIN_URL}>
          {t.lp.nav.login}
        </a>
        <div className="menu-langs" role="group" aria-label={t.lp.nav.language}>
          {LANGUAGES.map((lang) => (
            <a
              key={lang}
              href={localePath(lang, page)}
              lang={lang}
              hrefLang={lang}
              aria-current={lang === language ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                leave();
                setLanguage(lang);
              }}
            >
              {LANGUAGE_INFO[lang].label}
            </a>
          ))}
        </div>
        <div className="menu-social">
          {contacts.map(({ label, href: to, Icon, external }) => (
            <a key={label} href={to} aria-label={label} title={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
