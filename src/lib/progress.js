// ═══════════════════════════════════════════════════════════════════════════
// PATH PROGRESS — one answer to "where am I?", shared by Today and Courses
//
// Extracted 2026-12-31 from screens/Learn.jsx by the Today-first redesign.
// Two screens now ask the same three questions (how many done, what is next,
// is the path finished), and two copies of the answer would be free to drift,
// which is exactly how the "Progress: 60/44" and "next lesson = lesson 1 for
// everyone outside economy" bugs happened the first time. The rules below are
// the ones Learn.jsx carried, with their history kept short; the full
// measurements are in AGENT_LOG.md's run log for 2026-09-02 and 2026-09-08.
//
// Pure: no React, no DOM, so check-data.mjs can import it in node.
// ═══════════════════════════════════════════════════════════════════════════

import { TRACKS } from "../content/lessons.js";

// The glyph each course wears on Today and Courses. Interface, not content, so
// it is an Icon.jsx name rather than an emoji.
export const TRACK_ICON = { economy: "chart", money: "book", essentials: "layers" };

/**
 * @param {object[]} lessons  lessonsByTrack(): whole tracks in TRACKS order.
 * @param {number[]} completedLessons  completed lesson IDS, append-ordered.
 */
export function pathProgress(lessons, completedLessons) {
  const total = lessons.length;

  // Count only completed ids that still name a lesson. `completedLessons`
  // persists raw ids and nothing prunes it, so an id survives a removed lesson.
  const liveIds = new Set(lessons.map((lesson) => lesson.id));
  const done = completedLessons.filter((id) => liveIds.has(id)).length;

  // -1 is kept as -1: it is the app's only "the path is done" signal. Wrapping
  // it in Math.max(0, …) once turned "no next lesson" into "lesson 1" (looped).
  const flatNextIndex = lessons.findIndex((l) => !completedLessons.includes(l.id));

  // Resume in the track the learner last finished a lesson in. The three
  // tracks gate independently, so "first unfinished in the flat list" is
  // always economy's lesson 1 for anyone who started elsewhere.
  const lastFinishedTrack = lessons.find(
    (l) => l.id === completedLessons[completedLessons.length - 1]
  )?.track;
  const trackNextIndex = lastFinishedTrack === undefined
    ? -1
    : lessons.findIndex((l) => l.track === lastFinishedTrack && !completedLessons.includes(l.id));
  const nextIndex = trackNextIndex === -1 ? flatNextIndex : trackNextIndex;

  const tracks = TRACKS.map((tr) => {
    const items = lessons
      .map((lesson, i) => ({ lesson, i }))
      .filter(({ lesson }) => lesson.track === tr.key);
    const firstOpen = items.find(({ lesson }) => !completedLessons.includes(lesson.id));
    return {
      ...tr,
      items,
      doneCount: items.filter(({ lesson }) => completedLessons.includes(lesson.id)).length,
      minutes: items.reduce((sum, { lesson }) => sum + (lesson.minutes || 0), 0),
      // This track's own next lesson, as an index into `lessons`; -1 when done.
      nextIndex: firstOpen ? firstOpen.i : -1,
    };
  }).filter((tr) => tr.items.length > 0);

  return {
    total,
    done,
    nextIndex,
    nextLesson: nextIndex === -1 ? null : lessons[nextIndex],
    // The FLAT pointer on purpose: "done" is about all lessons, not one track.
    pathComplete: total > 0 && flatNextIndex === -1,
    started: done > 0,
    tracks,
  };
}
