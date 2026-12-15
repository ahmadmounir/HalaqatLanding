"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { fill } from "@/lib/fill";
import { Kicker } from "@/components/lp/kicker";
import { scrollToY } from "@/components/lp/smooth-scroll";
import { Bell, CalendarClock, Check, Globe, Person, Tap, WhatsApp } from "@/components/lp/icons";

/**
 * Recitation booking (the owner, 2026-12-15: «الميزة عم بتموت عنا» — nobody knew what it does). The student's booking
 * sheet and the teacher's day, drawn like the app and in the visitor's language: a time picked on one side lands in
 * the other, with the app's own messages (new booking, then the reminder) and «حضر» once the recitation is graded.
 *
 * It is told by the scroll (the owner, same day: «بس أعمل سكرول ينتقل من مرحلة لمرحلة»): the scene stays under the bar
 * while the page moves on, and each stretch of scroll is one moment of the story. A tap still works: a time, «احجز»,
 * «تغيير» or a step's name travels the page to that moment. Where the screen is too short to hold the scene (a phone
 * on its side), the scene stays in the page and plays from the taps alone.
 *
 * The numbers follow the app's defaults: 3 memorization pages × 5 min + 3 review pages × 2 min + 3 min margin = 24,
 * rounded up to 25, longest turn 20 → 20 minutes. Free starts are the times a 20-minute turn fits between the
 * teacher's other turns, inside their hours (as in the booking films' captures).
 */
const LENGTH = 20;
const TEACHER = { hours: [960, 1140], free: [975, 990, 1050, 1095, 1110], turns: [{ at: 960, len: 15 }, { at: 1020, len: 20 }, { at: 1080, len: 15 }] } as const;
/** The time the story books when the visitor has not picked one (4:30). */
const DEFAULT_TIME = 990;

/**
 * The story's moments: the teacher's hours · a time picked · booked · the teacher told · both reminded · «حضر».
 * Each belongs to one of the four steps beside the scene, and shows one screen first on a phone.
 */
const MOMENTS = 6;
const STEP_OF = [0, 1, 1, 2, 2, 3] as const;
const FIRST_MOMENT = [0, 1, 3, 5] as const;
const FOCUS = ["teacher", "student", "student", "teacher", "both", "both"] as const;
const PHONE_SHOWS = ["teacher", "student", "student", "teacher", "student", "teacher"] as const;
/** Where each step's stretch of scroll starts, and how long it is (0 … 1 over the whole scene). */
const STEP_FROM = [0, 1 / 6, 3 / 6, 5 / 6];
const STEP_LENGTH = [1 / 6, 2 / 6, 2 / 6, 1 / 6];

/** Without a held scene (no room), the messages after a booking follow each other by themselves. */
const STEP_MS = 2600;

type Clock = { h12: boolean; am: string; pm: string };

/** 990 → "4:30 م" / "4:30 PM" / "16:30"; `bare` leaves out ص / م (the first time of a range). */
function clockText(minutes: number, clock: Clock, bare = false): string {
  const h = Math.floor(minutes / 60);
  const mm = String(minutes % 60).padStart(2, "0");
  if (!clock.h12) return `${String(h).padStart(2, "0")}:${mm}`;
  const t = `${((h + 11) % 12) + 1}:${mm}`;
  return bare ? t : fill(h < 12 ? clock.am : clock.pm, { t });
}

/** How far the gold line beside the steps has run at this point of the scene: it reaches a step as its stretch begins. */
function spineAt(p: number): number {
  let step = 0;
  while (step < 3 && p >= STEP_FROM[step + 1]) step++;
  const inside = Math.min(1, (p - STEP_FROM[step]) / STEP_LENGTH[step]);
  return Math.min(1, (step + inside) / 3);
}

export function Booking() {
  const { t } = useLanguage();
  const b = t.lp.booking;
  const d = b.demo;
  const clock = d.clock as Clock;

  const [moment, setMoment] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  /** "story": the scene is held and the scroll tells it; "taps": it sits in the page (no script yet, or no room). */
  const [mode, setMode] = useState<"story" | "taps">("taps");

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const demo = useRef<HTMLDivElement>(null);

  // The story needs a screen tall enough to hold the scene under the bar
  useEffect(() => {
    const query = matchMedia("(min-height: 600px)");
    const choose = () => setMode(query.matches ? "story" : "taps");
    choose();
    query.addEventListener("change", choose);
    return () => query.removeEventListener("change", choose);
  }, []);

  // The scroll tells the story: where the page is inside the scene decides the moment; the gold line and the bars on
  // the phone follow it continuously (a CSS variable, not a React render per frame).
  useEffect(() => {
    const root = section.current;
    if (!root || mode !== "story") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = track.current;
      const held = pin.current;
      if (!box || !held) return;
      const top = parseFloat(getComputedStyle(held).top) || 0;
      const span = box.offsetHeight - held.offsetHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, (top - box.getBoundingClientRect().top) / span)) : 0;
      root.style.setProperty("--p", p.toFixed(4));
      root.style.setProperty("--fill", spineAt(p).toFixed(4));
      setMoment(Math.min(MOMENTS - 1, Math.floor(p * MOMENTS)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode]);

  // Without a story the line and the bars simply stand at the moment shown
  useEffect(() => {
    const root = section.current;
    if (!root || mode === "story") return;
    root.style.setProperty("--p", String((moment + 1) / MOMENTS));
    root.style.setProperty("--fill", String(STEP_OF[moment] / 3));
  }, [mode, moment]);

  // Without the held scene, a booking plays on by itself: the teacher is told, both are reminded, «حضر»
  useEffect(() => {
    if (mode !== "taps" || moment < 2 || moment >= MOMENTS - 1) return;
    const id = window.setTimeout(() => setMoment((m) => Math.min(MOMENTS - 1, m + 1)), STEP_MS);
    return () => window.clearTimeout(id);
  }, [mode, moment]);

  // The demo never gets shorter while it plays: the booked time takes less room than the sheet, and a scene that
  // shrinks by itself moves what is around it (a layout shift, which search engines count). It keeps the tallest
  // height it has had at this width; a new width, or the scene's other layout (story or taps), measures it again.
  useEffect(() => {
    const el = demo.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    el.style.minHeight = "";
    let width = -1;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== width) {
        width = el.clientWidth;
        el.style.minHeight = "";
      }
      el.style.minHeight = `${el.offsetHeight}px`;
    });
    observer.observe(el);
    // The fallback font has its own line heights: measure again once the page's fonts are in.
    document.fonts?.ready.then(() => {
      el.style.minHeight = "";
      el.style.minHeight = `${el.offsetHeight}px`;
    });
    return () => observer.disconnect();
  }, [mode]);

  /** To a moment of the story: the page travels there (the scroll tells it), or, without a story, it simply shows. */
  const go = (target: number) => {
    const box = track.current;
    const held = pin.current;
    if (mode !== "story" || !box || !held) {
      setMoment(target);
      return;
    }
    const top = parseFloat(getComputedStyle(held).top) || 0;
    const span = box.offsetHeight - held.offsetHeight;
    const start = box.getBoundingClientRect().top + window.scrollY - top;
    scrollToY(start + ((target + 0.5) / MOMENTS) * span);
  };

  const pick = (minutes: number) => {
    setChosen(minutes);
    if (moment === 0) go(1);
  };

  const again = () => {
    setChosen(null);
    go(0);
  };

  const step = STEP_OF[moment];
  const time = moment === 0 ? chosen : (chosen ?? DEFAULT_TIME);
  const booked = moment >= 2 && time !== null;
  const held = moment === MOMENTS - 1;
  const teacherName = d.teachers[0].name;
  const at = time === null ? "" : clockText(time, clock);
  const values = { student: d.student, teacher: teacherName, day: d.dayText, time: at, n: LENGTH };
  const minutes = (n: number) => fill(d.minutes, { n });

  const rows: { at: number; len: number; who: string; isNew: boolean }[] = TEACHER.turns.map((turn, i) => ({
    at: turn.at,
    len: turn.len,
    who: d.teachers[0].students[i],
    isNew: false,
  }));
  if (booked && time !== null) rows.push({ at: time, len: LENGTH, who: d.student, isNew: true });
  rows.sort((x, y) => x.at - y.at);

  const teacherToast =
    moment === 3
      ? { title: d.newTitle, text: fill(d.newText, values) }
      : moment === 4
        ? { title: d.soonTitle, text: fill(d.soonText, values) }
        : null;
  const studentToast = moment === 4 ? { title: d.soonStudentTitle, text: fill(d.soonStudentText, values) } : null;

  return (
    <section className="booking" id="booking" aria-labelledby="booking-title" ref={section} data-mode={mode}>
      <div className="bk-head">
        <h2 id="booking-title" data-rise>
          <Kicker>{b.kicker}</Kicker>
          {b.title}
        </h2>
        <p className="bk-lead" data-rise style={{ ["--d" as string]: "80ms" }}>{b.lead}</p>
      </div>

      {/* The scene's stretch of page: as tall as the story; the scene itself stays under the bar meanwhile */}
      <div className="bk-track" ref={track}>
        <div className="bk-pin" ref={pin}>
          <div className="bk-stage-wrap" data-rise style={{ ["--d" as string]: "120ms" }}>
            <div className="bk-stage">
              <p className="bk-caption">
                <Tap />
                {b.tap}
              </p>
              <div
                className="bk-demo"
                ref={demo}
                data-ui
                data-nosnippet
                role="group"
                aria-label={d.aria}
                data-focus={FOCUS[moment]}
                data-shows={PHONE_SHOWS[moment]}
              >
                {/* The student: the next recitation, then the booking sheet (or the booked time) */}
                <div className="bk-card bk-student">
                  {studentToast && <Toast key="s-soon" {...studentToast} now={d.now} />}
                  <div className="bk-who">
                    <span className="av">
                      <Person />
                    </span>
                    <div>
                      <b>{d.student}</b>
                      <span>
                        {d.next} · {d.day}
                      </span>
                    </div>
                  </div>
                  <dl className="bk-parts">
                    {d.parts.map((part) => (
                      <div key={part.kind}>
                        <dt>{part.kind}</dt>
                        <dd>
                          {part.what}
                          <small>{d.pages}</small>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {!booked ? (
                    <div className="bk-sheet">
                      <p className="bk-sheet-title">{d.sheetTitle}</p>
                      <p className="bk-sheet-sub">
                        {d.day} · {minutes(LENGTH)}
                      </p>
                      <div className="bk-teacher" role="group" aria-label={teacherName}>
                        <p className="bk-tname">
                          <span className="av">
                            <Person />
                          </span>
                          {teacherName}
                        </p>
                        <div className="bk-times">
                          {TEACHER.free.map((m) => (
                            <button key={m} type="button" aria-pressed={time === m} onClick={() => pick(m)}>
                              {clockText(m, clock)}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button type="button" className="btn btn-ink bk-book" disabled={time === null} onClick={() => go(2)}>
                        {time === null ? d.pick : fill(d.bookAt, { time: at })}
                      </button>
                    </div>
                  ) : (
                    <div className="bk-booked">
                      <div className="bk-booked-top">
                        <span className="bk-ic">
                          <CalendarClock />
                        </span>
                        <div>
                          <b>{fill(d.yourTime, { time: at })}</b>
                          <span>{fill(d.with, { name: teacherName })}</span>
                        </div>
                        <span className="bk-wa" title={d.whatsapp}>
                          <WhatsApp />
                        </span>
                      </div>
                      {held ? (
                        <div className="bk-booked-end">
                          <span className="bk-held">
                            <Check />
                            {d.held}
                          </span>
                          <button type="button" className="bk-again" onClick={again}>
                            {d.again}
                          </button>
                        </div>
                      ) : (
                        <button type="button" className="bk-change" onClick={() => go(1)}>
                          {d.change}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* The teacher: today's times, with the booked one landing in its place */}
                <div className="bk-card bk-day">
                  {teacherToast && <Toast key={`t-${moment}`} {...teacherToast} now={d.now} />}
                  <div className="bk-day-head">
                    <b>{d.today}</b>
                    <span>{teacherName}</span>
                  </div>
                  <p className="bk-hours" data-on={moment === 0 || undefined}>
                    <span>{d.day}</span>
                    {fill(d.hours, { from: clockText(TEACHER.hours[0], clock, true), to: clockText(TEACHER.hours[1], clock) })}
                  </p>
                  <ul className="bk-turns">
                    {rows.map((row) => (
                      <li key={`${row.at}-${row.who}`} data-new={row.isNew || undefined}>
                        <div className="bk-turn-time">
                          <b>
                            {clockText(row.at, clock, true)} – {clockText(row.at + row.len, clock)}
                          </b>
                          <span>{minutes(row.len)}</span>
                        </div>
                        <div className="bk-turn-who">
                          <b>{row.who}</b>
                          {row.isNew &&
                            (held ? (
                              <span className="bk-tag is-held">
                                <Check />
                                {d.held}
                              </span>
                            ) : (
                              <span className="bk-tag">{d.isNew}</span>
                            ))}
                        </div>
                        <span className="bk-wa" title={d.whatsapp}>
                          <WhatsApp />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {held && <p className="bk-held-note">{d.heldNote}</p>}
                </div>
              </div>
              {/* Screen readers hear each message as it arrives */}
              <p className="sr-only" aria-live="polite">
                {teacherToast ? `${teacherToast.title}: ${teacherToast.text}` : held ? `${d.held} · ${d.heldNote}` : ""}
              </p>
            </div>
          </div>

          <div className="bk-side">
            {/* On a phone and a tablet: one bar per step, filling with the scroll (the steps' names say the rest) */}
            <div className="bk-bars" aria-hidden="true">
              {STEP_FROM.map((from, i) => (
                <span key={from} style={{ ["--a" as string]: from, ["--l" as string]: STEP_LENGTH[i] }} />
              ))}
            </div>
            <ol className="bk-steps" aria-label={b.stepsAria} data-rise style={{ ["--d" as string]: "160ms" }}>
              {b.steps.map((s, i) => (
                <li key={s.name} data-state={i < step ? "done" : i === step ? "now" : "next"}>
                  <h3>
                    <button type="button" className="bk-step" onClick={() => go(FIRST_MOMENT[i])} aria-current={i === step ? "step" : undefined}>
                      {s.name}
                    </button>
                  </h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <ul className="bk-facts" data-rise>
        {b.facts.map((fact, i) => {
          const Icon = [Globe, WhatsApp, Check][i] ?? Check;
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

/** A message as it lands on the phone: the app's bell, its title, "now" and the text. */
function Toast({ title, text, now }: { title: string; text: string; now: string }) {
  return (
    <div className="bk-toast" aria-hidden="true">
      <span className="bk-toast-ic">
        <Bell />
      </span>
      <div>
        <p className="bk-toast-top">
          <b>{title}</b>
          <span>{now}</span>
        </p>
        <p className="bk-toast-text">{text}</p>
      </div>
    </div>
  );
}
