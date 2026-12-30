"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { fill } from "@/lib/fill";
import { Bell, Check, Cross, Lock, Sheet, Tap, Wallet } from "@/components/lp/icons";
import { Kicker } from "@/components/lp/kicker";

const FACT_ICONS = [Wallet, Bell, Sheet, Lock];

/** The sample month, counted in fees: 40 students, 37 of them paid; support came in, wages and rent went out. */
const STUDENTS = 40;
const PAID = 37;
const SUPPORT = 12;
const WAGES = 24;
const RENT = 6;

/**
 * The finance module (the owner, 2026-12-30: short, so a visitor sees there is more value here). Two pieces of the app,
 * drawn in the visitor's language: «دفع» on a student closes their fee, the cash box grows by it, and the parent's
 * message (the app's own text) appears under them. The amounts are samples.
 */
export function Finance() {
  const { t } = useLanguage();
  const f = t.lp.finance;
  const d = f.demo;
  const names = t.lp.booking.demo.teachers.flatMap((teacher) => teacher.students).slice(0, 4);
  // The first student had paid before; the others wait for a tap
  const [paid, setPaid] = useState<number[]>([0]);
  const [last, setLast] = useState<number | null>(null);

  const extra = paid.length - 1;
  const money = (fees: number, sign = "") => (
    <span className="ltr">{sign + fill(d.money, { n: String(fees * d.fee).replace(/\B(?=(\d{3})+$)/g, d.group) })}</span>
  );
  const received = PAID + extra;
  const pay = (i: number) => {
    setPaid((list) => (list.includes(i) ? list : [...list, i]));
    setLast(i);
  };
  const reset = () => {
    setPaid([0]);
    setLast(null);
  };
  const lines = [
    { name: d.fees, fees: received, out: false },
    { name: d.support, fees: SUPPORT, out: false },
    { name: d.wages, fees: WAGES, out: true },
    { name: d.rent, fees: RENT, out: true },
  ];

  return (
    <section className="finance" id="finance" aria-labelledby="finance-title">
      <div className="fin-text">
        <h2 id="finance-title" data-rise>
          <Kicker>{f.kicker}</Kicker>
          {f.title}
        </h2>
        <p className="fin-lead" data-rise style={{ ["--d" as string]: "80ms" }}>{f.lead}</p>
        <ul className="facts fin-facts" data-rise style={{ ["--d" as string]: "160ms" }}>
          {f.facts.map((fact, i) => {
            const Icon = FACT_ICONS[i] ?? Wallet;
            return (
              <li key={fact}>
                <Icon />
                {fact}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="fin-stage" data-rise data-ui data-nosnippet role="group" aria-label={d.aria} style={{ ["--d" as string]: "120ms" }}>
        <div className="fin-cards">
          <div className="fin-card">
            <p className="fin-name">{d.month}</p>
            <div className="fin-totals">
              <div>
                <small>{d.received}</small>
                <b className="is-in">{money(received)}</b>
              </div>
              <div>
                <small>{d.left}</small>
                <b className={received < STUDENTS ? "is-out" : "is-in"}>{money(STUDENTS - received)}</b>
              </div>
            </div>
            <div className="fin-bar" aria-hidden="true">
              <i style={{ transform: `scaleX(${received / STUDENTS})` }} />
            </div>
            <ul className="fin-students">
              {names.map((name, i) => {
                const done = paid.includes(i);
                return (
                  <li key={name}>
                    <span className={`fin-mark ${done ? "is-in" : "is-out"}`}>{done ? <Check /> : <Cross />}</span>
                    <span className="fin-who">
                      <b>{name}</b>
                      <small>{done ? d.paid : d.unpaid}</small>
                    </span>
                    {done ? (
                      <b className="is-in">{money(1)}</b>
                    ) : (
                      <button type="button" onClick={() => pay(i)} aria-label={`${d.pay}: ${name}`}>{d.pay}</button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="fin-card">
            <p className="fin-name">{d.box}</p>
            <div className="fin-balance">
              <small>{d.balance}</small>
              <b>{money(received + SUPPORT - WAGES - RENT)}</b>
            </div>
            <ul className="fin-lines">
              {lines.map((line) => (
                <li key={line.name}>
                  <span>{line.name}</span>
                  <b className={line.out ? "is-out" : "is-in"}>{money(line.fees, line.out ? "−" : "+")}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="fin-note" aria-live="polite">
          {last === null ? (
            <p className="fin-hint"><Tap />{d.tap}</p>
          ) : (
            <div className="fin-message" key={last}>
              <span className="bk-toast-ic"><Bell /></span>
              <p>
                <b>{d.messageTitle}</b>
                {fill(d.message, { student: names[last], amount: fill(d.money, { n: d.fee }) })}
              </p>
              {paid.length === names.length && (
                <button type="button" onClick={reset}>{t.lp.booking.demo.again}</button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
