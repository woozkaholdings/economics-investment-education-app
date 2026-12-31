// ═══════════════════════════════════════════════════════════════════════════
// TODAY — the home screen
//
// Added 2026-12-31 by the owner-directed Today-first redesign (Mobbin
// references: Babbel's "Today", Mimo's practice home, Acorns' course card;
// owner's UIUX/ set: Vocabulary's stat cards). Before it, a returning learner
// opened on the full lesson list — 44 rows, most of them locked — and had to
// find their place in it. This screen answers the three questions a returning
// learner has, in order, and nothing else:
//
//   1. What do I do next?     → one featured card naming the lesson
//   2. Is anything due?       → the review count, with a way in
//   3. How far along am I?    → per-course progress, each a way in
//
// It owns no progress logic. "Next lesson" comes from lib/progress.js, the
// same function Courses uses, so the two screens cannot disagree about it.
// ═══════════════════════════════════════════════════════════════════════════

import { useMemo } from "react";
import Icon from "../components/Icon.jsx";
import { Card, Disclaimer, IconTile, InlineBar, LinkRow, ResumeCard, Text } from "../components/ui.jsx";
import { quizMeta } from "../content/quizMeta.js";
import { pathProgress, TRACK_ICON } from "../lib/progress.js";
import { dueQuestions } from "../lib/review.js";
import { family, ink, MIN_TAP, radius, space, surface } from "../theme.js";

export default function Today({ t, lang, lessons, completedLessons, streak, review, openLesson, goToReview, openCourse, openLibrary }) {
  const p = pathProgress(lessons, completedLessons);
  // `quizMeta` carries only `id` and `lesson` — the two fields dueQuestions
  // reads — so the count costs no question text. Practice uses the same call.
  const dueCount = useMemo(() => dueQuestions(review, quizMeta).length, [review]);

  const trackLabel = (key) => t[p.tracks.find((tr) => tr.key === key)?.labelKey] ?? "";

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: space["3"], flexWrap: "wrap", padding: `${space["2"]}px 0 ${space["4"]}px` }}>
        <div style={{ minWidth: 0 }}>
          <Text as="h1" variant="display" color={ink.strong}>{t.tabToday}</Text>
          <Text variant="small" color={ink.muted} style={{ marginTop: space["1"] }}>{t.todaySub}</Text>
        </div>
        {streak > 0 && (
          <span
            style={{
              display: "inline-flex", alignItems: "center", gap: space["1"],
              padding: `${space["1"]}px ${space["3"]}px`, borderRadius: radius.full,
              background: surface.warnWash, color: ink.warn,
            }}
          >
            <Icon name="flame" size="1em" />
            <Text as="span" variant="caption" color={ink.warn} style={{ fontWeight: 700 }}>
              {t.streakTemplate.replace("{n}", streak)}
            </Text>
          </span>
        )}
      </div>

      {/* 1. What next. */}
      {p.nextLesson && (
        <ResumeCard
          eyebrow={p.started ? t.resumeLabel : t.startHereLabel}
          title={p.nextLesson.title[lang]}
          meta={`${trackLabel(p.nextLesson.track)} · ${t.estMinTemplate.replace("{n}", p.nextLesson.minutes)}`}
          progressValue={p.done}
          progressMax={p.total}
          progressLabel={t.lessonsDoneTemplate.replace("{done}", p.done).replace("{total}", p.total)}
          action={p.started ? t.continueLesson : t.startLesson}
          onAction={() => openLesson(p.nextIndex)}
        />
      )}
      {p.pathComplete && (
        <ResumeCard
          eyebrow={t.pathDoneEyebrow}
          title={t.pathDoneTitle}
          meta={t.pathDoneBody}
          progressValue={p.done}
          progressMax={p.total}
          progressLabel={t.lessonsDoneTemplate.replace("{done}", p.done).replace("{total}", p.total)}
          action={t.pathDoneAction}
          onAction={goToReview}
        />
      )}

      {/* 2. Is anything due. A big number, Vocabulary's stat-card shape. */}
      <Card style={{ marginTop: space["4"], display: "flex", alignItems: "center", gap: space["4"] }}>
        {/* The count when there is one; a check when the queue is clear —
            a large "0" read as a score, not as "you're caught up". */}
        {dueCount > 0 ? (
          <span
            aria-hidden="true"
            style={{
              fontFamily: family.display, fontSize: "2.25rem", fontWeight: 700, lineHeight: 1,
              color: ink.accent, minWidth: 40, textAlign: "center",
            }}
          >
            {dueCount}
          </span>
        ) : (
          <IconTile icon="check" tone="ok" />
        )}
        <span style={{ flex: 1, minWidth: 0 }}>
          <Text as="span" variant="small" color={ink.strong} style={{ display: "block", fontWeight: 700 }}>
            {dueCount > 0 ? t.reviewDueTemplate.replace("{n}", dueCount) : t.reviewNoneDue}
          </Text>
          <button
            type="button"
            onClick={goToReview}
            style={{
              display: "inline-flex", alignItems: "center", gap: space["1"], minHeight: MIN_TAP,
              padding: 0, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit",
              color: ink.accent, fontWeight: 700, fontSize: "0.875rem",
            }}
          >
            {t.reviewOpen} <Icon name="arrowRight" size="1em" />
          </button>
        </span>
      </Card>

      {/* 3. How far along, per course. */}
      <section aria-labelledby="today-courses-title" style={{ marginTop: space["6"] }}>
        <Text as="h2" id="today-courses-title" variant="heading" color={ink.strong} style={{ marginBottom: space["3"] }}>
          {t.yourCourses}
        </Text>
        <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: space["2"] }}>
          {p.tracks.map((tr) => (
            <li key={tr.key}>
              <LinkRow
                icon={TRACK_ICON[tr.key] ?? "book"}
                title={t[tr.labelKey]}
                detail={tr.doneCount === tr.items.length
                  ? t.courseComplete
                  : t.lessonsDoneTemplate.replace("{done}", tr.doneCount).replace("{total}", tr.items.length)}
                onClick={() => openCourse(tr.key)}
              >
                {/* Inside a <button>, so spans, not ProgressBar's <div>s; the
                    numbers are already in the row's text. */}
                <span style={{ display: "block", marginTop: space["2"] }}>
                  <InlineBar value={tr.doneCount} max={tr.items.length} />
                </span>
              </LinkRow>
            </li>
          ))}
        </ul>
      </section>

      {/* Two shortcuts into the Library, the two a reader mid-lesson most
          often wants. The rest are one tap away on the Library tab. */}
      <section aria-labelledby="today-lookup-title" style={{ marginTop: space["6"] }}>
        <Text as="h2" id="today-lookup-title" variant="heading" color={ink.strong} style={{ marginBottom: space["3"] }}>
          {t.lookItUp}
        </Text>
        <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: space["2"] }}>
          <li><LinkRow icon="search" title={t.glossTitle} detail={t.refGlossaryBlurb} onClick={() => openLibrary("glossary")} /></li>
          <li><LinkRow icon="chart" title={t.marketsTitle} detail={t.refMarketsBlurb} onClick={() => openLibrary("markets")} /></li>
        </ul>
      </section>

      <Disclaimer text={t.disclaimer} style={{ marginTop: space["4"] }} />
    </div>
  );
}
