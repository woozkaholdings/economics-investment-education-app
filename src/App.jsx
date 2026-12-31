// ═══════════════════════════════════════════════════════════════════════════
// APP SHELL
//
// Four destinations — Today, Courses, Review, Library — plus a pushed lesson
// reader. Until 2026-12-31 there were three (Learn, Practice, Reference; see
// LAUNCH_PLAN §3.1 for why those replaced the prototype's four). The
// owner-directed Today-first redesign added Today as the home screen and
// renamed the other two on screen only: their route keys are unchanged
// (`learn`, `reference`), so every existing link still resolves.
//
// The lesson reader is now full-screen: header and tab bar are not rendered
// while a lesson is open (Duolingo/Babbel pattern from the Mobbin research).
// The reader carries its own Back, and browser Back still closes it.
//
// This app is authored here. `economic-cycles-v5.jsx` and `-v6.jsx` at the
// repository root are reference material and are deliberately not imported.
// ═══════════════════════════════════════════════════════════════════════════

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { lessonsByTrack } from "./content/lessons.js";
import { EVENTS, track } from "./lib/analytics.js";
import { chunk, isChunkLoadError } from "./lib/chunkError.js";
import { dismissAllPushed, initialRoute, useDeepLink } from "./lib/deepLink.js";
import { isLessonUnlocked } from "./lib/lessonUnlock.js";
import { useAppState } from "./lib/useAppState.js";
import Icon from "./components/Icon.jsx";
import { Announcer, AppError, Button, Card, EmptyState, LoadFailure, Note, Text } from "./components/ui.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import LanguageSelect from "./components/LanguageSelect.jsx";
import { APP_MAX_WIDTH, family, fill, ink, line, MIN_TAP, radius, shadow, space, surface } from "./theme.js";
import Learn from "./screens/Learn.jsx";
import Today from "./screens/Today.jsx";

// Practice and Reference (plus its five sub-screens and their content
// modules — glossary, kids guide, sectors, economic signals, market copy)
// are only needed once a reader taps past Learn, so they're split into their
// own chunks instead of riding in the bundle everyone downloads for lesson 1.
//
// LessonReader pulls in content/lessonContent.js — the ~250KB of actual
// lesson body text (sections/takeaway/thinkAbout) — plus quizData.js, so it
// gets the same treatment (backlog item 23, chunk-size regression): everyone
// downloads Learn's lightweight lesson list first, and only pays for a
// lesson's own text when they open it. Even a first-time visitor, who is
// routed straight into the path's first lesson (see `reading` below), sees the same brief
// ScreenFallback a Practice/Reference tap already produces.
const Practice = lazy(chunk(() => import("./screens/Practice.jsx")));
const Reference = lazy(chunk(() => import("./screens/Reference.jsx")));
const LessonReader = lazy(chunk(() => import("./screens/LessonReader.jsx")));

// Same loading affordance `Sectors.jsx` already uses for its own async
// content, so a lazy-chunk fetch doesn't look different from data the app
// was already used to waiting on.
function ScreenFallback({ t }) {
  return <EmptyState icon="path">{t.loadingLabel}</EmptyState>;
}

// Suspense catches a PENDING lazy() chunk; a REJECTED one re-throws during
// render and, with nothing above it, takes the whole tree down to a blank
// page (backlog item 96). Every lazy screen therefore gets both. The pairing
// is a component rather than four hand-written wrappers so a fifth screen
// cannot be added with only half of it.
//
// One boundary, two messages, because this boundary catches two different
// events. A chunk that never arrived is a download problem; a chunk that
// arrived and threw while rendering is a bug, and telling that reader to
// check their connection is a lie about a connection that is fine (item 100,
// reproduced live 2026-08-24). The two are told apart by a tag applied at the
// `lazy()` call site above, never by matching the error text — see
// `lib/chunkError.js` for why that method and not the other one, and for why
// an unrecognised error takes the render-crash copy rather than this one.
function AsyncScreen({ t, children }) {
  return (
    <ErrorBoundary fallback={(error) => (isChunkLoadError(error) ? <LoadFailure t={t} /> : <AppError t={t} />)}>
      <Suspense fallback={<ScreenFallback t={t} />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

// The boundary for a STATIC screen that threw while rendering (backlog item
// 99). A lazy screen keeps its own AsyncScreen, which since item 100 shows
// this same render-crash copy for a throw and the download copy only for a
// chunk that never arrived. AsyncScreen only ever covered the three lazy screens;
// `Learn` is a static import, so it cannot 404 — but a render bug inside it
// still took the whole tree to a blank page, measured 2026-08-24 at `#root`
// 0 children / 0 bytes, the same signature item 96 found for a rejected chunk.
//
// It wraps the screen area rather than the whole app on purpose: the header
// and the bottom nav survive, so a reader whose Learn path crashed can still
// reach Practice. `key={tab}` is what makes that offer real — a boundary that
// has caught stays caught, so without remounting it per tab the nav would be
// visible and useless. Switching tabs is therefore also the recovery.
function ScreenBoundary({ t, children }) {
  return <ErrorBoundary fallback={<AppError t={t} />}>{children}</ErrorBoundary>;
}

// The language picker lives in components/LanguageSelect.jsx since
// 2026-12-31; it renders here (first-run notice) and in Library › Settings.

// ── First-run notice ──────────────────────────────────────────────────────
// Required before first use by LAUNCH_PLAN §10.1.
//
// It carries its own language picker, and that is the point of it, not a
// convenience. Everything behind this dialog is `inert`, header included, so
// until 2026-11-03 the header's picker — the only way to reach four of the
// five languages — could not be reached until the dialog was dismissed. A
// first visit always opens in English (nothing reads the browser's language),
// so a Spanish or Korean reader's first act in the app was accepting a
// disclaimer they could not read, in a language they did not choose. Measured
// live at 375px from cleared storage: the dialog held one control, and the
// header's <select> sat inside `inert`. Picking a language here re-renders this
// dialog in it and persists, exactly as the header's picker does.
//
// Two focusable controls, so the Tab trap alternates between them; with two,
// Tab and Shift+Tab land on the same "other" one. Focus still starts on the
// button, so Enter accepts as it always has.
function FirstRunNotice({ t, lang, setLang, onDismiss }) {
  const buttonRef = useRef(null);
  const selectRef = useRef(null);

  useEffect(() => {
    buttonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onDismiss();
      else if (e.key === "Tab") {
        e.preventDefault();
        (document.activeElement === buttonRef.current ? selectRef : buttonRef).current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onDismiss]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="first-run-title"
      style={{ position: "fixed", inset: 0, background: "rgba(28,26,23,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: space["5"] }}
    >
      <Card style={{ maxWidth: 380, width: "100%", boxShadow: shadow.overlay }}>
        {/* Top-right, where the header puts it, so a reader who cannot read
            the title still finds it where they will find it afterwards. */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: space["3"] }}>
          <LanguageSelect ref={selectRef} t={t} lang={lang} setLang={setLang} />
        </div>
        {/* h1, not h2. `aria-modal` above plus the `inert` on everything
            behind this dialog mean that while it is open, this dialog IS the
            document — so its title is that document's top-level heading. As an
            h2 it left the first screen anyone ever sees with an outline
            starting one level deep and no h1 reachable at all (item 110).
            Visually free: <Text> sets its own font metrics and margin, so the
            UA's h1 defaults never apply — measured, not assumed. */}
        <Text as="h1" id="first-run-title" variant="heading" color={ink.strong}>
          {t.firstLaunchTitle}
        </Text>
        <Text variant="small" color={ink.muted} style={{ margin: `${space["3"]}px 0 ${space["4"]}px` }}>
          {t.disclaimer}
        </Text>
        <Button ref={buttonRef} full onClick={onDismiss}>{t.firstLaunchOk}</Button>
      </Card>
    </div>
  );
}

// ── Practice coach mark ─────────────────────────────────────────────────
// A one-time, non-modal pointer at the Practice tab (see useAppState.js). It
// must not steal or trap focus the way FirstRunNotice's dialog does — the
// point is to introduce the next step, not to block on it.
//
// ⛔ This carried `role="status"` until 2026-09-09, which did not announce it:
// the node is inserted with its 64 characters already inside, and a live
// region only announces CHANGES to a region already in the accessibility
// tree (measured; see `Announcer`). The announcement is now made by the
// persistent `Announcer` at the render site below. This container is NOT
// `aria-hidden` — it owns two real buttons, and hiding a container with
// reachable buttons in it is a worse defect than the one being fixed. It
// simply stops claiming to be a live region.
function PracticeCoachMark({ t, onOpenPractice, onDismiss }) {
  return (
    <div
      style={{
        position: "fixed", zIndex: 150,
        // Clears the floating nav pill: its own 12px offset + the pill's
        // MEASURED height (`--nav-h`, published by the ResizeObserver in `App`),
        // plus a 10px gap.
        //
        // ⛔ This was the constant `76px` until 2026-09-03, taken from a live
        // measurement of the pill at the 1.3x font scale — correct there, and
        // correct nowhere above it. `FONT_SCALE_STEPS` tops out at 1.3, but
        // browser and OS text zoom do not, and WCAG 1.4.4 (Resize Text, AA) is
        // about exactly that path. Measured at 320px, `en`, one completed
        // lesson, by overriding the root font size: the clearance below the
        // coach mark fell 23.4px → 18.2 → 12.9 → 6.6 at 100/115/130/150% and
        // inverted to a **37.2px overlap at 200%**, where the pill is 123.2px
        // tall. The coach mark is `zIndex: 150` over the nav's 100, so it drew
        // on top of the tab bar: `elementFromPoint` at the top edge of all
        // three tabs returned the coach mark, not the button. The centers still
        // hit — the tabs are 113px tall at that zoom — so the tap target was
        // shrunk rather than destroyed, and the overlay was plainly visible.
        //
        // The unit was the whole defect, not the number. Re-expressing 76px as
        // `4.75rem` would only have been a guess in a better unit: the pill's
        // height is text-driven AND wrap-driven (item 153 made the tab labels
        // wrappable), so no constant in any unit tracks it across five
        // languages. The fallback below is the old constant, which is right at
        // 100-130% and is only reached where `ResizeObserver` is missing.
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px + var(--nav-h, 76px) + 10px)",
        // Same centering as the nav pill below, and for the same reason: a
        // fixed element's percentage offset resolves against an initial
        // containing block that grows with horizontal overflow. NOTE the
        // evidence level differs — the nav's failure was measured, this one was
        // not reproduced. Reaching this coach mark needs a finished lesson, and
        // the causes of the overflow it would have ridden on are fixed in this
        // same commit, so the bug here is latent rather than live. It is
        // hardened because it is the identical pattern, not because it was seen
        // to break.
        left: 0, right: 0, margin: "0 auto",
        width: "calc(100vw - 32px)", maxWidth: 320,
      }}
    >
      <div
        style={{
          display: "flex", alignItems: "flex-start", gap: space["2"],
          background: surface.card, border: `1px solid ${line.strong}`,
          borderRadius: radius.md, boxShadow: shadow.overlay,
          padding: `${space["3"]}px ${space["3"]}px`,
        }}
      >
        <button
          type="button"
          onClick={onOpenPractice}
          style={{
            flex: 1, textAlign: "left", background: "none", border: "none",
            padding: 0, cursor: "pointer",
            // This whole line is the coach mark's primary action, so it is a
            // target, not a caption. One line of `caption` text rendered ~20px.
            display: "flex", alignItems: "center", minHeight: MIN_TAP,
          }}
        >
          <Text variant="small" color={ink.body}>{t.coachMarkPractice}</Text>
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t.coachMarkDismissLabel}
          style={{
            flexShrink: 0, background: "none", border: "none", padding: 2,
            cursor: "pointer", color: ink.muted,
            // Was the smallest target in the app at 20x20 — a 1rem icon with
            // 2px of padding. Icon-only and textless, so both dimensions pin.
            display: "flex", alignItems: "center", justifyContent: "center",
            width: MIN_TAP, height: MIN_TAP,
          }}
        >
          <Icon name="x" size="1rem" />
        </button>
      </div>
      {/* Small pointer triangle, aimed at the Review tab beneath it. With four
          tabs Review is the third, centred at 62.5% of the bar; the coach mark
          is centred on the same axis, so the same percentage lands within a
          few px of it at every width (measured at 375px: 227.5 vs 230.4). */}
      <div
        aria-hidden="true"
        style={{
          width: 0, height: 0, marginLeft: "calc(62.5% - 7px)",
          borderLeft: "7px solid transparent", borderRight: "7px solid transparent",
          borderTop: `7px solid ${surface.card}`,
        }}
      />
    </div>
  );
}

export default function App() {
  const {
    lang, setLang, t,
    completedLessons, completeLesson,
    streak, fontScale, setFontScale, themeMode, setThemeMode,
    review, recordReview,
    isFirstVisit, persistenceBroken, showDisclaimer, dismissDisclaimer,
    showPracticeCoachMark, dismissPracticeCoachMark,
  } = useAppState();

  // Dismissed for THIS SESSION only, and it cannot be otherwise: remembering
  // the dismissal would mean writing it to the storage that is broken. Coming
  // back on the next load is the correct behavior anyway — the condition is
  // still true, and so is its consequence.
  const [storageNoticeDismissed, setStorageNoticeDismissed] = useState(false);

  // Whole tracks in TRACKS order (money first), so a lesson's index here is
  // its position on the Learn path. Lesson `id` is unchanged by the reorder.
  const lessons = useMemo(() => lessonsByTrack(), []);

  // Lessons unlock in order WITHIN a track, not across tracks, and a lesson
  // the learner has already finished stays open regardless — the rule and the
  // reasoning live in lib/lessonUnlock.js, which is where check-data.mjs
  // §80 exercises it without rendering a screen.
  //
  // Declared above the navigation state because the opening route consults
  // it: a deep link to a locked lesson lands on the path (see deepLink.js).
  const isUnlocked = useCallback(
    (index) => isLessonUnlocked(lessons, index, completedLessons),
    [completedLessons, lessons]
  );

  // Where this load starts. A `#/lesson/12` or `#/practice` link wins; with no
  // link, a first-time visitor opens straight into `lessons[0]` — which since
  // the 2026-08-18 reordering is the ECONOMY track's first lesson (id 29,
  // "Transactions: The Building Block"), not the money track's. This comment
  // said "the money track, which index 0 now is" until 2026-08-20; that was
  // true only before economy was moved to the front. Read once, from
  // a ref-stable initializer — after mount, `useDeepLink` owns the URL.
  const opening = useRef(null);
  if (opening.current === null) {
    opening.current = initialRoute(
      typeof window === "undefined" ? "" : window.location.hash,
      lessons, isUnlocked, isFirstVisit
    );
  }

  const [tab, setTab] = useState(opening.current.tab);
  // null = showing the path; a number = reading that lesson.
  const [reading, setReading] = useState(opening.current.reading);
  // Full-screen reader: no header, no tab bar, no skip link (it targets the
  // tab bar) while a lesson is open.
  const immersive = tab === "learn" && reading !== null;
  // The lesson link this load (or this hashchange) could not honor, so the
  // path can say so instead of silently absorbing it — see deepLink.js's
  // `resolveRoute` for the measurement and for why this is not the unlock
  // question. `null` whenever the route resolved, which is what makes it
  // self-clearing: the next honored navigation writes null through `onRoute`.
  const [linkMiss, setLinkMiss] = useState(opening.current.missed ?? null);
  // The lesson index to hand focus back to once the path re-renders, or null.
  //
  // Closing the reader unmounts the Back button that had focus, and the browser
  // drops focus to <body> — so a keyboard or screen-reader learner who finished
  // a lesson deep in a 44-row path was returned to the top of the DOCUMENT,
  // measured BODY on the built app. `Learn` owns the rows, this component owns
  // `reading`, so the index has to cross that boundary; `Reference.jsx` does the
  // same thing one level down and its guard is reused rather than re-derived.
  //
  // Recorded at CLOSE time, not at open time: `LessonReader` takes
  // `onNavigate={setReading}`, so a learner can walk from one lesson to the next
  // and close from a different row than the one they clicked.
  const [returnFocusIndex, setReturnFocusIndex] = useState(null);
  // Which course Courses should open on when Today sends the learner to one.
  // Read once by Learn's initial state (the screen remounts per tab), and
  // cleared by every plain tab tap so it cannot reopen a course later.
  const [initialCourse, setInitialCourse] = useState(null);
  // The header's gear: asks Library to open Settings. `n` makes each tap a
  // new object, so tapping it again while already on Library still lands.
  const [sectionRequest, setSectionRequest] = useState(null);
  // The tab a lesson was opened from, so closing it returns there (Today or
  // Courses). A ref: it changes nothing on screen until the close.
  const readingFrom = useRef("learn");

  const scrollTop = useCallback(() => {
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch { /* older browsers */ }
  }, []);

  // Once per app load, not per tab switch — see LAUNCH_PLAN §9.2.
  useEffect(() => { track(EVENTS.APP_OPENED); }, []);

  // Publishes the floating nav pill's MEASURED height as `--nav-h`, so anything
  // that has to sit clear of it stops guessing. Today that is the Practice
  // coach mark alone; see its `bottom` for what the guess cost.
  //
  // The pill's height is text-driven and no constant can stand in for it. It is
  // not even a pure function of the root font size: item 153 made the three tab
  // labels wrappable, so a longer translation can take two lines at a scale
  // where English takes one. Measured at 320px, `en`: 62.6px at 100% and
  // 123.2px at 200% browser text zoom. A ResizeObserver sees every one of those
  // axes — root font size, language, viewport width — without enumerating any.
  //
  // Written to a custom property rather than to React state on purpose: the
  // observer fires on every text-zoom step, and a `setState` there would
  // re-render the whole app to move one fixed element.
  const navRef = useRef(null);
  useEffect(() => {
    const nav = navRef.current;
    // No ResizeObserver (older Safari) leaves the property unset, and every
    // reader carries the old constant as its `var()` fallback.
    if (!nav || typeof ResizeObserver === "undefined") return undefined;
    const publish = () => {
      document.documentElement.style.setProperty("--nav-h", `${nav.getBoundingClientRect().height}px`);
    };
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(nav);
    return () => { ro.disconnect(); };
    // Re-run when the reader closes: the nav is not rendered while a lesson
    // is open, and a first visit opens straight into one.
  }, [immersive]);

  // Keeps the address bar in step with `tab`/`reading` and handles Back,
  // Forward, and a pasted `#/lesson/12`. The whole web-routing surface is
  // this call plus `initialRoute` above — see deepLink.js for why it is hash
  // routing with no router (backlog items 31 and 12).
  // `onRoute` is memoized with no deps so `useDeepLink` never re-subscribes,
  // which makes `reading` stale inside it — hence the ref. It is read for one
  // thing only: browser Back (and the phone's back-swipe) closes the reader
  // through THIS path rather than through `closeLesson`, and leaving it out
  // would ship the identical defect one gesture over.
  const readingRef = useRef(reading);
  useEffect(() => { readingRef.current = reading; }, [reading]);
  const onRoute = useCallback((route) => {
    if (readingRef.current !== null && route.reading === null && route.tab === "learn") {
      setReturnFocusIndex(readingRef.current);
    }
    setTab(route.tab);
    setReading(route.reading);
    setLinkMiss(route.missed ?? null);
  }, []);
  useDeepLink({ tab, reading, lessons, isUnlocked, onRoute });

  // Opening any lesson answers the notice — the learner has moved on, and a
  // stale "that link didn't work" waiting on the path behind them is noise.
  const openLesson = useCallback((index) => {
    readingFrom.current = tab === "today" ? "today" : "learn";
    setReading(index); setTab("learn"); setLinkMiss(null);
  }, [tab]);
  const clearReturnFocus = useCallback(() => { setReturnFocusIndex(null); }, []);
  // No `scrollTop()` here any more, and that is the one behavioral trade in
  // this change rather than an oversight. Scrolling to the top of the path and
  // restoring focus to a row deep in it are contradictory instructions, so the
  // choice between them belongs where the row is known — `Learn` runs exactly
  // one of the two. When the restore fires, the row is scrolled into view by
  // the focus itself; when it does not, `Learn` scrolls to the top exactly as
  // this line did. `focus({preventScroll:true})` would have kept both, at the
  // price of a focus ring parked off-screen, which is WCAG 2.4.7's problem
  // rather than a fix for it.
  const closeLesson = useCallback(() => {
    if (readingFrom.current === "today") {
      // Today has no lesson rows to hand focus back to; it scrolls to its top.
      readingFrom.current = "learn";
      setReading(null);
      setTab("today");
      scrollTop();
      return;
    }
    setReturnFocusIndex(reading);
    setReading(null);
  }, [reading, scrollTop]);

  const goToTab = useCallback((key) => {
    // Tapping the tab you are already on means "take me to the root of this
    // tab". `setReading(null)` below is that gesture for Learn and always has
    // been, because the shell owns the lesson reader. It owns nothing of
    // Reference's pushed section or Practice's running session — those are the
    // screen's own state — so on those two tabs the same tap did nothing at
    // all until this call. `dismissAllPushed` is the same close path Back
    // already runs, so a re-tap and a Back agree about what "close this" does.
    if (key === tab) dismissAllPushed();
    setInitialCourse(null);
    setTab(key);
    setReading(null);   // leaving Learn always exits the reader
    // A tab tap is not "back out of this lesson", so it never asks the path to
    // restore a row — and it clears any pending request so one cannot survive
    // into a later visit to Learn. Re-tapping Learn from inside the reader
    // closes it with focus still on the nav button, which `Learn`'s guard would
    // decline anyway; this makes that independent of the guard.
    setReturnFocusIndex(null);
    scrollTop();
    // Tapping Practice is the coach mark's own suggestion acted on, not a
    // dismissal of something unwanted — but it's the same "seen it" state.
    if (key === "practice" && showPracticeCoachMark) dismissPracticeCoachMark();
  }, [tab, scrollTop, showPracticeCoachMark, dismissPracticeCoachMark]);

  // Today → one course, opened directly.
  const openCourse = useCallback((trackKey) => {
    goToTab("learn");
    setInitialCourse(trackKey);
  }, [goToTab]);
  // Today / the header → one Library section, opened directly.
  const openLibrary = useCallback((key) => {
    goToTab("reference");
    setSectionRequest({ key, n: Date.now() });
  }, [goToTab]);

  const tabs = [
    { key: "today", label: t.tabToday, icon: "home" },
    { key: "learn", label: t.tabLearn, icon: "layers" },
    { key: "practice", label: t.reviewTitle, icon: "target" },
    { key: "reference", label: t.tabReference, icon: "library" },
  ];

  // Roving tabindex (WAI-ARIA APG "tabs" pattern): arrow keys move focus
  // between tabs and activate them, Home/End jump to the first/last. Only the
  // active tab is Tab-stoppable; the rest are reached via arrow keys once the
  // tablist has focus, matching how a native OS tab strip behaves.
  const tabRefs = useRef([]);
  // Drives the skip link's reveal. State rather than a `:focus` CSS rule
  // because every style in this shell is an inline token object — there is no
  // class layer here to hang a `:focus` selector on. The focus RING is free:
  // `index.css` has one global `:focus-visible` rule.
  const [skipFocused, setSkipFocused] = useState(false);
  const onTabKeyDown = useCallback((e, currentIndex) => {
    let nextIndex = null;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;
    e.preventDefault();
    goToTab(tabs[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  }, [goToTab, tabs]);

  // While the first-run dialog is open, it IS the document.
  //
  // `aria-modal="true"` on the dialog only PROMISES assistive tech that
  // everything outside it is unavailable; nothing in the DOM made that true.
  // Measured on the first screen anyone ever sees: the sweep walked straight
  // past the overlay into the Learn screen behind it and read its <h1> and
  // three track <h2>s as part of the same document (item 110). `inert` makes
  // the promise real — unfocusable and out of the accessibility tree — and
  // `aria-hidden` covers anything that honors one attribute but not the other.
  //
  // Pairing them is only safe because FirstRunNotice traps Tab regardless:
  // aria-hidden content that is still reachable by keyboard is the failure
  // mode this would otherwise CREATE, and it is worse than the one it fixes.
  const behindDialog = showDisclaimer ? { inert: "", "aria-hidden": "true" } : null;
  // Drives the coach mark AND its announcement; see the render site below for
  // why it is one value rather than two copies of the same expression.
  const coachMarkVisible =
    !showDisclaimer && showPracticeCoachMark && tab === "today" && reading === null;

  return (
    <div style={{ maxWidth: APP_MAX_WIDTH, margin: "0 auto", minHeight: "100vh", background: surface.canvas, display: "flex", flexDirection: "column" }}>
      {/* Skip link — and it skips to the NAV, not to the content.
          "Skip to main content" is the reflex, and it would be worth almost
          nothing here: measured live, the header holds exactly ONE tab stop
          (the language <select>; the title is a plain <span>), and focus is
          already moved into <main> on every route change, so a reader never
          re-tabs the header per lesson. Saving one keypress by adding one is
          not a fix. The real distance is the other way: <nav> is the LAST
          thing in the DOM, so reaching the app's primary navigation costs 38
          tab presses on the Glossary, 14 in a lesson, 6 on Learn.

          A <button>, not an <a href="#id">, because this app owns the hash.
          The textbook anchor was tried in the live app first: it set the hash
          to `#app-nav`, `useDeepLink`'s hashchange listener handed that to
          `resolveRoute`, which does not recognize it and falls back — so the
          link threw the reader out of lesson 29 back to `#/learn`, and focus
          never arrived at the nav at all. A link that navigates is a link
          that must speak this app's four-route grammar; this is an action.

          Target is the ACTIVE tab button rather than the <nav> box, so arrow
          keys work immediately (roving tabindex) instead of costing one more
          Tab to get off a `tabindex=-1` wrapper. */}
      {!immersive && (
      <button
        {...behindDialog}
        type="button"
        onClick={() => tabRefs.current[tabs.findIndex((x) => x.key === tab)]?.focus()}
        onFocus={() => setSkipFocused(true)}
        onBlur={() => setSkipFocused(false)}
        style={{
          position: "absolute", zIndex: 200,
          // Off-screen rather than `display:none`/`visibility:hidden`, which
          // would make it unfocusable and defeat the entire point.
          top: skipFocused ? space["2"] : -9999,
          left: skipFocused ? space["2"] : -9999,
          minHeight: MIN_TAP, padding: `0 ${space["3"]}px`,
          background: surface.card, color: ink.accent,
          border: `1px solid ${line.strong}`, borderRadius: radius.sm,
          fontFamily: "inherit", fontSize: "0.8125rem", fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {t.skipToNav}
      </button>
      )}

      {showDisclaimer && <FirstRunNotice t={t} lang={lang} setLang={setLang} onDismiss={dismissDisclaimer} />}
      {/* The announcer is mounted for the life of the app and empty until the
          coach mark is actually shown, so the region pre-exists its message.
          ONE condition drives both halves deliberately: two copies of it would
          be free to drift, and a drift here is silent — the reader would be
          told about a coach mark that is not on screen, or not told about one
          that is. */}
      <Announcer message={coachMarkVisible ? t.coachMarkPractice : ""} />
      {coachMarkVisible && (
        <PracticeCoachMark t={t} onOpenPractice={() => goToTab("practice")} onDismiss={dismissPracticeCoachMark} />
      )}

      {/* Header — a quiet bar: the app's name and a gear for Settings.
          The language picker that sat here on every screen moved into
          Settings on 2026-12-31 (it is still in the first-run notice, where a
          new reader needs it before anything else). Not rendered while a
          lesson is open: the reader is full-screen.

          THE APP'S NAME WRAPS; IT IS NOT CUT (2026-11-06): measured at 320px,
          the name was cut in en and es from 115% text size up when it was one
          line. It takes the space the gear leaves and clamps at two lines,
          the backstop for 200% browser zoom (a11y-sweep exclusion 3). */}
      {!immersive && (
      <header
        {...behindDialog}
        style={{
          position: "sticky", top: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: space["3"],
          padding: `${space["2"]}px ${space["4"]}px`,
          background: surface.canvas,
          borderBottom: `1px solid ${line.hairline}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: space["2"], flex: "1 1 0%", minWidth: 0 }}>
          <span style={{ color: ink.accent, display: "flex" }}><Icon name="path" size="1.15rem" /></span>
          <Text
            as="span"
            variant="small"
            color={ink.strong}
            style={{
              fontWeight: 700, fontFamily: family.display,
              display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2,
              overflow: "hidden", overflowWrap: "break-word",
            }}
          >
            {t.appTitle}
          </Text>
        </div>
        <button
          type="button"
          onClick={() => openLibrary("about")}
          aria-label={t.settingsOpenLabel}
          style={{
            flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
            width: MIN_TAP, height: MIN_TAP, borderRadius: radius.full,
            background: "transparent", border: `1px solid ${line.hairline}`,
            color: ink.body, cursor: "pointer",
          }}
        >
          <Icon name="settings" size="1.2rem" />
        </button>
      </header>
      )}

      {/* Screen.

          `role="tabpanel"` lives on the inner div, NOT on <main>. An explicit
          role REPLACES the implicit one, so `<main role="tabpanel">` exposed no
          `main` landmark at all — and landmark jumping (VoiceOver's rotor,
          NVDA's D key) is how a screen-reader user skips the header on every
          one of the 40 lessons. Nesting keeps both: the landmark for getting
          here, the tabpanel for the relationship to the bottom nav. */}
      <main
        {...behindDialog}
        // Bottom padding clears the floating nav (12px offset + up to 73px of
        // pill at the 1.3x text scale) with room to spare, so the last row of
        // a screen is never parked under it.
        style={{ flex: 1, display: "flex", padding: `${space["4"]}px ${space["4"]}px ${immersive ? space["6"] : 112}px` }}
      >
        <div
          id={`panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          style={{ flex: 1, minWidth: 0 }}
        >
        {/* Above the panel and inside <main>, so it is in the reading order
            right after the header on every tab rather than attached to one
            screen — the loss it describes is not a Learn-tab fact, and a
            learner meets it before the content it is about.
            Deliberately NOT a live region: it mounts already-populated (the
            probe runs in a mount effect), which is exactly the case browsers
            and screen readers announce inconsistently. DOM order is a property
            this repo can verify; an announcement here would not be. */}
        {persistenceBroken && !storageNoticeDismissed && (
          <Note
            tone="warn"
            icon="info"
            label={t.storageBlockedLabel}
            style={{ marginBottom: space["4"] }}
          >
            {t.storageBlockedBody}
            <Button
              variant="quiet"
              onClick={() => setStorageNoticeDismissed(true)}
              // Same two properties, and the same reason, as the link notice
              // below — this notice shipped 2026-09-07 with the button running
              // onto the end of its own last sentence. Measured 2026-09-08 with
              // an off-flow plant of this exact shape: 44px in from the
              // paragraph's left edge, i.e. same line; 0px with these added.
              style={{ marginTop: space["2"], minHeight: MIN_TAP, paddingLeft: 0, display: "flex", width: "fit-content" }}
            >
              {t.storageBlockedDismiss}
            </Button>
          </Note>
        )}
        {/* A lesson link the router could not honor. Sits in the same slot as
            the storage notice and follows the same reasoning about live
            regions: it mounts already-populated on the case that actually
            happens (a clicked link, i.e. a fresh load), which is the case
            browsers and screen readers announce inconsistently, so DOM order
            carries it instead. The one case that leaves uncovered — pasting a
            locked `#/lesson/<id>` into the address bar of an already-open app,
            where this appears mid-session with nothing announced — is real,
            rarer than the link click this exists for, and named rather than
            papered over.
            Gated on `reading === null` because the notice is about landing on
            the PATH: `openLesson` clears it, but Back out of a lesson must not
            resurrect it either. */}
        {linkMiss && tab === "learn" && reading === null && (
          <Note
            tone="neutral"
            icon="info"
            // "Isn't open yet" promises the lesson exists and will open, which
            // is false for an id no lesson carries, so that reason has its own.
            label={linkMiss.reason === "locked" ? t.linkMissLabel : t.linkMissUnknownLabel}
            style={{ marginBottom: space["4"] }}
          >
            {linkMiss.reason === "locked"
              ? t.linkMissLockedTemplate.replace(
                  "{title}",
                  lessons.find((l) => l.id === linkMiss.lessonId)?.title[lang] ?? "",
                )
              : t.linkMissUnknown}
            <Button
              variant="quiet"
              onClick={() => setLinkMiss(null)}
              // `Note` wraps its children in one <p> and `Button` is
              // inline-flex, so the default puts the control on the end of the
              // sentence — measured on the built app, the notice read "…and it
              // opens.Dismiss" with no space. A block-level box shrink-wrapped
              // to its label puts it on its own line without going full width,
              // and `marginTop` only does anything once it is one.
              style={{ marginTop: space["2"], minHeight: MIN_TAP, paddingLeft: 0, display: "flex", width: "fit-content" }}
            >
              {t.linkMissDismiss}
            </Button>
          </Note>
        )}
        <ScreenBoundary t={t} key={tab}>
          {tab === "today" && (
            <Today
              t={t} lang={lang} lessons={lessons} completedLessons={completedLessons}
              streak={streak} review={review} openLesson={openLesson}
              goToReview={() => goToTab("practice")}
              openCourse={openCourse} openLibrary={openLibrary}
            />
          )}
          {tab === "learn" && reading === null && (
            <Learn
              t={t} lang={lang} lessons={lessons} completedLessons={completedLessons}
              isUnlocked={isUnlocked} openLesson={openLesson}
              initialTrack={initialCourse}
              returnFocusIndex={returnFocusIndex}
              onReturnFocusHandled={clearReturnFocus}
              scrollTop={scrollTop}
            />
          )}
          {tab === "learn" && reading !== null && (
            <AsyncScreen t={t}>
              <LessonReader
                t={t} lang={lang} lessons={lessons} index={reading}
                completedLessons={completedLessons} completeLesson={completeLesson}
                recordReview={recordReview}
                onBack={closeLesson} onNavigate={setReading}
              />
            </AsyncScreen>
          )}
          {tab === "practice" && (
            <AsyncScreen t={t}>
              <Practice
                t={t} lang={lang} completedLessons={completedLessons}
                review={review} recordReview={recordReview}
                persistenceBroken={persistenceBroken}
              />
            </AsyncScreen>
          )}
          {tab === "reference" && (
            <AsyncScreen t={t}>
              <Reference
                t={t} lang={lang} setLang={setLang}
                sectionRequest={sectionRequest}
                fontScale={fontScale} setFontScale={setFontScale}
                themeMode={themeMode} setThemeMode={setThemeMode}
              />
            </AsyncScreen>
          )}
        </ScreenBoundary>
        </div>
      </main>

      {/* Bottom navigation — a floating pill, from UIUX/ (Quizlet iOS home).
          Quizlet detaches the bar from the screen edge and rounds it, and puts
          a filled pill behind the active item rather than relying on color
          alone. Two reasons that is worth taking here: the edge-to-edge bar
          read as part of the page on a dark canvas (its only separator was one
          hairline against a near-identical fill), and the active state was
          accent color on a muted row — a distinction a color-blind user gets
          only from the icon's stroke weight.

          Adapted: Quizlet floats a 3-item pill *with* a partially visible page
          behind it. This keeps the full width the app already reserves so the
          three labels stay legible at the 1.3x font scale, and the safe-area
          inset is now added to the offset rather than used as padding, so the
          pill clears the home indicator instead of sitting on it. */}
      {!immersive && (
      <nav
        {...behindDialog}
        ref={navRef}
        style={{
          position: "fixed",
          bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
          // Centred by auto margins between `left: 0` and `right: 0`, NOT by
          // `left: 50%` + `translateX(-50%)`. A fixed element resolves a
          // percentage offset against the initial containing block, which GROWS
          // when the document overflows horizontally, so `left: 50%` centred the
          // pill on half of the overflow: measured at 320px under 200% browser
          // text zoom on Sector performance, 2026-08-30, `left` computed to
          // 189.5px — half of the 379px the document had grown to, not half of
          // the 320px viewport — putting the pill's right edge at 333.5px and
          // feeding the overflow that caused it. Auto margins split whatever
          // room is actually there instead of trusting a percentage.
          //
          // `50vw` was tried here first and is WRONG on desktop: `vw` includes
          // the classic scrollbar, so against a 900px window with a 15px
          // scrollbar the pill centred on 450 while the app column centred on
          // 442.5 — 7.5px off. Auto margins resolve against the layout viewport,
          // which excludes it, and measured dead-on at both widths.
          left: 0, right: 0, margin: "0 auto",
          // `100vw`, not `100%`. A fixed element resolves percentages against the
          // initial containing block, which GROWS when the document overflows
          // horizontally — so `100%` fed a loop: wide content widened the ICB,
          // the wider ICB widened this pill, and the wider pill widened the
          // document again. Measured 2026-08-30 at 320px under 200% browser
          // text zoom: this nav computed to 347px against a 320px viewport,
          // with `left: 50%` resolving to 189.5px (half of the 379px the
          // document had grown to) rather than 160px. `100vw` is the viewport
          // and cannot be inflated by the overflow it is meant to prevent.
          width: `calc(100vw - ${space["4"] * 2}px)`, maxWidth: APP_MAX_WIDTH - space["4"] * 2,
          display: "flex", zIndex: 100,
          background: surface.card,
          border: `1px solid ${line.hairline}`,
          borderRadius: radius.full,
          boxShadow: shadow.overlay,
          padding: space["1"],
        }}
      >
        {/* Same override rule as <main> above: `<nav role="tablist">` exposed
            no `navigation` landmark. The tablist is the inner element, so the
            nav landmark and the tab pattern coexist. */}
        <div role="tablist" aria-label={t.appTitle} style={{ display: "flex", flex: 1 }}>
        {tabs.map((item, index) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              ref={(el) => { tabRefs.current[index] = el; }}
              type="button"
              role="tab"
              id={`tab-${item.key}`}
              aria-selected={active}
              // Only the selected tab's panel is in the DOM, so only the
              // selected tab may claim one. Unconditionally, the two inactive
              // tabs pointed at `panel-practice`/`panel-reference`, which no
              // element had — a dangling IDREF, not a relationship.
              //
              // ⚠️ CORRECTED 2026-09-08. This used to read "the shape five
              // other tablists in this app carry a comment about avoiding.
              // Their answer (`hidden` instead of unmounting)" — false in both
              // halves, measured. There are TWO tablists in the app, not six:
              // this one and `ui.jsx`'s `Segmented` (instantiated three times).
              // And NO panel anywhere is rendered-and-hidden — `hidden` appears
              // in none of the three panel sites.
              //
              // What `Segmented` actually does, which is the real contrast:
              // ONE panel serves all of its tabs and is always present, so its
              // unconditional `aria-controls` is truthful. That is unavailable
              // here, because these three screens are separate lazy chunks with
              // a panel each — mounting all of them would download all of them
              // on open, so only the active tab's panel exists.
              // Activation follows focus in `onTabKeyDown`, so a tab can never
              // be focused while inactive — nothing loses a reference it could
              // have used.
              aria-controls={active ? `panel-${item.key}` : undefined}
              tabIndex={active ? 0 : -1}
              onClick={() => goToTab(item.key)}
              onKeyDown={(e) => onTabKeyDown(e, index)}
              style={{
                // `minWidth: 0` is what lets `flex: 1` actually shrink: a flex
                // item's automatic minimum size is its MIN-CONTENT width, so
                // without this the three labels set a floor the pill could not
                // go below, and the bar overflowed under text zoom instead of
                // tightening. Paired with the label's `overflowWrap` below —
                // shrinking the button is only safe if its text can reflow.
                flex: 1, minWidth: 0,
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                padding: `${space["2"]}px 0`,
                border: "none", cursor: "pointer",
                borderRadius: radius.full,
                background: active ? surface.accentWash : "transparent",
                color: active ? ink.accent : ink.muted,
                fontFamily: "inherit",
              }}
            >
              <Icon name={item.icon} size="1.35rem" strokeWidth={active ? 2.2 : 1.7} />
              {/* `hyphens: auto` (2026-12-31): with four tabs a label gets ~70px at
                  320px, and es "Biblioteca" at 130% text broke as "Bibliotec / a".
                  Hyphenation breaks at a syllable first; `anywhere` stays the
                  last resort so nothing can overflow. Needs <html lang>, which
                  useAppState sets. */}
              <span style={{ fontSize: "0.6875rem", fontWeight: active ? 700 : 500, overflowWrap: "anywhere", hyphens: "auto", WebkitHyphens: "auto", textAlign: "center", maxWidth: "100%" }}>{item.label}</span>
            </button>
          );
        })}
        </div>
      </nav>
      )}
    </div>
  );
}
