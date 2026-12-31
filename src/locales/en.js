export default {
    appTitle: "Economic Cycles", appSub: "Master the Economy",
    langLabel: "Language",
    skipToNav: "Skip to navigation",
    // Bottom tabs. Only this one lives here; the other two labels are
    // `tabReference` and `reviewTitle` (App.jsx renders the middle tab from
    // `reviewTitle`, not from a `tabPractice` — that key existed, was never
    // read, and was deleted 2026-08-30).
    tabLearn: "Courses",
    // Today-first redesign, 2026-12-31.
    tabToday: "Today",
    todaySub: "Your next lesson and what's due for review",
    reviewNoneDue: "Nothing due",
    reviewOpen: "Open review",
    lessonsDoneTemplate: "Lessons done: {done}/{total}",
    yourCourses: "Your courses",
    lookItUp: "Look it up",
    coursesSub: "Pick a course. The first one is the main path.",
    allCourses: "All courses",
    courseLessonsTemplate: "Lessons: {n}",
    courseMinutesTemplate: "≈{n} min total",
    courseDoneTemplate: "Done: {n}",
    courseComplete: "Course complete",
    settingsOpenLabel: "Settings",
    // Home
    welcomeTitle: "Welcome to Economic Cycles",
    welcomeSub: "Learn how the economy really works — step by step",
    // Learn heading for someone who has already started. `welcomeTitle` is a
    // greeting and was previously shown as the Learn <h1> on every visit, so a
    // learner 20 lessons in was still being welcomed. Greet once; then this.
    returningTitle: "Your learning path",
    returningSub: "Pick up where you left off",
    // Path complete. `returningSub` says "Pick up where you left off",
    // which is a lie once there is nothing left to pick up — see the
    // nextIndex comment in screens/Learn.jsx for what the app used to do
    // instead. Deliberately no lesson COUNT in any of these strings: a
    // number here would go stale the next time a lesson is added.
    pathDoneEyebrow: "Path complete",
    pathDoneTitle: "You've finished every lesson",
    pathDoneSub: "Nothing left to unlock — what happens now is review",
    pathDoneBody: "What you keep is what you come back to. Every check question you answered is waiting in Review, returning at wider and wider gaps.",
    pathDoneAction: "Go to Review",
    // Tracks (see TRACKS in content/lessons.js)
    trackMoney: "Thinking About Money",
    trackMoneyBlurb: "The judgment school never taught: what counts as an asset, and why raises disappear.",
    trackEssentials: "Money Basics (Optional)",
    trackEssentialsBlurb: "Reference when you need it — budgeting, credit, taxes, retirement accounts.",
    trackEconomy: "How the Economy Works",
    trackEconomyBlurb: "The main path: what actually drives booms, busts, and interest rates.",
    continueLesson: "Continue Learning", startLesson: "Start Learning",
    disclaimer: "Educational content only — not personalized investment, legal, or tax advice. Markets carry risk; past patterns don't guarantee future results.",
    // Learn
    lessonLabel: "Lesson", ofLabel: "of", completeLabel: "Complete!",
    nextLesson: "Next Lesson", prevLesson: "Previous", markComplete: "Mark Complete",
    // Load failure (item 96). "Reload" and not "Try again" on purpose: once a
    // dynamic import rejects, the specifier stays errored in the document's
    // module map, so only a fresh document can recover.
    //
    // THE REMEDIES ARE ORDERED, and the order changed 2026-09-09. This body
    // led with "Check your connection, then reload the page" — a DIAGNOSIS
    // first, and the wrong one in the case this repo names as the ordinary
    // one: a content-hashed chunk 404ing after a redeploy, where the network
    // is fine (`lib/chunkError.js`, `components/ErrorBoundary.jsx`, and
    // `LoadFailure` in `components/ui.jsx` all say so). So the reader hitting
    // the common case was sent to check a connection that was working before
    // being offered the one action that fixes it — which is also the only
    // thing the button does.
    //
    // ⚠️ This is NOT item 100's rejected fallback, and the difference is the
    // whole point. Item 100 (2026-08-24) declined to "widen loadFailedBody to
    // cover both" because that "discards the network hint in the one case
    // where the hint is true". The hint is NOT discarded here — it is demoted
    // to the branch where it is actually informative ("if it still fails").
    // The sentence still opens with "couldn't be downloaded", which is true
    // of both causes and is what keeps it distinct from `appErrorBody`
    // (check-data.mjs §39 asserts the two are not the same sentence).
    //
    // Why the order matters more now than it did in August: the redeploy
    // cause "becomes reachable the day the app gets a URL, not before"
    // (ErrorBoundary.jsx). The app went live 2026-09-05 and now publishes on
    // every push to `main`, and chunk hashes churn on nearly every build —
    // 115 distinct entry-bundle hashes are recorded across the two agent
    // logs. This surface is the fallback for all 27 chunks, 20 of them lesson
    // content and quiz text, so it is the app's widest failure surface.
    loadingLabel: "Loading…",
    loadFailedTitle: "Didn't load",
    loadFailedBody: "This content couldn't be downloaded. Reload the page to fetch it again — if it still fails, check your connection.",
    loadFailedRetry: "Reload",
    // Render crash (item 99). Deliberately NOT loadFailedBody: that copy
    // says the content "couldn't be downloaded", which is a lie about a bug
    // in code that downloaded fine.
    // The LABEL `loadFailedRetry` is still reused rather than duplicated —
    // both buttons reload. The ACTIONS stopped being the same on 2026-09-09:
    // this one reloads onto the lesson path, because routing is hash-based
    // and reloading the crashed route re-enters it (measured; see
    // `lib/deepLink.js`'s `reloadOntoPath`). Hence this body names where the
    // reader lands, and loadFailedBody does not.
    appErrorTitle: "Something went wrong",
    appErrorBody: "This screen hit an unexpected error. Reloading takes you back to your learning path — your saved progress is not affected.",
    keyTakeaway: "Key Takeaway", tryThinking: "Think About This",
    locked: "Complete previous lessons first",
    lessonStateDone: "Completed", lessonStateCurrent: "Current lesson",
    // Markets
    marketsTitle: "Market Dashboard", currentState: "Illustrative Scenario",
    illustrationNote: "Example figures, for teaching — not a projection of your own results",
    scenarioNote: "For teaching purposes — not live market data",
    rateHow: "How Rate Changes Push on Assets, All Else Equal",
    ratesRising: "Rates ↑", ratesFalling: "Rates ↓",
    yieldCurveLabel: "Yield Curve Shapes",
    curveNormal: "Normal (Healthy)", curveFlat: "Flat (Warning)",
    curveInverted: "Inverted (Danger)", curveSteep: "Steep (Recovery)",
    // More
    quizStart: "Start Quiz", quizNext: "Next",
    quizFinish: "See Results", quizCorrect: "Correct!", quizWrong: "Not quite.",
    // Screen-reader-only markers on the answer options themselves; see
    // components/Question.jsx. Not the same strings as quizCorrect/quizWrong
    // above, which label the explanation note: these name a SPECIFIC option.
    quizMarkCorrect: "Correct answer", quizMarkWrong: "Your answer, incorrect",
    kidsAges58: "Ages 5-8", kidsAges912: "Ages 9-12",
    kidsAges1317: "Ages 13-17", kidsParentTip: "Parent Tip", kidsActivity: "Try This Activity",
    kidsParentIntro: "A parent's guide — pick your child's age band, then read and share these explanations together.",
    kidsAgeGroupLabel: "Select age group", kidsWhyLabel: "Why it matters",
    glossTitle: "Glossary", glossSearch: "Search terms...",
    glossNoResults: "No terms match your search.",
    glossSavedFilter: "Saved ({n})",
    balanceSheet: "Fed Balance Sheet",
    qeLabel: "Quantitative Easing (QE)", qtLabel: "Quantitative Tightening (QT)",
    qeQtSection: "QE, QT, and the Balance Sheet",
    moneySupply: "Money Supply (M0, M1, M2)",
    ratePrinciples: "Key Principles",
    kidsTabLabel: "Kids",
    estMinTemplate: "≈{n} min", progressLabel: "Progress",
    streakTemplate: "{n} day streak",
    continueTomorrowTitle: "Keep the streak going",
    continueTomorrowBody: "Come back tomorrow to continue where you left off.",
    continueTomorrowCta: "I'll be back tomorrow",
    continueTomorrowDismiss: "No thanks",
    continueTomorrowConfirmed: "Got it — see you tomorrow!",
    // Both chains are the textbook channel, so both say "On paper", as the
    // Stocks card in markets.js does. Measured 2026-10-26 (FRED WALCL/DGS10,
    // Yahoo ^GSPC): the S&P 500 rose through both QT runoffs, +18% (2017-10 →
    // 2019-07) and +67% (2022-06 → 2025-11), and stays positive under every
    // ±1-month endpoint shift. The 10-year yield also ended each QE round
    // higher, but that flips sign under some shifts, so QE gets no clause.
    qeNarrative: "On paper: Fed BUYS bonds → money in → yields ↓ → stocks ↑↑ → USD ↓",
    qtNarrative: "On paper: Fed LETS bonds mature → money out → yields ↑ → stocks ↓ → USD ↑ — yet stocks ended both QT rounds higher",
    aboutTabLabel: "Settings",
    fontSizeLabel: "Text Size",
    aboutBody: "Economic Cycles teaches how economic cycles, interest rates, and market phases work, using historical patterns and principles popularized by economists and investors. It is an educational tool only — it doesn't collect accounts or personal data, and nothing in it is personalized investment, legal, or tax advice.",
    firstLaunchTitle: "Welcome to Economic Cycles", firstLaunchOk: "Got it, let's start",
    tabReference: "Library",
    backLabel: "Back",
    bookmarkAdd: "Save term", bookmarkRemove: "Remove from saved", bookmarkedLabel: "Saved",
    lessonTermsLabel: "Terms in this section",
    lessonTermsClosingLabel: "Terms in this summary",
    // "Be the Fed Chair" policy simulator (backlog item 34) — rendered by
    // components/PolicySim.jsx inside the lessons content/policyScenarios.js
    // names. "No score" is stated in the intro on purpose: without it the
    // three levers read as a quiz whose answer is being withheld.
    policySimTitle: "Be the Fed Chair",
    policySimIntro: "The dual mandate has no formula — so make the call yourself. Pick a lever to see what it sets in motion. There is no score, and you can try all three.",
    policySimSituation: "The situation",
    policySimOutcome: "What that sets in motion",
    policySimNote: "Hypothetical scenarios for teaching — not a description of current conditions and not a forecast.",
    themeLabel: "Appearance",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    hookTitle: "Before you read",
    hookIntro: "Take a guess first. Getting it wrong now actually helps it stick — the lesson below has the answer.",
    hookYourGuess: "your guess",
    hookHeldLabel: "Hold that thought",
    hookHeldBody: "We won't say yet whether that's right. Read on, then check yourself at the end.",
    hookRecallTemplate: "Before reading, you guessed: {answer}",
    checkTitle: "Check what you learned",
    checkIntro: "A quick question before you move on.",
    checkIntroPlural: "A few quick questions before you move on.",
    reviewTitle: "Review",
    resumeLabel: "Next up",
    startHereLabel: "Start here",
    refHubSub: "Look things up, any time — nothing here is part of the path.",
    refGlossaryBlurb: "Every term, defined",
    refMarketsBlurb: "What the signals mean",
    refSectorsBlurb: "Eleven sectors, ranked",
    refParentsBlurb: "For grown-ups teaching kids",
    refAboutBlurb: "Language, text size, theme, and this app",
    quizExit: "Leave this review",
    howReviewTitle: "How review works",
    howReviewStep1: "Answer a lesson's check",
    howReviewStep1Body: "Answering the check question at the end of a lesson puts it in your queue. Questions you have never seen stay out of review.",
    howReviewStep2: "Answer it here",
    howReviewStep2Body: "Get it right and the gap widens — a day, then two, four, eight, sixteen. Get it wrong and it returns tomorrow.",
    howReviewStep3: "It asks less often",
    howReviewStep3Body: "A question you keep getting right takes less and less of your attention, which is the point of spacing it out.",
    howReviewStepDone: "Done",
    coachMarkPractice: "Nice work! Come back here anytime to review what you've learned.",
    coachMarkDismissLabel: "Dismiss tip",
    // Site storage unavailable (2026-09-07). Measured on the built app: with
    // storage blocked a learner completes lesson 1, is shown "Progress: 1/44"
    // and a streak, and loses all of it on reload with nothing said. The copy
    // names the condition and the consequence and deliberately does NOT tell
    // the learner to change a browser setting — the app cannot know which one,
    // and "turn off your privacy protection" is not a thing to ask for a free
    // course. It also says the lessons still work, because they do.
    storageBlockedLabel: "Progress not saved",
    storageBlockedBody: "Your browser is blocking site storage, so this device can't keep your progress, streak, or review schedule. You can still read every lesson — but anything you finish will be gone when you reload.",
    storageBlockedDismiss: "Dismiss",
    // A shared lesson link that could not be honored (2026-09-08). Measured on
    // the built app: a returning learner opening `#/lesson/35` lands on the
    // path, the address bar is rewritten to `#/learn`, and nothing on screen
    // says a link was involved at all. The copy names the lesson they asked
    // for — that is the whole point, since the path shows forty-four rows and
    // no indication which one was theirs — and says what opens it. It
    // deliberately does NOT offer a way in: a URL does not unlock a lesson
    // (DECISIONS.md, CLAIMS.md A1), and this notice explains that rule rather
    // than working around it.
    linkMissLabel: "That lesson isn't open yet",
    linkMissLockedTemplate: "Your link was for “{title}”. Finish the lesson before it on this path and it opens.",
    linkMissUnknownLabel: "Lesson not found",
    linkMissUnknown: "Your link pointed to a lesson that isn't in this app. It may be from an older version.",
    linkMissDismiss: "Dismiss",
    reviewDueTemplate: "{n} ready to review",
    reviewNotStartedTitle: "Nothing to review yet",
    reviewNotStartedBody: "Answer the check question at the end of a lesson and it starts showing up here.",
    reviewEmptyTitle: "You're all caught up",
    reviewEmptyBody: "A question comes back here a day after you first answer it, then at wider gaps as you keep getting it right.",
    reviewNoStorageTitle: "Review can't be saved here",
    reviewNoStorageBody: "Your browser is blocking site storage, so questions you answer are lost when you reload or close this page, and can't come back here for review later.",
    practiceAllTemplate: "Practice all questions ({n})",
    reviewCompleteTitle: "Review complete",
    reviewScoreTemplate: "{correct} of {total} correct",
    reviewFromLesson: "Lesson {n} · {track}",
    // Read out beside each recap row, never seen. The row's tick or cross is
    // `aria-hidden`, so this is the only non-visual signal of which questions
    // were missed. Deliberately not `quizMark*`: those label an option, this
    // labels the attempt.
    reviewResultCorrect: "Answered correctly",
    reviewResultWrong: "Answered incorrectly",
    doneLabel: "Done",
    reviewBatchTitle: "{n} done — nice work",
    reviewBatchTitleNoneRight: "{n} done — these come back tomorrow",
    reviewKeepGoing: "Keep going",
    reviewStopHere: "Stop here for now",
    reviewBoxesTitle: "Your review boxes",
    reviewBoxesUnit: "questions",
    reviewBoxDayTemplate: "{n}d",
    reviewBoxesDescription: "Questions in review: {n}, grouped by how long until each one comes back. ",
    reviewBoxAriaTemplate: "The {days}-day box: {n}. ",
    sectorsTitle: "Sector performance",
    relativeStrengthLabel: "Relative strength",
    asOfTemplate: "As of {date}",
    sampleDataNotice: "Sample data for layout only — not a real market reading.",
    dataUnavailable: "Market data isn't available right now.",
    dataStaleTemplate: "The newest reading we have is dated {date} — too far from today to show as current.",
    vsBenchmark: "vs {name}",
    provisionalNotice: "Relative strength currently uses a placeholder measure.",
    economyNowTitle: "The economy right now",
    rankTemplate: "#{rank} of {of}",
    sectorsSortNote: "Ranked by relative strength vs {name}. The figure on the right is each sector's {window} return.",
    relativeStrengthNote: "Relative strength compares each sector with {name} over three stretches at once — roughly two weeks, six weeks and three months — and adds the three gaps up. A sector can show the biggest return here and still rank below one whose lead is spread across all three.",
    priceSourceTemplate: "Sector and index prices from {source}.",
    economicsSourceCredit: "Economic readings from the Federal Reserve Bank of St. Louis (FRED®).",
};
