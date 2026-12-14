import type { Metadata } from "next";
import { LANGUAGES, LANGUAGE_INFO, localePath } from "@/lib/site";
// The bundled fonts (never next/font/google: it broke Netlify's build, see app/[lang]/layout.tsx).
import "@fontsource/almarai/800.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans/400.css";
import "./globals.css";

// No robots field: Next already marks a not-found page "noindex"; a second tag ("noindex, follow") contradicted it.
export const metadata: Metadata = {
  title: "404 — Hafiz",
};

const MESSAGES = [
  { lang: "ar", text: "هذه الصفحة غير موجودة." },
  { lang: "en", text: "This page does not exist." },
  { lang: "tr", text: "Bu sayfa bulunamadı." },
  { lang: "ru", text: "Такой страницы нет." },
  { lang: "uz", text: "Bu sahifa topilmadi." },
] as const;

/** Any address the site does not have (the root layout is per language, so this one stands alone, in every language). */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="nf">
          <img src="/icon.svg" alt="" width={72} height={72} />
          <strong>404</strong>
          <div>
            {MESSAGES.map((message) => (
              <p key={message.lang} lang={message.lang} dir={LANGUAGE_INFO[message.lang].dir}>
                {message.text}
              </p>
            ))}
          </div>
          <nav>
            {LANGUAGES.map((language) => (
              <a key={language} href={localePath(language)} lang={language}>
                {LANGUAGE_INFO[language].label}
              </a>
            ))}
          </nav>
        </main>
      </body>
    </html>
  );
}
