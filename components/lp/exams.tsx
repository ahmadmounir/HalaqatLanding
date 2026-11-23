"use client";

import { useLanguage } from "@/lib/i18n";
import { LANGUAGE_INFO } from "@/lib/site";
import { Bell, Palette, QrCode, Sparkles } from "@/components/lp/icons";
import { Kicker } from "@/components/lp/kicker";

const FACT_ICONS = [Sparkles, QrCode, Palette, Bell];

// A made-up QR code (21×21 modules with the three finder squares): a picture of one, not a link.
const QR_SIZE = 21;
const QR_CELLS = (() => {
  const cells: [number, number][] = [];
  let seed = 7;
  const random = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= QR_SIZE - 8 && y < 8) || (x < 8 && y >= QR_SIZE - 8);
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      if (!inFinder(x, y) && random() < 0.48) cells.push([x, y]);
    }
  }
  return cells;
})();

function Qr() {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="currentColor" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fbf6ea" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} className="cert-qr" aria-hidden="true" shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={QR_SIZE + 2} height={QR_SIZE + 2} fill="#fbf6ea" />
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}:${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
      {finder(0, 0)}
      {finder(QR_SIZE - 7, 0)}
      {finder(0, QR_SIZE - 7)}
    </svg>
  );
}

/**
 * Exams and certificates (the owner, 2026-11-23): marketing words only — never how the questions are chosen. The
 * certificate is drawn here (not a picture), so it is in the visitor's language like the rest of the page.
 */
export function Exams() {
  const { t, language } = useLanguage();
  const e = t.lp.exams;
  const c = e.cert;

  return (
    <section className="exams" id="exams" aria-labelledby="exams-title">
      <div className="exams-head">
        <h2 id="exams-title" data-rise>
          <Kicker>{e.kicker}</Kicker>
          {e.title}
        </h2>
        <p className="exams-lead" data-rise style={{ ["--d" as string]: "80ms" }}>{e.lead}</p>
      </div>

      <figure className="exams-cert" data-rise data-nosnippet style={{ ["--d" as string]: "120ms" }} aria-label={c.alt}>
        <div className="cert" dir={LANGUAGE_INFO[language].dir} lang={language}>
          <div className="cert-frame">
            <img className="cert-logo" src="/lp/icon-dark.svg" alt="" width={44} height={44} loading="lazy" />
            <p className="cert-org">{c.org}</p>
            <p className="cert-title">{c.title}</p>
            <p className="cert-exam">{c.exam}</p>
            <p className="cert-presented">{c.presented}</p>
            <p className="cert-name">{c.student}</p>
            <p className="cert-body">{c.body}</p>
            <div className="cert-foot">
              <div className="cert-sign">
                <small>{c.signer1}</small>
                <b>{c.name1}</b>
              </div>
              <div className="cert-sign">
                <small>{c.signer2}</small>
                <b>{c.name2}</b>
              </div>
              <div className="cert-check">
                <Qr />
                <small>{c.serial}</small>
                <b dir="ltr">2026-0142</b>
              </div>
            </div>
          </div>
        </div>
        <span className="cert-seal">
          <QrCode />
          {c.verified}
        </span>
      </figure>

      <ul className="facts exams-facts" data-rise style={{ ["--d" as string]: "200ms" }}>
        {e.facts.map((fact, i) => {
          const Icon = FACT_ICONS[i] ?? Sparkles;
          return (
            <li key={fact}>
              <Icon />
              {fact}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
