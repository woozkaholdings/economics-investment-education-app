// ═══════════════════════════════════════════════════════════════════════════
// COURSES — the course list, and one course's lessons
//
// Still the only place the lesson list lives, and still routed as `#/learn`.
// REDESIGNED 2026-12-31 (owner-directed, Today-first + warm editorial), against
// Mobbin's course-overview screens (Acorns, Headspace, Tiimo, Coursera) and the
// owner's UIUX/ set. What changed, and why:
//
//   1. TWO LEVELS, NOT ONE LONG PAGE. The old screen stacked three accordion
//      tracks under a resume card: 44 rows, 41 of them locked on a new install,
//      each repeating "Complete previous lessons first". The tab now opens on
//      the three courses as cards (progress, size, time), and a course opens
//      as a pushed view with its own lessons. "What do I do next?" moved to
//      Today, which shares lib/progress.js with this file.
//   2. LOCKED ROWS ARE QUIET, NOT LOUD. A locked row shows its number, title
//      and time in `ink.muted` at full strength (never `opacity`; see the
//      2026-08-21 note in git history: opacity took body text to 2.31:1) and a
//      lock in its marker. "Complete previous lessons first" is still in the
//      accessible name, once per row, but no longer printed eleven times.
//   3. COMPLETED STAYS GREEN, CURRENT STAYS ACCENT (theme.js rule 2), and both
//      states still reach a screen reader through SrOnly, as since 2026-08-31.
//
// Kept from before, because they were measured fixes: focus returns to the row
// you were reading when the reader closes (the course opens on that row's
// track so the row exists to take it), and a pushed course closes on Back.
// ═══════════════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import { Button, Disclaimer, featuredCardStyle, IconTile, InlineBar, Note, SrOnly, srOnly, Text } from "../components/ui.jsx";
import { useDismissOnBack } from "../lib/deepLink.js";
import { pathProgress, TRACK_ICON } from "../lib/progress.js";
import { family, fill, font, ink, line, MIN_TAP, radius, shadow, space, surface } from "../theme.js";

export default function Learn({ t, lang, lessons, completedLessons, isUnlocked, openLesson, initialTrack = null, returnFocusIndex = null, onReturnFocusHandled, scrollTop }) {
  const p = pathProgress(lessons, completedLessons);

  // The lesson being returned to when this render is a learner backing out of
  // the reader. A stale index reads `undefined` and the restore is skipped.
  const returnLesson = returnFocusIndex === null ? null : lessons[returnFocusIndex];

  // null = the course list. `returnLesson` wins so the row about to take focus
  // is on screen in the same commit (focus() on an unrendered row is a silent
  // no-op — measured 2026-09 on the old accordion, same failure shape).
  const [openTrack, setOpenTrack] = useState(returnLesson?.track ?? initialTrack ?? null);
  const [returnFocusTrack, setReturnFocusTrack] = useState(null);
  const headingRef = useRef(null);
  const cardRefs = useRef({});
  const rowRefs = useRef({});

  const closeCourse = useCallback(() => {
    if (openTrack !== null) setReturnFocusTrack(openTrack);
    setOpenTrack(null);
  }, [openTrack]);
  useDismissOnBack(openTrack !== null, closeCourse);

  // Opening a course moves focus to its heading, as Library's sections do —
  // unless this open is a return from the reader, which focuses the row below.
  const openedByReturn = useRef(returnLesson !== null);
  useEffect(() => {
    if (openTrack === null) return;
    if (openedByReturn.current) { openedByReturn.current = false; return; }
    scrollTop?.();
    headingRef.current?.focus();
  }, [openTrack, scrollTop]);

  // Back on the list: hand focus to the card that was opened, but only if
  // focus actually fell to <body> (Reference.jsx's guard, reused).
  useEffect(() => {
    if (openTrack !== null || !returnFocusTrack) return;
    const active = document.activeElement;
    if (active === null || active === document.body || active === document.documentElement) {
      cardRefs.current[returnFocusTrack]?.focus();
    }
    setReturnFocusTrack(null);
  }, [openTrack, returnFocusTrack]);

  // Back from the reader: put focus on the row that was being read.
  useEffect(() => {
    if (returnFocusIndex === null) return;
    const row = rowRefs.current[returnFocusIndex];
    const active = document.activeElement;
    const focusFell = active === null || active === document.body || active === document.documentElement;
    if (row && focusFell) row.focus();
    if (document.activeElement !== row) scrollTop?.();
    onReturnFocusHandled?.();
  }, [returnFocusIndex, onReturnFocusHandled, scrollTop]);

  const course = openTrack === null ? null : p.tracks.find((tr) => tr.key === openTrack);

  // ── one course ────────────────────────────────────────────────────────────
  if (course) {
    const courseDone = course.nextIndex === -1;
    const courseStarted = course.doneCount > 0;
    const stats = [
      t.courseLessonsTemplate.replace("{n}", course.items.length),
      t.courseMinutesTemplate.replace("{n}", course.minutes),
      t.courseDoneTemplate.replace("{n}", course.doneCount),
    ];
    return (
      <div>
        <button
          type="button"
          onClick={closeCourse}
          style={{
            display: "inline-flex", alignItems: "center", gap: space["2"],
            background: "none", border: "none", padding: `${space["2"]}px 0`, minHeight: MIN_TAP,
            color: ink.muted, fontSize: "0.875rem", fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
          }}
        >
          <Icon name="arrowLeft" size="1.1em" /> {t.allCourses}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: space["3"], marginTop: space["2"] }}>
          <IconTile icon={TRACK_ICON[course.key] ?? "book"} size={48} filled />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          style={{
            margin: `${space["3"]}px 0 ${space["2"]}px`, fontFamily: family.display,
            fontSize: "1.75rem", fontWeight: 700, lineHeight: 1.25, letterSpacing: "-0.02em",
            color: ink.strong, outline: "none",
          }}
        >
          {t[course.labelKey]}
        </h1>
        <Text variant="small" color={ink.muted}>{t[course.blurbKey]}</Text>

        {/* Stats strip, after Acorns' "2 Lessons · 1 Quiz" header. */}
        <ul
          role="list"
          style={{
            listStyle: "none", margin: `${space["4"]}px 0 0`, padding: space["3"],
            display: "flex", flexWrap: "wrap", gap: `${space["2"]}px ${space["4"]}px`,
            background: surface.sunken, borderRadius: radius.lg,
          }}
        >
          {stats.map((s) => (
            <li key={s}><Text as="span" variant="caption" color={ink.body} style={{ fontWeight: 700 }}>{s}</Text></li>
          ))}
        </ul>

        {courseDone ? (
          <Note tone="ok" icon="check" label={t.courseComplete} style={{ marginTop: space["4"] }}>
            {t.lessonsDoneTemplate.replace("{done}", course.doneCount).replace("{total}", course.items.length)}
          </Note>
        ) : (
          <Button full iconRight="arrowRight" onClick={() => openLesson(course.nextIndex)} style={{ marginTop: space["4"] }}>
            {courseStarted ? t.continueLesson : t.startLesson}
          </Button>
        )}

        {/* The lessons. A NAMED region (§44) holding an <ol>: they unlock in
            order, so the order is the feature. `role="list"` per §20. */}
        <section aria-labelledby="course-lessons-title" style={{ marginTop: space["6"] }}>
          <h2 id="course-lessons-title" style={srOnly}>{t[course.labelKey]}</h2>
          <ol role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {course.items.map(({ lesson, i }, posInTrack) => {
              const isDone = completedLessons.includes(lesson.id);
              const unlocked = isUnlocked(i);
              const isNext = i === course.nextIndex && unlocked;
              const last = posInTrack === course.items.length - 1;
              return (
                <li key={lesson.id} style={{ position: "relative", paddingLeft: 48, paddingBottom: last ? 0 : space["2"] }}>
                  {!last && (
                    <span aria-hidden="true" style={{ position: "absolute", left: 17, top: 38, bottom: 0, width: 2, background: isDone ? fill.ok : line.hairline }} />
                  )}
                  {/* Step marker: the lesson's position WITHIN this course,
                      never its id (ids are storage keys, not display order). */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute", left: 0, top: 4,
                      width: 36, height: 36, borderRadius: radius.full,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: isDone ? fill.ok : isNext ? fill.accent : unlocked ? surface.card : surface.sunken,
                      border: isDone || isNext ? "none" : `1.5px solid ${line.strong}`,
                      color: isDone || isNext ? ink.onFill : ink.muted,
                      fontSize: font.small, fontWeight: 700,
                    }}
                  >
                    {isDone ? <Icon name="check" size="1.15em" strokeWidth={2.5} /> : unlocked ? posInTrack + 1 : <Icon name="lock" size="0.95em" />}
                  </span>
                  <button
                    type="button"
                    ref={(el) => { if (el) rowRefs.current[i] = el; else delete rowRefs.current[i]; }}
                    disabled={!unlocked}
                    onClick={() => openLesson(i)}
                    style={{
                      display: "flex", alignItems: "center", gap: space["3"], width: "100%", textAlign: "left",
                      minHeight: MIN_TAP,
                      background: isNext ? surface.card : "transparent",
                      border: isNext ? `1.5px solid ${fill.accent}` : "1.5px solid transparent",
                      borderRadius: radius.lg,
                      boxShadow: isNext ? shadow.raised : "none",
                      padding: `${space["2"]}px ${space["3"]}px`,
                      cursor: unlocked ? "pointer" : "default",
                      fontFamily: "inherit",
                    }}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        variant="small"
                        color={!unlocked ? ink.muted : isNext ? ink.strong : isDone ? ink.muted : ink.body}
                        style={{ fontWeight: isNext ? 700 : 600 }}
                      >
                        {lesson.title[lang]}
                      </Text>
                      <Text variant="caption" color={isNext ? ink.accent : ink.muted} style={{ marginTop: 2, fontWeight: isNext ? 700 : 400 }}>
                        {t.estMinTemplate.replace("{n}", lesson.minutes)}
                      </Text>
                    </span>
                    {/* Appended after the title so the visible title stays the
                        start of the accessible name (WCAG 2.5.3). */}
                    {isDone && <SrOnly>{t.lessonStateDone}</SrOnly>}
                    {isNext && <SrOnly>{t.lessonStateCurrent}</SrOnly>}
                    {!unlocked && <SrOnly>{t.locked}</SrOnly>}
                    {unlocked && (
                      <span style={{ color: isNext ? ink.accent : ink.muted, display: "flex" }}>
                        <Icon name="chevronRight" size="1.1em" strokeWidth={isNext ? 2.4 : 1.8} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <Disclaimer text={t.disclaimer} style={{ marginTop: space["4"] }} />
      </div>
    );
  }

  // ── the course list ─────────────────────────────────────────────────────────
  // The course holding the learner's next lesson wears the featured outline;
  // on a new install that is the main path, How the Economy Works.
  const featuredKey = p.nextLesson?.track ?? null;
  return (
    <div>
      <div style={{ padding: `${space["2"]}px 0 ${space["5"]}px` }}>
        <Text as="h1" variant="display" color={ink.strong}>{t.tabLearn}</Text>
        <Text variant="small" color={ink.muted} style={{ marginTop: space["1"] }}>{t.coursesSub}</Text>
      </div>

      <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: space["4"] }}>
        {p.tracks.map((tr) => {
          const featured = tr.key === featuredKey;
          const complete = tr.nextIndex === -1;
          return (
            <li key={tr.key}>
              <button
                type="button"
                ref={(el) => { cardRefs.current[tr.key] = el; }}
                onClick={() => setOpenTrack(tr.key)}
                style={{
                  display: "flex", flexDirection: "column", gap: space["3"], width: "100%",
                  textAlign: "left", cursor: "pointer", fontFamily: "inherit",
                  minHeight: MIN_TAP, padding: space["4"],
                  background: surface.card,
                  border: `1px solid ${line.hairline}`, borderRadius: radius.lg, boxShadow: shadow.raised,
                  ...(featured ? featuredCardStyle : null),
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: space["3"], width: "100%" }}>
                  <IconTile icon={TRACK_ICON[tr.key] ?? "book"} filled={featured} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <Text as="span" variant="heading" color={ink.strong} style={{ display: "block" }}>{t[tr.labelKey]}</Text>
                  </span>
                  <span style={{ color: ink.muted, display: "flex" }}><Icon name="chevronRight" size="1.2em" /></span>
                </span>
                <Text as="span" variant="caption" color={ink.muted} style={{ display: "block" }}>{t[tr.blurbKey]}</Text>
                <span style={{ display: "block", width: "100%" }}>
                  <InlineBar value={tr.doneCount} max={tr.items.length} />
                  <Text as="span" variant="caption" color={complete ? ink.ok : ink.body} style={{ display: "block", marginTop: space["2"], fontWeight: 700 }}>
                    {complete
                      ? t.courseComplete
                      : `${t.lessonsDoneTemplate.replace("{done}", tr.doneCount).replace("{total}", tr.items.length)} · ${t.courseMinutesTemplate.replace("{n}", tr.minutes)}`}
                  </Text>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Disclaimer text={t.disclaimer} style={{ marginTop: space["4"] }} />
    </div>
  );
}
