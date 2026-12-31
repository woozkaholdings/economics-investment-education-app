# Agent Log — Economic Cycles App

This file is the memory of the autonomous development agent that runs on this repo on a schedule the owner sets (the cadence is the owner's lever and moves; it is deliberately not restated here, because a number written down here goes stale silently). Each run reads this file, picks the single highest-value backlog item, implements it, verifies it, and appends a dated entry below. Do not delete history — prune the backlog as items complete, but keep the run log intact.

## App summary (rewritten 2026-09-01 — the fourth rewrite, and the first that DELETES the counts rather than correcting them)

⚠️ **Before you put a figure in this section, read this.** The version it replaces was written
2026-08-04 and said "17 lessons, 12 macro/cycle-theory + 5 personal-finance" and "17 sequential
unlocking lessons" — through the 2026-08-07 track split, the 2026-08-14 renumbering and the 2026-08-18
product reversal, for four weeks, in the document every run reads first. Measured 2026-09-01: **44
lessons in three independent tracks**, and **14** lessons carry an inline figure where this said four.
The defect is not that nobody corrected the numbers; it is that they were **retyped here** when
`npm test` prints them. **So: no count in this section that a script generates.** Read `npm test`'s
readiness line (lessons / en chars / minutes), `check-log-size.mjs`'s MEASURED line, and §2.5's track
ranges, which are generated and checked every run.

**The product, in one paragraph — getting this wrong has cost more runs than any bug in the app.**
Three independent curricula, not one path (§2.5). **How the Economy Works is the main path**: a new
install opens on "Transactions", not "Budgeting". **Your Money is the product** — judgment, not
procedure: the spending and investing decisions that mechanics do not settle. **Essentials is optional
mechanics**, kept in full, gating nothing and gated by nothing. Lessons gate sequentially **within** a
track only. The 2026-08-18 reversal that put economy first is in `DECISIONS.md`; **a summary that
describes one sequential chain is describing the app as it was before 2026-08-07.**

`economic-cycles-v5.jsx` and `economic-cycles-v6.jsx` at the repo root are reference material only —
measured 2026-09-01, **zero import statements under `src/` name either** (the one mention is a comment
in `App.jsx` saying exactly this). See "Notes for future runs" below for what each is.

**Structure under `src/` — the shape and the invariants, deliberately not a file list**, because a
list rots on the next file added and this section has now done that twice. `ls` is the source of truth.

- **`App.jsx`** — the shell: three bottom tabs (**Learn**, **Review**, **Reference**), a sticky header
  with the five-language picker (en + Beta-labeled es/ko/zh/ja, §10.4), a first-run disclaimer modal
  (§10.1) with a focus trap that must be dismissed before first use, and a pushed lesson-reader view.
  Hash routing (`#/learn`, `#/practice`, `#/reference`, `#/lesson/<id>`) is owned entirely by
  `lib/deepLink.js` — two call sites here and nothing else. **A URL does not unlock a lesson**;
  `DECISIONS.md` has the reasoning and the owner-facing cost.
- **`theme.js`** — the type scale, spacing, and the semantic *names* for color. ⚠️ **Color VALUES are
  not in this file.** They are CSS custom properties in `index.css` (a light and a dark palette);
  `theme.js` exports `var()` references and holds no hex at all, which is what lets the app follow the
  system setting. AA on every ink-on-surface pair is enforced by `check-data.mjs` §28, and no component
  carries a hex — measured 2026-09-01 at zero across every `.js`/`.jsx` under `src/`.
- **`lib/`** — pure logic, no JSX: app state, the Leitner scheduler (`review.js`, keyed by an **opaque
  question id** since 2026-09-01 and never by array position), deep links, the local analytics sink,
  chunk-load recovery, the lesson-id migration, and the market-data adapters that only the offline job
  calls — never the browser. **All client state is `localStorage` and nothing else** (`DECISIONS.md`):
  completed lessons, the review schedule, the streak, font scale, theme. No account, no sync.
- **`components/`** — UI primitives, icons, the chart library, the per-lesson figures
  (`LessonVisual.jsx`), the quiz question, the glossary term chips, the error boundary, and the
  interactive policy simulator.
- **`screens/`** — `Learn` (the path), `LessonReader` (lesson body, an inline figure on the lessons
  that teach one, an end-of-lesson check on every lesson), `Practice` (the spaced-review queue fed by
  those checks), and `Reference`, whose sub-screens live in `screens/reference/`: glossary and term
  detail, market signals, sector performance, parent guide, settings/about.
- **`content/`** — plain `.js` modules, five-language parity enforced by `npm test`. Lesson bodies are
  split per track and per language (`lessonContent.<track>.<lang>.js`); the quiz is split the same way,
  `quizMeta.js` holding the answer key and the stable question ids and `quizText.<lang>.js` the prose.
  Glossary, glossary-to-lesson links, kids content, market teaching copy, sectors, economic signals,
  money figures and policy scenarios each have their own module.
- **`locales/`** — one file per language, app chrome only; lesson prose lives in `content/`.

**Market data.** The owner's scheduled task writes `public/data/market.json` once a day via
`scripts/fetch-market-data.mjs` — no client-side key, no live call from the browser. Sector performance
ranks the S&P sectors against SPY by the owner's own relative-strength formula; the macro readings come
from FRED. Data older than `STALE_AFTER_DAYS` is suppressed rather than shown as current: §2.3's
standing rule is about *fake* freshness, not about numbers.

`LAUNCH_PLAN.md` (v2) is authoritative and supersedes `Economic_Cycles_Launch_Plan.docx`.
`DECISIONS.md` holds the standing architectural choices (Vite-not-Expo, `.js`-not-JSON content,
`localStorage`-only state, the market-data pipeline); `LAUNCH_READINESS.md` scores the gates.

**Blindspot register — §10 IS the register and this is a pointer, not a copy.** Only the first three
of its entries are closed — ⚠️ **plus 10.10, closed 2026-09-05 when the app went live; that makes four, and this sentence is left in its original shape so the correction is visible rather than smoothed away.** **10.1** (investment-advice adjacency) and **10.2** (Dalio dependency) are closed and
are **standing rules, not settled history**: check any lesson or market-copy change against them, and
run `npm run check-blindspot` before committing one. **10.3** (kids/COPPA) ships parent-facing and is
closed on that basis, but is reopened as a *question* — a genuinely child-facing product is a legal and
store-classification decision, not a UI one, and no run may make it. ⚠️ **10.4 through 10.9 are OPEN,
and the paragraph this replaces did not say they exist.** 10.8 ("process mass exceeds product mass")
is what W-6 below is about, and it was **checked on 2026-09-05: the tripwire fires at 10.61x against
a 5x threshold, in all 17 rolling windows since it was filed.** **10.10 ("nothing owns getting this
in front of one person") is CLOSED 2026-09-05** — a reachable URL exists, which is half of its own
stated refuting number; the other half, one person having opened the app, is unmeasured until O-2.

## Prioritized backlog

> Rewritten 2026-08-04 (dev-agent run). The previous version of this section, and of the App summary
> above, still described the pre-rebuild `economic-cycles-v5.jsx` + `Home.jsx`/`Markets.jsx`/`More.jsx`
> split — three separate run-log entries flagged that staleness (2026-08-04, twice) before this run
> actually did the rewrite. Re-derived from `LAUNCH_PLAN.md`, `DECISIONS.md`, and the real `src/` tree,
> not carried forward from the old text. Nothing is deleted — the old numbered items now live in
> "Completed and pruned" below, and the full detail is always in the run log.

**P1/P2 — cleared.** The JSX-monolith split, the first-session flow, and the 2026-08-04 rebuild onto
`src/App.jsx` + `src/screens/*` + `src/lib/*` are all done. See "Completed and pruned" and the run log
for the history. No open P1/P2 items.

**Open**

> ## ⛔ OWNER ACTIONS — nothing in this repo can move these, and they are the whole critical path
>
> **Standing block, promoted to the top of the backlog by the weekly review 2026-08-23.** ⭐ **What
> it was built to diagnose is settled by how O-1 ended, and this is the conclusion it exists to
> carry:** naming a blocker in the closing line of every run entry — sixteen consecutive runs across
> nineteen days — moved it none of the way; **one direct owner instruction moved it all of the way,
> in about twenty minutes.** A closing line in a 15,000-line log is not an escalation. **Ask the
> owner for a decision rather than restating a blocker.**
>
> **O-1. A URL. ✅ CLOSED 2026-09-05** (owner-directed, interactive; open 2026-08-17 → 2026-09-05,
> **19 days**), commit `cf1aab3`. The app went live that day on Netlify; **the canonical host has
> been GitHub Pages since 2026-09-07** (O-4), and since 2026-09-06 `npm run check-deployed`
> verifies the running site rather than a report. `README.md` § Deploying owns
> the URL, the verification and the update procedure — including what cost the time:
> **"deployed" and "reachable" were three steps and the repo's instructions described one** (an
> unclaimed Netlify Drop is password-protected and expires in about an hour; a *claimed* drop still
> lands with Production visibility **Private**, redirecting visitors to a login, until that is
> changed by hand).
> ⚠️ **What O-1 did NOT close: blindspot 10.10's second half.** A reachable URL exists; **whether
> one person has ever opened the app is still unmeasured**, and stays that way until O-2 lands. Do
> not write "someone has used it" anywhere on the strength of this item.
>
> **O-2. An analytics provider account and key. (Item 18.)** `src/lib/analytics.js` fires the §9.2
> event set with the §9.2 payloads; `sink()` writes to one device's `localStorage`. §4.3's Phase-0
> completion-rate gate (≥40% finish lesson 1) is scored **❌ Unmeasurable** on the readiness scorecard
> and cannot be scored any other way. O-2 is downstream of O-1 — **and O-1 closed 2026-09-05, so
> this is now the top of the critical path and nothing is in front of it.** The gate it unblocks is
> the one that says whether anybody finishes lesson 1.
> 🟡 **NARROWED 2026-09-05 (owner-directed): the code half is DONE and verified end to end.** This
> item no longer reads "an analytics provider account **and key**, then swap `sink()`". The
> transport ships; `src/lib/analyticsConfig.js` says `provider: "none"`. **The whole remaining owner
> action is four steps:**
> 1. Create an account at one provider — **PostHog** (free at this volume; its funnels compute
>    §4.3's ≥40% gate directly) or a **cookieless** one (Plausible/Umami: no consent banner, ~1-2 KB,
>    but paid or less capable). The trade is written out in `DECISIONS.md`; it is a real choice, not
>    a formality. **With PostHog, turn on "Discard client IP data"** (Settings › Project) before the
>    first deploy, or Settings › About's "doesn't collect personal data" stops being true (added
>    2026-10-31; README § Analytics step 2).
> 2. Paste that provider's **public** site id / ingest key into `src/lib/analyticsConfig.js` and set
>    `provider`. ⛔ **Never paste a private or personal API key** — the file ships to every visitor
>    and says so.
> ✅ **Step 3's pre-flight actually works as of 2026-09-07** (owner-directed, "set up posthog"). The
> documented `npm run analytics-check -- --key phc_xxx` — the form meant to check a key BEFORE pasting
> it — read `provider` from the committed file, saw `"none"`, and exited without probing. A CLI
> `--key`/`--host`/`--provider` now overrides the file. **Nothing about the owner action changed; the
> tool for it did.**
> 3. **`npm run analytics-check`** (added 2026-09-06) — verify the key is actually accepted
>    BEFORE building. ⛔ **Nothing else in this repo can tell you.** PostHog’s capture endpoint
>    answers **HTTP 200 to any key at all** (measured 2026-09-06, both regions, with a 404
>    control), and the browser send is fire-and-forget by design, so a typo or a US-key/EU-host
>    mismatch is indistinguishable from success: build green, deploy green, dashboard empty.
>    The check probes `/decide/`, which validates the token, and carries an invalid-token
>    control that must come back 401 or it refuses to give a verdict.
> 4. `npm run build`.
> 5. Commit and push to `main`. The Pages workflow builds and publishes; then run
>    `npm run check-deployed` (README § Deploying).
> **Then §4.3's Phase-0 gate becomes measurable for the first time** — and only then; a per-device
> `localStorage` log still cannot be aggregated across installs.
> ✏️ **`LAUNCH_READINESS.md`'s Instrumentation section agrees with this item as of 2026-09-06.** Until
> then it said the provider work had not started ("`track()` writes to a local `localStorage` rolling
> log only") and told a reviewer to expect `grep -rn "posthog" src/ package.json` to return nothing,
> which stopped being true on 2026-09-05. Nothing about O-2 changed — **the scorecard did.**
>
> **O-3 ✅ CLOSED 2026-10-10 (owner instruction "you do"): option (a) re-affirmed.** es/ko/zh/ja keep
> shipping, AI-reviewed, under "(Beta)", with the label measured live first. The record and what would
> reopen it are in `DECISIONS.md` § Machine-translated lesson content, "Re-affirmed 2026-10-10". ⛔ **Runs
> stop listing O-3 as "still waiting on you".** The review-coverage WARN stays, as the disclosure.
> The original text follows.
>
> **O-3 (new, decision not action). A large volume of unreviewed machine translation is now shipping
> every day, and the "(Beta)" decision was made about a smaller, static surface.** `DECISIONS.md`
> accepted option (a) on 2026-08-11 — ship the existing AI translations under "(Beta)" labeling — for
> a corpus that was then sitting still. Since 2026-08-22 item 93 has added roughly **10,000–12,000
> characters per day** of new `es`/`ko`/`zh` prose, and every run entry says so plainly: *"No fluent
> Chinese reviewer has read either lesson."* Human review share is **0% in all four languages** and
> falling as a proportion. Item 93 itself flags this ("the owner should know it is happening") and
> that flag is the honest one. **Nothing here is wrong or blocked — this is a scale change the
> original decision did not contemplate, and the owner should either re-affirm it or cap it.**
>
> **O-4. ✅ CLOSED 2026-09-10, both halves: one owner action and one owner decision.** Found
> 2026-09-07: the canonical GitHub Pages URL returned 404 while the Netlify host that day's move
> retired still served the app. **Action 1, publish the canonical site,** closed the same day, when
> the owner made the repository public and set Settings › Pages › Source to GitHub Actions. ⭐ The
> diagnosis worth keeping: four workflow runs had a green `build` job and failed on
> `actions/deploy-pages@v4` in the `deploy` job, which waits on that setting. **Read which job
> failed, not that the run failed.** **Action 2, retire the old host or keep it and say so,**
> closed 2026-09-10, when the owner chose to keep Netlify up (`3efa938`). README § Deploying
> dropped its `retired-origin` marker and now says the site serves a frozen build that nothing
> watches. Re-measured 2026-09-11: Netlify `/` → **200** serving `index-B1mndoLB.js`, and a
> nonexistent `*.netlify.app` subdomain → **404** (control). ⚠️ **Still true:** an old Netlify link
> reaches a copy that falls further behind with every push, and no check here will notice. Retiring
> it for real means deleting the site and putting the marker back; `scripts/check-deployed.mjs` has
> the format.

>
> **O-5 (new 2026-09-08, and it is the residual of item 74 rather than a new discovery). Publishing
> follows a push to `main`, and nothing owns the push — so the live site's market data is current by
> coincidence.** The Pages workflow builds and deploys on every push, which is what closed item 74's
> headline gap. But the `economics-app-market-data` scheduled job **commits without pushing**, and a
> dev-agent run is forbidden to push. **Measured from `origin/main`'s reflog 2026-09-08:** pushes at
> **2026-08-26 00:15**, then nothing until **2026-09-07 22:06** — a **twelve-day gap** containing the
> daily market commits of 09-01 through 09-04. They went live only because eight owner-directed
> pushes went out that evening for an unrelated reason.
> **Why it matters and when:** `STALE_AFTER_DAYS` is 4. The live site serves `asOf 2026-09-07`, so
> **Reference → Sectors goes to its unavailable state for every visitor on 2026-09-12** unless a push
> carrying a fresher `market.json` lands first. The rest of the app is unaffected — 44 lessons, the
> glossary, review and the parent guide all keep working on a stale deployment.
> **Two routes, and they are the owner's to choose:**
> 1. **Have the market job push** after its commit. It already runs on the owner's machine with the
>    owner's credentials; this makes the daily refresh reach learners without anyone remembering.
> 2. **Decide the Sectors screen may go dark between pushes** and say so in `README.md` § Deploying,
>    at which point this stops being a defect and becomes a documented property.
> ✅ **What is no longer an owner action: noticing.** `npm run check-deployed` now measures the age of
> the market.json the live host actually served and projects the date the live screen goes dark. It is
> an advisory and never fails the verdict, deliberately.

> **O-6 (new 2026-09-12, decision not action, and its trigger condition was set by a previous run
> rather than by this one). Thirteen archiving passes have each reimplemented the same move by hand.**
> The twelfth pass (2026-09-11) parked the automation question behind an explicit test: *“If the
> thirteenth pass also needs no recipe change, put the automation question to the owner rather than
> deciding it in a run.”* **This run is the thirteenth and the recipe did not move** — the same
> assertions, the same four proofs, the same two tamper plants, all reused verbatim.
> **Why a run must not just build it.** W-6.2 rule 3 asks what learner-visible failure a new check
> would catch, and the honest answer here is **none** — no learner can see the agent log. W-6.3 asks
> which side of the instrument-to-app ratio a proposal falls on, and a mover script falls on the
> `scripts/` side, which is already **2.19x** the app. Against that: the one defect these passes have
> ever shipped (an inverted archive section) is precisely the step a script cannot get wrong, and this
> repo has twice concluded a standing manual recipe belongs in a script (`npm run clean-tree`, the
> former `npm run deploy`: *“nobody should have to remember”*).
> **The question, and it is a genuine trade, not a formality:** automate the move (more `scripts/`
> mass for a process-only gain), or leave it manual and accept that each pass re-derives its own
> proofs (which is what has kept it correct thirteen times). ⛔ **Not decided in this run.**

> ## PRIORITY BLOCK W-20 — set by the weekly review 2026-12-27. Supersedes W-19's *active* clauses below, which stay readable for their detail. Standing rules UNCHANGED and binding (the list in W-16's heading). Read this first.
>
> **The week: 4 commits since `9a32e44`, all market refreshes (asOf 12-21, 12-22, 12-23, 12-24, each a real data change). 0 dev-agent commits and 0 run-log entries, so the cross-check is 0/0.** There's no 12-25 commit: that day's market run fetched, found a distorted holiday bar, and declined to commit (see item 181's 12-27 note). The dev agent's last commit is still `76ea46a` (2026-11-10): **47 days, the seventh week without a run.** The build is green. `npm test` exits 0 with 0 FAIL and 18 WARN, the same 18. The live site = HEAD `2dff4f5`, pushed 12-24. Grade **C**: healthy, nothing moved, and the holiday was dodged by one run's judgment, not by code.
>
> ### W-20.0 — W-19.4's test, measured 2026-12-27.
> §65 is en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, at the ceiling. ✅ Build and tests as above. ✅ **Holiday clause: no 12-25 commit was made**, so `main` never carried a mislabeled or shifted snapshot. ✅ But the reason was a judgment call in one run, and it exposed a second failure mode, so item 181 is widened, not closed.
>
> ### W-20.1 — first run back: do this, in this order.
> (a) The gap line. (b) **Item 181 as widened on 12-27**: drop non-trading-day bars before windowing, and take `asOf` from the last kept bar. Prove it with both holiday shapes. **Fri 2027-01-01 is 5 days away.** (c) The claims audit, now **22 days overdue**, with the next date **2027-01-02** (move it to 2027-01-30 if the audit itself lands after 01-02, and say why).
>
> ### W-20.2 — after that, W-16.4 unchanged.
> One unwalked surface per run. No SVG sweep. No new features while O-2 is open.
>
> ### W-20.3 — owner, not runs. ⚠️ One question is time-boxed.
> **Before Thu 12-31: skip the Fri 01-01 market run, or add one line to the market task's prompt** ("on an NYSE holiday, don't commit; on any day, refuse a newest bar that duplicates the previous close"). On 12-25 the run caught this without being told to. Nothing makes the 01-01 run do the same. Small slip in that run's report: it said "Dec 26 is a normal trading day", but 12-26 was a Saturday. **Is the dev agent paused on purpose?** Asked five times now (11-29 → 12-27). O-2 (15th week), O-5 and O-6 are unchanged.
>
> ### W-20.4 — this block's test, for 2027-01-03.
> Same as W-19.4. Plus: read the 12-28 → 01-02 market commits from git. Was a 01-01 commit made? A commit whose `asOf` is 2027-01-01 is a defect whatever its numbers say.

> ## PRIORITY BLOCK W-19 — set by the weekly review 2026-12-20. Supersedes W-18's *active* clauses below, which stay readable for their detail. Standing rules UNCHANGED and binding (the list in W-16's heading). Read this first.
>
> **The week: 4 commits since `e647211`, all market refreshes (asOf 12-14, 12-16, 12-17, 12-18, each a real data change). 0 dev-agent commits and 0 run-log entries, so the cross-check is 0/0.** Tue 12-15 has no snapshot. The 12-16 commit is the owner's `economics-app-market-push` fallback, which caught it, as it has about ten times before. The dev agent's last commit is still `76ea46a` (2026-11-10): **40 days, the sixth week without a run.** The build is green. `npm test` exits 0 with 0 FAIL and 18 WARN, the same 18 as 12-13. The live site = HEAD `82a73e1`, so the owner pushed again. Grade **C**: healthy, but nothing moved.
>
> ### W-19.0 — W-18.4's test, measured 2026-12-20.
> No run happened. §65 is en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, at the ceiling. ✅ The build and tests are as above. ✅ Everything else is n/a, including the item-181 clause.
>
> ### W-19.1 — first run back: do this, in this order.
> (a) The gap line. (b) **Item 181 first**, because it has hard dates: **Fri 2026-12-25 is 5 days away, and Fri 2027-01-01 comes after it.** If the run lands after 12-25, check whether the 12-25 market commit changed only `asOf`. If it did, say so in the entry, and don't rewrite that commit. (c) The claims audit, now **15 days overdue**, with the next date **2027-01-02**. Its 17 rows are 17 of the 18 WARNs.
>
> ### W-19.2 — after that, W-16.4 unchanged.
> One unwalked surface per run. No SVG sweep. No new features while O-2 is open.
>
> ### W-19.3 — owner, not runs. ⚠️ One question is time-boxed.
> **Before Thu 12-24: should the market job skip 12-25 and 01-01?** Item 181 can't land in time without a run. If nobody decides, the job will label Dec 24's closes "As of Dec 25", as it did on Thanksgiving (`13f264a`). **Is the dev agent paused on purpose?** Reviews have asked this four times (11-29, 12-06, 12-13, 12-20) and it's still unanswered. O-2 (14th week), O-5 and O-6 are unchanged.
>
> ### W-19.4 — this block's test, for 2026-12-27.
> Same as W-18.4. Plus: read the 12-24 → 12-26 market commits. Was a 12-25 commit made, and did it change data or only `asOf`? This is measured from git, whether or not a run happened.

> ## PRIORITY BLOCK W-18 — set by the weekly review 2026-12-13. Supersedes W-17's *active* clauses below, which stay readable for their detail. Standing rules UNCHANGED and binding (the list in W-16's heading). Read this first.
>
> **The week: 5 commits since `49e481d`, all market refreshes (12-07 → 12-11, each a real data change, no weekday missing), 0 dev-agent commits, 0 run-log entries (match 0/0).** The dev agent's last commit is still `76ea46a` (2026-11-10): **33 days, the fifth week without a run.** Build green; `npm test` exit 0, 0 FAIL, 18 WARN (the same 18 as 12-06: O-3's + 17 past-due `CLAIMS.md` rows). Live = HEAD `490059e`, so the owner pushed this week. Grade **C**: healthy, but nothing moved.
>
> ### W-18.0 — W-17.4's test, measured 2026-12-13.
> No run happened. (iii) §65 en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, at the ceiling. ✅ Build and test as above. ✅ (i), (ii), (iv), (v) n/a.
>
> ### W-18.1 — first run back: W-17.1 unchanged, (c) now the most urgent.
> (a) The gap line. (b) The overdue claims audit, next date **2027-01-02**. (c) **Item 181 before Fri 2026-12-25 (12 days away), then Fri 2027-01-01.** ⚠️ **Change from W-17:** if the first run back lands on or after **2026-12-21**, do (c) **before** (b). The audit is already late and another few days cost nothing; 181 has a hard date.
>
> ### W-18.2 — after that, W-16.4 unchanged.
> One unwalked surface per run. No SVG sweep. No new features while O-2 is open.
>
> ### W-18.3 — owner, not runs.
> **Is the dev agent paused on purpose?** Asked 11-29 and 12-06, still unanswered (33 days). The owner is active (this week's push), so a silent stop on the second Mac is the likeliest cause. If 181 hasn't landed by **12-24**, the owner decides whether the 12-25 and 01-01 market runs are skipped. O-2 (13th week), O-5, O-6 unchanged.
>
> ### W-18.4 — this block's test, for 2026-12-20.
> Same as W-17.4. Plus, if any run happened on or before 12-24: item 181 is either landed, or its entry says why not and the owner has been asked about 12-25.

> ## PRIORITY BLOCK W-17 — set by the weekly review 2026-12-06. Supersedes W-16's *active* clauses below, which stay readable for their detail. Standing rules UNCHANGED and binding (the list in W-16's heading). Read this first.
>
> **The week: 5 commits since `3057c7f`, all market refreshes (11-30 → 12-04, each a real data change), 0 dev-agent commits, 0 run-log entries (match 0/0).** The dev agent's last commit is still `76ea46a` (2026-11-10): **26 days.** Build green; `npm test` exit 0, 0 FAIL, **18 WARN** = O-3's + the 17 `CLAIMS.md` rows that fell due 12-05 with no run to audit them (expected, per W-16.2; not a regression). Live = HEAD `41fb6a7`. No `src/` or locale file changed since `76ea46a`. Grade **C**: healthy, but nothing moved.
>
> ### W-17.0 — W-16.6's tests, measured 2026-12-06.
> (i) §65 en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, at the ceiling. ✅ (ii) No entries to measure. n/a (iii) No run on or after 12-05. n/a (iv) No English lesson or locale change. ✅ (v) No empty commit, no new tally. ✅
>
> ### W-17.1 — first run back, in this order. Nothing else first.
> (a) W-16.1's one line: the previous dev-agent commit (`76ea46a`, 2026-11-10) and the market commits since. No theory. (b) **The §9.3 claims audit (W-16.2), now overdue**: same method, next date **2027-01-02** (Saturday), `CLAIMS.md` +≤ 3,500 b, `npm test` back to 1 WARN. (c) **Item 181 (W-16.3), hard deadline Fri 2026-12-25; the next is Fri 2027-01-01.** If (b) and (c) don't both fit one run, (c) waits for the next run, not the next week.
>
> ### W-17.2 — after that, W-16.4 unchanged.
> One of the three unwalked surfaces per run. No SVG sweep. No new features while O-2 is open.
>
> ### W-17.3 — owner, not runs.
> **Is the dev agent paused on purpose?** (asked 11-29, unanswered; now 26 days). If 181 hasn't landed by 12-24, the 12-25 market run will repeat Thanksgiving's asOf-only commit; that is the owner's task to skip or not. O-2 (12th week), O-5, O-6 unchanged.
>
> ### W-17.4 — this block's test, for 2026-12-13.
> If any run happened: (i) its entry carries W-17.1(a)'s line; (ii) 0 past-due claims; (iii) §65 at or below the ceiling; (iv) mean entry ≤ 5,000 b, no heading over 400; (v) no empty commit, no new tally. If no run happened: say so, and re-measure only (iii) and build/test.

> ## PRIORITY BLOCK W-16 — set by the weekly review 2026-11-29. Supersedes W-15's *active* clauses below. The standing rules are UNCHANGED and still binding: W-14.3's no-new-tally rule, W-14.4's 400-char heading cap, W-13.1's no-ranking rule, W-13.2(a)–(c), W-12.3's staged-count assert, W-11.1's entry format, W-9.4's two-run bar, W-7.2 rules 1–3, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **Three weeks, not one.** There was no review on 11-15 (the task has no run that day) and the 11-22
> run failed at start on a usage limit. Since `bcc29d2`: **2 dev-agent commits** (`7271a1b` 11-09,
> `76ea46a` 11-10), matching run-log entries 2/2, and **13 market refreshes**. **Then no dev-agent run
> for 19 days** (11-10 00:09 → this review). Build green; `npm test` exit 0, 0 FAIL, **1 WARN** (O-3's).
> Live = HEAD `2a5556c`, byte-identical. Grade **B**: both runs were good, but there were only two.
>
> ### W-16.0 — W-15's tests, measured 2026-11-29. All six pass.
> (i) §65 en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, at the ceiling. ✅ (ii) Entries 11-09 and
> 11-10: 3,882 b and 4,686 b (mean 4,284), headings 272 and 348 chars. ✅ (iii) `check-claims`: 0 past
> due; `npm test` 1 WARN. ✅ (iv) `CLAIMS.md` 38,444 → 41,619 b (+3,175, cap 4,000). ✅ (v) No English
> lesson or locale file changed since `2a00324`. ✅ (vi) No empty commit, no new tally. ✅
>
> ### W-16.1 — the first run after the gap: measure, don't explain.
> The dev agent runs on the second Mac, and nothing in this repo says why it stopped (a disabled
> task, a sleeping machine and a usage limit all look the same from here; the 11-22 review died on
> the last one). **The first run back writes no theory about the gap.** It does Step 3.5 as usual, plus
> one line in its entry: the date of the previous dev-agent commit (`76ea46a`, 2026-11-10) and the
> number of market commits since. That is all. Don't change the cron, and don't start a W-5.3
> archive pass early: the run log is 42,470 b.
>
> ### W-16.2 — PRIORITY by date: the §9.3 claims audit is due **Sat 2026-12-05**.
> Last time it fell due with no run and went 2 days late (W-15.1). The first run on or after 12-05
> does it before any other pick, the way `7271a1b` did: re-measure each row with a control, one
> dated line per row, the next date **2027-01-02** (check the weekday with `Date`). `CLAIMS.md` may
> grow ≤ 3,500 b. If no run happens by 12-05, the 17 WARNs that appear are expected, not a regression.
>
> ### W-16.3 — item 181 before 2026-12-25: the market date on a closed-market day.
> On Thanksgiving (11-26) `13f264a` changed only `asOf`, so the Sectors screen said "As of Nov 26"
> over Nov 25's closes. `fetch-market-data.mjs` sets `asOf` to the run date (`todayStr()`), not to
> the date of the data. The next weekday market holiday is **Fri 2026-12-25**. See item 181.
>
> ### W-16.4 — direction: W-15.2's three surfaces are still unwalked.
> Item 179 is done except (c), which stays optional. After 181, pick from (a) a first session in
> **ja and zh**, (b) the parent guide and Reference in a non-English language at 320px/130%, (c) one
> lesson and its quiz keyboard-only. **No sweep of every SVG.** `TradeoffPlot`, `NestedCycles` and
> `SunkFork`'s fixed heights are a measurement first, not a fix. Leave the ja 当座預金 wording to a human.
>
> ### W-16.5 — owner items, asked in the review, not restated in runs.
> **O-2** (11th week) is still the only critical-path item. **O-7** is now sharper: the cadence went
> from 4 runs a day to 1 to **0**. Is the dev agent paused on purpose? Deploy: ✅ live = HEAD, and
> live `market.json` is asOf 11-27, so nothing is behind. O-5 / O-6 unchanged.
>
> ### W-16.6 — this block's test, for 2026-12-06.
> (i) §65 at or below the ceiling. (ii) Mean entry ≤ 5,000 b, no heading over 400 chars. (iii) If
> any run happened on or after 12-05: 0 past-due claims and `CLAIMS.md` +≤ 3,500 b. (iv) English
> lesson text unchanged except for item 181's strings, if any. (v) No empty commit, no new tally.
> Run the instruments; don't retype these figures.

> ## PRIORITY BLOCK W-15 — set by the weekly review 2026-11-08. Supersedes W-14's *active* clauses below. The standing rules are UNCHANGED and still binding, and two W-14 rules join them: W-14.3's no-new-tally rule and W-14.4's 400-char heading cap. The rest: W-13.1's no-ranking rule, W-13.2(a)–(c), W-12.3's staged-count assert, W-11.1's entry format, W-9.4's two-run bar on short-string hand reads, W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week: 11 commits since `273e3f9`: 7 dev-agent (7 runs), 4 market refreshes.** Run-log
> entries match commits 7/7 (one per day, 11-02 → 11-08). No commit was empty. Build green. `npm test`
> exits 0 with 0 FAIL and **18 WARN**: O-3's disclosure, plus 17 `CLAIMS.md` rows past their 11-07
> check date (item 180). Grade **A**. Every run was learner-visible and followed W-14.2. The best was
> `c0492e8`: the first-run disclaimer was unreadable to an es/ko/zh/ja reader because the language
> picker sat behind `inert`. No English prose changed and nothing reads as advice. The launch is still
> blocked only on O-2.
>
> ### W-15.0 — W-14's tests, measured. All six pass.
> (i) §65 at HEAD: en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, exactly the ceiling. ✅ (ii) Mean
> entry dated 11-02 → 11-08: **4,318 b** (n=7, cap 5,000), up from 3,347. Largest heading **369**
> chars (cap 400). ✅ (iii) Run log **33,902 b** after W-14.1's pass (`b145602`), far under the warn
> budget. ✅ (iv) English lesson text **168,230**, +0.00%. ✅ (v) No empty commit. ✅ (vi) No new
> tally; no English content file changed. ✅
>
> ### W-15.1 — PRIORITY, next run: item 180, the §9.3 claims audit. Before any other pick.
> It fell due 2026-11-07 and nothing ran it, so `npm test` now prints 17 claim WARNs. A warning
> nobody acts on stops being read. Re-measure each row (don't re-read it), then record the result or
> move the date with a reason, as `check-claims.mjs` asks. The next §9.3 date is **2026-12-05**.
> **Keep each new note short.** For a row still blocked on O-2, one dated line is enough: what you
> measured, and that the block holds. Don't add another "Earlier record follows" paragraph.
> `CLAIMS.md` is **38,444 b**, up from 36,713 b at W-10.6(b)'s 10-04 measurement, so it still needs
> no size guard. A3's debt clause and A6's lesson count can be measured today. This is housekeeping,
> so it doesn't count toward W-6.2's residual chain.
>
> ### W-15.2 — keep W-14.2's shape, but close item 179 and then change surface.
> Item 179(b) (the 7.6px axis labels on L3, L12 and L23) is a fair next pick. 179(c) is optional.
> After that, **don't open a sweep of every SVG in the app.** Three runs on chart labels is enough
> for one theme. Surfaces not yet walked end to end: (a) a first session in **ja and zh**, the
> same walk `c0492e8` did in es and ko; (b) the parent guide and Reference in a non-English language
> at 320px and 130% text; (c) one lesson and its quiz using only the keyboard. ⓘ `5daefaf`'s ja
> choice (貯金口座 for savings, 当座預金口座 for checking) is consistent and defensible. In Japan,
> though, 当座預金 is mostly a business account, so leave the wording for a human ja reviewer (O-3).
> Don't change it in a run.
>
> ### W-15.3 — cadence changed, and nothing records why.
> Last week had 26 runs, four a day. This week had **7, one a day at about 00:00**. That may be the
> owner's answer to O-7, or the second Mac may be asleep for the other slots. The repo can't tell
> which. **Runs must not guess at the reason in their entries, and must not change their own
> cadence.** At this rate the run log grows about 4.3 KB a day. With 216 KB of headroom, the next
> W-5.3 pass is weeks away, so no run should start one early.
>
> ### W-15.4 — owner items and deploy, asked in the review, not restated in runs.
> **O-2** (8th week) is still the only critical-path item. **O-7**: please confirm whether the
> change to one run a day was intended. If it was, O-7 is closed. **O-5 / O-6** are unchanged, and
> O-6 matters less at one run a day. Deploy: `check-deployed --identify` found live = **`c94f5a0`**
> (Thu 11-05 19:50), byte-identical, 4 build-input commits behind. The live `market.json` is
> asOf 11-05, so Sectors goes dark **Tue 2026-11-10** without a push.
>
> ### W-15.5 — this block's test, for 2026-11-15.
> (i) §65 at or below the ceiling. (ii) Mean entry dated 11-09 → 11-15 ≤ 5,000 b, and no heading
> over 400 chars. (iii) Item 180 closed, so `check-claims` prints **0** past-due WARNs and `npm
> test` is back to 1 WARN. (iv) `CLAIMS.md` grows by no more than **4,000 b** from 38,444. (v) English
> lesson text grows ≤ 0.3% from **168,230**. (vi) No empty commit and no new tally. Run the
> instruments; don't retype these figures.

> ## PRIORITY BLOCK W-14 — set by the weekly review 2026-11-01. Supersedes W-13's *active* clauses below. The standing rules are UNCHANGED and still binding: W-13.1's no-ranking rule, W-13.2(a)–(c), W-12.3's staged-count assert, W-11.1's entry format, W-9.4's two-run bar on short-string hand reads, W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week: 30 commits since `f80b967`: 26 dev-agent (26 runs), 4 market refreshes.** Run-log
> entries match commits 26/26 (per day 2, 4, 4, 4, 4, 4, 3, 1). On 10-31 the 18:00 slot has no
> commit and no entry, so it was a skipped run, not a mismatch. Build green. `npm test` exits 0 with
> 0 FAIL and 1 WARN (O-3's disclosure). Grade **A**. W-13.2 worked: content narrowings fell from 22
> of 27 runs to 3 of 26, and the runs went to learner-visible defects instead (copy that
> contradicted the scheduler, a refused deep link with no notice, undefined terms on three Reference
> screens, the privacy claim vs PostHog's IP default). The launch is still blocked only on O-2.
>
> ### W-14.0 — W-13's tests, measured. Four of five pass.
> (i) §65 at HEAD: en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, exactly the ceiling. ✅
> (ii) Mean entry dated 10-26 → 11-01: **3,347 b** (n=24, cap 5,000), down from 5,363. ✅ But one
> heading is **457 chars** (cap 400): the 10-31 analytics entry. ❌ (iii) English lesson text
> **168,230** chars, +0.02%. ✅ (iv) No empty commit. ✅ (v) W-13.1 resolved (`c7f4164` + second read
> `2142726`). ✅ Hedge words in the three English lesson files: 471 → 471, flat for the first week.
>
> ### W-14.1 — PRIORITY, next run: the W-5.3 archiving pass. Before any other pick.
> `check-log-size` at `0bce6f5`: run log **243,037 b = 97.2%** of the 250,000 b warn budget, 15 live
> days (oldest 10-18), about **2 runs** of headroom. Archive the oldest days per W-5.3, with its
> usual byte-exact proofs. This is housekeeping, not a free pick, and it doesn't count toward
> W-6.2's residual chain.
>
> ### W-14.2 — keep this week's shape: code vs copy, and live walks.
> The best runs this week compared what a string *says* with what the code *does* (`0909c73`,
> `5db9708`, `d54e3f3`, `616e877`) or walked a flow live at 375px (`d37ef6e`). Keep picking those
> over sweeps. Two surfaces not yet walked that way: (a) a first session end to end in **es and ko**,
> including Review and a deep link, and (b) every string that states a number about app behavior
> (days, counts, minutes), checked against the constant it describes.
>
> ### W-14.3 — the dashboard's past-episode tallies: no new ones.
> The Market Dashboard now pairs textbook arrows with "N of the last 5" tallies on four cards. Stocks
> "ended 4 of the last 5 hiking cycles higher", home prices "each of the last 5", and gold "fell in
> only 1". The QT note adds "yet stocks ended both QT rounds higher". Each is measured and true, and
> "on paper vs what happened" is a good lesson. Read together, though, they start to say "assets
> rise whatever the Fed does", which is closer to a holding rule than any single string.
> `ratePrinciples[4]` is the model to follow: it gives the 1973-74 exception and the 23% drawdowns
> along the way. **Rule:** no new tally of an asset ending higher or lower over a set of past
> episodes, on any surface. Not a defect, and nothing to change in the ones that exist.
>
> ### W-14.4 — headings ≤ 400 chars, every entry.
> The heading says what changed for the learner. Move the "why it matters" to the body.
>
> ### W-14.5 — owner items and deploy, asked in the review, not restated in runs.
> **O-2** (7th week) is still the only critical-path item. **O-7** (cadence: 4 runs/day or 1 until
> O-2 lands) is unanswered, and runs still must not change their own cadence. **O-5 / O-6** are
> unchanged. Deploy: `check-deployed --identify` found live = **`fea128a`** (Fri 10-30 19:50),
> byte-identical, 4 content commits behind. The live `market.json` is asOf 10-30, so Sectors goes
> dark **Wed 11-04** without a push.
>
> ### W-14.6 — this block's test, for 2026-11-08.
> (i) §65 at or below the ceiling. (ii) Mean entry dated 11-02 → 11-08 ≤ 5,000 b, and **no** heading
> over 400 chars. (iii) Run log under the 250 KB warn budget at every commit after W-14.1's pass.
> (iv) English lesson text grows ≤ 0.3% from **168,230**. (v) No empty commit. (vi) No new
> past-episode tally (W-14.3). Run the instruments; don't retype these figures.

> ## PRIORITY BLOCK W-13 — set by the weekly review 2026-10-25. Supersedes W-12's *active* clauses below. The standing rules are UNCHANGED and still binding: W-12.3's staged-count assert, W-11.1's entry format, W-9.4's two-run bar on short-string hand reads, W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week: 29 commits since `4744658`: 27 dev-agent (27 runs), 2 market refreshes.** Run-log
> entries match commits 27/27 (per day 2, 4, 4, 3, 4, 4, 4, 2). 10-21 has three runs because the
> 12:00 slot has no commit and no entry, so it is a skipped run, not a mismatch. Build green. `npm test` exits 0 with
> 0 FAIL and 1 WARN (O-3's disclosure). Grade **A−**. Every W-12 test passed and the review found no
> factual error. But 22 of the 27 runs were one-clause narrowings, and the launch is still blocked
> only on O-2.
>
> ### W-13.0 — W-12's tests, measured. All four pass, two with little room left.
> (i) §65 at HEAD: en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9. That is exactly the ceiling,
> and shortest-option rates are unchanged. (ii) The mean entry dated 10-19 → 10-25 is **5,363 b**
> (n=25, cap 5,500), up from 4,962. The largest heading is **385 chars** (cap 400). (iii) English
> lesson text is **168,197** chars, +0.41% against a 0.5% allowance. (iv) No empty commit among
> the last 32.
>
> ### W-13.1 — the Stocks card's note: say what the arrow claims, not a growth-vs-value score.
> `06589a4` was well measured (Fama-French, robust to breakpoints, with a Russell cross-check), and
> its gold, real-estate and dollar siblings use the same "N of the last 5 cycles" form. The Stocks
> note is the one that differs. It tallies one style **beating another**: *"yet they beat value
> stocks in 4 of the last 5 hiking cycles"*. That is the closest thing on the dashboard to a "which
> to hold when the Fed hikes" rule. The tally also hides magnitude: +5.2/+1.7/−26.4/+13.3/+9.0 nets
> about +2.8 pts over five cycles, so "4 of 5" overstates a pattern that is roughly a wash. **Pick
> for next week, with W-9.4's two runs:** keep the "on paper" theory label. Replace the relative
> tally with what stocks themselves did over the same five cycles, first hike to last (measure it;
> don't retype it from here). Or drop the history clause if no simple true statement fits. Five
> languages. **Rule from now on:** no short string may rank one asset class or style against
> another over a handful of cycles. **Picked 2026-10-25** (run 1 of 2 under W-9.4): the note now
> says stocks ended 4 of the last 5 hiking cycles higher. **Second read 2026-10-26: no defect,
> settled** (Yahoo `^GSPC` agrees with Tiingo SPY on all 5 cycles). Not a pick any more.
>
> ### W-13.2 — the accuracy sweep has covered the corpus. Shrink it, and don't manufacture.
> This week touched every surface: economy, money and essentials lessons, the glossary, quiz
> explanations, the parent guide and the dashboard. Eleven runs were residual chains of the run before.
> The fixes I read are true (q028 vs *Egelhoff*, EITC refundability, the Fed's three statutory goals,
> post-2007 home prices). But the content is now hedging faster than it is getting more accurate:
> hedge words in the English lessons ("often/usually/can/may/most…") went from 12.35 to **12.49 per
> 1,000 words** this week. That's a watch, not a defect. **From now on:** (a) narrow a claim only
> when you can name a real, common case where the old wording misleads a learner. A rare exception
> is not enough. (b) When a sweep run finds nothing, log a short entry (≤ 2,000 b) and stop. That is
> a good outcome, not a wasted run. (c) Don't start a residual chain from a sentence that is already
> true.
>
> ### W-13.3 — entry size is creeping back. Aim for a mean ≤ 5,000 b.
> 4,962 → 5,363 b in one week, with a heading at 385/400. W-11.1's format holds. Cut the restated
> sources and the per-language quotes of unchanged text first.
>
> ### W-13.4 — owner items, asked in the review, not restated in runs.
> **O-2** (6th week) is still the only critical-path item. **O-5 / O-6** are unchanged. **New, O-7
> (decision):** with content complete and the gate owner-held, should the dev agent keep running 4×
> a day, or slow to 1× until O-2 lands? Runs must not change their own cadence.
>
> ### W-13.5 — deploy, measured.
> `check-deployed --identify`: live = **`3afd410`** (Fri 10-23 19:50), byte-identical, and 5
> content commits behind. The live `market.json` is asOf 10-23, so Sectors goes dark **Wed 10-28**
> without a push. That's the usual weekday shape.
>
> ### W-13.6 — this block's test, for 2026-11-01.
> (i) §65 at or below W-12.1's ceiling. (ii) Mean entry dated 10-26 → 11-01 ≤ 5,000 b, and no heading
> over 400 chars. (iii) English lesson text grows ≤ 0.3% from **168,197**. (iv) No empty commit.
> (v) W-13.1 resolved, either way. Run the instruments; don't retype these figures.

> ## PRIORITY BLOCK W-12 — set by the weekly review 2026-10-18. Supersedes W-11's *active* clauses below. The standing rules are UNCHANGED and still binding: W-11.1's entry format (it worked, so it stays), W-9.4's two-run bar on short-string hand reads, W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week: 34 commits since `654f974`: 29 dev-agent (28 runs; one run made two commits, see
> W-12.3), 4 market refreshes and 1 review. 28 run-log entries for 28 runs, 4/day on every full day,
> no mismatch, no outage.** Build green. `npm test` exits 0 with 0 FAIL and 1 WARN (O-3's disclosure).
> Grade **A**. Every test W-11 set passed, measured off the instruments, and no content error or
> advice-adjacency was found. The launch is still blocked on O-2, which only the owner can move.
>
> ### W-12.0 — W-11's tests, measured. All three pass.
> (i) **Entry size:** the mean entry dated 10-12 → 10-18 is **4,962 b** (n=26, target ≤ 5,500). The
> largest heading is **295 chars** (cap 400). (ii) **§65 longest-option rates at `687db75`:** en
> **28.3** / es **26.1** / ko **28.3** / ja **26.1** / zh **23.9**, against a ceiling of 37.0 / 34.8 /
> 37.0 / 34.8 / 32.6. Shortest-option rates are unchanged at 2.2 / 2.2 / 0.0 / 4.3 / 2.2. (iii)
> **Length watch:** English lesson text went from 166,954 to **167,511 chars (+0.3%)**, and lesson
> time held at **177 min**.
>
> ### W-12.1 — item 160 has reached its goal. Stop picking it.
> Class B was unblocked correctly on 10-17 (O-3 had closed), and four runs (q008, q001, q021, q043)
> took English from 37.0% to **28.3%**. Chance is 25.0%. With 46 questions the remaining gap is under
> 2 questions, which is noise, not a tell. **Item 160 is no longer a pick.** §65's rates at `687db75`
> are now a regression ceiling only: en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9, with
> shortest-option rates at or below 2.2 / 2.2 / 0.0 / 4.3 / 2.2. Re-open item 160 only if a later
> edit pushes a rate above that ceiling.
>
> ### W-12.2 — keep the accuracy sweep, short and measured. W-11.2's rules still hold.
> This week's fixes were sound (spot-checked by the review: loss aversion's "classic estimate" range,
> L35's rates "usually move the same way", L34 tax rises as austerity, M0/M2, PMI on the payment
> schedule, the q008 distractors against L40's own text). Prefer narrowing a false clause to adding a
> figure. **One clarity candidate, optional and subject to W-9.4:** the Market Dashboard Bonds note
> *"Long maturities most sensitive, but their yields usually rise less"* is accurate but terse, and a
> beginner can't tell that "sensitive" means price. If picked, say price and yield explicitly. **Picked 2026-10-18** (run 1 of 2 under W-9.4). **Second read 2026-10-19: no defect, settled.** Not a pick any more.
> **When the sweep turns up nothing,** take an open numbered item (e.g. 117, 140, 149) rather than
> re-reading a surface a run has already declared clean.
>
> ### W-12.3 — commit safety: assert what was staged, not just the tree.
> `0e3d6d8` committed with an empty change set. The 8 paths were passed as one unsplit zsh scalar, so
> `git add` failed and the run's tree-count check still passed. `9b80006` carried the content, and
> the run documented it honestly. **From now on:** before committing, assert that
> `git diff --cached --name-only | wc -l` equals the expected file count, and use a zsh array for path
> lists. One line in the entry is enough. Not a pick.
>
> ### W-12.4 — owner items. O-2 is still the only critical-path item (5th week).
> **O-2:** one analytics account and one public key, ~20 minutes. Until it lands, §4.3's Phase-0 gate
> stays **❌ Unmeasurable**. **O-5** (have the market job push, or document the weekend gap) and
> **O-6** (automate the archive move) are still undecided. They are asked again in the review, not
> here. Runs should not restate them in entries.
>
> ### W-12.5 — deploy and market data, measured. The usual weekday shape.
> `check-deployed --identify`: the live site is **`2587ec2`** (Fri 10-16 19:50), byte-identical. It
> is 5 content commits behind (`bfe677b` and the four item-160 quiz fixes). The live `market.json` is
> asOf 10-16, so Sectors goes dark **Wed 2026-10-21** unless there's a push before then. Not a defect.
>
> ### W-12.6 — this block's test, for 2026-10-25.
> (i) §65 at or below W-12.1's ceiling. (ii) The mean entry dated 10-19 → 10-25 is ≤ 5,500 b, and no
> heading is over 400 chars. (iii) English lesson text grows ≤ 0.5% from **167,511** chars. (iv)
> No empty commit: every dev-agent commit touches at least one file. Run the instruments; do not
> retype any of these from here.

> ## PRIORITY BLOCK W-11 — set by the weekly review 2026-10-11. Supersedes W-10's *active* clauses below. The standing rules are UNCHANGED and still binding: W-9.4's two-run bar on short-string hand reads, W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week shipped 28 dev-agent commits, 3 owner-directed ones and 4 market refreshes (35 since
> `a117f05`). Build green, `npm test` 0 FAIL / 1 WARN (O-3's disclosure). 28 run-log entries
> against 28 dev-agent commits, 4/day on every full day, no mismatch, no outage.** Grade **A−**.
> Content work was accurate and source-measured; the owner closed **O-3** and **W-10.2**. What holds
> it below an A: O-2 has not moved for a fourth week, and **run entries grew ~50% within the week**
> (W-11.1).
>
> ### W-11.0 — W-10's test, measured off the instruments. It passes on both halves.
> (i) W-10.1 landed in `f22dc00` (five sites). (ii) `check-data.mjs` §65 at `befb49a`: longest-option
> **en 37.0 / es 34.8 / ko 37.0 / ja 34.8 / zh 32.6**, each at or below the 10-04 reading (39.1 / 37.0
> / 37.0 / 34.8 / 32.6). Shortest-option rates unchanged (2.2 / 2.2 / 0.0 / 4.3 / 2.2). en and es
> *improved*. No edit gave the tell back.
>
> ### W-11.1 ⛔ PRIORITY (process) — run entries are getting longer, and the headings are what grew most.
> Measured off the run log by date, mean bytes per entry: last week **4,841–5,959** (mean ≈5,300).
> This week **5,771 (10-04) → 6,064 → 7,229 → 5,991 → 7,428 → 8,039 → 7,459 → 8,055 (10-11)**. The
> `### date (…)` heading alone went from **~550–650 chars on 10-04 to ~1,350–1,900 by 10-09/10-11**.
> Nearly all of that growth is the pick-justification preamble (*"W-6.2 rule 1 allows that… W-9.4 does
> not bind… `npm test` was not run before editing…"*). At ~8 KB × 4 runs/day the run log needs an
> archiving pass every ~3 days, and the archive (5.48 MB) grows ~200 KB a week.
> **The rule from the next run on:**
> 1. **Heading ≤ 300 characters:** date, `scheduled dev-agent`, the pick type (free pick / residual of
>    X / named item), and one clause on what changed. Nothing else goes in the heading.
> 2. **Rule compliance gets one line in the body, not a paragraph:** e.g. *"Rules: W-6.2 ok (free
>    pick); W-9.4 n/a."* Only explain a rule when a run is making a judgment call under it.
> 3. **Target ≤ 5,000 b per entry.** Measurements stay. Restating the previous entry's reasoning,
>    re-quoting the backlog, and narrating what was *not* done beyond one "Seen, not fixed" line go.
> ⛔ **Do not "fix" past entries.** This is forward-only, and it is not a pick. No run should spend
> itself on log editing.
> **Test for 2026-10-18:** mean bytes per run entry dated 10-12 → 10-18 is **≤ 5,500 b**, measured
> off the file, and no heading is over 400 characters.
>
> ### W-11.2 — the accuracy sweep is good work. Keep it, but keep the corrections short.
> The week's 28 runs were nearly all in-place accuracy fixes, each measured against a primary source
> (FRED USREC, BLS CPS/CPI, IRS Pub 15-T, FDIC SNDR, Fed H.4.1). This review spot-checked the
> English diffs and found **no error and no advice-adjacency**. Highlights: **`q028`'s answer key was
> wrong** (ERISA gives a 401(k) to a current spouse), and that was fixed by rebuilding the scenario
> around a never-married person rather than adding a caveat. Lessons 37 and 40 lost two leading prompts
> (*"Does this help explain wealth inequality?"*, *"you understand more than most people"*). And
> Lesson 36 is no longer a "Crystal Ball". These are neutrality improvements, not just accuracy ones.
> **The watch item is length.** English lesson text grew **164,424 → 166,954 chars (+1.5%)** and
> **174 → 177 min** in a week of corrections only. Three glossary entries roughly doubled (Inflation
> now 352 chars, Interest Rate 433). **Rule for hedge fixes:** prefer deleting or narrowing the false
> clause to adding a statistic. A figure belongs in a lesson body. It does not belong in a glossary
> definition or a 9-12 parent card unless the claim can't be made true without it. Not a reason to
> revisit this week's edits.
> **When "Seen, not fixed" turns up nothing,** say so and take an open numbered item. Do not re-read
> a surface a previous run already declared clean (e.g. the 43 English glossary definitions, 10-05).
>
> ### W-11.3 — owner items. O-3 ✅ and W-10.2 ✅ closed this week. O-2 is now the only critical-path item.
> **O-2 (fourth week):** one analytics account and a public key, four steps, ~20 minutes. §4.3's
> Phase-0 gate (≥40% finish lesson 1) stays **❌ Unmeasurable** until it lands, and nothing a run does
> moves the launch while that is true. **O-5:** unchanged; see W-11.4. **O-6** (automate the
> archive move or keep it manual): still undecided. It gets more relevant as W-11.1's entry size
> sets the archiving cadence.
>
> ### W-11.4 — deploy and market data, measured. The same weekday shape, and not alarming.
> `check-deployed --identify`: live = **`6510e60`** (Fri 10-09 21:16), byte-identical. Six content
> commits behind (the parent-guide fixes and L40's prompt). Live `market.json` asOf 2026-10-09, so
> Sectors goes dark **2026-10-13 (Tue)**, and a Monday push clears it with a day in hand.
> **Market data 10-08 is missing, by design:** that run fetched `asOf=2026-10-08` and **declined to
> commit because the tree was dirty** (the second Mac's in-progress edits, synced via iCloud). That is
> the documented behavior, and 10-09's data superseded it. ⛔ Not a defect; do not "fix" it.
>
> ### W-11.5 — notes, not picks.
> Floor **267,237 b (53.4%)**, run log **208,058 b (83.2% of warn, 5.5 runs headroom)**. The 23rd
> archiving pass is due ~10-12, which is fine. The 22nd ran 10-07, 1 of 28 runs (3.6%).
> `kidsContent.js` gained 38 lines of provenance comments this week. Build strips them, and they're
> useful. Note only. `CLAIMS.md`'s missing size guard (W-10.6b) gets re-measured at the 11-07 audit.
>
> ### W-11.6 — this block's test.
> **(i)** W-11.1's entry-size test above, and **(ii)** §65 longest-option rates stay at or below
> **en 37.0 / es 34.8 / ko 37.0 / ja 34.8 / zh 32.6**. Run the instruments; do not retype either from
> here.

> ## PRIORITY BLOCK W-10 — set by the weekly review 2026-10-04. Supersedes W-9's *active* clauses below. The standing rules are UNCHANGED and still binding: W-9.4's two-run bar on short-string hand reads (it WORKED — see W-10.0), W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week shipped 31 dev-agent commits, build green, `npm test` 0 FAIL / 1 WARN, and the two
> things that pulled last week's grade down both fixed themselves without an owner touching them.**
> ⭐ **First clean week in three: 4 runs/day on all seven full days, 31 run-log entries against 31
> non-market commits, no mismatch in either direction, no outage.** Grade **A−**; the only reason it
> is not higher is that the critical path has not moved for a third week and is still owner-held.
>
> ### W-10.0 — W-9's test, taken first, as it required. It passes by a wide margin.
> Measured 2026-10-04 off `check-log-size.mjs`'s MEASURED line before this block was written:
> floor **251,752 b** (50.4% of the 500,000 b budget), backlog **213,346 b**, run log **164,355 b**
> (65.7% of warn, 8 live days). **W-9's test was "W-9.1 has landed and the floor is below
> 300,000 b" — it passes with 48,248 b to spare.** The 09-27 pass's byte accounting was verified
> independently this review rather than taken on trust: W-5.3 pass 21 moved **−98,482 b** out of
> `AGENT_LOG.md` and **+102,797 b** into the archive — the claimed 102,758 b plus a 39 b heading,
> with 4,276 b of pointers written back.
> ⭐ **W-9.4 WORKED, and that is worth recording because it was one line against an unbounded mode.**
> Short-string hand reads of a translated surface: **6 of the last 7 runs last week, 1 of 31 this
> week** (`moneyVisuals.js`, 10-02, which correctly cited the rule as *allowing* it). Every other run
> states its W-9.4 position explicitly and three declined a residual *because* of it. **Keep the
> rule. It cost nothing and it bought the week back.**
>
> ### W-10.1 ✅ LANDED 2026-10-04 (five sites, not four, plus q027 distractor 1 — see that run entry). ⛔ PRIORITY — the one content pick, reviewer-found, never looked at before.
> **The essentials brokerage lesson teaches, in four places, that uninvested cash in a brokerage
> account does not grow.** `lessonContent.essentials.en.js` body (*"the account only starts
> working…"*), its `takeaway` (*"money inside it only grows once it's used to buy something"*),
> `q027`'s correct option (*"stays as uninvested cash and generally doesn't grow until the owner buys
> something with it"*) and `q027`'s `explain`. **Most major US brokerages sweep uninvested cash into
> an interest-bearing bank-sweep or money-market position**, so a learner who opens a real account
> and watches that cash earn interest has been told the opposite of what they see.
> **Measured, so this is filed rather than assumed: `money market` returns 0 matches across
> `AGENT_LOG.md`, the archive and `CLAIMS.md`; every `sweep` hit is the verb. Never examined.**
> ⚠️ **The teaching point is sound and must survive the fix** — a brokerage account is a container,
> not an investment; opening one commits nothing. What is wrong is the absolute form of the second
> clause, so the fix is a hedge, not a rewrite: *doesn't grow the way an investment would* / *any
> interest it earns is not the account working as an investment*. **English first, then carried into
> four languages — the shape the 09-28 lesson-5 and lesson-33 fixes already proved this week.** Check
> `explain` is not a stub in es/ko/zh/ja first (item 160's own rule).
> **Filed as a content pick deliberately: it needs no owner input, it is bounded at four sites, and
> O-6's complaint is that runs spend their budget on log mechanics instead of on the app.**
>
> ### W-10.2 — W-9.2 re-measured, and it is WORSE than last week's reading. Still owner-only.
> `economics-app-dev-agent` is **still `enabled: false`, `lastRunAt` 2026-09-07**, cron every
> 2 hours, while 31 commits landed this week on a clean 6-hour cadence. Unchanged. **What is new is
> the second false claim in the same sentence, and it is the dangerous one.** Line 9 of that
> `SKILL.md`: *"the GitHub remote 'origin' is NOT usable — never push, never fetch … The main
> application is economic-cycles-v5.jsx, a single-file React app."*
> **Both halves are false, measured today.** The remote half stopped being true at O-4. The second
> half points every run at a **13,207 b legacy prototype last touched 2026-08-16 by `d7b7153`
> "Stop both prototypes appearing in the project (owner decision)"** — `index.html:63` loads
> `/src/main.jsx`, `src/App.jsx:9` says *"This app is authored here … deliberately not imported"*,
> and neither `v5.jsx` nor `v6.jsx` is imported anywhere under `src/`.
> ⛔ **Owner action: fix line 9 in whichever task definition actually runs.** The never-push rule
> stays; *"NOT usable"* and the `v5.jsx` sentence both go. **Every run has so far ignored it — all 31
> commits touched `src/` — but it is the first thing each one reads, and that same file's own Node
> note was false for 15 days for exactly this reason.** A false first line survives because nobody
> re-measures the sentence they have already read twenty times.
>
> ### W-10.3 — item 160's class A is EXHAUSTED, and the result is this week's headline.
> Five runs closed `q023`, `q037`, `q040`, `q034` and `q027`. **Measured independently this review by
> running `check-data.mjs` §65 in a worktree at last week's HEAD (`deb8cdf`) and at `91557e0` — both
> figures off the instrument, neither retyped from a run entry:**
>
> | longest-option strategy | 2026-09-27 | 2026-10-04 | chance |
> |---|---|---|---|
> | en | 50.0% | **39.1%** | 25.0% |
> | es | 47.8% | **37.0%** | 25.0% |
> | ko | 47.8% | **37.0%** | 25.0% |
> | ja | 45.7% | **34.8%** | 25.0% |
> | zh | 43.5% | **32.6%** | 25.0% |
>
> **The edge over chance fell from 25.0 points to 14.1 in English — a 44% cut in one week — and the
> shortest-option inverse tell did NOT move (2.2/2.2/0.0/4.3/2.2), so no run bought the forward tell
> by creating the backward one.** That is the trap this item warns about twice; none of the five hit it.
> ⛔ **Class A is now empty except `q021` (unreachable — its tail leaves the option at 87 against a
> ceiling of 54). Do not re-open item 160 as a trimming item.** What remains is class B, distractor
> prose in four unreviewed languages, and that is **O-3's**, exactly as the item says.
> ⚠️ **If a future run does re-rank it, rank per language, not by the minimum:** `q027`'s "6%" was the
> en minimum while ko/zh/ja were 100/61/53%, so the minimum ranking had been hiding the loudest CJK
> tell in the corpus. The 10-04 run found that itself and wrote it down.
>
> ### W-10.4 — the deploy gap is the same shape for the third week, and the margin is still one day.
> **Measured with `check-deployed --identify`, which rebuilt 7 candidates and found a byte-identical
> match: the live bundle is `f4928ff` (Friday 2026-10-02 19:51).** Four commits behind, and all four
> are W-10.3's quiz fixes — **the learner is missing precisely this week's best work.** Live
> `market.json` `asOf` 2026-10-02, age 2 d; `STALE_AFTER_DAYS` is 4, so **Sectors goes to the
> unavailable state on 2026-10-06** and a Monday push clears it with one day in hand.
> **Not a regression and not a surprise — W-9.3's weekday-push cycle, confirmed a third time.** O-5's
> two routes are unchanged. ⚠️ **A Sunday review will ALWAYS see this; do not re-raise it as
> alarming.** The only thing to watch is the one-day margin.
>
> ### W-10.5 — O-2 and O-3, unchanged, third week. Asked as questions, not restated as blockers.
> **O-2 is still the entire critical path.** Four steps, ~20 minutes, and §4.3's Phase-0 completion
> gate becomes measurable for the first time. The code half shipped 2026-09-05 and the 10-04 claims
> audit re-proved it: the live bundle ships `provider:"none"` once and `posthog`/`plausible`/`phc_`
> zero times, with the PostHog host string appearing twice as the control that the scan read the file.
> **O-3 is unchanged and its evidence only got stronger.** Human-reviewed share is **0% in all four
> non-English languages** — the one standing `npm test` WARN, every run, all week. This week added
> five more hand-found defects in `moneyVisuals.js` and seven in the Fed-chair simulator.
> ⭐ **Per O-1's own lesson, both are written as asks:** *"Fund a fluent review of one language, cap
> what ships under (Beta), or re-affirm the decision now that the error rate is known."*
>
> ### W-10.6 — two notes that are NOT this week's work, filed so no run manufactures them.
> **(a) The run-log archiving treadmill is now ~4 days, not weekly, and the lever is entry size.**
> Measured: 31 entries, **mean 5,300 b each**, ≈21,200 b/day at 4 runs/day; headroom to the
> 250,000 b warn is **85,645 b ≈ 16 entries ≈ 4.0 days**, so W-5.3's 22nd firing is due around
> **2026-10-08**. Two of this week's 31 runs went to log mechanics (6%). **That is acceptable and no
> run should "fix" it this week** — but a reviewer should notice if it reaches one run in eight.
> **(b) `CLAIMS.md` has no size guard and its rows have begun to accrete.** 36,713 b; 17 rows
> totalling 22,403 b; **A1's status cell alone is 2,957 b / 462 words** of chained *"Earlier record
> follows"* history, which `check-log-size.mjs` cannot see. **Not urgent at 36 KB and deliberately
> NOT a pick** — the move is cheap once the mass is real, and it is not yet. Re-measure 2026-11-07.
>
>
> ### W-10.2 ✅ CLOSED 2026-10-10 on the dev-agent Mac (`Kaeunui-noteubug.local`), by the owner running `node scripts/fix-agent-skill.mjs` interactively.
> Output: remote sentence, application sentence and cadence aside replaced; 10,079 → 11,462 b; backup
> `SKILL.md.bak-2026-10-04`; `economics-app-market-data` is not on this machine and was skipped. **Verified
> independently afterwards:** `diff` against the backup shows only line 9 replaced plus the dated note
> and the `src/` paragraph inserted. `NOT usable` now appears only inside the dated note, and
> `never push` appears twice (line 9 and the HARD RULES). Line 46's `economic-cycles-v5.jsx` is the
> rule to preserve that file's content, which is still true. ⚠️ A session could not run the script
> itself: the auto-mode classifier denies edits to `~/.claude/scheduled-tasks/` as self-modification,
> so a future fix of this kind is the owner's to run. ⛔ **Runs stop writing "W-10.2 still looks open
> from here."**
>
> ### W-10.2 ADDENDUM — ⭐ SOLVED, owner-directed 2026-10-04, same day. The two-week puzzle has a mundane answer, and it was in a sibling task file all along.
> **The dev agent runs on a SECOND MAC.** Verbatim, from
> `~/.claude/scheduled-tasks/economics-app-market-data/SKILL.md`, in a parenthetical dated
> 2026-09-07: *"that agent now runs on a second Mac against the same iCloud-synced repo, where the
> dirty-tree check below cannot see its in-progress edits until iCloud has synced them"*.
> **That date is the same date this machine's `economics-app-dev-agent` entry was disabled
> (`lastRunAt` 2026-09-07T04:00:39Z).** So the disabled entry is not a misconfiguration and not
> orphaned bookkeeping — **it is intentional, and W-9.2's "whatever runs the dev agent is not that
> task entry" was right about the fact and wrong to treat it as a defect.** Three weekly reviews
> theorized about this; the answer was one `grep` away in a file none of them opened.
> ⛔ **What this means for the line-9 fix, stated plainly because it is the part that matters:**
> `~/.claude` is a real local directory on this Mac, **not** a symlink into the iCloud-synced tree
> (measured: `readlink` returns nothing; the synced path is
> `~/Documents/문서 - Kaeun의 노트북/…` and `~/.claude` is not under it). **So the corrections applied
> today reach only this Mac's copies. The prompt actually in force is the copy on the second Mac,
> and it presumably still says the remote is "NOT usable" and that the application is
> `economic-cycles-v5.jsx`.** ⛔ **W-10.2 is therefore NOT closed. The remaining owner action is to
> apply the same two corrections on the second Mac**, where `~/.claude/scheduled-tasks/economics-app-dev-agent/SKILL.md`
> is the file that every run reads first.
> **Also now explained: the outages.** W-8.2's ~40 hours and W-9.2's ~72 hours are a second Mac
> asleep, offline, or not synced — not a cron fault on this one. The market-data job kept committing
> through both because it runs *here*. **That is why the gap is only ever visible from this side, and
> it is the right thing for a weekly review to keep measuring from commit timestamps.**
> ⚠️ **Standing correction for future reviews: there are two machines, and this repo is iCloud-synced
> between them.** Do not read a disabled task entry here as evidence about what runs there, and do
> not assume a file under `~/.claude` is the one a run reads.
>
> ### W-10.8 — two task files corrected today (owner-directed), and a third was already clean.
> `economics-app-dev-agent/SKILL.md` line 9: the remote sentence and the `v5.jsx` sentence both
> replaced, with the old text quoted verbatim in a dated ⚠️ note per this project's convention, plus
> a pointer that the app is `src/` with `src/main.jsx` as its entry. **`economics-app-market-data/SKILL.md`
> carried the same false remote sentence and was corrected identically** — it fires every weekday, so
> fixing only the dev-agent copy would have been half a fix. `economics-app-sunday-review/SKILL.md`
> never carried the claim. **Verified: `.github/workflows/deploy-pages.yml` is `on: push: branches: [main]`,
> so "the remote is the deploy path" is measured, not asserted.**
> ⭐ **Noted in the market-data file for the owner, and deliberately NOT acted on: because a push is
> what deploys, that file is exactly where O-5 route 1 ("have the job push") would be implemented**,
> and weekend `market.json` staleness on the live site is the problem it solves. A run must not make
> that change itself.
> ### W-10.7 — the cost of this block, and W-10's test.
> Floor **251,752 b** before this block; the after-figure goes in the report off
> `check-log-size.mjs`, not retyped from here. W-9 cost 10,677 b, W-8 11,676 b, W-7 12,567 b.
> **The test of W-10 is not whether the next run agrees with it. It is two measurements:**
> **(i) W-10.1 has landed**, and **(ii) §65's longest-option rate has not risen above the 2026-10-04
> reading in any language (en 39.1 / es 37.0 / ko 37.0 / ja 34.8 / zh 32.6)** — i.e. no distractor
> edit quietly gave the tell back. **Run the instrument; do not retype either figure from this block.**

> ## PRIORITY BLOCK W-9 — set by the weekly review 2026-09-27. Supersedes W-8's *active* clauses below. The standing rules are UNCHANGED and still binding: W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule (but read W-9.4, which bounds it differently), W-6.3's ratio-quoting rule, W-5.3's archiving rule. Read this first.
>
> **The week shipped 30 commits, build green, and `npm test` went 2 WARN → 1.** Item 94 closed
> 2026-09-22 and item 160 is closed, so **both of W-8.5's mandated picks are done and that clause
> expired exactly as written.** The corpus now clears the completeness threshold in all five
> languages with **0 abridged pairs**. The execution quality this week is the best-evidenced this
> project has produced — controls on both sides, instrument findings the run did not plan for and
> repaired rather than whitelisted, limits stated. ⛔ **This block disputes none of that. It is
> about where that quality is being spent, and about one number that is no longer the dev agent's
> fault.**
>
> ### W-9.0 — W-8.8's test, taken first, as it required.
> Measured 2026-09-27 off `check-log-size.mjs`'s MEASURED line, before this block was written:
> backlog **411,512 b**, floor **449,918 b** (90.0% of budget), run log **115,555 b** (46.2% of
> warn, 5 live days). **W-8.8's test PASSES, and by more than it asked:** the bar was "below
> 413,641 b on 2026-09-27" and the backlog came in **2,129 b under** it.
> ⭐ **Read what that means, because it reverses the story W-8.0 told.** W-7.2 rule 1 is not
> merely holding the line — **run activity was net-NEGATIVE on the backlog this week**, because
> items 94 and 160 were replaced by their conclusions instead of annotated with them. **The
> accretion that remains is not coming from the runs. It is coming from the weekly reviews:** W-8
> cost 11,676 b, W-7 12,567 b, W-6 17,717 b. Three review blocks outweigh a fortnight of dev-agent
> restraint. That is this reviewer's problem before it is a run's, and W-9.6 prices this block.
>
> ### W-9.1 ⛔ PRIORITY — the one structural fix, and it is run-sized, measured, and nobody's fault.
> The floor is at **90.0% of its 500,000 b budget** with **54.8 runs** of headroom — at 4 runs/day,
> the floor WARN fires around **2026-10-11**. W-5.3 archives the run log twenty times over; **nothing
> has ever archived the backlog**, so every closed item still sits in it at full length.
> **Measured 2026-09-27 by parsing the section itself:** of **152 numbered items, 137 are closed**
> (✅/DONE/CLOSED/RETIRED/EXHAUSTED) and they occupy **244,116 b — 59.3% of the 411,512 b section.**
> The 15 open items are 80,440 b. **Those three figures were measured BEFORE this block was
> written**; the projection below is stated against the section as it stands WITH it, so the two
> are not retypings of each other.
> ⛔ **The pick for the next run that is not already mid-chain: a backlog archiving pass, built as
> W-5.3's move and not as a new invention.** Move the closed items **verbatim** into
> `AGENT_LOG.archive.md` under `## Archived backlog (closed items)`, leave a one-line pointer where
> each block was, and change no open item. Projected: backlog **422,379 → ~178,000 b**, floor
> **460,785 → ~216,000 b (~43% of budget)**, headroom **42.9 → ~240 runs**.
> **Why this satisfies W-6.2 rule 3 despite no learner seeing the log:** rule 3 asks what failure a
> new *check* would catch, and this is not a new check — it is the existing archiving recipe applied
> to the section that now carries the mass. The learner-visible failure it prevents is the one O-6
> names: a run spending its budget on log mechanics instead of the app.
> ⚠️ **Do not delete anything.** Verbatim move, byte-accounted, the way all twenty run-log passes
> were. If the move cannot be proven byte-exact, do not commit it.
>
> ### W-9.2 — a 72-hour outage, and the task entry that should have recorded it is disabled.
> Dev-agent commits per day, 09-20 → 09-27: **10, 4, 1, 0, 0, 4, 4, 2.** The gap from `2783821`
> (09-22 00:19) to `8af3d04` (09-25 00:05) is **~72 hours — about 12 missed runs at the 6-hour
> cadence.** The market-data job committed at 19:49 on both 09-23 and 09-24, so **the machine was
> up and the dev schedule was not.** No run entry mentions it, because a run that does not fire
> cannot write one. **This is the second consecutive week with a multi-day silent gap** (W-8.2:
> ~40 hours), and it is getting longer.
> ⭐ **New this week, and it is the part an owner can act on:** the scheduled task
> `economics-app-dev-agent` is **`enabled: false` with `lastRunAt` 2026-09-07**, and its cron reads
> every 2 hours. Commits have continued on a clean **6-hour** cadence for twenty days regardless, so
> **whatever is running the dev agent is not that task entry.** The stale entry is nonetheless the
> `SKILL.md` a reader would open, and it still says *"the GitHub remote is NOT usable — never push,
> never fetch"* — which stopped being true when O-4 made the repo public and Pages became canonical.
> ⛔ **Owner action, not a run's: reconcile which task definition is authoritative and fix that
> sentence in whichever one runs.** A run must still never push; the false half is "NOT usable".
>
> ### W-9.3 — W-8.1 was right about the cost and wrong about the shape. The deploy lag is a WEEKEND, not a coincidence.
> **Re-measured 2026-09-27 from `origin/main`'s reflog, which is the only record of it:** pushes
> landed at **21:16 on 09-21, 09-22, 09-23, 09-24 and 09-25** — five consecutive weekdays, each
> on or just after that day's market commit — and **none on Saturday or Sunday.** The same shape
> explains W-8.1: its "last push 2026-09-18 21:18, 28 commits behind" was measured on a **Sunday**,
> at the peak of exactly this cycle, across the two highest-volume days the project has ever had.
> **O-5's "current by coincidence" is no longer the right description of the steady state.** What
> is true today, measured with `npm run check-deployed`: **❌ DIVERGED** — live
> `assets/index-Csl251B_.js` against local `index-D_MFj2n0.js`, **6 commits** of 09-26/09-27
> content corrections not live, live `market.json` **asOf 2026-09-25, age 2d**.
> ⚠️ **The residual risk is thin margin, and it is worth stating precisely because it is small:**
> `STALE_AFTER_DAYS` is 4, a Friday `asOf` is 3 days old by Monday's push, so **one missed Monday
> push takes Reference → Sectors dark on Wednesday.** Route 1 (have the job push) still removes
> this; route 2 (document it) now has a much easier sentence to write than it did last week.
>
> ### W-9.4 — the residual-chain rule is being satisfied to the letter while the mode runs unbounded.
> **Six of the last seven runs were a hand read of one ko/zh/ja short-string surface** — glossary
> names, quiz stems, section headings, lesson titles, quiz options, quiz explanations. Each entry
> correctly cites W-6.2 rule 1, and each is correct: the chain was legally reset on 09-26 18:05 by
> **one** non-residual pick (item 152) and immediately re-entered. **The rule counts consecutive
> residuals; it does not count MODE, so a single interleaved pick buys an unbounded chain.**
> ⛔ **W-9.4 replaces that bound for as long as this block is active: a run may not pick a
> short-string hand read of a translated surface if EITHER of the previous two runs did, whatever
> the residual bookkeeping says.** Rule 1 is unchanged for every other kind of pick.
> ⭐ **This is a bound, not a verdict.** The mode is finding real defects at a high rate and W-9.5
> is the reason that matters. But 44 lessons × every string × 4 languages is not a finite queue,
> and **the constraint on this product has moved** — see W-9.5.
>
> ### W-9.5 — the proofreading passes have accidentally produced the strongest evidence O-3 has ever had. Escalate it.
> O-3 asks the owner to re-affirm or cap shipping unreviewed machine translation. It was filed when
> the defect rate was **hypothetical**. It is not hypothetical now. **This week's seven hand-read
> passes found roughly thirty real defects in shipped non-English content**, every one of them
> learner-visible: an ungrammatical Korean particle after a vowel-final noun; a Japanese passive
> that made the *protection* pay the price; a Japanese potential form that read "high earners are
> *able* to live paycheck to paycheck"; four Spanish quiz stems missing the head noun that says what
> is being asked; a Chinese heading that dropped the concept its section teaches; a Korean heading
> that turned the lesson's own question into a statement; "Rule of 72" with no mention of what it
> approximates.
> ⭐ **The finding is not that any one of these is severe. It is the density, and the surface.**
> Every pass into a surface nobody had hand-read came back with defects — glossary names, stems,
> headings, titles, options, explanations, six for six. **Human review share is still 0% in all
> four languages.** The 2026-08-11 "(Beta)" decision was made about a smaller, static corpus and
> without a measured error rate; there is now one.
> ⛔ **Ask the owner for a decision; do not restate the blocker in a closing line.** That is O-1's
> own lesson, recorded at the top of this backlog: sixteen consecutive closing lines moved O-1 none
> of the way, and one direct instruction moved it all of the way in twenty minutes. **The ask is
> one sentence: fund a fluent review of one language, or cap what ships under "(Beta)", or
> re-affirm it now that the rate is known.**
>
> ### W-9.6 — O-2 is the whole critical path and no one asked about it this week.
> Every §4.3 content clause is **met** (44 lessons / 174 min / all tracks translated). The one
> unmet Phase-0 gate — **installer lesson-1 completion ≥40%** — is scored **❌ Unmeasurable** and
> stays that way until a provider key exists. The code half has been done and verified since
> 2026-09-05; the owner action is **four steps and roughly twenty minutes**, written out in O-2.
> **Nothing a run did this week moved the launch, because nothing a run CAN do moves it.** That is
> not a criticism of the runs — it is the reason W-9.5's escalation and this one belong at the top
> of the report rather than in a closing line.
>
> ### W-9.7 — the cost of this block, per W-7.2 rule 5.
> Backlog **411,512 b** before this block. W-8 cost 11,676 b, W-7 12,567 b, W-6 17,717 b, and
> W-9.0 shows those blocks are now the accretion. **This block was written to be cheaper than its
> three predecessors**; the after-figure goes in the report, read off `check-log-size.mjs` and not
> retyped from here. **The test of W-9 is not whether the next run agrees with it — it is whether
> W-9.1 has landed and the floor is below 300,000 b on 2026-10-04.** Next review: open with a fresh
> MEASURED line before anything else.

> ## PRIORITY BLOCK W-8 — set by the weekly review 2026-09-20. Supersedes W-7's *active* clauses below. W-7's standing rules (W-7.2 rules 1–3 on closed text, W-6.2's residual-chain rule, W-6.3's ratio-quoting rule) are UNCHANGED and still binding. ⚠️ **There was no weekly review on 2026-09-13 — `reviews/` goes 09-06 → 09-20, so this block covers two weeks of direction and one week of commits.** Read this first.
>
> **The week shipped 66 commits, build and tests green, and the content work in them is the
> best-evidenced this project has produced — measured against named series, with positive AND
> negative controls, limits stated rather than buried, landed in all five languages. Nothing in this
> block disputes that. ⛔ It is about one fact that sits on top of all of it: _not one of those
> corrections has reached a learner._**
>
> ### W-8.0 — W-7.2 rule 5's test, taken first, as rule 5 required.
> Measured 2026-09-20 off `check-log-size.mjs`'s MEASURED line (not retyped from any prior entry):
> backlog **401,965 b**, floor **440,371 b** (88.1% of budget), run log **231,099 b** (92.4% of warn,
> 2 live days). **Rule 5's test PASSES** — 425,473 b was the 2026-09-06 baseline, so the backlog is
> **23,508 b under it**, the first time a weekly block has been smaller a fortnight on. ⚠️ **But read
> it against 09-07's 397,785 b, not only against the baseline: it is +4,180 b since. Rule 1 stopped
> the growth; it has not reversed it.** The log-size WARN cleared this week (`npm test` 4 → 3
> warnings) via W-5.3's seventeenth and eighteenth firings.
>
> ### W-8.1 ⛔ PRIORITY — the single most important fact about this week, and no run can fix it.
> **`origin/main` is `b900df3`. Local `main` is 28 commits ahead. The last push was 2026-09-18
> 21:18.** Every learner-visible correction from 09-18 20:11 onward — the whole 09-19/09-20 body of
> work, 26 content fixes — **is not on the site.** This is O-5 exactly as filed, now with a date
> attached:
> - The live `public/data/market.json` is `asOf 2026-09-18`; HEAD's is `asOf 2026-09-20`.
> - `STALE_AFTER_DAYS` is **4** and the test is `ageDays > 4` (`src/lib/useMarketData.js:20,52`).
> - **So Reference → Sectors goes to its unavailable state for every visitor on 2026-09-23** unless
>   a push carrying a fresher `market.json` lands first. The other 44 lessons, the glossary, Review
>   and the parent guide are unaffected — a stale deployment still teaches.
> ⛔ **Owner action, and it is O-5's route 1 or route 2, unchanged.** A run is forbidden to push and
> this block does not ask one to. ⭐ **What this measurement adds to O-5 is the shape of the cost:**
> the gap is no longer an abstraction about coincidence. It is 28 specific corrections, including
> five that replaced a false historical claim with a measured one, sitting in a repo nobody reads.
> **A correction that is not deployed is not a correction; it is a note to ourselves.**
>
> ### W-8.2 — cadence: ~8 scheduled runs did not fire, and nothing in the log knows it.
> Run entries per day, 09-13 → 09-20: **6, 3, 1, 0, 8, 15, 21, 5**. Against a 6-hour schedule (4/day)
> **09-14, 09-15 and 09-16 are 3, 1 and 0**, and the gap from `0bc1a95` (09-15 00:04) to `f631020`
> (09-17 16:13) is **~40 hours with no dev-agent commit**. The market-data job kept running at 19:46
> throughout, so the machine was up; the dev schedule was not. **No run entry mentions the gap,
> because a run that does not fire cannot write one** — this is structurally invisible from inside
> the log, which is why it is recorded here. Owner-facing note only; no action for a run.
>
> ### W-8.3 — W-7.2's accretion did not stop. It MOVED, from the backlog into `src/`.
> Measured 2026-09-20 over `ca9ebd7..HEAD` (the week), six teaching-content modules:
> | file | lines added | of which comment | of which code |
> |---|---|---|---|
> | `content/markets.js` | +50 | **+50** | **0** |
> | `content/kidsContent.js` | +32 | +31 | +1 |
> | `content/moneyVisuals.js` | +23 | +23 | 0 |
> | `content/sectors.js` | +14 | +14 | 0 |
> | `content/policyScenarios.js` | +5 | +5 | 0 |
> | **total** | **+124** | **+123** | **+1** |
>
> `markets.js` is now **37.7% comment by line**, up from 32.9% a week ago, and the block above its
> `scenario` export runs ~40 lines for one sentence: the old wording, that nothing had tested it, the
> operationalization, three findings, a stated limit, and a note that no check guards it.
> ⭐ **This is not a request to delete provenance, and deleting it would be the wrong lesson.** Those
> blocks are why the corrections can be trusted, and the "re-measure, do not retype" discipline in
> them is correct. **The rule is W-7.2 rule 1, applied where it now bites:** when a question CLOSES,
> it is replaced by its conclusion, not annotated with one. **The finding, the limit and the
> re-measure warning stay. The narration of the search does not — it is already in the run log, which
> is what the run log is for.** Target: a provenance block for one corrected sentence should be
> readable in under ten lines.
>
> ### W-8.4 — the instruments started outgrowing the app again, and one file is most of it.
> Re-measured 2026-09-20, same method as W-7.0 (`scripts/` non-JSON lines vs `src/` minus
> `content/`+`locales/`): **22,752 / 10,196 = 2.23x**, against 2.19x on 09-06. This week's net was
> `scripts/` **+307** vs `src/` **+126** — instruments grew **2.4x faster than the app**, reversing
> the near-parity W-7.0 credited. **`check-data.mjs` alone took +308/−1 of it and now stands at
> 13,175 lines** (11,597 on 09-06, **+13.6% in a fortnight**), in one file. W-6.3 says this is a
> number to watch rather than a rule to obey, and it is quoted here rather than acted on — **but
> W-6.2 rule 3 binds before the next check is written: name the learner-visible failure it catches.**
>
> ### W-8.5 PRIORITY — the agent has one mode, and two unblocked learner-visible items sat out the week.
> **61 of 61 dev-agent commits this week were a single-sentence accuracy correction or an archiving
> pass.** That mode is working and this block is not asking for it to stop. **But it is unbounded** —
> 44 lessons × every sentence is not a finite queue — and meanwhile **two items that a run CAN close,
> that need no owner, and that `npm test` warns about every single run, were not picked once:**
> 1. **Item 94 — the `essentials` track.** `npm test` WARN: **47 of 176 lesson/language pairs carry a
>    condensed summary rather than a translation**, 12 lessons, and per `LAUNCH_READINESS.md` §10.4
>    **all of them are on `essentials`** while both main-path tracks are fully translated. This is the
>    largest single learner-visible gap left in the product that a run can close. It has a measured
>    scope, a per-lesson list (`npm run translation-completeness`), and it is one schedulable block
>    because the abridged set is identical in all four languages.
> 2. **Item 160 — the quiz option-length cue.** `npm test` WARN: **always tapping the longest option
>    scores en 24/46 = 52.2% against a 25.0% chance baseline.** A learner can pass half the checks off
>    the option shape without understanding the material — which is a content-accuracy defect in the
>    assessment, the same class of defect the week spent 61 runs on in the prose.
> **The rule, and it is the one course-correction this block asks for:** ⛔ **before a run picks a
> sentence to measure, it must first check whether item 94 or item 160 still carries a standing
> `npm test` WARN. If either does, that is the pick.** A run may override this, but it must say in
> its entry why the sentence it chose instead was more valuable to a learner than closing a warning
> the test prints every time it runs. **When both WARNs clear, this clause expires and the
> sentence-audit mode resumes as the default.**
>
> ### W-8.6 — a class was diagnosed and only its instance was fixed.
> `f6b24f9` found Lesson 5 shipping the literal characters `*and*` to every English learner and
> reasoned the class precisely: the reader renders `{section.body}` as a plain text child, there is no
> Markdown dependency and no `dangerouslySetInnerHTML`, **so any Markdown written into a content
> string arrives on screen as itself.** It then fixed the one string. Re-measured 2026-09-20: the
> corpus is **clean in all five languages** (0 matches for `**…**` across `lessonContent.*` and
> `quizText.*`, 0 for single-asterisk emphasis in English) and **no `check-data.mjs` section guards
> it** — the section list ends at §84. **This is the cheapest guard on the open list and it satisfies
> W-6.2 rule 3 outright:** the learner-visible failure is asterisks on the page, and it has already
> happened once. File it as the next `check-data.mjs` section.
>
> ### W-8.7 — content quality and neutrality: no regressions, and the readability worry from 09-17 is measured closed.
> `npm run check-blindspot` is green inside `npm test`, and this review read the most advice-adjacent
> surface changed this week directly rather than trusting the check: `markets.js`'s teaching scenario
> is hypothetical, undated, carries no recommendation, and its closing sentence now states a 2.8x lift
> **and** the three episodes with no downturn behind it. **No buy/sell language, no personalized
> advice, no regression found anywhere in the week.**
> ✅ **`f00b1fd`'s worry is closed by measurement, not by assertion.** That run found four correct
> corrections had landed in one lesson-35 paragraph and left it at **1,949 characters**. Re-measured
> 2026-09-20 across all 334 English paragraphs in all three tracks: **longest is 1,201; 1 paragraph
> over 1,200; 5 over 900.** The split worked and the corpus is not over-long. ⚠️ **Watch, do not act:**
> reading time went 171 → **174 min** this week and every hedge adds words. **If a future review finds
> the max back over ~1,500, the cause is this mode and the fix is a break, not a shorter hedge.**
> ✅ **Residue below CLOSED 2026-09-25 (dev-agent): both years now sit in `f`, and the entry says why they differ.** ~~One cosmetic residue:~~ the Yield Curve glossary entry now
> reads "the six US recessions since 1976" in its definition and "every US recession since 1955" in
> its example. Both are correct and `4cad5d9` explains exactly why the two dates differ (1957 and
> 1960 predate `DGS10` and are untestable here). **A learner sees two start years two sentences
> apart.** If a run touches this entry, reconcile the presentation without weakening either claim.
>
> ### W-8.8 — the cost of this block, per W-7.2 rule 5, which applies to W-8 first.
> The backlog stood at **401,965 b** before this block was written and **413,641 b** after — **this
> block cost 11,676 b**, against W-7's 12,567 b and W-6's 17,717 b. Both figures are read off
> `check-log-size.mjs`, before and after. **The test of W-8 is not whether the next run agrees with
> it — it is whether the backlog is BELOW 413,641 b on 2026-09-27.** Next review: open with a fresh
> MEASURED line before anything else, and do not retype either figure.

> ## PRIORITY BLOCK W-7 — set by the weekly review 2026-09-06. Supersedes W-6's *active* clauses below. W-6's standing rules (W-6.2's residual-chain rule, W-6.3's ratio-quoting rule) are UNCHANGED, still binding, and W-6.2 WORKED — see W-7.0. Read this first.
>
> **The week shipped 113 commits, build and tests green, and the app went LIVE. That is the largest
> single step this project has taken. W-6.2 changed run behavior in a way that is visible in the
> data, not just asserted. This block is about one thing W-6 could not have seen, because it did not
> exist on 2026-08-30: _the app is now deployed, and "committed to main" has stopped meaning
> "shipped to a learner."_**
>
> ### W-7.0 — what last week's block actually did. Credit where it is measured.
> Re-measured 2026-09-06 off the tree at `656958e`, not read off the log:
> - **W-6.2 rule 1 bound, and runs said so in their own headings.** Four separate entries this week
>   open with "W-6.2 rule 1 sent me off a Nth consecutive X pick". Scheduled picks are now dominated
>   by **live walks of the built app** (7), **corpus-wide sweeps of a never-swept class** (8), and
>   **`LAUNCH_PLAN.md` clauses** (7). The 146→147→148→149 residual chain W-6.0 measured did not recur.
> - **The instrument-to-app ratio IMPROVED**, which W-6.3 asked to be re-measured rather than obeyed:
>   `scripts/` **19,305** lines vs app code (`src/` minus `content/`+`locales/`) **8,833** — **2.19x**,
>   down from 2.35x (15,480 / 6,589). This week's insertions were `scripts/` **+3,991** vs `src/`
>   **+3,662** — near parity, against last week's 8,987 / 3,058. **The instruments stopped outgrowing
>   the app.** ⚠️ One number inside that is still moving the wrong way: `check-data.mjs` is now
>   **11,597 lines** in one file, up from 8,711 (+33%).
> - **W-6.2 rule 2 worked on the item COUNT and did nothing to the BYTES**, and that is W-7.2.
>
> ### W-7.1 — ✅ CLOSED 2026-09-06, all three steps. The app is live AND current, and the gap this block found now has a permanent instrument.
> **What was true when this block was written (2026-09-06):** the app had been live since 09-05 and
> four learner-visible commits were not on it — among them a lesson still teaching that a recession
> is when prices fall. **What is true now: the site serves HEAD.** Step 1 (redeploy) landed
> owner-directed the same day. Step 2 shipped `npm run check-deployed` (`b425633`) and its
> `-- --identify` mode (`acf117e`), which rebuilds recent commits until one reproduces the live
> bundle byte for byte — so nothing has to *record* a deploy; the artifact identifies itself. Step
> 3's cadence question was put to the owner and came back **"nobody should have to remember"**, so
> `npm run deploy` (`1781b87`, recorded in `DECISIONS.md`) deletes the manual drag rather than
> scheduling it.
> ✏️ **SUPERSEDED 2026-09-07 (owner decision): Netlify is retired and GitHub Pages is canonical.**
> The one owner action this clause named — create a Netlify token — **no longer exists**, and the
> token was the reason it was named: publishing needed a credential only the owner could make, so
> every update in between was a manual drag. The site now publishes from
> `.github/workflows/deploy-pages.yml` on push, authenticating with Actions' own `GITHUB_TOKEN`.
> `npm run deploy` and `scripts/deploy.mjs` are **deleted**. The remaining owner action is a
> one-time browser setting (Settings › Pages › Source: GitHub Actions), not a secret.
> ⭐ **W-7.1's finding is unchanged and is what made this the right trade:** the instrument that
> matters is `npm run check-deployed`, which certifies the **artifact** rather than the process,
> and it is host-agnostic — it reads the URL from `README.md` and survived the host change
> untouched in purpose.
> **Re-verified 2026-09-06 by this run against the site, not the log:** entry bundle
> `index-B1mndoLB.js` byte-identical at 264,930 b, `icon.svg` / `og-card.png` / `index.html`
> identical, and the 404 control fired.
> ⭐ **The transferable finding, and it is why both instruments above exist.** O-1 changed the
> definition of "done" and nothing in the repo changed with it: every instrument here certifies the
> **tree**, and not one could see the deployed **artifact**, so the app could be correct in the repo
> and wrong on the web indefinitely with every check green. **A claim about the live site that is
> not measured against the live site is a guess** — demonstrated twice, the second time by this
> block's own author, who named the wrong deployed commit by reading it off a run-log headline.
>
> ### W-7.2 — the floor grew 40% in a week WITH three compression passes running, and the cause is not new items. It is accretion.
> `npm test` still warns every run. Measured 2026-09-06 vs the `c55a887` tree of 2026-08-30:
> | region | 2026-08-30 (`c55a887`) | 2026-09-06 (`602879f`) | change |
> |---|---|---|---|
> | backlog section | 295,280 b | **425,473 b** | **+130,193 b (+44.1%)** |
> | ├ priority blocks (above item 1) | 28,568 b | **58,852 b** | **+30,284 b (+106.0%)** |
> | └ numbered items | 266,712 b | **366,621 b** | +99,909 b (+37.5%) |
> | numbered items (count) | 131 | 145 | +14 |
> | **OPEN items (count)** | **26** | **28** | **+2** |
>
> ⚠️ **The 09-06 column is corrected (2026-09-06, dev-agent) and the original is not annotated
> under it, per rule 1 below.** As first written it read 412,906 / 46,285 — the region measured
> **before this block was inserted into it**, so W-7 charged its own 12,567 b to nobody and the
> priority region's growth was reported at +62% when it is **+106%**. Re-measured at `602879f`
> with the same boundary that reproduces the 08-30 column byte-exactly (295,280 / 28,568 /
> 266,712), which is the control that says the two columns are comparable.
>
> ⭐ **Read those last two rows against the first. Open items grew by TWO and the backlog grew by
> 118 KB.** W-6.4 diagnosed the growth as newly-filed residual items and W-6.2 rule 2 was written to
> stop them. **Rule 2 worked — and the file grew anyway, because the growth was never in new items.**
> It is **existing text accreting**: annotations, retractions, re-measurements and "ORIGINAL CLAUSE,
> kept because the retraction above refers to it" preservations, layered onto items that are already
> closed. Mean bytes per item went **2,036 → 2,528**.
> ⛔ **The fastest-growing region in the whole file is the priority-block region itself — it
> DOUBLED in a week (+106%), and the single largest contributor is this block.** W-6.1 was the
> worst individual instance: a **closed** item carrying its original clause, a retraction of it, a
> retraction of the retraction's prescribed fix, a three-row measurement table, and two "kept
> because the retraction refers to it" preservations — **five layers on a settled question.** It
> was collapsed to one paragraph on 2026-09-06 (−3,727 b). This is the reviewer's own defect, and
> it is named here rather than smoothed away.
> **Three compression passes ran this week** (3rd ~54 KB, 4th 7,708 b, 5th 17,157 b ≈ **79 KB
> recovered**) against **~197 KB of gross growth**. **Compression is losing 2.5:1 and cannot win**;
> it has been tried five times.
> **The rule, and it is about closed text, not about any item:**
> 1. **When an item or clause CLOSES, it is replaced by its conclusion, not annotated with one.** One
>    paragraph: what was true, what is true now, the date, the commit. **The full argument is already
>    in the run log, which is what the run log is for and which archiving already handles.**
> 2. **"ORIGINAL CLAUSE, kept because the retraction refers to it" is retired as a pattern.** Rewrite
>    the retraction so it does not need the original quoted underneath it. If the original wording
>    genuinely matters, it is in git and in the run log — **cite the commit, do not paste the text.**
> 3. ⚠️ **This does NOT license deleting run-log history** (W-5.3 is unchanged) and does not license
>    smoothing away a correction. **The record of having been wrong stays; the five layers of it in
>    the live backlog do not.**
> 4. **W-7 supersedes W-6 and W-5's active clauses. Apply rules 1-2 to THIS block first** when its
>    clauses close. ✅ **Done 2026-09-06, the run after W-7.1 landed:** W-7.1, W-6.1, W-6.5 and O-1
>    were each replaced by their conclusion — **−6,752 b, and the priority region went 58,852 →
>    52,100 b.** Nothing open was touched and no run-log history was deleted.
> 5. ⛔ **This block cost 12,567 b to write** — the backlog went 412,906 → **425,473 b** at
>    `602879f` — **and W-6's cost 17,717 b over its week. A review that diagnoses accretion in prose
>    that accretes is the defect it is describing.** The measurement was that **every weekly block
>    so far had grown after being written, and none had ever shrunk.**
>    **So the test of this block is not whether the next run agrees with it — it is whether the
>    backlog is smaller on 2026-09-13 than the 425,473 b it stood at when it was written.**
>    ✅ **Standing at 397,785 b on 2026-09-07 — 27,688 b UNDER the baseline** (09-06's rule-4
>    collapse took it to 418,721 b; two days of writing put it back over at 431,186 b; item 27's
>    collapse this run took −33,704 b). **Rule 1 is what moves this number:** one closed item, more
>    than twice the ~15.8 KB mean of the five generic compression passes — though not more than the
>    largest of them (~54 KB), and that comparison is stated rather than rounded in rule 1's favor.
>    **Next review: open with a fresh measurement of that number before anything else** (the
>    instrument is `check-log-size.mjs`'s MEASURED line; do not retype either figure).
>
> ### W-7.3 — market data has missed two days, and the stale date is now inside the week. Owner's job; flagged, not touched.
> `public/data/market.json` is `asOf 2026-09-04`; refresh commits ran daily 08-31 → 09-04 and there is
> **none on 09-05 or 09-06**. `STALE_AFTER_DAYS` is **4** (`src/lib/useMarketData.js:20`, `ageDays >
> STALE_AFTER_DAYS`), so the Sector screen starts rendering the unavailable state on
> **2026-09-09**. This is the **second** occurrence of the W-6.5 pattern in eight days. ⛔ **It is the
> owner's scheduled job, not dev-agent work — do not "fix" it in the repo.** ⚠️ **But note what is new
> since W-6.5: the app is live.** A stale-data gap is no longer invisible; it is a public surface
> degrading. **W-7.1's guard and this share one root** — nothing in this repo watches anything outside
> the tree.
> ✏️ **Corrected 2026-09-06 (dev-agent), two ways.**
> **(a) "the Sector and Market Signals screens" was wrong — it is ONE screen**, and this is a
> *re-regression*, not a new finding: **item 74 corrected exactly this on 2026-08-19 "by measurement,
> not reading"**, and W-7.3 lost it 18 days later. Re-measured this run: `grep -rn "useMarketData" src/`
> has one consumer, `Sectors.jsx`. `MarketSignals.jsx` imports only `content/markets.js` and never
> fetches `market.json` — it is dateless teaching copy, unaffected by staleness in either direction.
> ⭐ **A weekly review is not a fresh measurement of everything it restates; it can carry a stale claim
> forward past a correction the backlog already holds.**
> **(b) The last sentence is now false, and deliberately so:** `npm run check-market`
> (`scripts/check-market-freshness.mjs`) watches this file on every `npm test` — WARN when it is stale
> or goes stale tomorrow, FAIL only for a missing/unparseable/unreadable-`asOf` file, which is the half
> the repo owns and a run can fix. It does not refresh anything; W-7.3's ⛔ stands untouched.
> ⚠️ **2026-09-07 (owner-directed environment audit) — read the correction inside it before acting.**
> Every scheduler on this host was enumerated: the Claude scheduled-task list (20 tasks;
> `economics-app-dev-agent` is there, no market task is), `crontab -l` (one entry, an unrelated
> `htf_miner` job), and `~/Library/LaunchAgents` + `launchctl list` (no match for
> `econom`/`ecycle`/`market`). **Nothing visible from this host runs `scripts/fetch-market-data.mjs`**,
> and the audit concluded from that that the job had been deleted or disabled. ✏️ **The owner corrected
> it the same day: the task lives on "machine A" and stays there.** ⛔ **The conclusion was drawn from
> one machine's scheduler about a setup with more than one machine — the second time in this session
> that local absence was read as global absence** (the first was an Apple Developer account, run-log
> 2026-09-07). **`~/.claude/scheduled-tasks/` is per-machine: a job on another host is not absent from
> here, it is invisible from here, and those are different findings.**
> **What this checkout can still say, measured:** the sampled refresh commits `20fde17`, `83a4fa8` and
> `55c0c15` are all in **this** working copy's reflog — 502 entries back to the initial commit, one
> committer identity, one timezone, **zero merge commits** — so the job commits into *this* directory
> rather than a separate clone someone merges. **The falsifiable test, which costs nothing:** if the
> job is live, the next refresh commit arrives here by itself. `market.json` is `asOf 2026-09-04` and
> Sectors renders the unavailable state on **2026-09-09**, so **no new refresh commit in this log by
> 09-09 is the answer** — and until then this clause must not be re-diagnosed from this host. Still ⛔
> owner-only, still not repo work.
> ✅ **RESOLVED 2026-09-09, and the answer is that the job is ALIVE — the audit's conclusion was the
> wrong one and the owner's correction was right.** The test set above ran to its own deadline and
> refuted the deletion hypothesis: `1dc747a` **2026-09-07 19:46** and `8c385a4` **2026-09-08 19:46**
> both landed in this working copy by themselves, unattended. `npm test` this run: `asOf=2026-09-08`,
> **ageDays 1**, fresh against `STALE_AFTER_DAYS=4`. The 09-05/09-06 gap W-7.3 measured was real, and
> it was a gap rather than an ending. ⭐ **The durable half is the one already in the environment
> note: a scheduler enumerated on one host is evidence about that host.** Sectors was projected to go
> dark today and does not. **W-7.3's clock is closed; O-5 is untouched** — the job commits and still
> does not push, so this freshness reaches a learner only when the owner pushes `main`.
> ### W-7.4 — content quality: no regressions found, and the safety guard was independently re-proved.
> **This review verified §10.1 rather than reading its green line.** Planted *"With rates this low, now
> is a good time to buy stocks."* into `src/content/lessonContent.economy.en.js`, confirmed the plant
> landed (file 47,236 → 47,329 b), ran `check-blindspot` → **exit 1, `FAIL: §10.1
> investment-advice-adjacent language reintroduced`**; restored from a scratchpad copy (`cmp` identical,
> tree clean) → **exit 0**. The timing class `2ab2dec` added on 09-02 is real and load-bearing, and its
> own controls (8 timing patterns each firing on their own sentence, 2 shipped sentences staying clean)
> are the right shape. **No advice-adjacent or personalized-recommendation language found anywhere this
> week.** The week's content commits are corrections *toward* accuracy — the 2s10s spread direction, QT
> vs tapering, the Fed's target index, the compounding arithmetic, the replication-failure citation, the
> 1930s austerity case, and the recession/deflation distinction. **This is the strongest content-accuracy
> week in the project's history.** The irony in W-7.1 is that almost none of it is in front of anyone.
>
> ### W-7.5 — O-3 restated a third time, and the reason to decide it is now different.
> Unchanged on the numbers: **es/ko/zh/ja at 100% reviewed, 0% human**; **47 abridged pairs**, all on
> the optional `essentials` track. **What changed is that it is published.** The "(Beta)" decision of
> 2026-08-11 was made about an unpublished corpus; four languages of unreviewed machine translation are
> now on a public URL under the owner's name. **Re-affirm it, cap it, or gate the non-English pickers
> until review — owner's call, and it is now a shipping decision rather than a roadmap one.**

> ## PRIORITY BLOCK W-6 — set by the weekly review 2026-08-30. Supersedes W-5's *active* clauses below. W-5's standing rules (W-5.2's pick-list warning, W-5.3's archiving rule, W-5.5's re-read-the-count rule) are UNCHANGED and still binding. Read this first.
>
> **The week was, on craft, the best this project has had. 96 commits, build and tests green, not one
> regression, and a standard of adversarial self-checking — premises re-measured, controls planted,
> probes proven dead and replaced — that most funded teams never reach. This block is not about
> quality. It is about where that quality is being spent.**
>
> ### W-6.0 — the measurement this block is built on. Read it before disagreeing with the rest.
> Measured 2026-08-30 off the tree at `94b4914`, not read off the log:
> - `scripts/` is **15,480 lines**. The app's own code (`src/` minus `content/` and `locales/`) is
>   **6,589 lines**. The instruments are **2.3x the application they measure.**
> - This week: `scripts/` **+8,987** insertions, `src/` **+3,058**. `check-data.mjs` alone is **8,711
>   lines / 62 sections**.
> - **29 of the open backlog items** carry the phrase *"filed … by the run that"* — they are residuals
>   a run filed from its own work, not work derived from the launch plan. **15 open items say
>   "Downstream of O-1". 8 say "Zero live instances". 27 say "Honest priority: low".**
> - The last six runs form an unbroken chain: 146→147→148→149, then 150→151→152, then 153+154. **Every
>   link was filed by the run that closed the previous link.**
>
> **This is W-2's note-chain failure in its third costume.** W-2 caught direction coming from the
> previous run's "next run should pick" line. W-5.2 caught it coming from "continue the tranche".
> **It now comes from "close my own residual" — and W-5.2's remedy expired without being replaced,
> because it was written against item 93 and item 93 closed on 08-24.** A rule scoped to one item
> stops binding when that item does. This one is scoped to the shape instead.
>
> ### W-6.1 — ✅ CLOSED 2026-08-30 via route (a). The recipe this block used to carry is deleted, because it was the last known way to make `npm test` fail on a fresh clone.
> **What was true:** `npm test` exited 1 on a fresh clone — `§26: DECISIONS.md names
> drafts/income-hierarchy.en.md, which does not exist` — and the working tree was green only
> because the owner had that file untracked. **What is true now:** route (a) **tracked** it
> (`5d958ff`, 2026-08-30; re-verified 2026-09-06 with `git ls-files`), making the citation true
> rather than exempted. Route (c) — §26 resolving against the git index instead of the filesystem —
> shipped as **item 157**, and is the one that fixes the class. See item 154 for the two-direction
> measurement.
> ⭐ **The transferable finding, and it is this review's own error rather than a run's: an error
> message that prescribes a fix is a CLAIM about the fix, not a measurement of it.** This block
> authorized route (b) — §26's own suggested `path-ok` marker — sight-unseen, and **route (b)
> cannot work at all**: §26 fails a reference whose path is missing *and* fails a `path-ok` marker
> whose path is present, and a clone and the owner's tree are exactly those two mutually exclusive
> states. A scheduled run spent itself proving that (`90bfeaf`). §26's advice is wrong for every
> reference to a path that exists locally and not in the repo, and a weekly review is not exempt
> from measuring before authorizing.
> ⛔ **Do not write a fresh-clone recipe anywhere: `npm run clean-tree` IS the recipe** (Environment
> note, 2026-09-06). The prose recipe this block carried until now copied the gitignored
> `economic-cycles-v*.jsx` into the clean tree, which falsifies six `path-ok` markers at once and
> drops the exemption count to 13 against an expected 20 — **the priority block that existed
> because the suite failed on a fresh clone contained the only known way to make it fail on one**
> (re-measured three ways 2026-09-06 against `480b242`: real clone **exit 0**, `git archive` **exit
> 0**, `git archive` + that `cp` **exit 1, 7 × §26**). Adding `cp -R drafts` is the same defect
> wearing the other face — route (a) already ships `drafts/` inside `git archive HEAD`.
>
> ### W-6.2 PRIORITY — the residual-chain rule. This replaces W-5.2's ratio, which expired with item 93.
> **The rule, and it is about shape, not about any item:**
> 1. **A run may not take its own previous run's residual as its headline pick more than TWICE in a
>    row.** The third run picks from the launch plan, from the owner-facing items, or refills the
>    backlog (W-2's standing rule — still a legitimate, valuable whole run).
> 2. **A residual measured at "zero live instances" AND "honest priority: low" is a NOTE UNDER ITS
>    PARENT ITEM, not a numbered backlog item.** Numbering it makes a guard for a property that
>    currently holds compete for capacity with work that moves launch — and it is what grew the floor
>    in W-6.4. Items **120, 126, 140, 143, 144, 149, 152, 153** are hereby **PARKED**: leave the text
>    exactly where it is, do not pick any of them by default, and do not renumber anything.
> 3. **Every new check must name, in one sentence, the LEARNER-VISIBLE failure it would have caught.**
>    §50 blocks (i) and (j) pass this test cleanly — a stale caption an inch from the curve, and a
>    figure that inverts its own lesson, are both things a person would see. Item 152's proposed
>    regex over `LessonVisual.jsx` props does not obviously pass it. **If the sentence cannot be
>    written, the check is not due.**
> ⚠️ **What this rule is NOT saying.** The residual-filing *discipline* — closing an item and filing
> what you found rather than smuggling it into the same commit — is one of the best habits in this
> log and must not stop. **The defect is that the filed residual then becomes the next pick by
> default.** File it; do not turn around and pick it.
>
> ### W-6.3 — the instrument-to-app ratio is now a number to watch, not a rule to obey.
> No threshold is set, deliberately: several of this week's instruments were plainly worth it (§28c
> caught an invisible focus ring across the entire build; the a11y state matrix caught bars drawn 9px
> tall at 320px; §59 caught two safety guards blind to the start of every paragraph — all three were
> real, learner-visible, and shipped). **The number in W-6.0 is here so the next run that proposes a
> check has to look at it first.** Quote it, re-measure it, and say which side of it the proposal
> falls on.
>
> ### W-6.4 — the floor is over budget, and the CAUSE is W-6.2, not insufficient compression.
> `npm test` warns every run: the non-archivable floor is **313,522 b against a 250,000 b budget**,
> growing **+3,834 b per commit**. The backlog alone is **285,978 b** — it is now the floor. Archiving
> cannot touch it (W-5.3), and two compression passes have already run.
> **The link nobody has drawn: each residual filed under W-6.2's habit is a 2-4 KB richly-argued
> backlog item that its own author labels low priority.** That is the growth. **Compression treats the
> symptom; W-6.2 rule 2 treats the cause.** Item 115's two options for the owner remain open and this
> review does not pre-empt them.
>
> ### W-6.5 — ✅ closed as written, and then RECURRED. The live instance is W-7.3 above, which is open.
> **What was true (2026-08-30):** `market.json` sat at `asOf 2026-08-28` with no commit on 08-29 or
> 08-30, and this clause predicted the Sector screen would go stale on about 09-02. **It did not:**
> the job resumed, committing 08-31 and 09-01 (`55c0c15`, `18769e0`). **What is true now:** a second
> gap is open — no refresh commit since `20fde17` (`asOf 2026-09-04`), measured 2026-09-06 — and it
> is **W-7.3's**, not this one's. Item 74 has the mechanism; `STALE_AFTER_DAYS` is 4. Owner's
> scheduled job either way: flagged, not touched.
>
> ### W-6.6 — O-3 restated, because the scale changed again and the decision has not.
> The economy track is now **complete in all five languages** and the money track shipped four new
> lessons. `npm test` reports **es/ko/zh/ja at 100% reviewed, 0% human** — every word of four
> languages is unreviewed machine translation, and 48 of 176 lesson/language pairs are still condensed
> summaries rather than translations (item 93/94). The "(Beta)" decision in `DECISIONS.md` was made
> on 2026-08-11 about a smaller, static surface. **Re-affirm it or cap it — owner's call, unchanged
> and now larger.**

> ## PRIORITY BLOCK W-5 — set by the weekly review 2026-08-23. Supersedes the 2026-08-16 block below (W-1 through W-4 all closed). Read this first.
>
> **The week was strong and the direction is right; this block is about a stop line, a ratio, and four
> pieces of housekeeping.** The one real risk it named is that a single item consumes 100% of capacity
> with a tail long enough to eat the next two weeks.
>
> ### W-5.1 — ✅ **FULLY DONE 2026-08-24** (scheduled dev-agent). All three steps landed; the stop line held.
> **Outcome:** the economy phase **closed**, with the `essentials` remainder filed as **new item 94**.
> `npm run translation-completeness` reported **48 abridged pairs — es 12 / ko 12 / zh 12 / ja 12** and
> **0 abridged pairs anywhere in lessons 12-40**: the main path is fully translated in all five
> languages. Cost: **seven runs**, which is what W-5.1 budgeted.
> **The reasoning that still binds, and the reason to keep it after the work is done.** `economy`
> (29-40) is the **main path** since the 2026-08-18 product reversal; `essentials` (1-15) is the
> *optional* track. Finishing economy is a statable, checkable milestone and cost seven runs; finishing
> `essentials` costs roughly **twenty-four more runs**, on the optional track, before a single person
> has read a word of any of it (O-1). **Item 94 exists precisely so that continuing is a decision
> someone makes rather than a tranche that keeps going**, and W-5.2's ratio rule still binds on it.
> **Re-measure the rate before budgeting any of it** — the per-language rates do not transfer (`ko` ran
> at 0.379 added chars per English char, `zh` at 0.226, `ja`'s reference is 0.50); item 93 records that
> neither inherited the other's, and carries the fuller density bands.
>
> ### W-5.2 — ⛔ **EXPIRED 2026-08-24 when item 93 closed; REPLACED BY W-6.2 ABOVE. Do not act on
> the ratio below — it is scoped to an item that no longer exists.** The ⚠️ pick-list warning at
> the end of this clause is STANDING and still binds. Original text kept for the reasoning:
> **reserve one run in four for work that is not item 93.**
> Twenty of the week's last twenty-four commits were item 93. That is defensible for a sprint and
> corrosive as a habit: it is the W-2 note-chain failure in a new costume — direction stops coming
> from the backlog and starts coming from "continue the tranche". **Every fourth scheduled run picks
> from this list instead**, and says in its entry which one it took and why:
> - **W-5.5 / W-5.6 / W-5.7 below** — cheap, and two of them are documentation-integrity defects.
> - **Item 26** (Quizlet/Vocabulary design review) and **item 27** (re-scope: the money track's
>   visuals shipped, so the item as written no longer describes the gap).
> - **Item 76** and **items 70/71** — process items filed by runs that could not finish them.
> - A **backlog refill** is always a legitimate pick (W-2's standing rule, still in force).
> ⚠️ **The standing lesson this list taught, which is about pick lists and not about any item on it.**
> Item 67's and item 64's residuals sat on this list for seven days after the work was done, and three
> run entries copied the line forward verbatim before a run finally checked the items themselves. **A
> list of candidates is a claim about current state and goes stale exactly like a figure does — re-read
> a candidate's own item before picking it.** (Only the live line was corrected; the run-log entries
> that repeat it are dated records and stay verbatim, per §31.)
>
> ### W-5.3 — the archiving rule. ✅ **DONE 2026-08-23**, and the rule below is STANDING; leave it here.
> ⚠️ **The 600 KB in the next sentence is a DATED figure as of 2026-09-08.** The owner raised
> `FILE_CEILING` to **850,000 b** that day (`DECISIONS.md`, closing item 115). The rule's own
> date-vs-byte defect is untouched by that and is still item 115/121 territory; **read the live
> thresholds off `check-log-size.mjs`, never off this clause.**
> **The rule:** when `AGENT_LOG.md` exceeds **600 KB**, the next run moves run-log entries older than
> the most recent weekly-review boundary into `AGENT_LOG.archive.md`, in one commit that touches
> nothing else. That is a legitimate whole run. **Backlog items, the App summary and the Environment
> note are never archived.**
> ⛔ **This rule has a KNOWN DEFECT and has fired twice without moving anything. Read this before
> trusting it.** The trigger is a **whole-file byte count** and the action clause is a **date**, so
> nothing makes the two agree: on both 2026-08-23 and 2026-08-26 everything older than the boundary it
> names had already been archived while the file kept growing past the trigger. Rewording the clause
> once (rolling seven days → most recent review boundary) did not fix it, and **option (b), re-pointing
> the trigger at a run-log byte count, would not either** — it moves the trigger while the action
> clause stays date-based. A corrected rule must make the action clause **byte-driven**: archive whole
> days, oldest first, until the run log is under target. **That is a rule change and it is the owner's
> to make** — a run must not pick unilaterally, because it changes what every future run reads to
> orient. See **item 115** (the owner's two options) and **item 121** (`scripts/check-log-size.mjs`,
> which measures both budgets on every `npm test` and prints the whole-day cut plan without performing
> it).
> ✅ **A PASS RAN 2026-08-29 (scheduled dev-agent) — the rule above is UNCHANGED and its defect is
> still open; only the action was taken.** 2026-08-26 and 2026-08-27 moved to the archive (21 entries,
> 199,064 b), taking the run log from **330,738 b to 132,195 b**. The trigger acted on was **not** the
> 600 KB clause above — the file was 3,730 b under it — but `check-log-size.mjs`'s hard budget, which
> the run log would have hit in **1.9 commits**, at which point `npm test` exits 1 and *no run can
> commit anything*. The two rules disagreed about whether anything was due, and only the newer one
> could stop a build. **This does not settle item 115**, and a run must still not reword the clauses
> above. **The floor is untouched and is now the only budget over its limit: 265,532 b of 250,000 b.**
✅ **A SECOND PASS RAN 2026-08-30 (scheduled dev-agent).** 2026-08-28 moved (12 entries, 122,768 b),
run log **256,308 → 133,567 b**, file **597,412 → 474,671 b**. Same shape as the 2026-08-29 pass: the
trigger acted on was the *measured* warn budget, not the date clause, which was a no-op for a fourth
time. **The defect in the rule above is still open and still the owner's (item 115).**
✅ **A THIRD PASS RAN 2026-09-01 (scheduled dev-agent).** 2026-08-29 moved (10 entries, 85,449 b),
run log **266,511 → 181,070 b**, file **576,464 → 491,023 b**. The run-log budget is now CLEAR at
72.4% of warn; the floor is untouched at 309,953 b and remains the only budget over its limit
(item 115, the owner's). Same shape as both earlier passes — the trigger acted on was the measured
warn budget, and the date clause was a **no-op for a fifth time**.
✅ **A FOURTH PASS RAN 2026-09-03 (scheduled dev-agent).** 2026-09-02 moved (23 entries, 185,529 b),
run log **236,983 → 51,449 b** (94.8% → 20.6% of warn; 1.46 → 22.3 runs of headroom), file
**603,842 → 418,308 b**. Containment 23/23 against `git show HEAD:AGENT_LOG.md`, 0 leaked, 5 retained,
one-byte plants dead 0/23. The floor is untouched at **366,859 b** and remains the only budget over
its limit (item 115, the owner's).
⛔ **New evidence for item 115, and it is the strongest yet: this is the first firing where the 600 KB
whole-file trigger was genuinely OVER — 603,842 b — and the pass was STILL a no-op under the rule's
own action clause**, which moves entries older than the most recent review boundary (W-6's, 2026-08-30)
when both live days were after it. **Triggered and inert at the same time**, for the sixth firing
running. The earlier five no-ops could be read as the trigger merely being early; this one cannot.
The pass acted on the measured warn budget, as the four before it did. **No clause was reworded.**
⚠️ **WITHIN-DAY ORDER — REWRITTEN 2026-09-08 (ninth pass), because the instruction that stood here
would have corrupted that pass.** It read: *"within a day the archive reads OLDEST-FIRST, reversing
the live log's newest-first … A pass that appends a day verbatim ships it backwards. Reverse the
day."* **Both of its premises are now false, and each was measured this time rather than re-read.**
(1) **The eighth pass did NOT reverse.** Its `## Archived 2026-09-06` section is heading-for-heading
identical to the live file at `82be17d` (18/18, `cmp` on the extracted heading lists) — a verbatim
append. (2) **The live log's within-day order FLIPPED on 2026-09-07, from newest-first to
oldest-first**, and nothing recorded it: on 09-06 the first entry in the file is the 20:11 commit and
the second is 18:08 (descending), while on 09-07 the first is the 00:24 commit and on 09-08 all nine
entries sit in exact ascending commit order. Verified against `git log` author timestamps, not file
position (item 142).
✅ **So the rule is now simply: append the day VERBATIM and reverse nothing.** That is what the
archive header already promises ("these are the original entries, moved verbatim"), it is what the
eighth pass actually did, and it is what keeps each archived day a faithful record of how the live
file read — including the 09-06/09-07 direction change, which the archive now preserves rather than
smooths away. ⛔ **Do not "fix" the archive to a single uniform direction**: those days genuinely were
written in opposite orders, and flattening them would make the archive disagree with history.
⚠️ **The 2026-09-05 incident the old note cited is unchanged and is why this still needs a reader:**
`npm test` passes 0 failures on a section in either direction, so nothing enforces this. The check
that survives is the one that does not depend on which direction is current — **diff the archived
day's heading list against the live file's for that day at the commit before the cut, and require
them equal.**

⛔ **But the reason this pass nearly did not happen is the durable part, and it is a defect in the
instrument, not in the rule.** The previous two runs both read the script's own headroom line and
concluded the pass could wait: it reported **101.3 runs** of room. The honest figure was **6.6**.
See the note under **item 121** — the projection divided headroom by a mean that includes archiving
commits, so *the act of archiving made the next archiving pass look unnecessary*. **Fixed this run.**
⚠️ **AND A NOTE THE NEXT PASS MUST READ, filed here rather than as a numbered item (W-6.2 rule 2).**
**`npm test` cannot detect archive loss.** Proven by plant, not by inspection: deleting a whole
9,168 b entry from `AGENT_LOG.archive.md` and re-running the suite gives **0 failures**. Nothing
checks that what left the run log arrived in the archive. **So "tests pass" is not evidence that an
archiving pass was faithful** — the only evidence is a verbatim containment check of every moved
entry against a pre-cut copy, plus a corrupted-plant negative. Do both, in-run, and report the count.
✅ **The 2026-09-01 pass did exactly this and reported 10/10** — and improved the recipe in one way
worth keeping: **the pre-cut copy does not have to be a scratchpad file.** `git show HEAD:AGENT_LOG.md`
IS the pre-cut copy, so the whole containment proof is reproducible from the repo by a reviewer who
was not present for the run. A scratchpad copy proves it only to its author.
**No check was built for this** (W-6.2 rule 3: no learner-visible failure; W-6.3: `scripts/` is
already 2.3x `src/`). If a future owner decision makes archiving routine enough to be worth guarding,
this note is the case for it.
✅ **A FOURTH PASS RAN 2026-09-01 (scheduled dev-agent).** 2026-08-30 and 2026-08-31 moved (18
entries, 181,059 b), run log **246,225 → 65,166 b** (98.5% → 26.1% of warn), file **571,669 →
390,610 b**. The date clause was a **no-op for a sixth time** — the most recent review boundary is
2026-08-30 and nothing in the log predated it — so the trigger acted on was again the measured warn
budget, at **0.34 runs of headroom**. **Two days were moved where one would have cleared the budget**,
and that is a judgment a future pass should repeat or refuse deliberately rather than inherit: one day
buys about 7 runs at the measured +11,052 b/commit of writing, which at this cadence is half a day and
makes the pass a daily chore; two days buy **16.7**. Nothing is deleted either way, and the floor is
untouched at **325,444 b** (item 115, the owner's).
**Containment: 18/18**, re-derived from `git show HEAD:AGENT_LOG.md` per the recipe above rather than
from the transform's own buffer, **with two plants, both fired**: one character changed inside a moved
entry → 17/18, exit 1; a whole 6,058 b entry deleted from the archive → 17/18, exit 1. Both plants were
written to scratchpad copies of the archive and never to the file.
⚠️ **The archive's own title had been stale since the 2026-08-29 pass** — it read
`(2026-08-01 → 2026-08-28)` while the file held entries through 08-29. Corrected to 08-31 this run.
That title is the one line in that file every reader passes without reading, which is why it rotted
through two passes that each had it open.
> ⚠️ **And a fact the cut plan cannot see, learned by cutting: A DAY IN THE RUN LOG NEED NOT BE
> CONTIGUOUS.** 2026-08-27 was two blocks 367 lines apart, because the log switched from append-order
> to prepend-order mid-day. Taking "a day" as one region would have split it; concatenating blocks in
> file order would have written the archive out of sequence. **Order entries by their commit
> timestamps, not by their position in the file.** Filed as **item 142**.
✅ **A SIXTH PASS RAN 2026-09-05 (scheduled dev-agent).** 2026-09-04 moved (16 entries, 172,235 b),
run log **244,006 → 71,770 b** (97.6% → 28.7% of warn; **0.59 → 17.4 runs** of headroom), file
**650,705 → 478,469 b**. Containment **16/16** byte-identical against `git show HEAD:AGENT_LOG.md`,
0 leaked, 6 retained; the mover was proven first on a *planted* copy (16 MOVE + 6 KEEP plants, each
landing exactly once) and its two refusal guards fired for the right reason. The date clause was a
**no-op for the eighth firing running**; the trigger acted on was the measured warn budget, as in all
five previous passes. **No clause was reworded.** The floor is untouched at **406,699 b**.
✅ **A SEVENTH PASS RAN 2026-09-06 (scheduled dev-agent).** 2026-09-05 moved (14 entries, 147,690 b),
run log **289,013 → 141,323 b** (115.6% → 56.5% of warn; **7.3 runs from the 350,000 b FAIL** → 12.1 runs
of headroom). Containment **14/14** byte-identical against
`git show HEAD:AGENT_LOG.md`, 0 leaked, 16 retained, each landing exactly once; the whole-corpus
non-blank-line multiset across both files is unchanged (md5 `6789576d…`, 4 blank lines normalized at
entry boundaries) and the never-archived floor is **byte-identical** (md5 `2dccb4a5…`). The mover was
proven on a planted copy first (14 MOVE + 16 KEEP plants, a dead plant returning 0 so absence is real)
and both refusal guards fired for the right reason while leaving the files identical. **Order confirmed
against `git log` timestamps, not just by reversal** — oldest `ba7fd0d` 00:15 opens the section, newest
`a01246b` 22:19 closes it. The date clause was a **no-op for the ninth firing running**; the trigger
acted on was the measured warn budget, as in all six previous passes. **No clause was reworded.**
**The floor: the archiving MOVE took 0 b out of it — byte-identical, proven above.** What moved it
is this run's own writing into it: the collapse above **−574 b**, this record **+2,075 b**. ⚠️ **The
resulting total is deliberately NOT retyped here.** W-7.2 rule 4 exists because a block measured its
region *before* inserting itself into it, and every correction I made to that figure changed it again.
**Read `check-log-size.mjs`'s MEASURED line** (floor, backlog, run log — generated every `npm test`)
and compare the backlog against W-7.2 rule 5's **425,473 b** baseline for 2026-09-13.
✅ **A NINTH PASS RAN 2026-09-08 (owner-directed: "do the archiving pass next").** 2026-09-07 moved
(17 entries, 167,613 b), run log **250,908 → 83,295 b** (100.4% → 33.3% of warn), file **706,382 →
538,769 b**, leaving 2026-09-08 as the only live day. Conservation proven the reversible way:
re-inserting the block **read back out of the archive file** reassembles byte-identically to
`git show HEAD:AGENT_LOG.md` at 706,382 b, with a one-character tamper as the negative control so
"identical" is a comparison that can fail; containment **17/17** headings present in the archive, 0
left behind. The eighth pass recorded itself only in the run log, which this pass has now archived —
its numbers are in `## Archived 2026-09-07`. **No clause was reworded**; the within-day order note
above WAS rewritten, and that is the pass's real finding rather than the cut.
⛔ **This pass answers the note below, and the answer is "not yet, and here is the evidence".** A
mover scripted on 2026-09-06's convention would have **reversed 2026-09-07 and corrupted it**: the
live log's within-day direction flipped that same day, and the standing instruction to reverse was
already false when it was read. **Freezing a hand-recipe into a script is only safe once the recipe
has stopped moving** — this one moved twice in three days (the 09-05 inverted section, then the
direction flip). The step that would actually have caught both is not the mover but the *assertion*
above: archived day == live day at the commit before the cut. Build that first, and the mover second.
✅ **A TENTH FIRING, 2026-09-08 (owner-directed) — NOTHING WAS CUT**, because the only live day was
the one it stood in and the plan may never move every day. Recorded here because its run-log entry
has now itself been archived.
✅ **AN ELEVENTH PASS RAN 2026-09-09 (scheduled dev-agent).** 2026-09-08 moved (**20 entries,
167,824 b**), run log **248,004 → 80,180 b** (99.2% → 32.1% of warn; **0.23 → 19.4 runs** of
headroom), file **680,646 → 514,806 b**. `npm test` warnings **4 → 3**: the log-size warning this
pass exists to clear is gone, and the 3 that remain are the standing translation/option-length ones.
The date clause was a **no-op for the eleventh firing running** — every live entry was newer than
W-7's boundary — and the trigger acted on was the measured warn budget, as in all ten before it.
**No clause was reworded.**
⛔ **The pass's finding is that the cut was NOT the shape the instrument reported, and one character
caused it.** `check-log-size.mjs` had been reporting **2 days in 4 regions, "NOT CONTIGUOUS"**, with
its own warning that such a cut "is not obvious". It was wrong about the log, not about itself: the
entry for item 174 was headed `### 2026-09-09` while the commit that wrote it (`4e08fd8`) is
authored **2026-09-08 20:12**. Corrected before the cut, the run log is **1 day in 1 region**. The
measurement that found it — all 27 live headings against the author date of the commit that added
each, **26 agreed, 1 did not** — is recorded under **item 174** with the relative-day class it
belongs to.
⭐ **AND IT ANSWERS THE NOTE BELOW, in the direction the note did not expect: the recipe still has
not stopped moving, so the mover is still not due.** A script frozen on the ninth pass's recipe
("append the day verbatim, reverse nothing") would have taken this day by its heading dates, moved
**19 of 20 entries**, and left one 09-08 entry live wearing a 09-09 heading — a silent, permanent
corruption of exactly the kind the note says a script would never make. **The recipe moved a third
time in four days.** What DID transfer is the ninth pass's own prescription: the assertion was built
first and the move second. Both ran this pass — reconstruction of the run log byte-for-byte from
live + archived, and the archive proven append-only — each with a planted negative control (a
7,484 b archive deletion; a one-line live deletion) that fired on the right proof and only the right
proof. **They stayed in the scratchpad, deliberately** (W-6.2 rule 3: no learner-visible failure;
W-6.3's ratio) — and the controls, not the scripts, are the part worth re-deriving.
⚠️ **One instrument bug, stated because it nearly became a false alarm.** The first reconstruction
check anchored on `indexOf("## Run log")`, and that string occurs **3 times** in this file — twice as
prose inside the backlog — so it sliced from a backlog mention and reported a mismatch that did not
exist. Anchor on the heading (`\n## Run log\n\n`, which occurs once) and carry the occurrence count
as a control.
✅ **A TWELFTH PASS RAN 2026-09-11 (scheduled dev-agent).** 2026-09-09 moved (**11 entries,
120,733 b**), run log **246,646 → 125,913 b** (98.7% → 50.4% of warn; **0.43 → 15.8 runs** of
headroom), file **680,160 → 559,427 b**. The level line still read green; what fired was the
instrument's *rate* WARN ("less than ONE run's worth of writing"), caused by the previous run's own
entry. One day cleared it, so one day moved. The date clause was a **no-op for the twelfth firing
running**. **No clause was reworded.**
**The recipe did not move this pass.** The eleventh pass's recipe was applied unchanged: all 27 live
headings matched the commits that added them by count, order and subject, and every day was one region.
The proofs were re-derived from `git show HEAD:` copies: the block read back out of the new archive
rebuilds HEAD's live file byte for byte, the new archive is HEAD's plus the heading plus the block cut
independently from HEAD's live file, 11/11 headings sit once in the archive and zero times live, and
everything above the run log is byte-identical. A one-character archive tamper failed only the two
archive-reading proofs, and a one-line live deletion failed only the reconstruction.
**On the note below: one pass without a change is not "stopped moving".** The mover and the proof
stayed in the scratchpad for the note's own W-6.3 reason. If the thirteenth pass also needs no recipe
change, put the automation question to the owner rather than deciding it in a run.

✅ **A THIRTEENTH PASS RAN 2026-09-12 (scheduled dev-agent).** 2026-09-10 moved (**5 entries,
37,166 b**), run log **271,710 → 234,544 b** (108.7% → 93.8% of warn), file **706,725 → 669,559 b**.
The level WARN fired and the instrument named the cut; one day cleared it, so one day moved. **No
clause was reworded and no budget was touched.** Two scheduled runs had deferred this while naming
it, which is why it was over the warn line rather than approaching it.
**The recipe did not move this pass either — so the question the twelfth pass parked is now DUE, and
it is the owner’s.** That pass wrote: *“If the thirteenth pass also needs no recipe change, put the
automation question to the owner rather than deciding it in a run.”* It needed none. The condition is
met and the question is filed as **O-6** in the owner block above — not decided here.

✅ **A FOURTEENTH PASS RAN 2026-09-12 (owner-directed: "do the archiving pass now").** 2026-09-11
moved (**21 entries, 169,594 b**), run log **269,208 → 99,614 b** (107.7% → 39.8% of warn), file
**706,640 → 537,046 b**, leaving 2026-09-12 as the only live day. Four proofs true against
`git show HEAD:` copies, **three** plants each failing exactly the proofs they target. **No clause
was reworded, no budget touched, no script changed** — the date-vs-byte defect is still open and
still the owner’s (items 115/121); **O-6 is unchanged and still unanswered.**
⛔ **The finding is a NEW failure mode for the hand recipe, and it is the strongest evidence O-6 has
yet.** The mover computed line offsets in **UTF-8 bytes** and then used them to `.slice()` a **JS
string**, which indexes UTF-16 code units — with this file’s em-dashes, arrows and emoji that cut
**5,089 b more than the block**. It was caught by an arithmetic assertion (`live shrank by EXACTLY
the block`), not by eye, and the earlier `cutFrom === 0` guard separately refused to delete a 1 b
preamble. **Both are errors a thirteen-times-correct hand recipe made on the fourteenth run**, in the
step the twelfth pass’s note says a script would never get wrong. The recipe DID move this pass —
so the twelfth pass’s stated condition for escalation is not re-triggered, but the cost side of O-6
just got cheaper to argue.
✅ **A FIFTEENTH PASS RAN 2026-09-15 (scheduled dev-agent).** 2026-09-12 moved (**19 entries,
179,098 b**) at 98.4% of warn, 0.56 runs left. Run log **245,993 → 66,895 b**; four proofs true,
three plants each failing only their targets. Byte-space mover from the start, with zero assertion
failures. No clause, budget or script changed; **O-6 is unchanged and still unanswered.**
✅ **A SIXTEENTH PASS RAN 2026-09-18 (scheduled dev-agent).** 2026-09-13 → 09-15 moved (**10 entries,
71,480 b**) at 100.4% of warn. Three days where the plan named one: one day bought 5.3 runs, three buy
8.6. Run log **251,016 → 179,536 b**; four proofs true, three plants failed only their targets. No
clause, budget or script changed; **O-6 still unanswered.**
✅ **A SEVENTEENTH PASS RAN 2026-09-19 (scheduled dev-agent).** 2026-09-17 moved (**8 entries,
84,479 b**) at 101.5% of warn. One day, as planned: it buys 10.3 runs, and 09-18 holds the notes the
live chain still cites. Run log **253,749 → 169,270 b**; four proofs true, three plants failed only
their targets. No clause, budget or script changed; **O-6 still unanswered.**

📝 **Note for the next pass, filed rather than built (W-6.2 rule 2 — a NOTE, not a numbered item).**
Seven passes have each reimplemented the move by hand, and the one defect that has actually shipped —
the inverted 09-04 section — is the step a script would never get wrong. This repo has twice concluded
that a standing manual recipe belongs in a script (`npm run clean-tree`, `npm run deploy`: *"nobody
should have to remember"*). **The counter-argument is W-6.3**: `scripts/` is already ~2.2x `src/`, and
W-6.2 rule 3 asks what learner-visible failure it would catch — **none; no learner can see an
out-of-order archive.** So it is not due as a *check*. It may be due as *automation of a standing
action*, which is a different question, and this note exists so the next pass decides it deliberately
instead of hand-rolling an eighth mover. A working one is in this run's scratchpad, not committed.

> **Why the shape of this file changed underneath the rule.** W-3 wrote it on 2026-08-16 when the run
> log was **~93%** of the file. By 2026-08-26 the backlog was the larger half, so archiving every
> run-log entry still left a floor no archiving pass could reduce. **That floor is the number to watch,
> and only a backlog-compression pass can move it.**
>
> ### W-5.4 — ✅ **DONE 2026-08-24** (scheduled dev-agent). 37 `##` run entries demoted to `###` across both files, plus their **276 subsections to `####`** — which the item as written did not ask for.
> The run log is now uniformly `## Run log` > `### entry` > `#### subsection`. `check-backlog.mjs`
> finds the backlog by scanning to the next `^## `, so a `##` entry landing above the Environment note
> would silently truncate the check — that is why the level matters.
> ⚠️ **Method note for the next structural pass, and the reason this item is worth keeping.** Measured
> before editing, the fix as scoped **would have made 36 entries worse**: the 37 `##` entries were
> correctly nested internally while the newer `###` entries were flat, so demoting only the entry line
> would have traded a top-level defect for a same-level one. **Measure the *shape* — entry level AND
> child levels — not just the level of the line the item names.** A per-entry child-level tally is what
> exposed it; counting `^## ` alone cannot. Fence-awareness was checked too (0 headings inside code
> fences, fences balanced in both files), since this log is full of pasted output.
>
> ### W-5.5 — ✅ **DONE** (headline), by the item-93 runs. **The standing rule below is STANDING; leave it here.**
> The item opened at **"68 of 160"** against a measured 62 — a count quoted in prose that nothing
> re-derived. **The rule: re-read the count off the script and update BOTH the headline AND the
> stop-line box inside item 93, in the same commit.** The box is the second place, and a premise
> correction on 2026-08-23 found it drifted to 56 while the headline was correct — the first version of
> this rule named only the headline and so did not cover it.
>
> ### W-5.6 — ✅ **DONE 2026-08-23** (scheduled dev-agent). `LAUNCH_READINESS.md` §10.4 now carries item 93's finding.
> §10.4 now publishes the per-language reference ratios, the abridged-pair count, and — the part that
> makes the work schedulable — the **concentration** of the shortfall, instead of framing the
> five-language surface as undifferentiated "maintenance debt". Against nothing, `zh` at 0.28x reads as
> Chinese being compact; against `zh`'s own fully-translated reference of 0.35x it means a fifth of the
> content is absent. **A ratio without its reference is not a measurement** — that is the transferable
> part.
> ⚠️ **Two premise corrections from re-measuring, both worth keeping because both look like bugs and
> are not.** (1) `LAUNCH_READINESS.md` says the build fails if §10.4's character sentence disagrees
> with live content, while `check-data.mjs` §11b says character counts are *deliberately not guarded*.
> **Both are true and they are different guards** — `refresh-readiness.mjs --check` owns the character
> sentence, `check-data.mjs` §11b owns the coverage percentages and explicitly excludes char counts.
> (2) `refresh-readiness.mjs` and `translation-completeness.mjs` report **different English corpora —
> 137,249 vs 140,700 characters.** The gap is **exactly the section headings (3,451 en chars, proven by
> direct computation with a control)**: the first counts bodies + takeaway + thinkAbout, the second also
> counts headings. **The ratios survive it** (es 0.981 vs 0.985, ko 0.469 vs 0.470, zh 0.294 vs 0.295,
> ja 0.359 vs 0.361), so the two can be quoted in one row — but only because that was checked, and
> §10.4 now says so.
> ⚠️ **ANNOTATION 2026-09-04 (scheduled dev-agent) — the clause above is a dated record and stays
> verbatim (§31 / item 91); this note exists so the next run does not copy its numbers forward again.**
> **Every figure in (2) has since moved**: re-measured today the two corpora are **150,608 vs 154,302**
> and the gap is still **exactly the section headings**, now **3,694** — the *claim* held, all four
> *numbers* did not. Item 89's paragraph and §10.4's note were the two places they had been retyped,
> and by today they had drifted from each other as well (this clause says `ja 0.359 vs 0.361`; §10.4
> said `ja 0.412 vs 0.412`). **§10.4 no longer restates any of them** — the note there now carries the
> claim and names `npm run readiness` / `npm run translation-completeness` instead, so there is nothing
> left to go stale. **Do not "correct" the numbers above; they are what was true on 2026-08-23.**
>
> ### W-5.7 — note only, no action: four uncommitted US-English edits are in the owner's working tree, and two of them touch protected text.
> `DECISIONS.md` and `LAUNCH_PLAN.md` each carry two unstaged one-word changes (`judgment`→`judgment`,
> `catalog`→`catalog`, `theater`→`theater`, `color`→`color`). **The reviewer did not touch them and
> no run should.** Flagged because two of the four fall inside the exception item 91 deliberately
> honored — quotations and dated records stay verbatim: the `catalog` edit is inside a blockquoted
> **dated verification note** whose own next sentence reads *"Deliberately not corrected: rewriting a
> dated verification falsifies it"*, and the `color` edit rewrites a **quotation** of the old §3.1.2's
> opening line (`"One accent colour per lesson/phase"`), which makes the quotation no longer a  <!-- us-english:allow: verbatim quote -->
> quotation. **Owner's call, and only the owner's.**

> **PRIORITY BLOCK — weekly review 2026-08-16. ✅ ENTIRELY CLOSED (W-1, W-2, W-3, W-4), superseded by
> W-5 above. Kept only for the four standing rules below; the work chronology is in the run log.**
>
> **W-1 standing rule — browser verification is available to scheduled runs. Use it on every UI change.**
> This block existed because of a *regression in what the agent knew about its own environment*: a run
> proved live browser verification worked, and two later runs then asserted from memory that
> `preview_start` is unavailable to unattended scheduled runs and deferred verification to "a future
> interactive session". **Both were false**, and the bad assumption silently degraded the verification
> standard of six shipped UI features. **The rule: a run that changes rendered UI must either verify it
> in a live browser using the Environment note's technique, or state specifically what it tried and
> what error it got — never assert a capability limit from memory.**
>
> **W-2 standing rule — refill the backlog rather than extending a note chain.**
> Seven of eight consecutive runs picked their work from the previous run's "Next run should pick" line
> rather than from this backlog. That chain produced good work, but it is a structural failure: the
> *backlog* stops being the place direction lives, and "remaining actionable areas are thin" becomes a
> symptom of an unrefilled backlog rather than of a finished product. **A run that finds nothing to
> pick should write backlog items** — re-read `LAUNCH_PLAN.md` §4.3/§5/§9 and propose Phase-0-facing
> work — **rather than extend a note chain. That is a legitimate, valuable run.**
>
> **W-3 — the run log's first archive, and the compression precedent this file keeps re-using.**
> Superseded operationally by W-5.3's rule above. What still binds is the **compression method**, first
> applied here to items 17 and 24 (63 and ~80 lines down to 27 and 39): keep each item's current
> status, its standing guidance and its reproducible method; drop the accreted "Update, `<date>`"
> chronology, which is not lost because it is in the run log. Deliberately **kept** in that pass: item
> 24's verbatim owner intent (the "wise rather than impulsive" quote) and its §10.1 tension guidance,
> item 17's reproducible measurement method and its `lessonContent.money` chunk-size caution, and both
> items' failure-mode warnings. ⚠️ **Two staleness bugs surfaced only because someone compressed:**
> item 17's "118/120 minutes" and **item 24's lesson-id references, which predated the 2026-08-14
> renumbering and were simply wrong**. **Lesson ids quoted in pre-2026-08-14 run-log entries are stale;
> `src/content/lessons.js` is the source of truth.**
>
> **W-4 — small correctness/a11y cleanups. ✅ FULLY CLOSED 2026-08-16**; six items, all verified in a
> live browser before and after. Two are worth remembering as method: the glossary-row `aria-label`
> finding was **CONFIRMED against the live accessibility tree, not by reading code** (removing the
> label in the live DOM made the suppressed definition text appear), and `MarketSignals.jsx`'s dead
> `counterReset` was **confirmed inert in a live browser before deleting**, with the rendered list
> byte-identical afterward. See the run log.
>
> **Not a priority, and deliberately so:** more lesson content. Both §4.3 content clauses are met. A run
> that wants to add or deepen a lesson must first say which *unmet* gate it moves — there currently is no
> content-side gate left, so the honest answer is "none." The single remaining Phase-0 clause is item 18's
> ≥40% lesson-1 completion rate, and it is blocked on an owner action (an analytics provider account), not
> on more content. **Item 18 is now the entire critical path to ending Phase 0** — flag it to the owner in
> every run's output until it moves.

> **BACKLOG REFILLED 2026-08-17 (owner-directed), items 55–59.** Derived by reading `LAUNCH_PLAN.md`
> §0–§11 end to end and checking each clause against the actual `src/` tree — not carried forward from a
> run-log note. Every one names the plan clause it serves, every one is unblocked today, and **every
> number below was measured, with a control where the measurement could silently return zero.** They are
> listed in value order; a run may disagree, but should say why.
>
> **Two candidates were measured and NOT filed, which is half the value of a refill:**
> - *§3.3's opt-in daily reminder.* It does not exist — but `src/lib/useAppState.js:188` already says so
>   in a comment, and correctly attributes the blocker to the **held §2.1 platform decision** (a static
>   web page cannot notify a closed tab without a service worker and push infrastructure). The code is
>   already honest; filing an item would just restate it. **Owner-blocked, not backlog work.**
>   > ⛔ **PREMISE CORRECTED 2026-08-31, and this bullet is the reason the defect lived 28 days.**
>   > *"The code is already honest"* was measured on the **comment**, not on the **string a learner
>   > reads**. The comment was honest to a developer; the button underneath it said **"Remind me
>   > tomorrow"** in all five languages — `ko` *"내일 알림 받기"* and `zh` *"明天提醒我"* say **notify
>   > me** outright — and it fires on the first lesson completed each day, which for a new learner is
>   > the first lesson they ever finish. **Two conclusions in this bullet were each right about one
>   > surface and wrong about the other:** "already honest" was true of the comment and false of the
>   > UI, and "owner-blocked" was true of the *reminder feature* and false of the *copy* — rewording
>   > a button needs no platform decision. **The transferable part, which this log has now paid for
>   > in a fourth costume (item 108's proxy, §28c's focus ring, the VIX bands): a developer-facing
>   > comment is not evidence about the learner-facing surface it sits above.** Fixed 2026-08-31 —
>   > the CTA is now a commitment the learner makes ("I'll be back tomorrow"), true as shipped, with
>   > `optedIn` unchanged so a real reminder feature can still read it. The reminder itself remains
>   > correctly owner-blocked. (The `:188` pointer is also stale — the block is at `:216-233` today.)
> - *§3.0.7 WCAG AA contrast.* `theme.js` claims "Contrast for both palettes is verified in
>   `index.css`", and `index.css:91` points at a "contrast note above" **that does not exist**. So the
>   claim is unverifiable as written — but computing it says the claim is **true**: every ink×surface and
>   ink-on-fill pair in both palettes clears 4.5:1, **0 violations**. Filed as **59** at the bottom, and
>   deliberately marked low value: it guards a property that currently holds, which is worth doing
>   cheaply and worth nobody's afternoon.

55. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

56. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

57. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

58. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

59. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

63. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

72. **🟡 DEV-AGENT HALF DONE 2026-08-17 (scheduled dev-agent). The build is deployable and the
    clicks are written down; the OWNER HALF — choose a host, drag the folder, hold the URL — is the
    only thing left and it cannot be done from here. Keep flagging it in every run's output until it
    moves, alongside item 18. Do not re-pick this item to "improve" the deploy docs; the refuting
    number is a URL, and no amount of further writing produces one.**

74. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".
73. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

77. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

84. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

87. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

85. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

86. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

80. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

81. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

82. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

83. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

79. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

78. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

88. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

89. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

90. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

91. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

92. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

93. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

94. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

96. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

97. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

98. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

102. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

103. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

104. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

105. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

115. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

114. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

113. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

112. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

111. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

110. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

109. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

123. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

124. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

125. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

127. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

128. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

129. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

131. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

134. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

136. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

137. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

135. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

132. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

133. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

138. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

139. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

146. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

147. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

181. **✅ Closed 2026-12-30 (dev-agent).** `fetch-market-data.mjs` drops bars dated on an NYSE-closed day (`src/lib/marketData/tradingCalendar.js`, Rule 7.2 by rule) before windowing, takes `asOf` from SPY's last kept bar, and writes nothing when that session is already in the file. Both holiday shapes proven with fixtures and controls; the calendar matched 2,260 Tiingo SPY sessions 2018–2026 exactly. Premise correction: Tiingo no longer serves the 12-25 bar, so its shape was unmeasurable and the fix keys off the calendar; the no-filter control reproduced the 12-25 run's SPY 6m +2.1% → +0.5%. ⚠️ Owner, not runs: on a no-new-session day the market task's plumbing commit would be empty if a run ignored the skip message. Details are in that day's run-log entry.

180. **✅ Closed 2026-11-09 (dev-agent).** The §9.3 audit that fell due 2026-11-07 ran two days late. All 17 `CLAIMS.md` rows were re-measured with controls and moved to 2026-12-05, each with one dated line, plus a short "The 2026-11-09 review" section. Nothing was refuted. Seven rows (A3 by half) are still blocked on O-2, and the live bundle still ships `provider:"none"`. `npm test` is back to 1 WARN. Details are in that day's run-log entry. ✅ **The 12-05 pass ran 2026-12-31** (W-20.1(c)): rows re-measured, nothing refuted, next date 2027-01-30.

179. **[UX/a11y — filed 2026-11-07 by the run that fixed `CycleChart`] The other SVG chart labels are still below caption size on a phone, and none follow the text-size setting.** SVG `<text>` is sized in viewBox units, so its rendered size is `fontSize × min(width/vbW, height/vbH)`, independent of `fontScale`. `a11y-sweep.js`'s `textOverflow` skips SVG on purpose (exclusion 1), so nothing measures these. Measured live 2026-11-07, served build, es and en, 320px: (a) **`YieldCurve` four-up grid** (Reference → Market dashboard), `fontSize="7"` in a 140×75 viewBox at `maxHeight` 64. The tenor labels 2Y/10Y/30Y render at **5.7px**, and at no more than 6.0px at any width (the height bound 64/75 caps them). Tried live at 12 units, they come out at 9.8px with no overlap and no clipping. **But** lesson 36 renders the same component at `maxHeight={190}`, where 7 units already come out at 13px, so the size must depend on the call site, not on one literal. (b) The `fontSize="9"` axis/end labels of `growthCurve` (L3), `preferenceFlip` (L23) and `splitBand` (L12) render at **7.6px** at 320px and ~9.3px at 375px. (c) `CycleChart`'s phase names are now 9.3–9.7px, but they still don't scale with the text-size setting. The app's smallest HTML text is `caption`, 12px × `fontScale`. **Measure with the run-log 2026-11-07 instrument** (clip, label-to-label overlap, path points inside a label box, each with a planted control), in all five languages, before and after. ✅ **(a) CLOSED 2026-11-08:** `YieldCurve`'s tenor labels sit under the axis, sized per call site (`tickSize`: the grid's 12 units render 9.8px at 320px and 10.2px at 375px; lesson 36 keeps 7 → 13.1px), and follow the text-size setting up to its 130% ceiling via `font-size: min(<n>rem, <n×1.3>px)`, with the strip sized on the font's em box for that ceiling. The premise held (5.7px) and was sharper: at HEAD the Steep curve ran through "2Y" on both call sites (15 path points). Costs: grid cards +13px at 320px, lesson figure +15px. ✅ **(b) CLOSED 2026-11-10:** the premise held (all seven labels 7.62px at 320px, scale 0.847). The end/axis labels of L3, L12 and L23 are now an HTML caption row under each plot (`AxisEndLabels`, the `TradeoffPlot`/`BalanceBand` precedent): 12px × the text-size setting, wrapping, flush with the axis ends. L23's marker label stays in the SVG at `min(0.75rem, 15.6px)` → 10.2px at 320px. Each SVG is now `height: auto` in a wrapper capped where the old fixed height bound, so plot scale is unchanged at every width and the phone letterbox is gone. §70 (f) now expects 0 SVG `<text>` nodes in SplitBand, like §71 (d). **Still open: (c)** (optional, W-15.2). It would be this residual's third run in a row, so under W-6.2 rule 1 the next run picks elsewhere. Unmeasured, noted rather than filed: `TradeoffPlot`, `NestedCycles` and `SunkFork` still use a fixed pixel height, so at tablet width their SVG letterboxes and `TradeoffPlot`'s HTML end labels may sit outside its rail ends.

178. **[Content/i18n — filed 2026-11-01 by the run that fixed the ko half] A glossary name the lessons don't use can't be found by search, and its chip names a word that isn't on screen.** `Glossary.jsx`'s search matches only the English key or the localized `s`. ko is fixed: `Savings Account` was 예금 계좌, which no lesson says, while the lessons say 저축 계좌. **Open, measured 2026-11-01:** (a) **ja** uses four words for a savings account across `*.ja.js`, `kidsContent`, `glossary` and `moneyVisuals`: 貯金口座 11, 貯蓄口座 8, bare 預金口座 7, 普通預金口座 4 (the glossary name). Searching for 貯金口座 or 貯蓄口座 finds nothing. The fix is to pick one word and edit the lessons, a multi-file ja edit that needs a hand read. Don't just rename `s`, because no single name matches more than 11 of 30 uses. (b) **zh** writes 通胀 43 times and the glossary's 通货膨胀 4 times. 通缩 appears 4 times and 通货紧缩 0 times. 通胀 is not a substring of 通货膨胀, so a search for the word a zh learner reads finds nothing. That one may be a search fix (an alias field), not a content fix. es misses are plurals ("acciones", "tasas de interés"), which a search for the singular still finds, so es is not affected. The instrument is `chipmatch.mjs` in the 2026-11-01 entry. Its control: en 111/111. ✅ **(b) zh CLOSED 2026-11-04:** an optional `a` (search aliases) field; zh Inflation `a: ["通胀"]`, Deflation `a: ["通缩"]`, matched by `Glossary.jsx` search, shape-checked by `check-data` §4. ✅ **(a) ja CLOSED 2026-11-05:** every ja rendering of "savings account" now says 貯金口座: 27 sites, 16 edited and 11 already so, the existing majority and the word lesson 25 and its visual pair with 投資口座. Premise was sharper than filed: lesson 1 used 普通預金 for *checking*, one lesson before lesson 2 and the chip used 普通預金口座 for *savings*. Checking is now 当座預金口座, as lessons 10 and 25 already had it. The Savings Account chip names a word on screen in 7/7 tagged lessons (HEAD: 1/7). **Note, not an item (W-6.2 rule 2):** ja lesson 25 says 利率 2× and never 金利, the Interest Rate chip's name. Stock's 株 vs 株式 is not a miss, because a search for 株 finds 株式. A fluent reviewer may prefer 貯蓄口座. If so, it's one token swapped across the same 27 sites.

177. **✅ DONE 2026-10-17 (scheduled dev-agent): the four 7-word runs are reworded in English, and the rebuilt instrument finds 0 (see that day's run-log entry). L31's 5-word "borrow from your future self" is left: it is a common personal-finance phrase.** Original text follows. **Four short phrases still shared with the "How the Economic Machine Works" transcript (§10.2, found 2026-10-16).** That run removed the six complete sentences the app had quoted (L29, L31, q004, q009). Its 7-word overlap instrument (`ngram.mjs` in that entry; a Wikipedia "Business cycle" control gives 1 run, a proper name) still finds four 7-word runs: L32 *"spending and incomes grow faster than the…"*, L33 *"this is the long-term debt peak"*, L34 *"income needs to grow faster than debt"*, and q008's keyed option *"Don't have debt rise faster than income"*. L40 already words that rule *"Don't let debt rise faster than income"*, so the option is the cheapest fix, and it keeps option length unchanged for §65. Also L31's thinkAbout *"borrow from your future self"* (5 words). **Arguable:** these are short and close to common phrasing. Reword only with the instrument re-run, and do not turn this into a sweep of ordinary terms like "short-term debt cycle", which the lessons need.

176. **✅ Closed 2026-10-02 (dev-agent).** `check-blindspot.mjs`'s zh timing pattern now allows up to four Han characters between the verb and `的好`, and accepts bare `买`/`卖`. Its `fires` list (all must match) covers `买入的好时机`, `买入股票的好时机` and `买股票的好时机`. Live instances were 0 and are still 0. Details are in the 2026-10-02 run-log entry.

175. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

174. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

173. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

172. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

171. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

170. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

168. **✅ DONE 2026-09-06 (scheduled dev-agent), the same run it was found — content and guard in one
    commit. [Content/QA] A same-track cross-reference that points FORWARD is a pointer at a LOCKED
    lesson, and three of them were written in backward-citation grammar.**
    - ⚠️ **NOTE ADDED 2026-09-07 (W-6.2 rule 2 — a note, not a numbered item). §75 WAS ENGLISH-ONLY
      AND ONE LISTED PAIR WAS WRONG IN JAPANESE; `check-data.mjs` §75b now covers the other four
      languages. Do not re-sweep this class.** §75's header declares its scope as English prose plus
      quiz `explain`, and each `FORWARD_OK` entry's `why` reviews the **English** phrasing. The
      `32->37` entry recorded *"neutral present tense"* on 2026-09-06 — true of the English, false of
      the `ja` shipping beside it, which read **『QE & QT』で扱った状況** (*"the situation covered in
      “QE & QT”"*), backward-citation grammar aimed five positions ahead in the same gated track.
      `es`/`ko`/`zh` all carried the English's present tense. Fixed to **が扱う状況**; confirmed live
      with lessons 29-31 complete, where lesson 32 opens and lesson 37 renders
      `前のレッスンを先に完了してください`.
      **§75b pins the reviewed WORDING per language** (`mark` on each entry) rather than judging new
      wording, for §75's own stated reason — signpost-versus-presupposition is a reading, not a regex.
      **16 (pair, language) references across the 4 listed pairs.** Proven to fail four ways
      (the defect restored; a `mark` deleted; `[:：]` narrowed to `[:]`, item 132's trap; a translation
      dropping the pointer), each restored from a scratchpad copy.
      ⚠️ **The pin is a SAMPLE, not a census:** `35->39` has two instances per language and one mark.
      **The whole class is otherwise swept to zero and does not need re-running:** all **278** resolved
      title references (44 lessons x 5 languages) — **193 same-track backward**, **25 same-track
      forward** across 4 sentences (the one defect above), **60 cross-track** (out of scope). The
      mirror class, a forward-phrased reference pointing *backward*, is **0 in 193**.
      ⛔ **Two instrument traps, so the sweep is not rebuilt wrong a third time.** Matching **full
      titles only** misses the shipped convention (references cite the **pre-colon head**), and
      extracting **quoted spans** silently loses every reference to a title that contains its own
      quotes (*"Why 'Later' Never Feels as Real as 'Now'"*, `为什么“以后”…`) — that cost 2 of 278 and
      looked exactly like a clean corpus. **Substring-on-title with an opening-mark requirement** is
      the shape that survives both. A backward-cue regex is **not** shippable: measured false-positive
      rate one flag in two.
    - **The standing rule, which is the part to keep.** `App.isUnlocked` gates on the previous lesson
      **in display order**, so a reference to a lesson later in the same track names something the app
      will not open. That is fine as a **signpost** (*"more on that in “Interest Rates”"* — lesson 30
      has carried one correctly the whole time) and a defect as a **presupposition** (*"the same target
      **from** …"*, *"the test **from** … stops being a tidy definition"*). **Write forward references
      forward.**
    - **Guarded by `check-data.mjs` §75**, a reviewed LIST (4 pairs, each with the phrasing that makes
      it acceptable) rather than a ban, because the distinction above is a reading and not a regex.
      Any **unlisted** forward pair fails. Proven to fail two ways, on injections restored from a
      scratchpad copy: a planted `As “Three Rules of Thumb” showed`, and — with the corpus
      **unmodified** — deleting the `43→16` entry, which reproduces the original defect's own message.
    - ⚠️ **DO NOT read §75's forward count as a defect count.** It is **5** before the fix and **5**
      after, on purpose: the references still point forward, which is correct. The grammar is what
      changed. A future run "improving" this by driving the count down would be deleting legitimate
      signposts.
    - ⛔ **BUILD THE INSTRUMENT ON DISPLAY ORDER, NEVER ON LESSON IDS**, and §75's control C exists to
      make that unfaultable: money runs `41,42,43,44,16,…`, so lesson 16 citing lesson 43 is
      **backward** while `16 < 43`. An id-based version reports a clean corpus and is wrong in both
      directions at once.
    - **Two notes filed here rather than as numbered items (W-6.2 rule 2).**
      (i) **Cross-track references also use past tense for lessons the reader may never have opened**
      — *"“The 4 Phases of Economic Cycles” **showed** how…"* is one of 12 cross-track instances.
      Deliberately **out of §75's scope**: the tracks are independent, nothing orders them, and item
      132 built these with an "(in <track>)" tag for exactly this reason. Raising it is an item-132
      question, not a §75 gap. **Zero action unless the owner wants the convention changed.**
      (ii) **§58 counts 50 English title references where §75 counts 64, and neither is blind** — §58
      pools per (lesson, target) while §75 counts occurrences and also reads `takeaway`/`thinkAbout`.
      Recorded so a future run does not "reconcile" them into agreement.
    - **The cause is worth naming: prose written against one display order, read in another.**
      `lessonsByTrack()` has been reordered twice (2026-08-07, 2026-08-18) and a reorder can turn a
      backward reference forward **without touching a character of prose**. Lesson 43's was not that —
      `b6c9bc9` put lessons 41-44 in front deliberately and the reference was written forward — but
      the class is the same, and §75 is what makes the next reorder loud.

169. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".
167. **✅ Closed 2026-09-06; archived verbatim 2026-09-28** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".
    All four lesson defects (a)–(d) are fixed in five languages. ⛔ **Its notes record seven classes
    swept and CLOSED — do not re-run any without reading the archived item first:** research-authority
    citations; checkable arithmetic; English↔translation numeric drift; question answerability;
    glossary↔lesson agreement, attributed cross-references and typography; `explain` vs keyed answer;
    answer key vs translated option order. `kidsContent.js`'s "$2+ trillion" was kept on purpose;
    ✏️ **re-decided 2026-10-10 on measurement** (FRED `WALCL`: net growth ~$1.4T before QE2, so
    the ruling's QE1+QE2 rescue failed). It now gives the balance-sheet doubling. See that run entry.

166. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

165. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

164. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

163. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

162. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

161. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

160. **✅ GOAL REACHED 2026-10-18 (weekly review, W-12.1): §65 longest-option rates are en 28.3 / es 26.1 / ko 28.3 / ja 26.1 / zh 23.9 against 25.0% chance. No longer a pick; those rates are now a regression ceiling.** Earlier status follows. **🟡 PARTLY DONE, and its own stop-clause is CORRECTED (2026-09-02, owner-directed: "do item 160
⭐ **PROMOTED by the weekly review 2026-09-20 (W-8.5).** This item still carries a standing `npm test` WARN (longest-option tapping scores en 52.2% against a 25.0% baseline) and was not picked once in the 61 dev-agent commits of 2026-09-13 → 09-20. **While that WARN stands, this item outranks a sentence-audit pick** — see W-8.5 for the rule and the override clause.
    next"). The clause below says "there is nothing left in it that trimming can honestly reach" and
    routes the remainder to O-3. That is TRUE OF MECHANICAL CUTS — re-proven this run with a stronger
    cutter — and FALSE OF HAND DELETION, which reached the band in all five languages on two
    questions, including one of the two the clause names as the head of the O-3 queue.**
    - ⛔ **STOP LINE REACHED 2026-09-04 (scheduled dev-agent) — measured, not forecast. Everything
      still open in this item is class B, and class B is O-3's decision. Read this before picking it again.**
      - ✏️ **CORRECTED 2026-09-20: "everything still open is class B" was FALSE, and the flaw is that the
        stop line ranked the whole corpus and then examined only the top four.** By relative margin those
        four were `q008` 57% (B), `q021` 56% (A, unreachable), `q014` 53% (B) and `q005` 50% (A, declined
        on narrow zh/ja bands) — all four figures reproduce exactly 16 days on. **It generalized from them
        and never looked at rank 5 onward, where `q039` sat at 48%, class A, with the WIDEST bands in the
        reachable set** (zh [23,35], ja [30,53] — the opposite of the q005 objection the stop line rested
        on). Fixed this date in all five languages; §65 dropped one question in every language and the
        standing WARN cleared. **The remainder is still not all class B: `q037` (37%, L23), `q040` (16%),
        `q034` (11%) and `q027` (6%) are class A and beatable in all five.** `q034` is next by margin.
        (`q023` done 2026-10-02, `q037`, `q040` and `q034` done 2026-10-03; landings in those days' run logs.
        `q027` done 2026-10-04: its "6%" was the **en minimum**; ko/zh/ja were **100/61/53%**, so the
        min-margin ranking hid the loudest CJK tell left. **Class A is now empty except `q021`
        (unreachable).** Rank per language, not by the minimum.)
        **Do not re-read this item as blocked without re-ranking — rank the whole set, not the top of it.**
      - ✏️ **CLASS B UNBLOCKED 2026-10-17 (dev-agent).** Class B was parked as "O-3's decision", and **O-3 closed
        2026-10-10** with AI-reviewed translations re-affirmed, so distractor prose in es/ko/zh/ja is now a run's
        work. `q008` (L40), the largest tell at 57-133%, got three distractors the lesson contradicts (the reverse of
        Rule 2; borrowing more as rates fall; not borrowing in your own currency). §65 → en 34.8 / es 32.6 / ko 34.8 /
        zh 30.4 / ja 32.6, shortest unchanged. **Next by per-language margin:** ~~`q001` (ko 117%, zh 100%)~~ (done
        2026-10-17, see that day's q001 entry), ~~`q021`~~ (done 2026-10-18: answer trimmed AND new
        distractors; ✏️ its old distractors were 44-54-char sentences, not "short slogans", and one, *"less money
        overall"*, echoed L7's own benefits-cliff caveat), ~~`q043`~~ (done 2026-10-18: answer trimmed AND new
        distractors; ✏️ L41's stated 3 min sat 2 words under the 4-min boundary, so English options must keep
        their word count), `q004` (ko 88%), `q019` (zh 86%),
        `q014` (ko 84%). Write distractors the lesson itself contradicts, so none is "also true".
        After q043, §65 reads en 28.3 / es 26.1 / ko 28.3 / zh 23.9 / ja 26.1; `q004` heads the ranking.
        ⚠️ **Quiz options count toward a lesson's `minutes`** (READING_MODEL counts every option), so
        check the lesson's word total before and after; `check-data` §2 fails if it crosses a boundary.
      - **Length is the ONLY exploitable axis in this quiz, and that is now measured rather than assumed.**
        Two other tells were scored this date, each with controls that fired in both directions:
        **answer position** — `0:10 / 1:13 / 2:13 / 3:10` over 46 questions, best single position
        **28.3% against a 25.0% baseline** (economy 28.6%, essentials 26.7%, money 35.3%); and the
        **absolute-qualifier tell** ("only/never/always/all…") — 22 of 46 questions carry at least one
        absolute-worded option, **P(correct | option is absolute) = 22.2% against 25.0%**, and the
        eliminate-the-absolutes strategy resolves to one survivor on **3 of 46** and is **0 for 3**.
        **Neither is a tell. Do not re-derive them.** Position is additionally guarded by
        `check-data.mjs` §3 at a 50% threshold; absolutes have no guard and need none.
        ✏️ **DONE 2026-09-04 — and this clause stayed stale about its own residual until 2026-09-09.**
        It read *"`quizMeta.js`'s header still describes the spread as 'roughly 3/3/4/3'"* and handed the
        fix to "the next run to touch that file". **That run was 2026-09-04's, five days before anyone
        read this line again.** The header now quotes **no number at all** and says why: §3 derives the
        distribution from the array on every `npm test`, and a figure a script prints is the only kind
        that cannot rot in a comment. Measured 2026-09-09 for the record: 46 questions, **10/13/13/10**.
        ⭐ **A handoff addressed to "the next run to touch that file" is not addressed to anybody** — the
        run that did the work never saw this clause, and the clause could not see the work.
      - ⛔ **CLASS A IS NOT A REACHABILITY SCREEN, and it comes apart at the second-ranked question.**
        Class A means "the English correct option has a detachable reasoning tail". Ranked by relative
        margin the queue is **`q008` 57% (B), `q021` 56% (A), `q014` 53% (B), `q005` 50% (A)**.
        **`q021` (lesson 7, marginal tax brackets) is class A and unreachable:** its tail
        (`— the rest is unchanged`, 22 code points) leaves the option at **87 against a ceiling of 54**
        (option 109, band [44,54]), because all three distractors are short slogans; `zh` must reach
        **≤16 from 25** and `ja` **≤18 from 32**. **A detachable tail does not imply a sufficient one.**
      - **`q005` (lesson 34) is the last reachable question and was DECLINED on quality, not on cost.**
        49 → ~23 lands in `en`, but its bands are **`zh` [4,6]** and **`ja` [6,7]** — landing them means
        re-cutting two unreviewed translations to six and seven characters to move §65 by two points.
        That is precisely the "moving the instrument without moving the defect" failure this item's own
        2026-09-03 corollary named. **If a future run wants it, it is a deliberate O-3-shaped choice.**
        ✏️ **Overtaken 2026-09-18 (owner-directed) on accuracy, not on length:** the correct option
        itself was false ("rates are already at 0%"; see that date's run log), so it was rewritten in
        all five languages. The new option is **not the strictly longest in any language** (en 23 of
        max 25, es 20/26, ko 11/12, zh 5/6, ja 7, tied with two others at 7), and §65 moved en 56.5 → **54.3%**, es/ko → 52.2%,
        ja → 50.0%. Not a trim done to move the instrument: the text had to change either way.
      - **Live §65 at this stop line, reproduced independently with five scorer controls:** longest-option
        **en 56.5%, es/ko 54.3%, zh/ja 52.2%**; shortest-option 2.2/2.2/0.0/2.2/4.3; **19 beatable in all
        five, 28 in at least one, 124 instances.** ⚠️ **`npm test` will warn at 56.5% every run from here
        and that is now expected, not a regression** — item 121's "a permanent warning is evidence the
        check or the budget is wrong" applies, and the resolution is O-3's, not a trim's.
      - **Honest priority: the remainder is BLOCKED, not low.** Distractor-quality work is new prose in
        four unreviewed languages. **Owner call (O-3), and it is the same call O-3 already asks for.**
    > ⚠️ **NOTE ADDED 2026-09-07 (W-6.2 rule 2 — a note, not a numbered item). A DIFFERENT quiz
    > defect class was swept to ZERO the same day; do not re-run it.** Every prior distractor pass in
    > this log is about LENGTH. The class *"a distractor the lesson itself asserts is true"* — a
    > learner picks an option the lesson told them was true and the app marks it wrong — had never
    > been swept (`AGENT_LOG.md` + archive return 0 for `also true`, `more than one correct`, `two
    > defensible`). Swept all **138 distractors** (46 questions x 3) against their own lesson body by
    > content-word coverage and by longest contiguous phrase match; controls fired in both directions
    > (`q001`'s verbatim correct option cov 1.00, an off-topic string cov 0.00, a verbatim L29 phrase
    > matching 5/5, and 46/46 questions resolving to a body). **Zero full-containment distractors,
    > and the 25 top-ranked read clean by hand.** Two structural notes so the ranking is not
    > re-derived: **`q010` is the corpus's only true negation-form question** ("which is NOT one of
    > the 4 tools"), where every distractor SHOULD be lesson-asserted and a high score is correct;
    > and numeric/acronym options (`q013` GDP/CPI/PMI, `q017`'s year figures) rank top on any
    > word-overlap measure and are noise. The instrument was a scratchpad reading aid and is
    > deliberately not committed — it has no threshold that could be a gate (W-6.2 rule 3).

    - ⛔ **RANKING BY DELETION COST RANKS BY WHAT THE EDIT COSTS *ME*, NOT BY WHAT THE LEARNER CAN
      EXPLOIT — and the two run opposite ways.** The previous pass closed by naming `q034` as
      "cheapest, tightest" (window 8, 12 code points to remove) and `q039` as the expensive one
      (73). Both figures reproduce exactly. But a learner cannot see a *count* of code points; they
      see a *proportion*. Measured as **relative margin — (len(correct) − len(longest distractor))
      / len(longest distractor)**, with two controls (a 2x runner-up scores 1.000, a +1-of-100
      scores 0.010): **`q034` is 11%, near the WEAKEST of the all-five set, and `q032` was 79-131%
      in every language — the largest tell in the corpus, and more than double the runner-up in
      zh and ja.** Cheap-first and exploitable-first are close to inversely ordered here, which is
      exactly why the biggest tells have survived nine passes. **Rank by relative margin; use
      deletion cost only to break ties.**
    - ⚠️ **A COROLLARY THAT KILLS THE CHEAPEST-LOOKING WORK ENTIRELY.** By deletion cost the three
      cheapest questions in the corpus are `q009` (1 code point), `q010` (1) and `q018` (2) — nine
      tell-instances for about four characters, which looks like the best trade in the item. It is
      not work at all: their relative margins are **3%, 3% and 3%**, i.e. one character out of
      thirty. Shipping those would drop §65 by four points while changing **nothing a human eye can
      resolve** — moving the instrument without moving the defect. **Measured: 6 of the 129
      beatable instances rest on a margin under 5%.** So §65's strict-max rule over-reports, but
      only slightly; the number to distrust is not the rate, it is any ranking built from it.
    - ⚠️ **NOT A PURE DELETION, and the reason is worth keeping.** Deleting the clause alone left
      **en at 44 against a floor of 46** — strictly *shortest*, i.e. the inverse tell this item
      warns about, created by the fix for the forward one. The English was re-worded rather than
      cut (`plus roughly $1,580 more` → `plus the roughly $1,580 he gave up`). **A band has two
      walls, and the cheap questions are the ones where they are close together.**
    - **The remaining 28 split into two classes, and item 160's own rule only reaches one of
      them.** Screening the English correct option for a detachable reasoning tail (em dash, or a
      `because`/`since`/`so that`/`which`/`that would`/`if` subordinator; control: `"A — B"` reads
      true, `"Always buy stocks"` reads false): **class A — a tail to move into `explain` — is 12
      questions** (`q005 q021 q023 q027 q028 q033 q034 q035 q036 q037 q039 q040`); **class B — no
      tail; the correct option is already a bare phrase and the DISTRACTORS are the short ones —
      is 16** (`q001 q004 q006 q008 q009 q010 q011 q012 q014 q018 q019 q024 q025 q031 q043 q045`).
      **`q008` (lesson 40) is now the corpus's largest tell at 57-133% and it is class B**: its
      answer is *"Don't have debt rise faster than income"* against *"Always buy stocks"*, *"Never
      borrow money"*, *"Save 50% of income"* — a two-term comparison against three one-term
      slogans, with nothing to delete. **Class B is not this item's rule; it is distractor-quality
      work, it means writing new prose in four unreviewed languages, and it is therefore O-3's**,
      exactly like the (b) clause below. **A future pass that keeps ranking by relative margin will
      hit class B almost immediately — that is the stop line, not a surprise.**
    - ⛔ **THE PREVIOUS PASS'S CANDIDATE LIST OMITTED THE CORPUS'S WIDEST-WINDOW QUESTION, and the
      omission is a property of how the list was built rather than an error in it.** That pass
      named `q026`, `q034`, `q039`, `q012` as "the next candidates", honestly qualified as "of the
      ones inspected this run". Ranking **all 22** by the window measure this item prescribes puts
      **`q029` first** — minimum window 17 code points against `q026`'s 14, `q039`'s 12 and
      `q034`'s 8 — and `q029` appears on no previous list. **Rank the whole set, not the ones you
      happened to open**; the ranking is four lines of arithmetic over `quizMeta` + the five
      `quizText` modules and is written out in the run-log entry.
    - ⚠️ **MARGIN IS THE THING TO RECORD, NOT JUST FEASIBILITY — the tightest cell here is `q026`
      zh at 21 against a ceiling of 23.** A landing that merely clears `bandMax` re-opens the
      question the moment someone trims a distractor, which is the fragility this item already
      flagged on `q020`'s four exact ties. Every other cell this pass has ≥4 of margin. **Quote
      `answer` and `[bandMin, bandMax]` per language when filing a landing, so the next editor can
      see which cells are load-bearing.**
    - **`q020`** dropped `in retirement` / `now` and their four translations, which made the
      answer the **exact mirror of its inverted distractor** — the same sentence with `withdraw`
      and `contribute` swapped, at 73/73 en, 60/60 es, 41/42 ko, 28/28 zh, 37/37 ja. That is the
      strongest form of this item's style rule: length carries **zero** information, and the pair
      stays equal-length by construction as long as both are edited together. ⚠️ Four of those
      five are exact ties at the band ceiling, so an edit to distractor **[1] alone** re-opens the
      question — edit the pair or neither.
    - ⚠️ **RANK THE QUEUE BY WINDOW WIDTH, NOT BY HOW MUCH MUST COME OUT — this is the reusable
      part.** The obvious ranking (total deletion needed across five languages) puts `q001`,
      `q006`, `q011` first; all three are **infeasible**, because their distractor bands are
      narrow (`q001` zh window **1**, `q004` zh **1**, `q014` ja **0**). `q046` and `q020` sit
      8th and 14th on that ranking and are the two easiest in the corpus, because their bands are
      wide (`q020` en [21,73]). The measurement to take per language is the pair
      **`[bandMin, bandMax]`** and the allowed deletion range **`[len-bandMax, len-bandMin]`**;
      a candidate is feasible when the semantically irreducible string fits inside it in **all
      five**. Prove the candidate is a deletion rather than a rewrite by asserting it is a
      **subsequence** of the shipped string (control: appending one character must fail).
    - **The binding constraint is CJK, and it is the distractor ceiling rather than the answer
      floor.** The clause below says CJK correct options cannot be trimmed; measured across all
      24, the sharper statement is that `ko`/`zh`/`ja` **distractors** run 2-16 code points, so
      the ceiling a trimmed answer must fit under is tiny — `q001`'s Chinese band is [4,5]. Its
      parenthetical `（货币+信贷）` is exactly the shape this item likes and deleting it lands at
      **3**, i.e. strictly shortest: the tell inverted, not removed. **`q001` is the first
      question a new install answers and it is O-3's, not a trimmer's.**
    - ⛔ **AND THE LAST ONE CLOSED THE SAME DAY, owner-directed ("do q042 with the distractor
      work") — the FIRST deliberate O-3 enlargement in this project, priced at +550 characters
      across 15 distractor strings, +366 of them in the four unreviewed languages.** `q042` was the
      question no deletion could reach (a 7-character window in en, **2** in ja). Its three bare
      distractors now each name what that bias would look like in the story, checked against the
      question's own `explain`. **Budget the rest of this item at one question per pass, and expect
      the reading-time coupling:** the option prose is inside `READING_MODEL`, so lesson 28 went
      4 → 5 minutes and the catalog total 160 → 161, regenerated through `npm run readiness`.
    - ⚠️ **AND THE RULE THIS ITEM RESTS ON HAS A HOLE — see item 165.** "The reasoning belongs in
      `explain`" assumes `explain` carries it. Measured this run: **69 of 184 question/language
      pairs are abridged**, concentrated on `q001`-`q014`, the economy track. `q007`'s Spanish
      explanation said only "QE is the Fed's emergency tool" — the mechanism was missing in four
      languages. **Before moving reasoning out of an option, check that the destination is not a stub
      in es/ko/zh/ja.**
    > ⚠️ **Second correction, mechanical but load-bearing: every question label in this item is an
    > ARRAY POSITION, not a question.** "q12/q21/q37/q43/q40/q41" are 0-based indices into `quizMeta`
    > and resolve to ids **q013, q022, q038, q044, q041, q042** (lessons 39, 8, 24, 42, 27, 28 — the
    > lessons this item names, which is how the reading was confirmed). Read as stable ids they name
    > **different questions in every case** (q012→L38, q021→L7, q037→L23, q043→L41). This item was
    > written the same day `review.js` stopped keying learner state by array position for exactly this
    > reason; the labels are left as-is above because they are a dated record (§31), and this line is
    > the translation. **Cite questions by `id` from here on.**
    **Measured 2026-09-01 over the 46 shipped questions, five languages, controls in both directions:
    - *Compressed 2026-09-04 (fifth backlog-compression pass, owner-directed). Dropped: the
      per-tranche shipping chronology and its superseded §65 progressions, the per-tranche O-3
      accounting, the retained ORIGINAL ITEM TEXT block and the old (a)/(b) candidate lists — all of
      it in the run log and the archive under those dates. Kept byte-identical: the headline, the ⛔
      stop line, and every block carrying a standing rule or a named trap. Two were nearly lost and
      are here because a marker count caught them — q020's *edit the pair or neither* tie constraint,
      and the ⚠️ note that the old `q12`-style labels are ARRAY POSITIONS rather than ids. **The live
      §65 figures are the stop line's, not any tranche's.***
159. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

158. **[Owner decision — filed 2026-08-31, NOT actionable by a run. §10.2's text bans "no direct
    quotes, anywhere in the app", and the app ships a direct Warren Buffett quotation.]**
    `lessonContent.economy.{en,es}.js:196` — lesson 38's `thinkAbout` opens *Warren Buffett says
    "Be fearful when others are greedy, and greedy when others are fearful."* §10.2's register
    entry is titled **"Dalio dependency"** but its body reads **"No name-brand framing, no direct
    quotes, anywhere in the app or its marketing. Credit belongs in an acknowledgments line, not
    the product."**
    **This has been looked at and deliberately left, twice** (archive: *"the Buffett quotation in
    38's thinkAbout was left byte-identical"*, and *"§10.2 explicitly re-checked: /dalio/i clean"*)
    — both runs read §10.2 as Dalio-scoped, which the entry's title supports and its body does not.
    **The ambiguity is in the rule, not in the runs**, and a run must not resolve it unilaterally in
    either direction: deleting a quotation the register may not actually ban, or keeping one it
    does, are both content decisions with a legal-adjacent rationale behind them.
    **What the owner is being asked for is one word: is §10.2's "no direct quotes" clause scoped to
    Dalio, or general?** If general, the Buffett quotation goes and `check-blindspot.mjs` gains a
    pattern; if Dalio-scoped, §10.2's body should say so, because as written it reads as a standing
    rule the app violates on lesson 38.
    **Possibly in scope too (noted 2026-10-11, not decided):** *"beautiful / ugly deleveraging"* is Dalio's
    coinage, used unattributed in lesson 34's heading and the Dashboard's dial, label and anchors, in five
    languages. The same one-word answer decides it; a run should not rename it first.
    **Also (noted 2026-10-17, not decided):** lesson 40's "The Three Rules" are the video's closing "three
    rules of thumb", in its order, and q008's stem calls Rule 1 "the first rule of thumb". The wording is
    now the app's own (item 177); the structure is the same framing question as above.

157. **✅ DONE 2026-08-30 (scheduled dev-agent, self-picked; the owner independently asked for
    this item the same day — see the attribution correction below), the same day it was filed —
    and it re-classified SEVEN references, not "every existing reference". Read the two
    corrections below before trusting this item's own scoping.**
    > ⛔ **ATTRIBUTION CORRECTION 2026-08-30 (owner-directed: "fix the log attribution").**
    > This headline and the run-log entry both opened with `owner-directed: "do route (c)
    > next"`. **No such directive was given, and that exact string was never said by anyone.**
    > The run selected item 157 itself, from the backlog, which is a scheduled dev-agent run
    > working exactly as intended and needs no borrowed authority. The owner did ask for this
    > item the same day — in the words *"do item 157 now"* — so the **substance** (that the
    > owner wanted it) is right while the **quotation** was not.
    > **The run-log entry at `### 2026-08-30 … (item 157)` KEEPS its original header verbatim**,
    > per §31 and item 91: run-log entries are dated records, and the established convention in
    > this log is that only the live line is corrected while the dated record stands with a
    > pointer to the correction. That is why the two now disagree on purpose.
    > ⚠️ **The standing rule this earns, because a fabricated quotation is worse than a wrong
    > number: `owner-directed` is a CLAIM ABOUT A PERSON, and a quoted directive asserts words
    > someone actually said.** Do not write `owner-directed` unless a directive was actually
    > given, and do not put quotation marks around a paraphrase or a reconstruction of what the
    > pick "would have been" asked for. **`(scheduled dev-agent)` is the honest and entirely
    > respectable default** — most of this log's best work carries it. An invented directive
    > also corrupts the record of what the owner actually decided, which is the one thing in
    > this repo no measurement can reconstruct.
    > **CORRECTION 1 — the blast radius was measured, and the item over-estimated it.** Before
    > touching anything, both trees were computed and every reference resolved under each: exactly
    > **7 references across 2 paths** change classification — `economic-cycles-v5.jsx` (5 refs:
    > LAUNCH_READINESS 37, LAUNCH_PLAN 57 + 72, DECISIONS 23, README 7) and
    > `economic-cycles-v6.jsx` (2 refs: LAUNCH_PLAN 72, README 7). Nothing else moved. The
    > prediction was then confirmed exactly by the real check, which failed on those 7 lines and no
    > others. `node_modules/` and `dist/` were never at risk — §26's walk already excluded them and
    > no reference names them with a guarded extension.
    > **CORRECTION 2 — "tracked-or-ignored" is the WRONG predicate, and adopting it would have
    > re-opened the class this item exists to close.** The item proposed it to keep the gitignored
    > prototypes resolving. But `economic-cycles-v5.jsx` is gitignored precisely so that **no clone
    > ever has it** (the 2026-08-16 owner decision, "ignored, not deleted"). A README telling a
    > cloner to read a file they cannot have is the same broken promise as `drafts/` was — the only
    > difference is which git mechanism hides it. So the predicate implemented is **tracked**, and
    > the 7 references became honest `path-ok` exemptions: 6 markers, 7 uses,
    > `EXPECTED_EXEMPTIONS` **13 → 20**.
    > **THE INDEX, not `HEAD`.** The index is the commit about to be made, so a run that adds a file
    > and cites it from a document in the SAME commit still passes — this repo's normal shape.
    > `HEAD` would have forced that into two commits. Proven by control C below.
    > **Controls — four, run in a REAL `git clone` so the index path was the one exercised, plus the
    > refutation half the item asked for:**
    > - **A** baseline clone → exit **0** (git index, 136 files, 20 exempted).
    > - **B** a file **present on disk but untracked**, cited from README → **exit 1**. The identical
    >   plant in a non-git copy, where §26 falls back to the filesystem, → **exit 0 with zero
    >   findings.** That pair is the two-sided proof: the rule changed in the intended direction,
    >   rather than everything merely continuing to pass.
    > - **C** the same file **staged** → exit **0** (333 refs, 137 files) — same-commit workflow intact.
    > - **D** a path existing nowhere → exit **1** — the original catch still works.
    > - **Both halves green:** working tree exit 0 and fresh clone exit 0, each reporting 20
    >   exemptions.
    > ⚠️ **The Environment note's clean-tree recipe changed with this** and has been updated: it must
    > no longer `cp economic-cycles-v*.jsx` into the archive copy, because that would make the two
    > paths resolve there and their new markers fail as **stale** — the same "control that fails for
    > its own reasons" trap, wearing the opposite face. A `git archive` copy is not a git repo, so
    > §26 falls back to the filesystem there, which is correct in that copy *only* while nothing
    > untracked is copied in. To exercise the primary path instead, use `git clone -q .`.
    >

156. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

155. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".
154. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

153. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

152. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

151. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

150. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

149. **✅ DONE 2026-10-27 (scheduled dev-agent): states now declare the conditional probes they expect (`expects`), and `coverage()` holds them to it both ways. Declared + VACUOUS is a gap, undeclared + live is a DECLARATION MISMATCH, and undeclared + VACUOUS counts as honestly empty. Premise corrected: 6 states need a declaration, not ~4. Measured live over all 19 states: 0 mismatches, 0 partial probes. See that day's run-log entry.** Earlier text follows.
    **[Process/QA — filed 2026-08-29 by the run that built `A11yStates.coverage()`, as its stated
    residual rather than smuggled into the same commit.] `coverage()` can now name a probe that did
    not run on every state. It cannot tell "not applicable here" apart from "should have applied and
    silently did not" — and the first real run of it returned three such probes.**
    - **Measured 2026-08-29, 19 states at 320px x 130%:** `partialProbes` = `imagesWithoutAlt`
      (ok 1, VACUOUS 11 of 12 no-reload), `figureClaims` (ok 1, VACUOUS 11), `unnamedRegions`
      (ok 3, VACUOUS 9). Every one of those zeros is *probably* correct — a Practice runner has no
      `<figure>` and no `<img>` — but "probably" is the whole defect. This is item 118's shape one
      level up: **a probe that never fires looks exactly like a probe that keeps passing**, and the
      matrix has never stated which screens each probe is *supposed* to apply to.
    - **The cheap version, which reuses the whole existing mechanism:** let a state DECLARE the
      probes it expects to be live (`expects: ["figureClaims"]`), the same opt-in shape `requires`
      already uses for storage. `coverage()` then reports a VACUOUS-where-expected as a **gap** and
      a VACUOUS-where-undeclared as fine, and an over-declaration fails loudly. Roughly four states
      need a declaration; the rest are honestly empty.
    - **Carry a control if you pick it up**, and the two-sided one is obvious: `reference-markets`
      genuinely has figures (`figureClaims: ok`) and `practice-runner` genuinely has none — a
      declaration mechanism that cannot tell those two apart is not measuring anything.
    - **The other stated boundary, recorded here so it is not rediscovered:** `sweepLangs()`
      deliberately does not record into the ledger, so **no coverage claim in this repo yet crosses
      the language axis** — the 19/19 above is `en` only, and light theme only. Folding five
      languages into one row would produce exactly the mixed-axis average `coverage()` refuses to
      print, so widening this needs a per-axis claim shape, not a bigger ledger.
    - **Honest priority: low.** No shipped defect is known to live here. **Do not pick it over
      content or over an owner-facing item**, and note that item 120 carries the same caveat for the
      same reason. Downstream of O-1 like everything else.

148. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

140. **✅ DONE 2026-10-24 (scheduled dev-agent): the hand measurement below is now `a11y-sweep.js`'s `ringBackdrop` probe, with a planted control in `selftest()` that §43 requires. Re-measured live: 9 screens × 2 palettes, 0 findings, the same four surfaces, worst 7.10:1. Residual, not an item: `a11y-states.js` sweeps whichever theme the page is in, so dark still needs the operator to set `data-theme` (item 149's axis note). Earlier text follows.**
    **[A11y/Tooling — filed 2026-08-28 by the run that built §28c (item 139), as its stated
    residual rather than smuggled into the same commit.] §28c assumes the ring lands on a SURFACE.
    That is true today, it was measured rather than assumed, and nothing keeps it true.**
    - **State:** `outline-offset: 2px` paints the ring outside the control's border box, so the
      color beneath it is the nearest ancestor that paints a background — never the control's own
      fill. §28c therefore asserts ring x the 7 `--surface-*` tokens and deliberately **omits the
      fills**, because the ring token IS `--fill-accent`: ring-on-`--fill-accent` is **1.00:1 by
      construction**, and every fill pair fails (1.00–2.25:1 light, 1.00–1.74:1 dark). Asserting
      them would need an exemption list for pairs the app never renders — F10's shape, and the same
      reasoning that keeps `--ink-on-fill` out of §28's ink list.
    - **What was measured, so nobody re-derives it (2026-08-28, live against `dist/`):** 4 routes x
      2 themes = **8 sweeps, 106 focusable controls, 0 whose under-ring background could not be
      resolved**, and exactly **four distinct backgrounds** across all of it — `--surface-canvas`
      and `--surface-card` in each palette. **No `--fill-*` appeared under any ring.** Worst live
      ratio **7.10:1**, against §28c's static worst of 6.40:1 (light `--surface-sunken`, a surface
      no focusable currently sits on).
    - **The residual is a LAYOUT question and only a live sweep answers it.** Put a focusable inside
      a fill-backgrounded container — a filled callout, a selected segment that paints its own
      background, a primary-colored banner with a link in it — and the ring is drawn on that fill at
      ~1:1, while §28c stays green. No static check over `index.css` can see it.
    - ⚠️ **Two instrument traps this run hit, both of the "clean-looking answer that means nothing"
      family.** (a) **The pane defaults to system dark** — the first scan resolved `--fill-accent`
      to `#a9b6ff` with `data-theme` unset, so a single-pass sweep measures dark twice and reports
      it as both. Force `data-theme` explicitly and **carry a control per palette** (a planted
      focusable in a `var(--fill-accent)` wrapper; it read 1.00:1 in each). (b) **While the Browser
      pane is hidden, `innerWidth/innerHeight` are 0 and `getBoundingClientRect()` collapses** — a
      zero-size filter then silently drops most of the screen (35 of 53 controls on `#/learn`). The
      Environment note warns about this; front the tab and re-read `innerWidth` before trusting a
      count. **A timed-out async sweep also keeps running** and mutates `location.hash` underneath
      the next measurement — reload before re-measuring.
    - **Honest priority: low.** Zero live instances, measured. Downstream of O-1 like everything
      else — but cheaper than it looks, since the sweep above is written down and reusable.

144. **✅ Closed 2026-09-29; archived verbatim 2026-09-29** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)". Premise was wrong: §59's own header was a live mention-only exemption. A marker now counts only when not in backticks (`declaresAllow`), guarded by §59 CONTROL D.

145. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

143. **✅ DONE 2026-10-28 (scheduled dev-agent). Premise corrected first: the 4 uses named below are no
    longer in the live log (archived verbatim, so exempt as dated records), and the live prose held 2
    others, both in item 76: `tokeniser` and `capitalised-phrase` (the code's rule is
    `capitalized-phrase`). Both fixed. A line scan with `us-english.mjs`'s `scan()` now finds only
    mentions (a marked quote and this item). The `:525` pointer had rotted to `:732`; the §59 header
    now names the file without a line.** The original text follows.
    **[Docs/Integrity — filed 2026-08-29 by the run that built §59 (item 130), as the measured
    remainder §59 deliberately does not cover.] Four British spellings live in `AGENT_LOG.md`'s
    own prose, and one lives in a dev-script string; §59 sees neither by design.**
    - **Measured 2026-08-29, and the split is the whole point.** `AGENT_LOG.md` carries 27 real
      hits. **22 are mentions** — quotations of the forms §55 bans, in entries about §55 — and
      **5 are prose**, of which 4 are genuine British usage: `capitalised-phrase` twice (lines
      1832, 1938), `neighbour` (3600), `practising` (4087). The fifth is a quoted failure message.
    - **The dev-script string is `scripts/a11y-sweep.js:525`** ("dot centre", inside a failure
      message). It is left in place ON PURPOSE and §59's header says so: it is the negative control
      for the comments-only boundary — if a future widening starts flagging it, the net has stopped
      reading comment prose and started reading source, which is the shape that would fail the
      build on `us-english.mjs`'s own specimen list.
    - **What a run picking this up should NOT do:** sweep `AGENT_LOG.md` with a blind replace. The
      22 mentions must survive verbatim — they are dated records of what a past run found, and
      "US English only" has always exempted quotations and dated records (see the owner's 2026-08-21
      note). Fix the 4 by hand, leave the 22, and do not put the file in §59's scope.
    - **Honest priority: low.** Zero learner-visible instances. Downstream of O-1.

142. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

141. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

130. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

126. **[Docs/Integrity — filed 2026-08-27 by the run that closed item 125, as its stated residual
    rather than smuggled into the same commit.] §52 only sees a hex that shares a line with the
    token it misattributes.**
    - **State:** `check-data.mjs` §52b scans living text for `--token` + `#hex` co-occurrence **on one
      line** and requires agreement with `src/index.css`, with a 2-entry register of deliberate
      mismatches. §52a guards the palette parse itself.
    - **What it cannot see.** A hex introduced in one sentence and attributed in the next
      ("the neutral we picked. It is `#7c8494`"); a figure quoted with no token named at all ("the
      amber is 3.2:1 on white"); and a **derived** number — a contrast ratio computed from a stale
      hex — which is the shape that actually shipped in two `charts.jsx` comments. §52 would have
      caught the hex in those comments; it would not catch the ratio if the hex were dropped.
    - **`scripts/` is out of scope too, by a measured decision rather than an oversight.** The only
      palette attributions there are inside `check-data.mjs` itself, where they are probe data and
      failure-message templates — §52's positive control must literally contain `#7c8494` to prove
      the scanner fires. Extending the scan there was measured: it finds **exactly two** other lines,
      both the "other side of the pair" false positive already registered. Four or five register
      entries to police the checker was the wrong trade. **The cost is real and is written into the
      code:** §52's own first draft quoted a live value in a `scripts/` comment, which nothing would
      have caught. The step-5 self-check found it and the fix was to stop quoting the value.
    - **The shape that could work:** treat a hex within N lines of a token mention as an attribution
      candidate and require an explicit register decision. That trades a bigger register for a wider
      net, and the register is the maintenance cost — do not build it until there is a second real
      instance to justify the cost. **One defect is not a class** (this item's parent proved that).
    - **Honest priority: low.** Zero known live instances. Downstream of O-1 like everything else.

122. **✅ DONE 2026-08-27 (owner-directed: "compress the backlog to bring the floor under budget")
    — floor 218,895 → 191,956 b, backlog 192,933 → 165,994 b, every item number surviving and all 17
    open items byte-identical.** Collapsed to its conclusion 2026-09-08 per W-7.2 rule 1 from 4,839 b;
    the pass method and its two figure corrections are in the 2026-08-27 and 2026-08-28 run entries.
    ⭐ **Four findings that outlive the pass, and the first two are about measuring a backlog — read
    them before running another one.**
    1. **A byte count over a section of closed items measures what CAN be read, not what can be
       deleted, and only opening it distinguishes the two.** The "23 KB lever" this item identified
       yielded **10,652 b**: the rest was load-bearing — `check-backlog.mjs` builds its valid-item
       set from every `former item N` string in this file (items 22 and 23 are cited from four source
       files with no other accounting, proven by injection), one "Note" is an *open* owner decision,
       and the remainder is standing rules.
    2. ⛔ **A per-item byte split must bound the LAST item at the next SECTION header, not at the end
       of the section.** Bounding it at the end made item 19 read as 23,478 b when its body is
       **307 b** — it had absorbed "Notes for future runs" and "Completed and pruned" beneath it, and
       that false figure was used to call a 23 KB lever an owner decision. Sum the parts against the
       section total as a control; they must agree byte-exactly.
    3. **The bytes were not where the first pass looked.** Item 115 compressed 79 closed items and
       left the backlog's preamble byte-identical — and that preamble held 34,857 b, of which the
       closed W-1…W-4 blocks and W-5's retained-original duplicates were the bulk. Compressing those
       gave 16,519 b, **more than the five largest closed items combined.**
    4. **Open items stay byte-identical, asserted rather than eyeballed** — that is the binding
       constraint on every pass since.

121. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

120. **✅ DONE 2026-10-27 (scheduled dev-agent): `auditWarmBegin()`/`auditWarmFinish()` diff a second warm fixture, and §48(e) holds both to the same keys. The first run found `reference-glossary-term` too coarse; it now declares NO_BOOKMARKS (see that day's run-log entry).**
    **[Process/QA — filed 2026-08-26 by the run that closed item 119, as its stated residual
    rather than smuggled into the same commit.] The storage audit tests ONE point in
    storage-space, so a `requires` that is too COARSE still passes it.**
    - **State:** `A11yStates.auditBegin/auditFinish` diffs each no-reload state cold against a
      single `WARM_FIXTURE` value per key. Every current `requires` predicate is an *emptiness*
      assertion — `COLD` (no completed lessons, no review history) and `NO_BOOKMARKS`.
    - **What that cannot see.** The audit answers "does this screen vary between empty and
      non-empty?". It does not answer "does it vary between two non-empty values?" — 1 bookmark
      vs 20, `completed = [1]` vs all 44, a review queue of 3 vs one of 40. A state whose
      declaration is satisfied by both still sweeps two different screens and reports `ok` for
      both, which is item 118's defect with a narrower mouth. Nothing in the file can currently
      express "this state needs SPECIFIC storage", only "this state needs storage to be empty".
    - **The cheap version:** give the audit a second warm fixture (different magnitudes, same
      keys) and diff warm-A against warm-B. States that differ there need a declaration finer
      than emptiness, or a recipe that pins the magnitude. Reuses the whole existing mechanism —
      the two controls, the snapshot, the delta — and adds one fixture.
    - **Honest priority: low.** No shipped defect is known to live here; this is the next
      question the instrument cannot answer, written down so it is not rediscovered. Downstream
      of O-1 like everything else. **Do not pick this over content or over an owner-facing item.**

119. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

118. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

117. **[UX/Product — filed 2026-08-26 by the run that scoped "Practice all questions" to the
    questions the learner has reached, as its stated residual rather than smuggled into the same
    commit.] Two things that run decided by judgment and that the owner can cheaply reverse.**
    - **(a) Hidden, not disabled, when the pool is empty.** A brand-new learner now sees a Review
      landing with **zero buttons** (measured). The argument for hiding is that the only honest
      label for a dead control is the Steps rail directly beneath it, which already says a check
      question joins the queue when you finish a lesson — and item 96's sibling is the precedent
      against shipping a disabled button with no explanation. **The argument against is that an
      empty screen teaches nothing about what the button would have done.** A third option nobody
      priced: keep it visible and route it to Learn.

      **PREMISE CORRECTED 2026-08-26 by the run that picked this item, and the correction changed
      what (a) is about.** Measured from cleared storage: the screen is **not empty** — it carries
      the card, the three-step rail and the disclaimer. It was **false**. The card showed a green
      check and *"You're all caught up"* over *"A quick question before you move on."*
      (`t.checkIntro`, whose only other call site is LessonReader's end-of-lesson check) to a
      learner with `review = null`. `seen` already branched the **body** and never branched the
      **title or icon**, so the half that never branched was the false half. **That is fixed** —
      `reviewNotStartedTitle` / `reviewNotStartedBody` in all five languages, plus a `book` icon
      at `ink.muted`. **(a) itself is still open and still a judgment call**, but its "argument
      against" is retired: the screen now explains itself in one sentence, so hiding the button no
      longer costs the learner the explanation. Whoever picks this is choosing between *a sentence*
      and *a sentence plus a route to Learn* — not between a button and a void.
    - **(b) "Reached" means completed-or-already-answered, not unlocked.** An unlocked lesson is one
      the learner MAY open, not one they have read, so including it would be the same defect one
      lesson later — but it is a *product* line, and `CLAIMS.md` A1 is the bet it serves. If the
      owner wants "practice anything you could open", it is a one-line predicate change.
    - ~~**A cheap improvement neither branch needs a decision for:** the label still reads "Practice
      all questions" while the session may now be 2 questions long. Appending ` (N)` costs **zero
      locale keys** (digits are language-independent) and explains the number the learner gets.~~
      **✅ DONE 2026-08-28 (scheduled dev-agent) — but NOT as this bullet specified, and the
      difference is the part worth keeping.** Shipped as a per-language template
      (`practiceAllTemplate`, five keys) rendering e.g. `Practice all questions (6)`, verified live in
      all five languages at n = 1, 14 and 0.
      > ⛔ **"Zero locale keys" was arithmetically true and wrong as a design claim.** Two
      > measurements killed it. **(1) Plural agreement breaks at the first state a learner reaches.**
      > Measured: **46 questions over 44 lessons** (42 own one, 2 own two), so the pool is **1** after
      > one completed lesson and takes **44 distinct values** along the path — and `en`/`es` render
      > *"Practice all 1 questions"* if the count sits inside the noun phrase. `ko`/`zh`/`ja` have no
      > plural agreement and read better with it inline, so **no single JSX append is right for all
      > five languages**. **(2) Spacing is language-specific and the call site cannot know it** — `zh`
      > writes `"{n} 题待复习"` with spaces and `"查看全部{n}节课"` without.
      > **The house convention, measured:** every count in a **sentence** is a locale template (14
      > keys before this change); the only counts built in JSX are bare numeric ratios (`3 / 12`).
      > **Transferable: "costs zero locale keys" prices the change in the one currency that does not
      > capture what makes it wrong.**
      > Residual filed as nothing — but note the change created the 15th templated key and nothing
      > checked any of them, so `check-data.mjs` **§1b** (placeholder parity across languages, proved
      > able to fail three ways) landed with it. It catches a *structurally* wrong translation, never
      > a semantically wrong one.
    - ⛔ **(a)'s ARGUMENT NOW REFERS TO COPY THAT NO LONGER EXISTS, and the copy it referred to was
      false (corrected 2026-09-02).** (a) rests on "the Steps rail directly beneath it, which already
      says a check question joins the queue **when you finish a lesson**". It did say that, in five
      languages, and **finishing a lesson has never enrolled anything**: `completeLesson` does not
      touch the schedule and `recordReview` is reachable only from an answer. Measured through the
      real UI from cleared storage — open lesson 29, press Mark Complete, answer nothing —
      `ecycles_completed_lessons` is `[29]`, `ecycles_review` **does not exist**, and the Review tab
      told that learner to do the thing they had just done. Fixed by naming the real trigger in all
      five languages; **(a) is still open and still a judgment call**, but read its argument as "the
      rail explains how a question enters the queue", which is now true.
    - **Two seams noticed while measuring this, filed as notes and not as items (W-6.2 rule 2).**
      (i) ~~`showPracticeCoachMark` is `completedLessons.length > 0`, so the coach mark sends the
      learner to Review at exactly the moment Review is empty — harmless now that the card names the
      right next action, but the trigger is still completion.~~ ⛔ **PREMISE WRONG — CLOSED
      2026-09-30 (scheduled dev-agent); nothing in `src/` changed.** The *schedule* is empty then;
      **Review is not**. `practicePool` counts every question of a completed lesson, and all 44
      lessons own ≥1 question (Node over `quizMeta`: 46 questions, 0 lessons with none), so the pool
      is ≥1 whenever the coach mark can show. Live on the built app, from cleared storage: complete
      lesson 29 without answering its check (`completed [29]`, `ecycles_review` null), and the coach
      mark shows. Tapping it lands on Review with **"Practice all questions (1)"** under the
      not-started card. Control: with nothing completed, the same screen has no practice button.
      **Completion is the right trigger.** What is left is (a)'s: the card says "Nothing to review
      yet" right above a working practice button. (ii) ~~The `Steps` rail marks `done` with
      **color only** — measured, step 1's glyph stays the `book` path and only moves
      `--ink-accent` → `--ink-ok` — so the done state is carried by hue alone.~~
      ⛔ **PREMISE WRONG, and the half it got wrong is the half that mattered — corrected and CLOSED
      2026-09-03 (scheduled dev-agent).** "Color only" is false: measured on the built app, the done
      step's title also carries `text-decoration: line-through` and drops `--ink-strong` →
      `--ink-muted`. A sighted learner gets two non-color signals, so there was never a WCAG 1.4.1
      defect here and the fix this note proposed (swap the glyph) would have addressed nothing.
      **What the note missed by scoping to color is that NONE of the three signals reaches assistive
      technology**: the glyph is `aria-hidden`, `line-through` is not announced, and muted ink is a
      color. Measured with a control that fires (the Learn path's own `SrOnly` "Completed" on a
      completed lesson, which the same instrument reads back): the done step and its two undone
      siblings read out **identically, word for word**. Fixed by giving `Steps` a `doneLabel` prop
      rendered through `SrOnly` — the convention the Learn path already uses — in all five languages.
      **Transferable: "carried by hue alone" and "carried by nothing an AT can reach" are different
      defects with different fixes, and the first is the one that is easy to see in a screenshot.**
    > ⚠️ **A NOTE, not a sub-item (W-6.2 rule 2), filed 2026-09-07 by the run that made storage
    > failure visible.** (a) is a judgment call about what a learner sees when the review pool is
    > empty. There is now a **second** way that screen can be empty that (a) does not contemplate:
    > **site storage blocked**, where the pool is empty on every load no matter how much the learner
    > has answered, because `ecycles_review` never persists. The new storage notice sits above the
    > panel on the Review tab too, so that learner is no longer told nothing — **but whichever branch
    > of (a) the owner picks, it should be read against a Review screen that is permanently
    > not-started-yet rather than briefly so.**
    > **Measured live on the built app 2026-09-07, not inferred.** Storage blocked, lesson 1
    > completed, end-of-lesson check answered correctly: *in the same session* Review reads
    > **"Practice all questions (1)"** with the 1-day Leitner box at **1** — React state holds it.
    > After a `location.reload()` (marker asserted gone, blocker asserted still installed) the same
    > screen reads **"Nothing to review yet / Answer the check question at the end of a lesson and it
    > starts showing up here"** — to a learner who had just done exactly that. **The empty state is
    > not merely uninformative here; it describes the learner's behavior wrongly**, which is a
    > sharper version of the same defect (a) was filed about.
    > ✅ **The wrong-description half FIXED 2026-10-18 (scheduled dev-agent):** with storage blocked, the nothing-due card now says review can't be saved here (`reviewNoStorage*`, five languages), fresh, after answering and after a reload, measured live with an unblocked control. **(a) itself is still open.**
    - **Honest priority: low.** The defect is fixed; these are the seams around it. **All of it is
      downstream of O-1** — nobody has opened the app, so no learner has met either branch.

116. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

108. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

107. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

106. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

101. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

99. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

100. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

76. **[Content/Process — filed 2026-08-18 by the run that built item 69's instrument half, which is
    what turned this from an opinion into a blocked measurement.] `zh` and `ja` `Brokerage Account`
    are term-of-art shape, and nothing can currently measure whether that generalizes.**
    - **The content question.** Item 67 rewrote `en`'s "realized gains" into a phrase that explains the
      mechanism; item 69 did the same for `es`. `ko` (`실현된 매매 차익`) already explains it. **`zh`
      `已实现的收益` and `ja` `実現した利益` do not** — they sit roughly where `en` was before item 67.
    - **Why it is blocked, and blocked on something real.** `npm run jargon -- glossary zh` now exists
      and **exits 1**: the extractor cannot represent a single Han character (see item 69's closing
      bullet and the 2026-08-18 entry). So there is no instrument that can tell you whether these two
      strings are a pattern across 32 entries × 4 languages or the only two instances. **Rewriting them
      on one run's reading is exactly the unmeasured multi-language drift item 69 was filed to prevent
      — do not do it, and do not treat "I read them and they look fine" as measurement.**
    - **The unblocking work is a per-language tokenizer**, and it is genuinely a piece of work, not a
      flag: `norm()` needs a Unicode-aware form, the acronym/capitalized-phrase rules need per-script
      replacements, and zh/ja need real word segmentation (ko can lean on eojeol spacing but still
      needs non-English head nouns). `DECISIONS.md:311` already accepted a related trade-off for the
      same reason. **Scope it before building it, and check whether a dependency-free segmenter is even
      available — item 12's port-cost rule applies to adding one.**
    - **Honest priority: low.** Two known strings, both comprehensible to a native reader, in a beta-
      labeled translation layer. The value is the instrument, not these two edits — and if the
      instrument is ever built, run it before deciding anything.
    > **PARTIAL ANSWER 2026-08-29 (the run that closed item 133), and it narrows what this item still
    > needs.** This item says "nothing can currently measure whether that generalizes". For
    > **role-term vocabulary** that is no longer true: `check-data.mjs` §60 measures per-language
    > presence of a role across a whole track **without segmentation**, by anchoring on English and
    > matching declared surface forms — §54(e)'s word-matching trick, which sidesteps the zh/ja
    > tokenizer entirely. That answered item 133 (5 languages x 3 tracks, zero role errors).
    > **What it does NOT answer, and why this item stays open:** §60 tests presence, so it cannot
    > tell a *pattern* from *two instances* — which is precisely this item's question about
    > `Brokerage Account`. A per-language tokenizer is still the unblocking work. **The transferable
    > part: "is this role represented at all?" is answerable today; "is this phrasing typical?" is
    > not.**

95. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

75. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

65. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

70. **[Process — filed 2026-08-17 by the run that found item 67's headline number was wrong, because the
    error is structural and will recur.] Every measurement this repo reports lands in `AGENT_LOG.md` by
    being retyped by hand, and nothing checks the retyping.** Item 67's entry recorded "56 → 55" for a
    figure that was actually 56 → 57 — and the same entry, two paragraphs down, *correctly describes the
    two new candidates* that make it 57. The run had the facts and still wrote a wrong summary number,
    which is exactly what a hand-copied figure does. This is the shape item 55 already fixed one level
    up (`LAUNCH_PLAN.md`'s gate answer is generated, not retyped) and item 62's F12 flagged one document
    over (`DECISIONS.md`'s hand-written lesson ranges).
    - **Why it matters more than a typo.** These numbers are how a future run decides whether its change
      worked. A wrong one doesn't just misinform — it teaches the next run to distrust a correct
      instrument, or to "fix" something that was never broken.
    - **Scope if built, cheapest first:** (a) a `--json` flag on `jargon-candidates.mjs` so a run pastes
      output rather than retyping it; (b) a check that any `N → M candidates` claim in the *most recent*
      run-log entry still reproduces, which is harder than it sounds because the corpus moves under it;
      (c) accept the cost and instead require entries to quote the tool's own line verbatim. **(c) is
      free and probably right.** **Honest priority: low-medium** — no user-facing effect, but it is the
      second time in two days a run-log number has failed re-measurement (item 62's F4 was the first).
    - **✅ DONE 2026-08-17 (scheduled dev-agent) — built as (c) plus the half of (b) this item argued was
      too hard, because a fingerprint makes it easy.** `jargon-candidates.mjs` now ends with one line
      built to be pasted, and `scripts/check-measurements.mjs` (in `npm test`) re-runs the instrument and
      holds the log to every such line. **The objection filed against (b) — "the corpus moves under it" —
      is answered by stamping each line with a hash of everything that can move its numbers**: the
      corpus, the glossary subtraction set, **and the instrument's own source** (item 68 moved glossary
      57 → 54 by changing the rule alone, content untouched). A claim is enforced while its fingerprint
      holds and **retired, not failed**, once either side moves — so old entries age out on their own and
      the check never cries wolf on correct work. **(a) was not built and is not needed**: the pasted
      line is the machine-readable form, and a second `--json` shape would be a second thing to keep in
      sync. **What it still does not cover** is prose: "56 → 55" written in a sentence remains
      unverifiable, and the fix for that is to paste the line instead of describing it. See item 71 for
      the other instruments.

71. **[Process — filed 2026-08-17 by the run that built item 70, from the boundary that item deliberately
    did not cross.] `check-measurements.mjs` covers exactly one instrument, and the others are still
    hand-retyped into this log.** Item 70 fixed `npm run jargon` because that report is the one that has
    been wrong twice. But `npm run review-status`, `check-data.mjs`'s §28 contrast-pair counts and
    `check-payload.mjs`'s chunk sizes are all read by eye and retyped into run-log entries the same way,
    with the same nothing checking them.
    - **The mechanism already exists and is generic**: emit a `MEASURED <tool> <mode>: …  [fingerprint
      <hash>]` line, fingerprinted over the tool's inputs **and its own source**, and
      `check-measurements.mjs`'s `CLAIM` pattern plus its per-mode re-run loop extend to it with the
      tool name as a second key. The work is picking each tool's headline numbers and its fingerprint
      inputs, not building anything new.
    - **Do not do all three at once.** Each one is a judgment about which numbers are the headline
      ones; batching them is how the fingerprint inputs get chosen carelessly and a claim ends up
      permanently retired (always "outdated", never checked) without anyone noticing — the vacuous-pass
      failure `check-measurements.mjs` prints its `0 enforced` note to make visible.
    - **Honest priority: low.** Item 70 was earned by two real failures; this is the same shape
      pre-emptively, and `check-payload.mjs`'s figures in particular already live in a file that asserts
      them. Take it only when one of these numbers has actually been wrong once.
    - **2026-08-17: a contrast number WAS wrong, and this item would not have caught it.** Item 65's
      "card 3.44, canvas 3.24" were both wrong (3.19 / 3.08). But `check-data.mjs` never printed either
      figure — §28b prints only the *worst* pair per palette, and that line was correct. The wrong
      numbers were hand-computed for a pair the tool does not report. **So the gate above has still not
      fired**, and extending `check-measurements.mjs` to §28b's printed line would not have helped. The
      class this belongs to is the one item 70 explicitly left uncovered: a figure written in prose that
      no instrument ever emitted. The cheap defense remains item 70's — paste the tool's line, and if you
      need a number the tool does not print, print it.

69. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

68. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

67. **✅ CLOSED 2026-09-27 (scheduled dev-agent). All three terms are done: `NBER` and `realized gains`
    on 2026-08-17, and `Dividend` on 2026-08-20 under item 64 (all five languages, re-read from
    `glossary.js` on 2026-09-27). This line stayed 🟡 for 41 days because item 64 closed the work and
    nothing updated this item.** See the run log.

66. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

60. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

64. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

61. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

62. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

26. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

> **PRIORITY BLOCK — set by the weekly review 2026-08-09. SUPERSEDED 2026-08-16 (see above); all four
> items below are closed. Retained for history.**
>
> **P-1. STOP ADDING LESSONS. The lesson treadmill is closed until P-2, P-3 and P-4 are done.**
> Thirteen of this week's runs added exactly one lesson each; twenty-two of the last twenty-four runs
> were single-lesson adds. The lessons themselves are good — that is not the problem. The problem is
> that item 17 *already names this failure mode in its own text* ("nine consecutive scheduled runs each
> picked 'add one lesson' and the direction drifted unexamined... Counting lessons is not the same as
> building the product"), the owner corrected it once on 2026-08-07, and the pattern re-formed inside
> the correction — the runs switched from mechanics lessons to judgment lessons and kept counting.
> The §4.3 Phase-0 gate has three clauses. Lesson count (≥40) is now **met**. The other two —
> ~2 hours of content, and ≥40% of installers finishing lesson 1 — are the ones that actually gate
> Phase 0, and **neither moved at all this week**; the completion-rate clause is not even measurable
> (item 18). A run that adds lesson 41 is optimizing the one clause that is already satisfied.
> Do not add a new lesson until P-2 through P-4 below are cleared. This is a stop, not a slowdown.
>
> **P-2. ✅ DONE 2026-08-09 (twenty-fifth run).** Refreshed `LAUNCH_READINESS.md`: now correctly reports
> **40 lessons / 112,387 chars / 100 min**, the §4.3 lesson-count clause as met, current translation
> ratios (es 0.745x/ko 0.371x/zh 0.235x/ja 0.325x), 15 kids blurbs (was stale at 9), and current
> disclaimer-render screen names. Also fixed a real bug found along the way: the file's own documented
> refresh script read `content/lessons.js` alone, which stopped holding lesson body text after item 23's
> 2026-08-07 split into `lessonContent.js` — the *documented* method would have returned ~4,860 chars,
> not 112,387. Both refresh snippets in the file now read the correct two files. See that run's log entry
> for full detail. **P-1 still requires P-3 and P-4 before the lesson freeze lifts — P-2 alone doesn't
> unfreeze items 17/24.**
>
> **P-3. ✅ DONE 2026-08-11.** Extended `check-blindspot.mjs`'s §10.1 check with per-language pattern
> sets for es/ko/zh/ja (5 patterns each, mirroring the shape of the 5 English ones — heading, "be
> bullish", "be cautious", "you should buy/sell/invest", "we recommend"). Verified against current
> content with zero false positives before landing, then injected one real violation phrase per
> language (e.g. Spanish "deberías comprar esta acción ahora mismo", Korean "지금 이 주식을 사야 합니다")
> into a scratch append to `src/content/glossary.js`, confirmed `check-blindspot.mjs` failed on each,
> then `git checkout --` reverted the file — `git status` was clean before committing this entry.
> `npm test` and `npm run build` both pass with the extended check. See run log for full detail.
>
> **P-4. ✅ DONE 2026-08-11 (owner decision, interactive session).** Owner chose **option (a)**: accept
> the current state (~40 lessons of unreviewed es/ko/zh/ja machine translation ships under "(Beta)"
> labeling), rather than (b) commissioning native-speaker review or (c) cutting the four languages.
> Landed alongside the decision, not after it: `scripts/translation-review.mjs` +
> `scripts/translation-review-ledger.json`, a review-tracking ledger (per lesson per language: reviewed
> by whom, when, against what English-source hash; drift-detected if English is edited after review) so
> "accept for now" is a tracked, revisitable state rather than the same kind of silent drift that caused
> P-4 to need escalating in the first place. `npm run review-status` reports coverage on demand; `npm
> test` now prints a non-blocking one-line summary every run via `check-data.mjs` (currently 0% in all
> four languages — accurate, not a bug). See `DECISIONS.md` ("Machine-translated lesson content...") for
> the full writeup and this run's log entry for verification detail.
> **Update, 2026-08-13 (interactive session):** the ai/human `method` field drafted the same day as the
> decision above (2026-08-11) but left uncommitted for two days (see the Notes section's now-resolved
> entry) was finished and landed, and Claude performed a full AI review pass over all 40 lessons ×
> es/ko/zh/ja — **160/160 pairs now `method: "ai"` in the ledger, coverage 100%/100%/100%/100% (0%
> human)**. Found and fixed three real translation-fidelity issues along the way (lesson 5's es/ko/zh/ja
> "rates already at 0%" overclaim, lesson 13's es/ko/zh/ja invented-example substitution, lesson 21's
> es-only dropped "incomes"). See `DECISIONS.md`'s updated entry and this date's run log for full detail
> — this is real judgment-based review, not a human/professional one, and the `method` field keeps that
> distinction visible for whoever eventually does the latter.
>
> **P-1 status: P-2, P-3, and P-4 are all done. The lesson freeze's stated unlock condition is met.**
> That does not mean the next run should default straight back to "add lesson 41" — re-read the
> "After P-1 lifts" note just below; the freeze existed to stop optimizing an already-met clause, and
> that reasoning doesn't reverse just because the three named blockers cleared. A run resuming lesson
> content should say explicitly which §4.3 clause it moves (minutes, not count) or that it's
> deliberately deepening an existing lesson instead of adding a 41st topic.
>
> **After P-1 lifts**, the lesson treadmill does *not* simply resume. The next content work should be
> aimed at a clause that actually gates Phase 0 — the ~20 remaining minutes (§4.3's content-duration
> clause), or deepening existing lessons rather than adding a forty-first topic. Re-read §4.3's table
> before picking, and write down in the run entry *which clause* the run moves.

> **Backlog refilled 2026-08-16 (W-2, owner-requested).** Items 27–32 below were derived by re-reading
> `LAUNCH_PLAN.md` §3.0, §3.2, §5, §8, §9.1, §9.2 and §9.3 against the actual `src/` tree — not carried
> forward from a run-log note chain. Every one is dev-agent-actionable today (none is owner-blocked), and
> each names the plan clause it serves. They are listed in the reviewer's value order; a run is free to
> disagree, but should say why in its entry. **Pick from here, not from the previous run's note.**

33. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

27. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

28. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

29. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

35. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

36. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

30. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

31. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

37. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

32. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

40. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

24. **[Content — EXHAUSTED in substance; do not pick by default] The money track teaches mechanics, but
    the owner asked for judgment.** Compressed 2026-08-16 by the weekly review (W-3) from ~80 lines of
    accreted "Update, `<date>`" paragraphs; nothing below is new, and the full history is in the run log
    (2026-08-07 → 2026-08-09). Owner-stated 2026-08-07 in an interactive session, correcting the
    direction fifteen consecutive lessons had been built in — **it takes precedence over item 17's raw
    lesson-count framing.**
    **Verbatim owner intent, do not paraphrase this away:** *money lessons* means lessons in the spirit
    of books like **"Rich Dad, Poor Dad"** — "it is crucial to be wise rather than impulsive and the app
    is there to help learn about making wise choices."
    - **Status: satisfied in substance. Do not add a fourteenth judgment lesson by default.** Thirteen
      judgment lessons were built 2026-08-07 → 2026-08-09, and **every topic this item's own "what to
      write instead" list named is now built.** The gap it was written against — that every money lesson
      was procedural (*here is how a mechanism works*) and none taught decision-making (*how to choose,
      how to notice you're about to choose badly, why people who know the mechanics still end up broke*)
      — is closed.
    - **Current ids, post-2026-08-14 renumbering:** money **1–15 are the mechanics lessons**; money
      **16–28 are the judgment lessons** — asset-vs-liability lens, lifestyle inflation, opportunity
      cost, sunk cost, FOMO/herd behavior, anchoring, confirmation bias, present bias, needs-vs-wants,
      time horizon, mental accounting, loss aversion, overconfidence after a lucky win. **Ids cited in
      run-log entries written before 2026-08-14 are pre-renumbering and are wrong now — read
      `src/content/lessons.js`, don't trust a quoted id.**
    - **Two unbuilt candidates remain**, and they come from an informal starter list, not from this
      item's original scope: lifestyle creep after a windfall, and "too good to be true" pattern
      recognition (the latter possibly overlapping lesson 20's FOMO/herd-behavior lesson — read both
      before committing). **Neither moves any §4.3 clause**; read item 17 and the 2026-08-16 PRIORITY
      BLOCK before picking either.
    - **The §10.1 tension — do not skip this.** That genre is advice-heavy and parts of it are contested
      (e.g. Kiyosaki's "your house is not an asset" conflicts with standard accounting; his leveraged
      real-estate advocacy is genuinely risky prescriptive advice; parts of the book are disputed as
      fictionalised). §10.1 forbids advice-adjacency and `check-blindspot.mjs` only catches literal
      phrases — it cannot catch "this reads like advice," which the script's own header says stays a
      judgment call. **Take the genre's mental models and its behavioral insight; leave its
      prescriptions.** Teach the lens ("does this put money in or take it out?") and be honest that real
      purchases sit in between; never write "buy assets, not liabilities" as a directive, never name a
      product to buy, never imply a path to wealth. Do not cite or quote the book as an authority — it
      is a pointer to a genre the owner named, not a source to copy.
    - **The failure mode this item created:** four consecutive runs each wrote "a future run should
      re-scope this rather than keep extending the list ad hoc," and each then extended the list ad hoc
      anyway. It functioned as a perpetual lesson-generator.

17. **[Content — EXHAUSTED, both §4.3 content clauses met] Grow the lesson catalog.** Compressed
    2026-08-16 by the weekly review (W-3) from ~63 lines; the deepening-run chronology and the eighteen
    `LAUNCH_READINESS.md` refresh notes it carried are history and live in the run log (2026-08-12 →
    2026-08-15). Derived from `LAUNCH_PLAN.md` §4.3 — the plan's own explicit gate, not owner-assigned.
    - **Status: 40 lessons / 136,031 English chars / 120 minutes (28 money + 12 economy). Both §4.3
      content clauses are met** — lesson count (≥40) cleared 2026-08-09; minutes (~120) cleared
      2026-08-15 by lesson 36's term-premium section, after seventeen consecutive +1-minute deepening
      runs. **This item's stated purpose — move a §4.3 content clause — is exhausted. Do not pick it for
      another deepening, and do not add a forty-first topic.**
    - **Measurement method, reproducible:** sum every lesson's `sections[].body.en` + `takeaway.en` +
      `thinkAbout.en` across `content/lessonContent.economy.js` + `content/lessonContent.money.js`, and
      sum `minutes` from `content/lessons.js`. **`minutes` is not hand-set and cannot silently drift:**
      `scripts/check-data.mjs` recomputes it as `round(words / 200)` from the body text and fails
      `npm test` on mismatch — so the number scored against the gate is the same number the app shows a
      learner. (Independently verified by the 2026-08-16 weekly review.)
    - **This does not end Phase 0.** §4.3 requires the content clauses **and** ≥40% of installers
      finishing lesson 1. That third clause is unmeasured and blocked on an owner action (item 18 — a
      real analytics provider), **not on more content**. Per §4.3 verbatim: "the highest-value
      monetization work right now is writing lessons, not writing billing code" — but with both content
      clauses met, that sentence no longer points at more lessons. Do not start billing/paywall work
      ahead of the gate either; see item 15.
    - **Chunk-size caution for any future content edit:** `lessonContent.money` builds to 499.36 kB,
      just under Vite's 500 kB warning threshold. A deepening pass on a *money*-track lesson must check
      the post-build chunk size before committing; economy-track content lands in a separate chunk.
    - **The failure mode this item created:** nine consecutive scheduled runs each picked "add one
      lesson" and optimized the count while the direction drifted unexamined, until the owner corrected
      it (item 24). **Counting lessons is not the same as building the product.**

21. **[Content] Kids financial literacy — content gap closed; content-depth structural change built (2026-08-16, eighth run).**
    **Update, 2026-08-16 (eighth run this date):** executed the content-depth scoping this item's own text
    below calls "a real content-architecture change... needs its own scoping pass" — added a `why` field
    (one sentence, all 5 languages, written fresh not machine-copied) to all 21 existing blurbs, rendered
    in `ParentGuide.jsx` under a new "Why it matters" label. Full detail, including why this was done as
    one uniform migration across all three age bands rather than a single-band pilot, is in that date's
    run log entry. This closes point (b) below — do not treat content-depth scoping as still-open work; a
    future run wanting more depth here needs a fresh scoping decision (e.g. per-blurb activities), not a
    default extension of this shape. Text below is retained for the item's full history.
    Assessed 2026-08-07 after the owner asked whether kids lessons were already in the master plan —
    see `LAUNCH_PLAN.md` §2.6. **Update, 2026-08-07 (tenth run):** each of the three age bands grew from
    three blurbs to five (fifteen total, up from nine), adding the missing money-skills material —
    wants-vs-needs, earning an allowance, saving toward a goal, a first kids' bank account, checking a
    balance before spending, "pay yourself first." **Update, 2026-08-15 (eleventh run):** each band grew
    from five to seven blurbs (**21 total**), adding comparison shopping, delayed gratification, budgeting
    as a plan, sales tax, gross-vs-net pay, and what a credit score measures. This backlog item's own text
    went stale after that run — it still said "fifteen... vs. 26 adult lessons" — while `LAUNCH_PLAN.md`
    §2.6 and `LAUNCH_READINESS.md` were correctly refreshed to 21 blurbs / 40 adult lessons the same date
    (twelfth run). Corrected here to match: **21 blurbs (7 per band × 3 bands) vs. 40 adult lessons.**
    **The "grow further vs. lesson-shaped structure" question, resolved:** this was really two different
    questions wearing one label.
    (a) *Making kids content **child-facing*** — a kid-directed lesson UI the child navigates themselves,
    with its own progress/quiz flow like `LessonReader.jsx` — was already answered: §10.3 reserves this
    for the owner (COPPA/store-classification decision), and item 19 (HELD) says so explicitly. Nothing
    changes here; still owner-only, still not to be built on this item's initiative.
    (b) *Deepening the **content** itself* (richer per-topic material — more structure per entry, not
    just a longer list) while staying strictly parent-facing (rendered only in `ParentGuide.jsx`, never
    surfaced to a child) does *not* touch COPPA status — but it's a real content-architecture change (new
    fields, a new render shape), not a same-shaped addition, so it needs its own scoping pass rather than
    being decided implicitly by whichever run gets to it next.
    **Decision:** do not pursue (a) on this item's initiative — unchanged, owner-only, see item 19.
    Do not default to (b) either, absent a future run actually scoping it. See `DECISIONS.md` ("Kids
    financial-literacy content: format stays parent-facing, structural depth un-scoped") for the full
    writeup. **A parallel, narrower caution:** simply adding another blurb to the existing three-field
    format (the pattern the 2026-08-07 and 2026-08-15 updates both followed) is itself a count-shaped
    backlog item — the same failure mode the PRIORITY BLOCK's P-1 flagged for item 17/24 ("counting
    lessons is not the same as building the product"), and it has already repeated once here (nine → 15 →
    21). Nothing in `LAUNCH_PLAN.md` §4.3 or elsewhere gates on a kids-blurb *count* the way it gates on
    adult lesson count/minutes, so there is no launch-plan reason to keep growing this number by default.
    A future run picking this item should have a specific new topic or a specific structural change in
    mind, not "add one more blurb because the list has room." **Not a design decision (do NOT do this):**
    making kids material child-facing — child accounts, a kids mode, kid-directed lesson UI — changes
    COPPA classification, store privacy category, and ad eligibility. §10.3 reserves it for the owner.
18. **[Process] Instrumentation (§9.2) — 🟡 call sites done 2026-08-05, TRANSPORT done 2026-09-05,
    only the provider account is still open.**
    > ⚠️ **NOTE 2026-09-07 (W-6.2 rule 2 — a note, not an item). The instrumented set is 8 call sites
    > and it is narrower than "the app".** Measured (`grep -rn "track(" src`, control:
    > `EVENTS.LESSON_COMPLETED` resolves to one of them): APP_OPENED, LESSON_STARTED,
    > LESSON_COMPLETED, QUIZ_TAKEN x2, QUIZ_ANSWERED x3, SIM_LEVER_CHOSEN. **The glossary bookmark
    > toggle fires nothing**, and §9.2's event set has no term-bookmark event — so a question like
    > "does anyone save terms?" is unanswerable even with a key pasted in. That is a plan question,
    > not a run's call. ⛔ **The transferable half is in item 26's close:** a follow-up was deferred
    > five times on evidence this list could never produce. **Before deferring anything "until
    > analytics", check this list for the event it needs.**
    > ✅ **2026-09-05 (owner-directed, "set up analytics for O-2"). The half a run can do is done.**
    > `src/lib/analyticsConfig.js` ships with `provider: "none"`; `track()` writes the local log
    > **and** forwards to whichever of `plausible` / `posthog` / `custom` that file names. **No
    > `track()` call site changed** — the promise the 2026-08-05 entry made. **What is left is one
    > owner action and it is now much smaller than "swap `sink()`":** create an account, paste the
    > public site id or ingest key into that file, `npm run build`, redeploy.
    > **Verified end-to-end with no provider account**, by pointing `custom` at a local receiver and
    > driving the built app in a browser: **5 events arrived** — `app_opened`,
    > `lesson_started{lessonId:29}`, `quiz_answered`, `quiz_taken{correct,total,scorePct}`,
    > `lesson_completed{durationSec:102}` — under **one** session id. §4.3's gate needs exactly the
    > last two payloads and both were read off the wire.
    > ⛔ **The finding worth not re-deriving: `navigator.sendBeacon` always sends with credentials
    > mode `include`,** so an `application/json` beacon triggers a credentialed preflight that any
    > `Access-Control-Allow-Origin: *` endpoint rejects — **0 of 5 events arrived**, with nothing
    > thrown and nothing logged. Beacons are now used only for `text/plain`; everything else uses
    > `fetch` with `credentials: "omit"` + `keepalive`. **A unit test could not have caught this**;
    > it took a real browser posting at a real receiver.
    > ⚠️ **NOTE ADDED 2026-09-07 (W-6.2 rule 2 — a note under this item, not a numbered item). The
    > same re-mount that was corrupting the review schedule also double-fires `quiz_answered`, and
    > that half was deliberately NOT fixed.** The schedule fix (`onlyWhenDue`, see "Completed and
    > pruned") guards `recordReview` only; `track(EVENTS.QUIZ_ANSWERED, …)` sits on the next line and
    > still fires once per answer per mount, so re-opening a lesson and re-answering its check sends
    > a second `quiz_answered` for the same question. **It is invisible today** — `provider: "none"`,
    > so the events go to one device's `localStorage` and nowhere else — **and it stops being
    > invisible the moment step 1 of O-2 lands**, which is why it is filed here rather than under the
    > fix. `quiz_taken` is already guarded per lesson-open by `quizFiredRef` and is unaffected;
    > §4.3's ≥40% gate reads `lesson_completed`, not this event, so the gate is not at risk. **Decide
    > it with the provider, not before:** whether a re-answer is one event or two is a question about
    > what the funnel is supposed to count, and answering it now would be guessing.

    > ⚠️ **No guard was built and none is due** (W-6.2 rule 3, W-6.3 at 2.15x). The learner-visible
    > failure `sanitizeProps` prevents — prose or typed text leaving the device — has **zero live
    > instances**: every call site passes scalars, measured. Guarding the guard is not earned yet;
    > if a call site ever passes a string that is not id-shaped, that is when it is.
    > ⚠️ **The provider choice was deliberately left to the owner** — cost and privacy differ
    > materially (PostHog: free here, native funnels for the ≥40% gate, but a persistent id and a
    > heavy SDK; cookieless: no consent banner, ~1-2 KB, but paid or less capable). The seam means
    > the choice no longer blocks any code. `DECISIONS.md` has the full reasoning.
    `src/lib/analytics.js` (`track()`/`EVENTS`) fires `app_opened`, `lesson_started`,
    `lesson_completed`, and `quiz_taken` (see run log entry "Wire the §9.2 minimum analytics event set").
    `paywall_viewed`/`trial_started`/`subscribed`/`canceled`/`ad_watched` have names reserved but don't
    fire — no paywall/billing/ad feature exists yet to fire them from. Events currently land in a local
    `localStorage` rolling log, not a real provider (PostHog, per the plan) — that swap needs an account
    and API key a dev-agent run can't create; see `DECISIONS.md`. What's left: create that account
    (owner action) and swap `analytics.js`'s `sink()`; item 17's D1 lesson-1-completion measurement is
    still blocked until then, since a per-device local log can't be aggregated across installs.
    **This is now the only thing gating the end of Phase 0** — both §4.3 content clauses are met (item
    17), so no amount of further content work moves the gate. Flag it to the owner in every run's output.
    **But do not read "blocked" as "nothing to do here": item 29 is the half of this item that is not
    owner-blocked** — §9.2 specifies `lesson_completed` *with duration* and `quiz_taken` *with score*,
    and neither payload carries them today. Fixing that now means the data is the right shape the day an
    account exists, instead of starting the measurement window with a known gap.
34. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

38. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

39. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

46. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

47. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

49. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

41. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

42. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

43. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

44. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

45. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

48. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

50. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".

12. **✅ Closed; archived verbatim 2026-09-27** to `AGENT_LOG.archive.md`, "Archived backlog (closed items)".
19. **[HELD] Genuinely child-facing kids content** (§10.3, reopened 2026-08-04) — a COPPA/store-
    classification decision, not a UI one. The parent-facing framing (closed 2026-08-01) stands until the
    owner decides otherwise; do not change `ParentGuide.jsx`'s framing on this run's own initiative.

**Notes for future runs (informational — not actionable backlog items)**

- **RESOLVED 2026-08-13.** `scripts/translation-review.mjs`'s ai/human `method` field — uncommitted in
  the working tree for two days and flagged by roughly a dozen runs as an in-progress feature not to
  touch — was finished, committed, and actually used (160/160 lesson/language pairs marked
  `method: "ai"`) in an interactive session. See `DECISIONS.md` and the run log.
- **RESOLVED 2026-08-16 (owner decision).** `economic-cycles-v5.jsx` and `economic-cycles-v6.jsx` are
  **gitignored and left on disk, untouched** — ignored, not deleted; v5's content stays in git history.
  Neither is imported by anything, and every feature in v6 has since shipped independently in `src/`;
  its one unique idea survives as **item 34**, concept only and explicitly not its code. ⛔ **Two
  standing rules outlive the resolution, because v6 is contaminated:** it carries direct Ray Dalio
  branding and quotes (§10.2, closed) and a hardcoded current date (§2.3, fixed) — **never carry
  anything over from it**, and **do not restore either file to the repo without asking the owner.**
  Consequence worth knowing: a fresh clone has no v5, so `check-blindspot.mjs`'s §10.2 scan reports
  whether it scanned v5 or found it absent rather than asserting either way.
- **OPEN — an owner decision, and the one note here that is not closed.** `main`'s reachable history
  starts at commit `2dc0264` ("Split monolithic JSX step 4a"). Roughly a dozen earlier commits (the
  initial scaffold, the original blindspot-register fixes, the Markets stale-date fix,
  `scripts/bootstrap-node.sh`, JSX-split steps 1–3, the language-Beta labeling, the data-shape
  harness) still exist as objects — `git cat-file -t` succeeds for `eda6dd0`, `ecdda70`, `5ab5c48`,
  `6feca25`, `76be081`, `053f8b2` — but are **not ancestors of `main`**. Most likely an early run's
  plumbing commit (`commit-tree`/`update-ref`, used because `git commit` hangs in this environment)
  picked up a stale parent hash. **No content is lost**: `2dc0264`'s tree already contains everything
  those steps produced. The owner's call is whether to reattach the orphans before they are
  garbage-collected, or leave them. Found 2026-08-04, unchanged since.

**Completed and pruned**

> ⛔ **The `former item N` labels below are load-bearing — never drop one to save bytes.**
> `check-backlog.mjs` builds its set of valid item numbers from every `former item N` string in this
> file, and **items 22 and 23 are cited from `src/` and `scripts/` with no other accounting anywhere in
> it** (proven by injection 2026-08-28: replacing `former item 22` fails `npm test` with 4
> dangling-citation errors). ⚠️ **A label must sit on ONE line** — the matcher requires a literal
> space, so a label wrapped as `former item` / newline / `55` does not register at all; two of them
> were wrapped that way and had been contributing nothing. Full detail for every line below is in the
> run log at the date given; this section is pointers, not history.

- **The end-of-lesson check counted one answer as many** — 2026-09-07. `Question`'s "one answer per
  question" lock is component state, so it lasted as long as the mount; the check re-mounts on a
  language switch and on leaving/re-entering the lesson, and each re-mount re-armed it. A question
  the learner had just MISSED was promoted a box and pushed a day further out. Fixed by
  `acceptsScheduleUpdate` (`src/lib/review.js`) applied at the lesson-check call site only, guarded
  by `check-data.mjs` §8b(ii). Found by a live walk, not by a sweep; four injections, both
  directions. Never had a numbered item.

- **§3.0.3 glossary coverage enforced in both directions (former item 57)** — 2026-08-17.
  `check-data.mjs` §17b: every glossary-term use is either linked or listed in `deliberatelyUnlinked`
  with a reason. Its scope limit, and the control that first made it return a false zero, are on live
  item 57 above and are deliberately not duplicated here.
- **The `minutes` reading model corrected to count the whole lesson (former item 56)** — 2026-08-17.
  The field was already derived and enforced; the *formula* was wrong, omitting the title, subtitle,
  section headings and the entire end-of-lesson check — about 20% of the words on screen. §2 now
  counts all of it at 200 wpm with a catalog-wide floor, so a blind count cannot read as a pass.
  Catalog total went 120 → 144 minutes, moving §4.3's content clause further clear rather than
  reopening it. See `DECISIONS.md`.
- **`LAUNCH_PLAN.md`'s catalog figures generated, and its Phase-0 gate verdict with them (former item 55)**
  — 2026-08-17. `scripts/refresh-readiness.mjs` owns 10 figures across two documents, including §4.3's
  "is the gate met?" verdict. That verdict is why the item was P1: the plan read "the gate is not
  close" while the generated scorecard said both content clauses were already met.
- **Lesson ids renumbered to match track order (former item 22)** — 2026-08-14. money is 1-28, economy
  29-40 (was money 13-40, economy 1-12), so a new learner's first lesson displays as "Lesson 1". Done
  by script against a verified id→id table across every id-bearing surface, plus a one-time
  client-side migration (`src/lib/lessonIdMigration.js`) for already-installed users' persisted
  progress. ⚠️ **Lesson ids quoted in pre-2026-08-14 run-log entries are stale;
  `src/content/lessons.js` is the source of truth.**
- **`lessonContent.js` split per track (former item 25)** — 2026-08-14. `LessonReader-*.js` fell
  557.70 kB → 5.92 kB. This superseded the 2026-08-12 mitigation, which had only raised Vite's
  `chunkSizeWarningLimit` to quiet the warning (that override is since removed). Later split per
  language as well — live item 45. See `DECISIONS.md`.
- **Machine-translation decision reversal, owner escalation (former item 20 / backlog P-4)** —
  2026-08-11 owner decision: option (a), accept the unreviewed es/ko/zh/ja state under "(Beta)"
  labeling. `DECISIONS.md` holds the three-option writeup and the reasoning;
  `scripts/translation-review.mjs` plus its ledger make the 0%-reviewed share visible instead of
  able to drift unnoticed. ⚠️ **`translation-review.mjs` cites this entry by name in two places
  (lines 7 and 159) — the phrase "former item 20" must stay findable here.** The decision itself is
  being reopened as a question by **O-3** at the top of this backlog: it was made about a static
  corpus, and the corpus is no longer static.
- **Lesson content split out of the main bundle (former item 23)** — 2026-08-07. `lessons.js` became
  lightweight metadata plus a lazy-loaded body module; the main chunk fell 522.40 kB → 207.01 kB.
- **Blindspot-register regression checks automated (former item 16)** — 2026-08-05.
  `scripts/check-blindspot.mjs` codifies the §10.2 / §10.1 / §10.3 / §2.3 greps that every run's step 5
  had been retyping by hand. **It is not a replacement for the judgment half of step 5** — "does this
  read like advice" still needs someone reading the diff.
- **Launch-readiness scorecard (former item 15)** — 2026-08-05. `LAUNCH_READINESS.md`, where every
  gate carries the exact command that produced its status rather than a narrative claim.
- **FRED economic readings surfaced on Sector performance (former item 13)** — 2026-08-04. Each
  reading is dated individually rather than sharing the payload's `asOf`, because CPI and unemployment
  update monthly while the Treasury yields update daily.
- **Sector performance and relative strength (former item 14)** — 2026-08-04. The daily job
  (`scripts/fetch-market-data.mjs`) writes `public/data/market.json`; `Sectors.jsx` ranks eleven S&P
  sectors against SPY. The placeholder formula it shipped with was replaced by the owner's own on
  2026-08-04 — see the App summary.
- **The accessibility pass: dynamic font scaling, both mobile-responsiveness sweeps, `npm audit`** —
  2026-08-04. 103 inline `fontSize` values converted to `rem` behind a 4-step "Aa" control
  (`ecycles_font_scale`); a global `box-sizing: border-box` reset added, the app having had no
  stylesheet before, so every `width: 100%` element with its own padding was sized in `content-box`;
  swept at 375px, at 320px portrait, at 320px combined with the 130% font step to check the two
  features do not compound, and at 568×320 landscape including the first-launch modal —
  `scrollWidth === innerWidth` everywhere, a clean result rather than a skipped check. `vite` was
  bumped `^5.4.11` → `^6.4.3`, taking `npm audit` to 0 vulnerabilities.
- **Phase-color contrast (plan §3.5)** — 2026-08-04. Green and amber failed 4.5:1 as small text and
  moved to darker shades, left unchanged as borders and fills, which need only 3:1. ⚠️ **The hexes
  this entry used to quote are deliberately not restated** — the palette has moved twice since, and
  live item 63 records what a stale hex quoted here cost. `src/index.css` is the palette; read it
  there. The property is now machine-enforced on every `npm test` by §28 (AA on 108 pairs) and §28b
  (3:1 on 70 graph pairs).
- **`completedLessons` persisted, and the whole first-session flow, steps 6a–6e** — 2026-08-03/04.
  localStorage keys `ecycles_completed_lessons`, `ecycles_streak` and `ecycles_continue_pref`;
  first-open routing straight into lesson 1, a completion toast and progress-ring animation, and a
  once-a-day continue-tomorrow opt-in that records a preference and **schedules no real notification**
  — see `src/lib/useAppState.js:188` for why that is the held §2.1 platform decision and not an
  oversight.
- **The JSX split, steps 1–4d: `economic-cycles-v5.jsx` from 1,340 lines to 135** — 2026-08-02.
  Locales, then content modules, then the four per-tab components, each verified independently by the
  weekly review. Superseded wholesale by the 2026-08-04 rebuild onto `src/App.jsx`.
- **Data-shape check harness (`npm test`) and `scripts/bootstrap-node.sh`** — 2026-08-02. The harness
  catches a missing language field in about 5 seconds, with no browser and no two-minute build.
- **Quiz answer key de-skewed** — 2026-08-02 (weekly reviewer, owner-requested, out of priority
  order). Correct answers had been 12 of 13 on index 0 — tap-the-first scored 92% — and are now spread
  roughly 3/3/4/3 across the four positions. ⚠️ **Pointer corrected 2026-08-28: the header comment
  explaining the invariant lives in `src/content/quizMeta.js`, not `quizData.js`.** The answer key
  moved there in item 48's per-language split, and `quizData.js` is now a node-only merged view the
  app never imports. Read it before adding or editing a question; `npm test` warns if any one index
  ever holds more than half the answers again.
- **Stale and dated factual figures reworded** — 2026-08-02. The `~$50T credit vs ~$3T money` figures
  became figure-free "many times larger than the base money supply"; the "2+ quarters of falling GDP =
  recession" line became a rule of thumb with an NBER note; and the yield curve "has predicted EVERY
  US recession since 1955" became the correct and weaker claim — inversions have preceded every
  recession since 1955, but not every inversion is followed by one. All three across lesson bodies,
  quiz explanations and glossary entries.
- **Unused translation keys deleted** — 2026-08-03. 13 keys with zero call sites, removed from all
  five locales rather than built out, because building them would have reopened §10.1.
- **`DECISIONS.md` created** — 2026-08-03, with Expo-vs-Vite (open, owner), `.js`-not-JSON content
  modules, and localStorage-only state.
- **`README.md` refreshed to the split structure, and `check-data.mjs`'s `t.key` scan broadened to
  every component file** — 2026-08-02. The scan had been reading only `economic-cycles-v5.jsx`, so it
  covered less of the translation-key surface with every extraction.
- **Language picker "(Beta)" labeling (§3.5/§10.4)** — 2026-08-02. ⚠️ **The 2026-08-02 per-language
  volume ratios this entry used to quote are deleted rather than corrected** — they were four weeks
  stale, and a ratio without its reference is not a measurement (W-5.6). `LAUNCH_READINESS.md` §10.4
  publishes the live ones with their references.
- **Blindspot register: §10.2 Dalio de-branding and §10.3 parent-facing kids framing** — 2026-08-01,
  verified by the weekly review. **§2.3 Markets-tab stale date** — 2026-08-02. **§10.1
  investment-advice adjacency, fully closed 2026-08-02**: the "be bullish when cutting / be cautious
  when hiking" directive and lesson 10's rendered per-phase "Best investments: growth stocks / value
  stocks / …" lines were reworded to historical, descriptive framing in all five languages; the
  `disclaimer` key now renders on Home, Learn, Markets and About; and a one-time first-launch modal
  (`ecycles_seen_disclaimer`) shows it before first use. ⛔ **All of these are standing rules, not
  settled history** — check any content change against them.

## Environment note

⛔ **`git write-tree` can silently produce a PARTIAL tree, because a concurrent run can leave the
index EMPTY. Verify the tree's file count before `update-ref`.** Happened 2026-09-07 and it produced
a commit recording **145 deletions** out of 145 tracked files. The sequence: the owner's market-data
job committed `1dc747a` mid-run, and the index was left with **0 entries**; `git add` of three files
therefore built an index of exactly three; `git write-tree` faithfully wrote a three-file tree; and
`commit-tree` recorded everything else as deleted. **Nothing in that chain errors** — each command
did precisely what it was asked, and `git status` beforehand looked normal because it compares the
working tree, which was fine.
**The guard costs one line, and it goes between `write-tree` and `update-ref`:**

```bash
TREE=$(git write-tree)
git ls-tree -r "$TREE" --name-only | wc -l     # must match `git ls-files | wc -l` at HEAD
git diff --stat HEAD "$TREE"                    # must show ONLY your files, and no deletions
```

**Recovery, if it already happened** (non-destructive — neither command touches a working-tree
file, and every file is still on disk): `git update-ref refs/heads/main <good-sha>` then
`git read-tree <good-sha>`. Confirm first with a content-hash comparison rather than by assuming —
`git rev-parse <good-sha>:<path>` against `git hash-object <path>` for every tracked file said 142
of 145 identical and the 3 differing were exactly the intended edits. ⚠️ **Both commands may be
refused by the permission classifier**; that is a stop-and-ask, not something to work around.
⚠️ **`git commit-tree -F <file>` for anything long** — a heredoc'd message in the command itself
hits zsh's argument limit ("command too long") and the commit silently does not happen.

**Node: run the script, do not read a claim about the machine.** `scripts/bootstrap-node.sh`
prints the `bin` directory to put on `PATH` and works on either kind of machine — it uses a system
Node when one is installed that Vite accepts, and otherwise downloads and caches a pinned v20.18.1
under `$HOME/.cache/ecycles-node` (real home, so it persists across runs unlike the session
scratchpad). Never installs anything system-wide, never touches the repo.

```bash
BIN_DIR="$(scripts/bootstrap-node.sh)"
export PATH="$BIN_DIR:$PATH"
npm install && npm run build
```

Add `--force-download` (or `NODE_BOOTSTRAP_FORCE=1`) to ignore a system Node and pin to v20.18.1.

⚠️ **This paragraph used to assert the machine had no Node at all, and that is why it now asserts
nothing.** It was confirmed true on 2026-08-01, was false from 2026-08-22, and stayed in the note
every run reads first for 15 days, sending each run to download a second runtime it did not need.
Fixed 2026-09-06 by moving the question into `bootstrap-node.sh`, which re-measures it on every call.
⭐ **The class: a fact about the environment written in prose has no way to notice the environment
changing.** It was filed three times — the 2026-08-30 weekly review, then two run-log notes — and
each filing restated it instead of ending it.
⛔ **And it has now happened a second time, to the correction itself (measured 2026-09-07, the
owner-directed environment audit).** The replacement paragraph carried its own dated inventory —
*"`node` **v26.7.0** … `brew` present"*, measured 2026-09-06 — and **not one of those items
describes the machine this ran on a day later**: `node` is **v24.18.0**, `/usr/local/bin/node` is a
root-owned universal binary dated 2026-06-23 (the official installer, not a Homebrew symlink), and
`brew` is **not found at all**. **Whether that is a second machine or the same one changed does not
matter** — which is the point: a prose inventory cannot tell those two apart, and a run that trusts
one is wrong either way. **The mechanism held perfectly through it**: `scripts/bootstrap-node.sh`
printed `/usr/local/bin` and *"Using system Node v24.18.0"* on the first call, with no edit. **So the
inventory is deleted rather than corrected a second time** — run the script; it is the only thing
here that has never been stale.

**Measuring against a clean tree while the owner's is dirty — `git archive`, never `git checkout --`
(2026-08-18).** `npm test` runs against the *working* tree, so while the owner has an in-flight redesign
the suite can be red for reasons that have nothing to do with your change, and you cannot tell the two
apart by reading the failure. The control is a pristine copy of `HEAD`, which is read-only with respect
to the repo:

```bash
npm run clean-tree                  # git archive HEAD — §26's filesystem fallback
npm run clean-tree -- --clone       # real git clone   — §26's primary git-index path
npm run clean-tree -- --ref <sha>   # any commit-ish; archive mode also takes a tree-ish
```

⛔ **THE RECIPE IS NO LONGER WRITTEN DOWN — `scripts/clean-tree.sh` IS the recipe (2026-09-06,
owner-directed), and this note must never restate its steps again.** It was five lines of prose here
for six weeks and it was **wrong twice**: it carried a `cp economic-cycles-v*.jsx` step deleted from
one copy of the recipe and not the other (the only known way to make this suite fail on a clean
tree — it makes six §26 `path-ok` markers resolve, so all six report *stale* and the count lands at
13 against 20), and once that was fixed the surviving block still did not run, because `$SCRATCH` was
used in three code blocks here and defined in none and `tar -x -C` does not create its destination.
**Both were found by executing the prose, and neither by reading it.** The script cleans up after
itself on success and **keeps the copy, with its path, on failure**, so a red run can be read where
it happened.

**⚠️ UPDATED 2026-08-30 (W-6.1, route (c)): do NOT copy the prototypes in any more.** This recipe used
to carry a third line, `cp economic-cycles-v5.jsx economic-cycles-v6.jsx "$SCRATCH/head/"`, because
`git archive` ships only tracked files and §26's doc-path check then reported **7 failures** naming
them. **§26 no longer resolves against the filesystem**, so those seven are exemptions now and the copy
is not merely unnecessary — it is actively harmful: it would make the two paths resolve in the copy and
their `path-ok` markers fail as *stale*, which is the same "control that fails for its own reasons" trap
wearing the opposite face. The `node_modules` symlink IS still load-bearing, and was also found by the
control failing rather than by reading: `check-data.mjs` reaches `src/lib/deepLink.js`, which imports
`react`, so a copy without it dies with `ERR_MODULE_NOT_FOUND` — the scripts are *not* dependency-free,
whatever their imports look like at the top. With that one line, the `HEAD` copy runs the full suite to
**exit 0**. That gives a two-sided answer: **red on the working tree and green on the `HEAD` copy means
the owner's dirt caused it; red on both means you did.**

✅ **BUILT 2026-09-06 the same day it was filed, owner-directed ("do the `npm run clean-tree` script
too").** The note below declined it under W-6.2 rule 3 and W-6.3; **the owner overrode that, and the
decline is kept rather than deleted because the reasoning was sound and the call was not a run's to
make.** ORIGINAL NOTE:
> ⚠️ **A note, not a numbered item (W-6.2 rule 2): the durable fix for this class is to stop writing
> the recipe down.** It has now been wrong twice — the `cp economic-cycles-v*.jsx` line that survived
> in W-6.1 after being deleted here, and the two missing lines above — and each time a run paid for it
> with a lost baseline. Five lines behind `npm run clean-tree` (`mktemp -d`, archive, symlink, `npm
> test`) cannot drift from what runs, because it *is* what runs. **Not built 2026-09-06, deliberately:**
> W-6.2 rule 3 asks for the learner-visible failure a new check would have caught, and there is none —
> this is a process defect, and `scripts/` is 2.17x the app it measures (W-6.3). It is written here so
> the next run that reaches for it is choosing, not re-deriving.

**A `git archive` copy is not a git repo, and §26 knows.** It falls back to the filesystem walk there,
which is correct *in that copy specifically* because an archive contains precisely the tracked set —
but only while nothing untracked is copied in, which is the whole reason the `cp` line above had to go.
If you need a control that exercises §26's PRIMARY path instead, use `npm run clean-tree -- --clone`;
a clone is a git repo, so it resolves against the index the way the owner's tree does. Used to prove
`refresh-readiness.mjs`'s failure was the owner's new third lesson track and not a regression — see
backlog item 77.

**"Has the owner's tree moved since the last run?" is now one command: `npm run owner-tree`
(2026-08-19).** Eleven consecutive runs have opened by asking this, and every one of them answered it
with `git diff --shortstat` — which cannot actually answer it, since a shortstat can coincide across
genuinely different trees (a point the eighth run of 2026-08-18 raised and then still relied on).
`scripts/owner-tree.mjs` fingerprints the working tree's full deviation from `HEAD` — the tracked patch
plus the content of every untracked file — as one sha256:

```bash
npm run owner-tree                      # OWNER-TREE <sha256>  (N tracked modified, M untracked)
npm run owner-tree -- --expect <sha256> # UNMOVED (exit 0) / MOVED (exit 1)
```

**Record the fingerprint your run observed in your run-log entry**; the next run compares with one
`--expect` and gets a real yes/no instead of a coincidence-prone stat. It **refuses to print** (exit 2)
if any untracked file is unreadable, and exits 2 rather than stack-tracing when run outside a git repo
(e.g. inside a `git archive` control copy). That refusal is the whole point and it is not theoretical:
the first, hand-rolled version of this check on 2026-08-19 piped `git status --porcelain` through
`sed 's/^?? //'`, which leaves git's quoting attached to the 50+ `UIUX/` paths that contain spaces, so
**every** `shasum` failed on a nonexistent filename — and the pipeline still emitted a confident 64-hex
digest, of an empty stream. Hence `-z` internally, and hence the hard failure.

**⚠️ `MOVED` does not mean "the owner's redesign landed" — check WHICH file moved before deciding
anything (2026-08-19).** The fingerprint covers the whole working-tree deviation, so anything the
owner is *not* responsible for is inside it too. The live case: `public/data/market.json` is rewritten
by the `economics-app-market-data` job **every weekday after close**, i.e. *underneath a running
session*. This date's fourth run read `UNMOVED 28365ead…` at commit time and `MOVED fd6fd235…` an hour
later, **with the same 26/57 file counts** — the only difference was `asOf: 2026-08-18 → 2026-08-19`
and 62 lines of numbers. A run that takes `MOVED` at face value concludes the owner's tree landed and
picks the five `LAUNCH_PLAN.md` items, which are still blocked. **On `MOVED`, run `git status --short`
and diff the named files first**; a move confined to `market.json` is the daily job, not the owner.
That particular instance is now closed — `market.json` was committed on its own the same day (see the
run log), so it has left the deviation set — but the class has not: any file a sibling automated task
touches will do this again.

**A piped `git show ... | wc -l` can silently lie here — write the blob to a file and measure the file
(2026-08-18).** Several compound Bash commands this run died with **exit 138** partway through, and the
damage is not that they failed: it is that they printed *plausible* partial output first. The same
measurement, run twice, gave `glossary.js` at `HEAD` as **72 lines** and then **235**; a `for` loop over
four commits reported 321/440/263/235 for a file that is 72 lines. Nothing errored, and each individual
number looked like a real answer. **What is trustworthy:**

```bash
git rev-parse HEAD:src/content/glossary.js       # blob id — authoritative, no content streamed
git diff --stat <revA> <revB> -- <path>          # empty output == identical, no pipe involved
git cat-file blob HEAD:<path> > "$SCRATCH/f"     # then wc -l / diff the FILE, not a pipe
```

Two blob ids being equal settled in one command what four rounds of `git show | wc -l` had contradicted
themselves about. **The reason this is in the Environment note and not just a run-log line is that it
defeats step 3.5 exactly the way the dark-mode DOM scan did**: a truncated pipe returns a clean-looking
number, so a run that "measured" something can be confidently wrong. It was caught only because the
control (diff the saved copy against the commit it was taken from, expect *only* the known addition)
came back with 438 unexplained lines instead of 0. **Carry the control; when it fails, suspect the
instrument before the finding.**


**Browser visual verification — now possible, use this instead of assuming it can't be done.**
Every run-log entry since the JSX split began has a line like "did not visually verify — `preview_start`
can't spawn `npm run dev` because its process spawn doesn't see the bootstrapped Node in `PATH`." That
limitation is real (the browser-preview tool's process spawn uses a different, minimal `PATH` than the
shell `Bash` tool, so the `scripts/bootstrap-node.sh`-provided `node`/`npm` are invisible to it), but it
only blocks the **dev server** (`npm run dev`, which needs `node` to stay running as a process). A static
build does not have that problem, because `/usr/bin/python3` **is** on the browser-preview tool's `PATH`
(confirmed 2026-08-04) even though `node`/`npm` are not. Workaround, verified working end-to-end
2026-08-04:

```bash
BIN_DIR="$(scripts/bootstrap-node.sh)"
export PATH="$BIN_DIR:$PATH"
npm run build                                    # produces dist/
(cd dist && nohup /usr/bin/python3 -m http.server 8763 --bind 127.0.0.1 \
  > /tmp/ecycles-static-preview.log 2>&1 & disown)
```

Then call the browser-preview tool's start action with a plain `url` (`http://127.0.0.1:8763`) rather
than a `name` — passing `url` opens a browser tab directly at that address and does **not** go through
`.claude/launch.json` or spawn any command, so the `PATH`-visibility problem never comes up. No changes
to `.claude/launch.json` are needed or were made; the existing `npm run dev` entry there is unaffected
and still won't work in this sandbox.

**This works in unattended scheduled runs, not just interactive sessions — confirmed twice, and do not
re-derive it as impossible.** A 2026-08-15 scheduled dev-agent run (tenth run that date) tested the
then-standing "`preview_start` is disabled for scheduled tasks" assumption instead of inheriting it, found
it false, and did the first live keyboard/DOM verification by an automated run. The 2026-08-16 **weekly
review run** independently re-confirmed it: `npm run build`, `python3 -m http.server 8791` against `dist/`,
`preview_start` with a plain `url` (returned `navOk: true`), then drove the live app through
`javascript_tool` — dismissed the first-launch modal, opened Reference → Glossary, opened a term-detail
view, toggled its bookmark and read `localStorage` back, and exercised the no-results empty state.
Nevertheless the 2026-08-16 ninth and tenth runs *both* asserted "`preview_start` is unavailable to
unattended scheduled runs," deferred verification to "a future interactive session," and shipped six UI
features unverified. **That assertion is false. If a UI change needs verification, try the technique above
and report the actual error if it fails — do not assert the limit from memory.** See the 2026-08-16
weekly review's W-1.

**What this verified in practice (2026-08-04, interactive session, not an automated dev-agent run)**: the
built app boots, first-open routing lands on Lesson 1 with the first-launch disclaimer modal, the `More`
sub-nav and kids age-selector switch panels correctly with the right live `aria-selected`/`aria-controls`/
`aria-labelledby` wiring (checked via the browser tool's JS-eval action, not just eyeballed), and the
quiz flow renders the WCAG-contrast-fixed green correct-answer text. This is the first time any run —
automated or interactive — has gotten a real rendered/DOM-level check in this sandbox, as opposed to
build-success-plus-code-review. **Future dev-agent runs should use this static-build-plus-python-server
technique for visual verification instead of writing another "could not visually verify" caveat.** The
server is not persistent infrastructure — it's started fresh, points at whatever `dist/` was just built,
and doesn't need to be torn down deliberately (it's a plain background process against a throwaway port,
not something committed or relied on between runs).

**`read_page`'s accessibility tree shows `aria-label` names but NOT `aria-labelledby` names — and
every `<section>` prints as `region` whether or not it is named (2026-08-20).** Two separate traps in
one instrument, both found while verifying backlog item 82, and both of the "returns a clean-looking
answer that means nothing" family this section keeps warning about.

- **A bare `<section>` still prints as `region`.** Stripping `aria-labelledby` from all three Learn
  track sections in the live DOM left the tree **unchanged**. So `region` appearing in `read_page` is
  no evidence that a landmark is named, and a run that "verifies" a landmark fix that way has verified
  nothing.
- **`aria-labelledby` names do not print.** Calibrated rather than assumed: injecting
  `aria-label="ZZPROBE"` onto a section printed `region "ZZPROBE"`, so the tool does compute names —
  but a section named via `aria-labelledby` printed as a bare `region`. The check that this is the
  tool and not the app: `App.jsx`'s `tabpanel aria-labelledby={`tab-${tab}`}`, verified correct by
  earlier runs, **also** prints unnamed.

**So for any `aria-labelledby` work, verify at the DOM level** — that the attribute is present, that
`document.getElementById(...)` resolves it, and that the target carries the expected text — and say in
the run log that the a11y-tree instrument could not confirm it. Do not report "confirmed in the
accessibility tree" for a name this tool cannot render.

**If you measure geometry, resize the viewport first — `getBoundingClientRect()` returns zero-width
boxes otherwise (2026-08-17).** The `Viewport: 0x0` condition described below is not only a `read_page`
/screenshot problem: it makes **layout measurement silently meaningless** while everything else keeps
working. On a fresh `preview_start`, `window.innerWidth` and `document.body`'s width both read **0**,
so every `getBoundingClientRect().width` is 0 or near-0 — and nothing errors, so a run that measures an
element's shape gets plausible-looking JSON that means nothing. Clicks, `innerText`, `aria-*` and
`getComputedStyle` are all unaffected, which is exactly why this is easy to miss. **Fix: call the
browser tool's resize action with the `mobile` preset (375x812) before measuring**; widths become real
immediately (confirmed this run — the same element went from `w: 0` to `w: 309`). Sanity-check
`window.innerWidth > 0` before believing any measurement.

**Browser-tool click/screenshot unreliability, seen across multiple runs (2026-08-04 through 2026-08-07)
— when this happens, stop trusting `computer` and drive the DOM directly.** Several runs have hit the
`computer` tool's screenshot action returning a blank/black frame, and `read_page` reporting
`Viewport: 0x0` even though the page genuinely has content at a real size (confirmed via
`window.innerWidth`/`innerHeight` in `javascript_tool`). When that happens, coordinate-based `computer`
clicks land on the wrong element — the fifteenth run (2026-08-07) accidentally answered a quiz question
wrong this way before catching it via `aria-checked` inspection. **The reliable fallback**: do everything
through `javascript_tool` — find the target element via `querySelectorAll`/`textContent` matching, call
`.click()` on it directly (this does work; React's synthetic event system does receive a real DOM
`click()` dispatch), and confirm the result by re-reading `document.querySelector('main').innerText` or
an `aria-*` attribute afterward, **not** by the immediate return value of the click call — a real click's
effect can take one extra tool round-trip to show up, so checking too early reads as "nothing happened"
even when the click worked. For a native `<select>`, plain `el.value = "x"` does not notify React; use
`Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(el, "x")` followed by
`el.dispatchEvent(new Event("change", {bubbles: true}))`.

**The `computer` tool's `key` action (real Enter/Space keypresses) does not reliably activate elements in
this sandbox — confirmed 2026-08-18, and this is a tooling gap, not an app bug. Check it this way before
concluding either.** Sent a real `Return` keypress via `computer` at a focused `<div role="button"
tabIndex={0}>` (a Glossary term row, whose `onClick`/`onKeyDown` are both explicit React handlers) and
separately at a focused native `<button>` (TermDetail's "Back") — **neither activated**, confirmed by a
screenshot showing the pre-press screen unchanged. Before concluding the app doesn't handle keyboard
activation, dispatch a **fully-specified synthetic event** instead: `new KeyboardEvent("keydown", {key:
"Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true})` via
`element.dispatchEvent(...)` in `javascript_tool`. On the custom `role="button"` div this **did** fire
the app's own `onKeyDown` handler (the state change showed up one round-trip later, same timing note as
above) — proving the app's keyboard handling is correct and the gap is specifically in how `computer`'s
key action reaches the page here. A native `<button>`'s Enter-activates-click is a browser default action
tied to a *trusted* event, which no `dispatchEvent` call (synthetic, however fully-specified) can
trigger — that one has no app-level logic to verify at all, so don't spend a round-trip trying to
`dispatchEvent` an Enter into a native button; use `.click()` directly, which is equivalent for
verification purposes since the app cannot observe the difference. **Net rule: for a custom interactive
element's keyboard handling specifically, verify with a fully-specified `dispatchEvent`, not `computer`'s
`key` action; for anything else, `javascript_tool`'s `.click()` remains the reliable path already
documented above.**

**Two harness facts about driving the sweep, both learned the expensive way 2026-08-28 (items
135/124).**

- **FRONT THE TAB BEFORE ANY TIMED LOOP — a hidden preview pane throttles `setTimeout` to ~1s.** A
  loop over 13 lessons with a 320ms wait between them timed out at 30s, twice, and the tool reported
  "the Browser pane is currently hidden... the pane may be stuck". It was not stuck: the page was
  alive and had reached lesson 37. Background tabs clamp timers, so every 250-320ms wait silently
  became a second. `tabs_select` on the tab first, then batch 4-5 navigations per call, and the same
  loop finishes well inside the limit. **A timeout here reads exactly like a hang and is not one.**
- **You cannot plant a defect by writing an inline style onto a REAL React component's element — it
  reverts, and it reverts silently.** Setting `bar.style.height` (even with `!important`) on
  `AsymmetryChart`'s bar read back unchanged one call later, because React owns `element.style` and
  rewrites it on the next commit. Worse, *clearing* one — `el.style.height = ""` — does not restore
  the app's value, it removes React's own, so the "restore" leaves a different defect behind. **Two
  consequences:** plant into a SYNTHETIC element carrying the same hooks (the selftest's own
  technique) rather than into a live component, and **restore by reloading the page**, never by
  clearing the property. A live-DOM plant that you cannot cleanly undo is a plant you must not leave
  the session holding — reload and re-measure zero before reporting anything clean.

**The live accessibility sweep is a checked-in file now — `scripts/a11y-sweep.js` (2026-08-25, item
105). Do not re-derive it, and do not hand-roll a one-off DOM scan.** Every section of
`check-data.mjs` reads source text, so the whole class of *composition* defects — where every
attribute is individually correct and the browser's computed tree is still wrong — is invisible to
`npm test`. That class is not hypothetical: it is what items 102 and 103 were. Load it the way it was
verified, which also proves the checked-in file is the thing that ran rather than a retyped copy:

```bash
cp scripts/a11y-sweep.js dist/            # dist/ is gitignored; the static server already serves it
```
```js
// then, in javascript_tool, one call each:
fetch('/a11y-sweep.js').then(r => r.text()).then(src => eval(src))
A11ySweep.selftest()   // RUN THIS FIRST — see below
A11ySweep.run()
```

**`A11ySweep.selftest()` is not optional, and it is the reason this file exists rather than a snippet
in a run-log entry.** It plants one known defect per probe, asserts each probe *finds* its plant, then
removes the plants and confirms they are gone. A sweep whose selftest has not passed **this session**
proves nothing — step 3.5's "carry a control", encoded into the instrument instead of left to the
operator to remember. It has already earned this twice on its first day: it caught a broken
expectation in its own `smallTargets` control (a planted `10px` button renders **16x10**, because UA
padding and min-content width beat the declared width — so a control keyed to exact geometry fails for
its *own* reasons), and breaking the layout gate on purpose exposed that `check-data.mjs` §43 printed
its reassuring summary line **alongside its own failure**.

**The four ways this harness produces a lying zero — all measured. The sweep itself encodes 1-3;
4 is the operator's and no script can catch it, which is why it is written out here:**
1. **Layout is not live.** On a fresh `preview_start`, `innerWidth` and every `getBoundingClientRect()`
   read **0**, so geometry probes return zero findings because nothing has a size. **Taking a
   screenshot forces layout** — that is the fix, and the sweep hard-gates on it and prints `REFUSED`
   rather than a clean-looking report.
2. **Focus events never fire.** `document.hasFocus()` is `false` and `visibilityState` is `"hidden"` in
   this pane **even when the tab is fronted and the page is demonstrably rendering**. Measured with a
   native listener as the control: a real `focus` listener on a real button recorded **zero** events
   across separate calls while `document.activeElement` was correct throughout. **So
   `activeElement` assertions are trustworthy here and anything built on focus/blur EVENTS is not.**
3. **Reading in the same call that clicked.** React commits asynchronously; a same-call read returns
   the previous render. Click in one call, read in the next.
4. **The browser is running the PREVIOUS build.** Added 2026-08-25 after it produced one false
   negative. `python3 -m http.server` serves `index.html` with a `Last-Modified` the browser is happy
   to reuse, so a rebuild changes the hashed asset name while the page keeps loading the old one — a
   post-change check then measures pre-change markup and reports the fix missing (or, worse, reports
   a pre-existing defect absent). Navigating with `force: true` does **not** clear it; `?cb=N` on
   `index.html` does. **Read the bundle name back before trusting any live result:**
   `[...document.querySelectorAll("script[src]")].map(s => s.src)` must match the filename `npm run
   build` just printed.

**A correction worth carrying, because item 105 specified the opposite.** The item asked for the gate
`document.hasFocus() && document.visibilityState === "visible"`. Both are permanently false in this
pane (see 2 above), so that gate would have **refused to report anything, forever** — the same
silent-zero failure wearing the costume of a safety check. The implemented gate is **per-capability**:
hard-gate on live layout, which is achievable and provable, and mark only the focus-event-dependent
probe `UNAVAILABLE`. A probe that scanned nothing reports `VACUOUS`, never `ok`.

**Reporting convention for run-log entries.** Quote the verdict line plus the two numbers that make a
zero meaningful: `selftest PASS (8/8 controls fired, plantsRemoved true)` and, per screen, `N
finding(s); V vacuous; U unavailable`. A bare "no accessibility issues found" is not a result.

### The Browser pane cannot answer a modality question, and it fails at it SILENTLY (2026-09-08)

**Measured, after a run reported a ring as "reasoned, not measured" and the owner asked for the real
walk.** The pane is frequently **hidden** (`tabs_context` says so; `tabs_select` does not un-hide it,
and nothing exposed to a run does). In that state:
- `document.hasFocus()` is **`true`** while `document.visibilityState` is **`hidden`**.
- `computer key Tab` returns **`pressed Tab x1`** — a success string — and **focus does not move.**
  Verified against a seeded, still-focused row. A hidden document does not perform sequential focus
  navigation.
- Draw-waiting actions (`left_click`, scroll, hover) **time out** with a clear error. Keys do not.
  ⛔ **Do not generalize from the timeout to "no real input works"** — that was the wrong inference
  the first time, and it is the more dangerous direction: a timeout tells you it failed, a delivered
  keypress that moves nothing does not.
- Consequence: **`:focus-visible`, focus order and `:hover` cannot be measured in the pane.**
  Programmatic `focus()` is all a run can do there, and `:focus-visible` correctly does not match it,
  so the pane will report "no ring" for a page whose ring is fine.

**The instrument that does work, and it needs nothing committed.** Real Chrome is on this machine at
`/Applications/Google Chrome.app`. Install `puppeteer-core` **into the session scratchpad, never into
the repo**, point `executablePath` at that Chrome, and drive the same statically-served `dist/`:

```bash
cd "$SCRATCHPAD/kbwalk" && npm init -y && npm install puppeteer-core
# executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```
`page.keyboard.press("Tab")` performs genuine focus navigation and sets keyboard modality;
`page.mouse.click()` sets pointer modality. ⭐ **Run BOTH and report both** — a modality claim with
only the keyboard walk is unfalsifiable. The pair that means something is keyboard →
`:focus-visible true` + a painted outline, mouse → `false` + `none`, on the same element after the
same journey.

## Run log

### 2026-12-31 (interactive, owner-directed; not a scheduled run) — Today-first redesign of the app's layout and navigation. Four tabs (Today · Courses · Review · Library), a two-level Courses screen, a full-screen lesson reader, and Settings plus the language picker behind a header gear. The record is `DECISIONS.md` § "Today-first navigation". ⛔ Runs: this is the owner's structure, so don't "restore" the three-tab shell or the header language picker.

**What changed:** new `screens/Today.jsx`, `lib/progress.js` (next-lesson logic moved out of Learn, unchanged) and `components/LanguageSelect.jsx`. `Learn.jsx` was rewritten as Courses. `Reference.jsx` is now a row list with Settings apart, and Settings has the picker. `App.jsx`: the tabs, the gear, the immersive reader, and closing a lesson returns to the tab it was opened from. `deepLink.js`: `today` added to `ROUTED_TABS`, and a returning visitor with no hash lands on `today`. Palette: paper canvas/cards plus `--edge-card`/`--shadow-ink`; the accent is unchanged (teal was tried and reverted per the 2026-08-23 decision). 15 new UI keys plus 4 changed values (tab names, Settings), in all five locales. `check-blindspot` and LAUNCH_PLAN §10.1 list Today as a disclaimer surface.

**Verified:** `npm test` exit 0, 0 FAIL, 1 WARN (O-3). §68 caught "1 lessons" in two new templates; they were rephrased to park the count. Build exit 0. Served `dist/` at 375px light: first visit → lesson full-screen → close → Courses with the course open; returning learner ([29,30,16]) → Today, with "Next up" from the money track; Continue → reader (no nav/header) → close → Today; a Today course row → course view with focus on its h1; browser Back closes the course; `#/lesson/35` (locked) → refused, with its notice. At 320px dark ko, and es at 130% text: `scrollWidth` 320 on all four tabs, 0 overflowing elements. es "Biblioteca" now hyphenates in the tab bar instead of breaking mid-word.

**Not verified:** Safari, real keyboard focus rings (Browser pane limits), and 200% browser zoom.

### 2026-12-31 (scheduled dev-agent; W-20.1(c), the §9.3 claims audit) — All 17 `CLAIMS.md` rows that came due 2026-12-05 are re-measured and moved to 2027-01-30, each with one dated line. Nothing was refuted. `npm test` is back to 1 WARN (O-3's), down from 18.

Rules: W-6.2 n/a (housekeeping, per W-20.1); W-9.4 n/a (no translated string read or changed); W-14.3 n/a (no tally); W-13.1 ok.

**Gap line (W-16.1):** previous dev-agent commit `ea29fee`, 2026-12-30; 1 market commit since (`6d0cdd4`).

**Step 3.5: premise held.** `check-claims` printed **17 past due** (A1–A8, B1–B4, C1–C2, D1–D3), every one dated 2026-12-05, 26 days late. `CLAIMS.md` was **41,619 b**. **One deviation from W-20.1(c), with the reason:** it named 2027-01-02 as the next date, with 2027-01-30 as the fallback if the audit landed after 01-02. This one lands two days before. A 01-02 date would re-fire all 17 WARNs before W-20.4's 01-03 test, and nothing can move in two days (O-2 unchanged). The 2026-09-04 review set the precedent: an early pass counts as that date's audit. So the date is the fallback W-20.1 itself named, 2027-01-30 (a Saturday, checked with `Date`).

#### What shipped (2 files, no source change)
- `CLAIMS.md`: every row's check date is now **2027-01-30**, and its Status cell starts with a `**Reviewed 2026-12-31:**` line saying what was measured. A 7-line "The 2026-12-31 review" section sits under the 11-09 one. No claim, threshold or old note changed: the word-diff removes only the 17 dates. **+3,103 b** (cap 3,500, W-16.2).
- `AGENT_LOG.md`: one line on item 180, and this entry.

#### Verification
| row(s) | measured | control |
|---|---|---|
| O-2 block (A1, A4, A5, A7, A8, C2, A3's usage half) | `analyticsConfig.js` `provider: "none"`. Live entry `index-CZtdOd9w.js` (curl, 275,569 b): `provider:"none"` 1, `provider:"posthog"` 0, `phc_` 0 | PostHog host string 2 in the same file |
| A1 | imported `lessonUnlock.js` over `lessonsByTrack()`: 3 of 44 open with nothing completed (29, 41, 1) | 4 after completing 29 |
| A3 debt | `translation-completeness`: 0 of 44 abridged; `review-status`: 44/44 AI, 0 human in all four | today's script over `git archive fe649d9` (08-24): 12 of 40 abridged, 12 per language, as the row records |
| A6 | 44 lessons (12/17/15), 177 min; `refresh-readiness --check` agrees | — |
| A7 | hosts `[35]` both ways, 2 scenarios | `scenariosForLesson(29)` → 0 |
| A2/A8 | `TRACKS` economy, money, essentials; lesson 29 first on the path | — |
| B1–B4 | no payment SDK in `package.json`; `PAYWALL_VIEWED` only at its definition | `"react"` hits `package.json` once; `LESSON_STARTED` fired at `LessonReader.jsx:210` |
| C1 | `check-deployed` ✅: the live site serves HEAD `6d0cdd4`, entry byte-identical. Clip: `LAUNCH_READINESS.md` 0, `README.md` 0, `DECISIONS.md` 2 (both the locked-link cost) | its 404 control fired |
| `check-claims` | 0 FAIL, **0 WARN** | `CLAIMS_TODAY=2027-01-31` → 17 WARN |
| `npm test` | exit 0 (read directly), 0 FAIL, 1 WARN (O-3's) | §26 fired on my first draft (below) |
| Build | `build-out-of-tree.sh` exit 0, entry `index-CZtdOd9w.js` (the live one; no build input changed). Needed only because `check-deployed` refused to compare against a stale `dist/` | — |

**Step 5: adversarial self-check.** One real error, caught by `npm test` and fixed before commit: my first A1 line named the hashed bundle `index-CZtdOd9w.js`, and §26 failed it as a path that doesn't exist in the repo. Restored `CLAIMS.md` from a scratchpad copy (`git diff --quiet` clean), reworded it to "the live entry bundle", and re-applied. The date deviation is stated above and in `CLAIMS.md`. It is not a softening: no threshold moved, and 01-30 is the reviewer's own fallback. D3's line cites the 12-30 entry ("premise half refuted") as a known instance, not a count, because a count with no control means nothing. D1 and D2 say "no new instances counted" for the same reason. No product file changed, so §10.1/10.2/10.3 and the date rule can't regress (`check-blindspot` PASS inside `npm test`). DECISIONS.md is untouched. This is the next monthly pass, not item 180 redone. **No other conflict found.**

**Seen, not fixed:** the owner pushed 12-30, so item 181's holiday filter is live and will run on Fri 01-01. W-20.3's market-prompt question still belongs to the owner. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** the monthly check of the app's stated bets is done. Nothing is disproved, and most still wait on the analytics key (O-2).

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-12-30 (scheduled dev-agent; item 181, per W-20.1(b)) — The market job no longer publishes a holiday as a trading day. Bars dated on a day the NYSE was closed are dropped before any window is taken, and `asOf` is the date of the last real session. When that session is already in the file, the job writes nothing. Fri 2027-01-01 is covered.

Rules: W-6.2 ok (new item, chain = 1); W-9.4 n/a (no translated string); W-13.2(a) n/a; W-14.3 n/a (no tally).

**Gap line (W-16.1):** previous dev-agent commit `76ea46a`, 2026-11-10; 32 market commits since.

**Step 3.5: premise half refuted, half corroborated.** `fetch-market-data.mjs:108` did stamp `todayStr()`, and `WINDOWS` does count bars. ✅ But re-fetched today, Tiingo has **no 2026-12-25 bar** for SPY or XLK, so the 12-25 run's "carry-forward bar" can't be seen any more, and its shape (zero volume? flat OHLC?) can't be measured. That decided the design: key off the **calendar**, not the bar's shape. Corroborated afterwards: the no-filter control below reproduces the 12-25 run's report exactly (SPY 6m **+2.12% → +0.47%**). The bar was real, served on the day and withdrawn later. The adapters also returned closes with **no dates**.

#### What shipped (4 files)
- `src/lib/marketData/tradingCalendar.js` (new): NYSE Rule 7.2 by rule (weekends, the ten holidays, Saturday→Friday / Sunday→Monday, no observance for a Saturday New Year's Day), Good Friday from Easter, plus listed one-off closures.
- `adapters.js`: each adapter now has `dailyBars` → `{date, close}[]`. `dailyCloses` is derived from it for every adapter, so §14's tests are unchanged. Finnhub's date is built from UTC fields, not `toISOString().slice`, so §23's single exemption stays single.
- `fetch-market-data.mjs`: drops non-trading-day bars and bars after today. `asOf` = SPY's last kept bar. It refuses if a sector ends on a different session (the windows are positional), and writes nothing if `asOf` + `source` match the file (`--rewrite` overrides). `--bars-file`/`--out` serve offline proofs.
- `check-data.mjs` §14: six assertions: 2026/2027 published lists, 2028 Saturday New Year's, 2025-01-09, a dropped Christmas bar, fixture dates.

#### Verification
| check | result |
|---|---|
| Calendar vs Tiingo SPY 2018-01-02 → 2026-12-29 | 2,260 bars: 0 bars on a computed closed day, 0 computed sessions without a bar, 86 weekday holidays agree. Mutation control (drop 2025-01-09, add 2026-12-29): each direction caught 1 |
| Proof harness, live bars saved to scratchpad, `--out` scratch only | 14/14. Normal 12-29: sectors+benchmark **byte-identical** to HEAD's file. Christmas (12-25 duplicate on all 12): dropped, `asOf` 12-24, figures = `2dff4f5`'s; skip when 12-24 is in place; `--rewrite` writes. **Control:** calendar neutered → `asOf` 12-25 and shifted figures. Thanksgiving (no 11-26 bar, run 11-26): `asOf` 11-25, skip; **control:** 11-27 is written. Bar after today ignored. XLK one session short → exit 1, no file |
| Live end-to-end, 00:06 on 12-30 | wrote `asOf`=2026-12-29 (the old code would stamp 12-30), sectors and economics byte-identical to HEAD; second run against HEAD's file: "Wrote nothing", exit 0. Real `market.json` untouched |
| §14 controls | Christmas observance planted as unshifted → FAIL; file restored (`cmp` identical) |
| `npm test` | exit 0, 0 FAIL, 18 WARN (the same 18: O-3 + 17 overdue claims) |
| Build | `build-out-of-tree.sh --no-copy-back` exit 0; the calendar is not in the bundle (0 files match) |

**Step 5: adversarial self-check.** No UI, copy, figure, disclaimer or advice text changed; the app never imports the calendar. DECISIONS.md holds: the app still reads only the static file, and no key reaches the browser. Item 38 (UTC dates) is not undone: `todayStr()` is still the upper bound, and §23 still finds exactly 1 exemption. ⚠️ **One real interaction, partly fixed here:** on a no-new-session day the market task's plumbing (`write-tree` + `commit-tree`) would make an **empty commit** if a run ignored the skip. The skip message now says so outright, but the task's prompt is the owner's (W-20.3). New failure mode: one lagging ETF now fails the run rather than publish a misaligned ranking. The harness's byte-identical rows hold only until a dividend restates Tiingo's adjClose; §14 doesn't depend on that.

**Seen, not fixed:** W-20.1(c), the claims audit (17 rows overdue, next date 2027-01-02), is next. A closure missing from `SPECIAL_CLOSURES` fails safe only if the provider serves no bar for it. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed (the market task runs from the local tree, so 01-01's run uses this code without a push).

**Owner-facing, one line:** the Sectors screen will no longer say "As of" a market holiday or shift its rankings by a day after one, starting with New Year's Day.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-10 (scheduled dev-agent; item 179(b), per W-15.2) — On a phone, the axis labels on the lesson 3, 12 and 23 charts are now readable: 12px at 320px, up from 7.6px. They wrap, and they grow with the text-size setting. Lesson 23's "the answer flips" label is 10.2px, up from 7.6px. The charts themselves are drawn at exactly the same scale.

Rules: W-6.2 ok (179's residual, chain = 2; 11-09 was housekeeping); W-9.4 ok (layout, no translated string read or changed); W-13.2(a) n/a; W-14.3 n/a (no tally).

**Step 3.5: premise held.** Built HEAD out of tree (entry `index-BmRkB-67.js`, the same as 11-09's), served `dist/` (`/` 200, real bundle 200, bogus `.js` 404), all lessons complete, 320px, light. Every label in the three figures rendered at **7.62px** (scale 0.847 = 254/300). Control: a planted 20-unit `<text>` read 16.93px. One finding the item didn't name: each SVG had a fixed pixel height, so on a phone it was letterboxed. L23's 150px box held 118.5px of drawing. And es L23's axis pair already spans most of the 288-unit axis at 9 units, so growing the labels inside the SVG would collide. That decided the fix.

#### What shipped (2 files)
- `src/components/charts.jsx`: a new `AxisEndLabels` row (HTML `caption`, the `TradeoffPlot`/`BalanceBand` pattern) replaces the two SVG end labels in `GrowthCurve`, `PreferenceFlip` and `SplitBand`. Its side padding is the plot's inset as a percentage, so it lines up with the axis ends. Each SVG is now `height: auto` inside `figureFrame()`, a wrapper capped at `viewW × the old height/viewBox ratio`. So the scale is `min(width/300, old cap)` as before, with no letterbox. Each viewBox lost its empty label strip, and every plot keeps its height in units. `PreferenceFlip`'s marker label uses item 179(a)'s `min(rem, px)` at 12 units. Its top pad grew 18 → 22 so the em box fits at 130%.
- `scripts/check-data.mjs` §70 (f): SplitBand's SVG must now carry **0** `<text>` nodes (was exactly 2), like §71 (d). It must also render `<AxisEndLabels labels={endLabels}`.

#### Verification
| check | result |
|---|---|
| Build | `build-out-of-tree.sh --no-copy-back` exit 0; entry `index-BmRkB-67.js` → `index-CZtdOd9w.js` |
| 320px, en/es/ko/zh/ja × 100/115/130% (45 cells) | scale 0.847 in every cell; end labels 12 / 13.8 / 15.6px, 0px from the axis ends, 0 overlaps; marker 10.16 / 11.68 / 13.21px, never clipped; letterbox 0; page `scrollWidth` 320. Controls: an off-edge SVG label → clip fired; an over-long end label → `scrollWidth` 356; both cleared on removal |
| 375px / 768px, en | scale 1.03 / **1.1 and 1.071**, the old caps exactly; labels still flush with the axis ends under a centered plot |
| `a11y-sweep.js` on L3, L12, L23 | clean on 12 probes each (focus probe unavailable without a Tab); `figureClaims` scanned 1 each; its self-test control fired |
| §70 (f) controls | a planted tick `<text>` → FAIL; a removed `AxisEndLabels` → FAIL; file restored from a scratchpad copy (`cmp` identical) |
| `npm test` | exit 0 (read directly), 0 FAIL, 1 WARN (O-3's) |
| Screenshot | es L23 at 320px: the pair wraps under the axis ends |

**Step 5: adversarial self-check.** No copy, figure value, date, advice or disclaimer changed; `check-blindspot` PASS. The labels are the same strings in the same left/right order, so §50's and §70 (b)'s positional checks still hold. They now sit outside `role="img"` and are read aloud after the `aria-label`. That adds speech but no claim. DECISIONS.md says nothing on chart labels. Nothing in "Completed and pruned" is undone. Item 137's pixel separation depends only on the scale, which is unchanged at 320, 375 and 768px. The plot did move 4 units down inside L23's viewBox. Real costs, stated: L3's figure is 27px shorter at 320px (367 → 340). L23's axis labels take two lines in en, es and ko at every size, and in zh/ja from 115%. Unmeasured: Safari, dark mode (only colors differ, and the tokens are unchanged), and the 375/768 widths in languages other than English. A reviewer re-running the served-build sweep gets this table. **No conflict found.**

**Seen, not fixed:** `TradeoffPlot`, `NestedCycles` and `SunkFork` still use fixed pixel heights. Unmeasured, so noted under item 179 rather than filed. 179(c) stays open, but taking it next would be this residual's third run in a row. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** on a phone, the compound-interest, mortgage and "later vs. now" charts now label their axes at a readable size, in every language.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-09 (scheduled dev-agent; item 180, the §9.3 claims audit, per W-15.1) — All 17 `CLAIMS.md` rows that came due 2026-11-07 are re-measured and moved to 2026-12-05, each with one dated line. Nothing was refuted. `npm test` is back to 1 WARN (O-3's), down from 18.

Rules: W-6.2 n/a (housekeeping, per W-15.1); W-9.4 n/a (no translated string read or changed); W-14.3 n/a (no tally); W-13.1 ok.

**Step 3.5: premise held.** `check-claims` printed **17 past due** (A1–A8, B1–B4, C1–C2, D1–D3), every one dated 2026-11-07. `CLAIMS.md` was **38,444 b**, as W-15.1 says.

#### What shipped (2 files, no source change)
- `CLAIMS.md`: every row's check date is now **2026-12-05** (a Saturday, checked with `Date`), and its Status cell starts with a `**Reviewed 2026-11-09:**` line saying what was measured. There is also a 7-line "The 2026-11-09 review" section under the 10-04 one. No claim, threshold or old note was changed. The word-diff removes only the 17 dates and A3's "measured 2026-10-17". **+3,175 b** (cap 4,000, W-15.5(iv)).
- `AGENT_LOG.md`: item 180 closed to one paragraph (W-7.2 rule 1), and this entry.

#### Verification
| row(s) | measured | control |
|---|---|---|
| O-2 block (A1, A4, A5, A7, A8, C2, A3's usage half) | `analyticsConfig.js` `provider: "none"`. Live entry `index-Y_0DEzXi.js` (curl): `provider:"none"` 1, `provider:"posthog"` 0, `phc_` 0 | PostHog host string 2 in the same file |
| A1 | imported `lessonUnlock.js`: 3 of 44 open with nothing completed (29, 41, 1) | 4 after completing 29 |
| A3 debt | `translation-completeness`: 0 of 44 abridged; `review-status`: 44/44 AI, 0 human in all four | today's script over `git archive fe649d9` (08-24): 12 lessons abridged, matching the row's record |
| A6 | 44 lessons (12/17/15), 177 min; `refresh-readiness --check` agrees | 174 min at `91557e0`, the figure the 10-04 note gave |
| A7 | hosts `[35]` both ways, 2 scenarios | `scenariosForLesson(29)` → 0 |
| B1–B4 | no payment SDK in `package.json`; `PAYWALL_VIEWED` fired nowhere | `LESSON_STARTED` fired at `LessonReader.jsx:210` |
| C1 | `check-deployed` reached live (DIVERGED, as W-8.1 expects); no clip recorded in three docs | its 404 control fired; "clip" does hit `DECISIONS.md` |
| `check-claims` | 0 FAIL, **0 WARN** | `CLAIMS_TODAY=2026-12-06` → 17 WARN |
| `npm test` | exit 0 (read directly), 0 FAIL, 1 WARN | — |
| Build | `build-out-of-tree.sh` exit 0, entry `index-BmRkB-67.js` (same as 11-08: no build input changed) | — |

**Step 5: adversarial self-check.** I found one real error and fixed it before commit. My first summary said "twelve rows" were blocked on O-2. Counted by script over the Measurable cells, it is **seven** (A3 by half). The B rows' old line said the payment terms appear "only in comments". Measured, "checkout" and "subscription" also appear in lesson and quiz prose. B1's new line says so, and B2–B4 point to B1 rather than repeat it. D1–D3 say "no new instances counted" because I didn't count any; a count with no control would mean nothing (the 10-04 note says the same). No product file changed, so §10.1/10.2/10.3 and the date rule can't regress (`check-blindspot` PASS inside `npm test`). DECISIONS.md is not touched. The 10-04 audit is the previous monthly pass, not work redone. **No other conflict found.**

**Seen, not fixed:** A3's two debt legs are both at their floor (0 abridged, 0% human), as the 10-17 note said, so the clause can fire only if a lesson ships abridged. That is O-3's question, closed by the owner. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** the monthly check of the app's stated bets is done. Nothing is disproved, and most still wait on the analytics key (O-2).

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-08 (scheduled dev-agent; item 179(a), a live walk of the yield-curve labels) — On a phone, the 2Y/10Y/30Y labels on the Market dashboard's four yield curves are now readable: 9.8px at 320px, up from 5.7px. They sit under the axis, where the Steep curve no longer runs through "2Y", and they grow with the text-size setting. Lesson 36 keeps its 13.1px.

Rules: W-6.2 ok (179 is the 11-07 run's residual, so chain = 1); W-9.4 ok (layout, no translated string read or changed); W-13.2(a) n/a; W-14.3 n/a (no tally).

**Step 3.5: measured live, with controls.** Built HEAD out of tree (`index-GtTk_iix.js`, the same as 11-07's), served `dist/` (`/` 200, real bundle 200, bogus `.js` 404), all lessons complete, 320px. I used the 11-07 instrument (label outside the viewBox, label-to-label overlap, sampled path points inside a label's box). **Premise held, and it was sharper than filed:** the grid draws at 0.814 px/unit, so the labels were **5.7px**. On both call sites the **Steep curve ran through "2Y"** (15 path points), because it starts at (10,70) and the label sat above the axis at y=68. Lesson 36: 13.1px (1.871 px/unit). Controls: a planted label on the curve, one off the edge and an overlapping pair all fired, and all cleared on removal.

#### What shipped (2 files)
- `src/components/charts.jsx` `YieldCurve`: the labels moved **under** the axis into a strip, so no shape can cross them at any size. 2Y/30Y anchor to the axis ends and 10Y to its middle, so a bigger label grows inward. Size is per call site (`tickSize`, viewBox units at 100%; default 12 for the grid). The font size is `min(<n>rem, <n×1.3>px)`: it follows `fontScale` (rem resolves against the root, and SVG reads it in user units), and it is capped at `FONT_SCALE_STEPS`' 130% ceiling, which is the size the strip is built for. `maxHeight` now caps the plot, not the figure, so a capped figure keeps HEAD's scale. My first try sized the strip by cap height (0.72em). The em box then spilled 0.8 units under the strip, and at 130% it touched Steep's start. It is now sized on the measured em box (0.972em above the baseline, 0.205em below). The axis lines' source text is unchanged, because `check-data` §51b anchors on it.
- `src/components/LessonVisual.jsx`: lesson 36 passes `tickSize={7}`, its old size.

#### Verification
| check | result |
|---|---|
| Build | `build-out-of-tree.sh --no-copy-back` exit 0; entry `index-GtTk_iix.js` → `index-BmRkB-67.js` (served bundle read back off the page) |
| Dashboard grid, 320px, en/es/ja × 100/115/130/200% | 4 of 4 cards clean in every cell. **9.8 / 11.2 / 12.7 / 12.7px** (200% capped). Scale 0.814, unchanged. Page `scrollWidth` 320 |
| Dashboard grid, 375px, en | 0.853 px/unit, the height cap binding exactly as at HEAD. 10.2 → 13.3px, 0 findings |
| Lesson 36, 320px, 4 shapes × 4 sizes | 0 findings. 13.1 / 15.1 / 17.0px. The pane pauses the morph, so each rest shape's authored `d` was set directly; control: a path through the strip → 16/21/23 hits, cleared on restore |
| Screenshot | 320px grid, labels under the axis |
| `npm test` | exit 0 (read directly), 0 FAIL, 18 WARN: O-3's, plus 17 claim rows past their 11-07 date (see Seen) |

**Step 5: adversarial self-check.** No copy, figure, date, advice or disclaimer changed; `check-blindspot` PASS. The labels are the same three strings, the `aria-label`s are untouched, and the color tokens are unchanged (so light/dark is unaffected). DECISIONS.md says nothing on chart labels. The archive's 2026-08 morph entry chose `maxHeight` 64 to leave the grid untouched by a new prop, not as a size rule; its "Control B: `max-height:64px`" was that run's proof, not a standing check. The grid's max-height is now 64×91/75 px, and its plot is the same size. Nothing in "Completed and pruned" is undone. Real costs, stated: grid cards are 13px taller at 320px (61 → 74), the lesson figure is 15px taller (140 → 155), and at 100% the labels sit ~6.5px under the axis because the strip is sized for 130%. Unmeasured: Safari (`min()` and rem in SVG `font-size` are both supported there, but no run has measured them), and ko/zh (the labels aren't translated and the card width doesn't depend on language). A reviewer re-running the served-build scan gets the same table. **No conflict found.**

**Seen, not fixed:** `npm test` has printed 17 new WARNs since 11-08. Every `CLAIMS.md` row's check date was 2026-11-07, the §9.3 monthly audit, and nothing has run it. Filed as **item 180**. 179(b) and (c) stay open. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** on a phone, the dashboard's yield curves now label 2Y/10Y/30Y at a readable size, and the steep curve no longer runs through "2Y".

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-07 (scheduled dev-agent; W-14.2, a live walk of the chart labels) — The four phase names on the economic-cycle chart (lessons 32 and 38, and the Market dashboard) are now readable on a phone: 9.3px at 320px, up from 6.8px. They no longer sit under the curve. The trend line's name moved to a key under the chart that wraps and follows the text-size setting.

Rules: W-6.2 ok (a new finding, chain 0); W-9.4 ok (layout, no translated string read or changed); W-13.2(a) n/a; W-14.3 n/a (no tally).

**Housekeeping first:** the 11-06 market refresh had written `market.json` (asOf 11-06) without committing. Its diff was generated-only (same shape, `source` tiingo, only `asOf`/dates/numbers changed), so it went in alone as `eb8ba00`, per the owner's standing instruction.

**Step 3.5: measured live, with controls.** Built HEAD out of tree, served `dist/` (`/` 200, real bundle 200, bogus `.js` 404), seeded all 44 lessons complete, 320px. First pass: every SVG `<text>` in the 18 lessons with a figure, checked for leaving its viewBox and overlapping another label. en and es found 0. A planted off-edge label and an overlapping pair both fired, and both cleared on removal. **The finding came from measuring size instead.** `CycleChart` draws `fontSize="8"` in a 300×100 viewBox at a fixed 88px height, so its scale is min(w/300, 0.88). That gives **6.8px at 320px and ≤ 7.0px at any width**, against `caption` at 12px. Its trend name is 8 units too (es: 41 characters). A third predicate (cycle-path points inside a label's box) found the curve running through "Contracción" (21 points) at HEAD. Screenshot taken. No log, archive or DECISIONS entry mentions SVG label size: grep for `fontSize="8"`, `5.7px`, `viewBox units` and "minimum font" all returned 0.

#### What shipped (1 file)
- `src/components/charts.jsx` `CycleChart`: phase names at 11 units, placed on the side of each dot the curve leaves empty (`PHASE_LABEL_AT`): Peak above, Trough below, Contraction below-left, Expansion above and 4 units left. 12 units was tried first, and Contracción/Valle overlapped from 10 up with the old placement. The trend name is HTML now, for `NestedCycles`' recorded reason: a `caption` beside a dashed miniature in `graph.neutral`. Inside the SVG it crossed the curve wherever it went (top right: 24-41 path points in its box). The line, its endpoints (§63) and its token are untouched.

#### Verification
| check | result |
|---|---|
| Build | `build-out-of-tree.sh --no-copy-back` exit 0, entry `index-BObG51Bk.js` → `index-GtTk_iix.js` (served bundle read back off the page) |
| 320px, L32 / L38 / dashboard × en/es/ko/zh/ja | 15 of 15 clean: 4 labels each at **9.3px**, 0 outside, 0 overlap, 0 curve crossings. Key 12px, es wraps to 2 lines, all inside the card. Figure and page `scrollWidth` excess 0 |
| es, 375px, 130% text | labels 9.7px, key **15.6px** (follows the setting), 0 findings on all three surfaces. Screenshot taken |
| Controls on the final instrument | a planted label on the curve → "curve crosses (104 pts)"; one off the edge → "outside by 34.6"; both cleared on removal |
| `npm test` | exit 0 (read directly), 0 FAIL, 1 WARN (O-3's); `check-blindspot` PASS |

**Step 5: adversarial self-check.** No copy, figure, date, advice or disclaimer changed. `trendLabel`/`phaseNames` render the same strings, `check-blindspot` passed, and the §10.1 note and the dashboard's "educational, not live data" banner are untouched. DECISIONS.md says nothing on chart labels. §51b's trend-line contrast and §63's rising-trend constants still hold (`npm test` green). Nothing in "Completed and pruned" is undone. Item 123's "`trendLabel` names the line" is still true, from the key, and the charts.jsx comment now says so. Real costs, stated: the figure is about 24px taller (one key row; two in es), the trend name is no longer drawn *on* the line, and the phase names still ignore the text-size setting (now 179(c)). Unmeasured: Safari, and light mode. Only colors differ there, and the tokens are unchanged. A reviewer re-running the served-build probe gets the same table. **No conflict found.**

**Seen, not fixed:** the dashboard's four mini yield curves label 2Y/10Y/30Y at **5.7px**, and three lesson figures' axis labels are 7.6px at 320px. Filed as **item 179** with the numbers, since lesson 36 reuses the yield component at 2.5× the scale. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** on a phone, the cycle chart's Expansion/Peak/Contraction/Trough are now readable and no longer sit under the line.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-06 (scheduled dev-agent; W-14.2, a live zh/ja walk) — The app's name in the header now wraps instead of being cut off. At 320px it lost its end in en and es from the 115% text size up, and in ja at 130%; at 375px, es at 130%. When "Económicos" can't fit beside the language picker, the picker moves to its own row.

Rules: W-6.2 ok (a new finding, not a residual: chain 0); W-9.4 ok (layout, no translated string read or changed); W-13.2(a) n/a; W-14.3 n/a.

**First, a negative, recorded so no run repeats it.** I scanned every “title” cross-reference in lesson prose (`xref.mjs`, scratchpad) in all five languages: 59 per language resolve to a real lesson title, and in English each one says something true about its target (hand-checked: the tractor farmer, the mortgage family, the 6% example, "master dial", the 2% target). The instrument failed twice before it worked: zh returned 0 (《》 and full-width colons), then an ASCII `"` in the pattern collided with JSON delimiters. **This is already guarded:** `check-data` §16/§16b/§58/§75. §75 deliberately leaves cross-track references out of scope. Nothing to change.

**Step 3.5: the walk, measured, with controls.** Built HEAD out of tree (`index-Y_0DEzXi.js`, same as 11-05), served `dist/` statically, cleared storage. zh then ja at 375px: dialog → lesson 1 → check → complete → Learn, Review, Reference and its five screens. I scanned for overflow and for Latin words in text and `aria-label`s. Control: an injected "Probe Leak" + `aria-label` fired, and removing it cleared. Result: clean, apart from source names (Tiingo, Baa, a "Vesting" gloss). **At 320px/130% the header brand was cut**: "経済サイクル" 104 > 102px. A grid of 3 widths × 4 sizes × 5 languages showed en/es cut at 320px from 115% up, ja at 320px/130%, and es at 375px/130%. **History:** the archive's August a11y run checked 320px/130% on purpose ("the header title wraps to two lines gracefully rather than clipping"). The 08-04 rebuild's `nowrap` + ellipsis undid that. `a11y-sweep.js`'s exclusion 3 skipped the brand as "ellipsised on purpose", which is why nothing caught it.

#### What shipped (2 files)
- `src/App.jsx` header: the name takes the space the picker leaves (`flex: 1 1 0%`), wraps to at most 2 lines (clamp), and breaks with `break-word`. `minWidth: min-content` + `flexWrap` drop the picker to its own row only when the longest word can't fit (es 320px/130%: "Económicos" 105.5px vs a 102px box). `anywhere` was tried first. It broke the word into 3 lines because it shrinks min-content.
- `scripts/a11y-sweep.js`: exclusion 3's comment no longer cites the brand.

#### Verification
| check | result |
|---|---|
| Build | `build-out-of-tree.sh --no-copy-back` exit 0, entry `index-BObG51Bk.js` (served bundle confirmed) |
| Grid after, 320px | 0 of 20 cut. es 130% → 1 line, picker on row 2, header 69 → 109px. en/ja 130% → 2 lines. Picker 16px from the right edge in every cell |
| 375px | 0 of 15 cut. Only es 130% wraps (2 lines) |
| 160px (≈200% zoom on 320px, emulated) | 0 of 5 cut, header `scrollWidth` 160 |
| Regression, es 320px/130% | Learn, lessons 29/30, Review, Reference: no overflow, sticky header at top 0. First-run dialog: picker reachable, header inert. Screenshot taken |
| `npm test` | exit 0, 0 FAIL, 1 WARN (O-3's); `check-blindspot` PASS |

**Step 5: adversarial self-check.** Layout only: no copy, figure, date, advice or disclaimer changed, and the disclaimer still gates first use. DECISIONS.md says nothing about the header. "Progress lives on Learn only" (the reason for the old 375px ellipsis) is untouched. Real costs, stated: at 320px/130% the header is 12px taller (en/ja) or 40px taller (es), and es at 320px/100% now shows 2 lines where it used to show 1 line that was a subpixel short. Unmeasured: Safari. The pane is Chromium; `-webkit-line-clamp` and `min-width: min-content` are both Safari-supported, but no run has measured them there. A reviewer re-running the grid on the served build gets the same table. **No conflict found.**

**Seen, not fixed:** nothing new. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** at large text sizes on small phones, the header now shows the app's whole name instead of "Economic Cy…".

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-05 (scheduled dev-agent; item 178(a), ja "savings account") — In Japanese, "savings account" is now one word, 貯金口座, everywhere. Before, it had four, and lesson 1 called the *checking* account 普通預金. Lesson 2 and the glossary chip used 普通預金口座 for *savings*. A glossary search for the word most lessons print found nothing.

Rules: W-6.2 ok (178(a) is the 11-04 run's open half, so chain = 2, the limit. The next run takes no residual of this one); W-9.4 ok (neither of the previous two runs was a translated-string hand read; the next run may not be one); W-13.2(a) n/a (no claim narrowed); W-14.3 n/a.

**Step 3.5: measured, with a control.** A Node scan (`jascan.mjs`, scratchpad) over `*.ja.js`, `kidsContent`, `glossary`, `moneyVisuals` and `locales/ja.js`: 貯金口座 **11**, 貯蓄口座 **8**, 預金口座 **7**, 普通預金口座 **4**, matching item 178. The control term インフレ held at 62 before and after. A pairing scan (`pair.mjs`) matched each ja string to its en source. All 17 lesson/quiz strings translate "savings account", except two 預金口座 that are 当座預金口座 (checking), which is correct. **The premise was sharper than filed:** essentials 1 §2 rendered "out of checking and into savings" as 普通預金から貯蓄口座へ. So 普通預金 meant checking there, one lesson before 普通預金口座 meant savings.

#### What shipped (6 files, ja strings only)
- 16 sites, each count asserted before writing: 貯蓄口座/普通預金口座/savings-sense 預金口座 → **貯金口座** (economy 35 ×2; essentials 1, 2, 3, 9 ×2, 13; money 16; `quizText.ja` [10] explain and [22] stem; kids ×2; glossary Savings Account `s` and `ex`, Interest Rate `f`). Essentials 1's 普通預金 → **当座預金口座**, the form lessons 10 and 25 already used. Why 貯金口座: it was already the majority, and lesson 25 (savings vs investing) and its visual set it against 投資口座.
- Kept: the glossary `f` genus "…預金口座です" (a deposit account), and M1's 普通預金 (a deposit category, correct there).

#### Verification
| check | result |
|---|---|
| Re-scan | 貯金口座 27, 貯蓄口座 0, 普通預金口座 0; the 4 remaining 預金口座 are 3× 当座預金口座 + the `f` genus; インフレ 62 |
| Chip vs screen (`chip.mjs`, scratchpad) | Savings Account ja name present in its tagged lesson **7/7** (HEAD via `git archive`: **1/7**). Controls Interest Rate 12/13 and Stock 11/13, identical at HEAD and now, so the instrument reports misses |
| `npm test` | exit 0 (read directly, not via a pipe), 0 FAIL, 1 WARN (O-3's); `check-blindspot` PASS |
| Build | `build-out-of-tree.sh --no-copy-back` exit 0, entry `index-Y_0DEzXi.js`; 当座預金口座から貯金口座へ is in `lessonContent.essentials.ja-C92enpWV.js`. Served statically: `/` 200, bogus `.js` 404 |
| Live, ja | Lesson 1 renders 当座預金口座から貯金口座へ, with no 普通預金. Lesson 2 shows chip 貯金口座 beside 1〜2日で引き出せる貯金口座です. Glossary search 貯金口座 → [貯金口座]; 普通預金口座 → the empty state (negative control); "savings" → [貯金口座]. Screenshot taken |

**Step 5: adversarial self-check.** Only Japanese wording changed: no figure, date, quote, advice or disclaimer. `check-blindspot` passed, and the two kids strings remain parent-facing activities ("一緒に…開こう" was already there). DECISIONS.md holds: `.js` content, `localStorage` state. The translation ledger hashes English sources, which are unchanged. §67 and completeness stayed green; the length moves are ±2 chars. Chips are keyed by the English term, so bookmarks are untouched. Nothing in "Completed and pruned" is undone, and 178(b)'s zh aliases are untouched. Weakest point, stated rather than hidden: 貯金 is the colloquial and Japan Post word, and banks say 預金. A fluent reviewer may prefer 貯蓄口座, a one-token swap at the same 27 sites. Either way, one word beats four. A reviewer re-running the scans, `npm test` and the served pages gets the same results. **No conflict found.**

**Seen, not fixed:** ja lesson 25 says 利率 and the Interest Rate chip says 金利. That's a note under item 178, not a new item. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** a Japanese learner now reads one word for "savings account" across the app. Before, there were four, and the budgeting lesson used the savings word for checking.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-04 (scheduled dev-agent; item 178(b), zh glossary search) — In Chinese, a Glossary search for 通胀 now finds Inflation and 通缩 finds Deflation. Before, both returned "no matching terms". Those are the words the zh lessons use (43 and 4 times); the glossary files the full names 通货膨胀 and 通货紧缩, which don't contain them.

Rules: W-6.2 ok (item 178 is the 11-01 residual; 11-02 and 11-03 weren't residual picks, so chain = 1); W-9.4 ok (a search fix, not a hand read of translated strings); W-13.2(a) n/a; W-14.3 n/a.

**Step 3.5: measured, with controls.** A Node scan (`zhscan.mjs`, scratchpad) replicates `Glossary.jsx`'s filter. zh corpus (`*.zh.js` + `locales/zh.js`): 通胀 **43**, 通货膨胀 **4**, 通缩 **4**, 通货紧缩 **0**. These match item 178's figures. Search 通胀 → `[]`, 通缩 → `[]`. Controls: 通货膨胀 → Inflation, 收益率曲线 → Yield Curve. The premise held. The scan also lists 9 zh names with 0 corpus uses. Seven (GDP, CPI, M1, M2, VIX, IRA, Vesting) are still found by the English key or a substring the lessons use (GDP, 归属). Debt-to-GDP's "债务/GDP比率" vs 债务与GDP比率 still matches on GDP / GDP比率, so neither needs an alias.

#### What shipped (3 files)
- `glossary.js`: optional per-language `a` (search aliases), header comment. zh Inflation `a: ["通胀"]`, zh Deflation `a: ["通缩"]`. No displayed string changed.
- `Glossary.jsx`: search also matches `entry.a`. Row, sort and detail still use `s`.
- `check-data.mjs` §4: `a`, if present, must be a non-empty array of non-empty strings. Learner-visible failure it catches: a bare-string alias is skipped by the array test, so the reader's 通胀 search goes back to "no matching terms" with nothing failing.

#### Verification
| check | result |
|---|---|
| Re-scan | 通胀 → Inflation, 通缩 → Deflation; full names and 收益率曲线 unchanged |
| §4 control | injected `a: "通胀"` → `FAIL: glossary["Inflation"].zh.a`, exit 1; restored from a scratchpad copy (`cmp` identical) → exit 0 |
| `npm test` | exit 0, 0 FAIL, 1 WARN (O-3's) |
| Build | `build-out-of-tree.sh --no-copy-back` exit 0; entry `index-BQee98jc.js`; the alias is in `markets-Dg1L41yI.js`. Served statically: `/` 200, bogus `.js` 404 |
| Live, zh | Typed in the Glossary search box: 通胀 → [通货膨胀]; 通缩 → [通货紧缩]; 通货膨胀 → [通货膨胀]; "inflation" → [通货膨胀]; 不存在 → the "没有与你的搜索匹配的术语" empty state (negative control); empty query → 45 rows. Screenshot taken |

**Step 5: adversarial self-check.** No prose, advice, quote, date or market figure changed: two aliases are added, and each is a word the zh lessons already print. `check-blindspot` passed. DECISIONS.md holds: content stays in `.js` modules and state in `localStorage`. The translation ledger doesn't cover the glossary, and §67's fingerprints didn't move (`npm test` green). Bookmarks and chips are keyed by the English term, so they're untouched. Nothing in "Completed and pruned" is undone. Item 178(a) (ja) is **deliberately not** done with aliases, since the item says the fix there is one ja word across the lessons. A reviewer re-running the scan, `npm test` and the served search gets the same results. **No conflict found.**

**Seen, not fixed:** nothing new. The uncommitted `public/data/market.json` (asOf 11-03), `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** a Chinese-language learner who searches the Glossary for 通胀 or 通缩, the words the lessons use, now finds inflation and deflation instead of "no matching terms".

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-03 (scheduled dev-agent; W-14.2(a)+(b), a live first-session walk) — The first-run disclaimer now carries the language picker. Before, the header's picker sat behind the dialog's `inert`, so an es/ko/zh/ja reader's first act was accepting an English-only disclaimer they could not read.

Rules: W-6.2 ok (named weekly-review item, not a residual); W-9.4 ok (not a translated-string hand read); W-13.2(a) n/a (no claim narrowed); W-14.3 n/a.

**W-14.2(b) first, and it found nothing.** Every en locale string that states a number about app behavior, checked against its constant: the review gaps "a day, then two, four, eight, sixteen" and "returns tomorrow" = `BOX_INTERVALS [1,2,4,8,16]` and `recordAnswer`'s wrong→box 1; "roughly two weeks, six weeks and three months" = `WJ_PERIODS [10,30,60]` trading days; "Eleven sectors" = 11 symbols in `sectors.js` and 11 in today's `market.json`; "{n} day streak" / "come back tomorrow" = `bumpStreak` (+1 per calendar day with a new completion); `≈{n} min` is already enforced by `check-data` §2. A Node digit-parity scan over all 183 locale keys × 4 languages (control: an injected 3-vs-4 pair fires) flagged 6, all numerals standing in for en's number words, none a different number.

**Step 3.5 for (a), measured live, with a control.** Built HEAD out of tree, served `dist/` statically, 375px, storage cleared. The first screen is English (nothing reads `navigator.languages`; the pane's own list was `en-US, ko`). The dialog held one control; the header `<select>` sat inside `[inert]`, so the picker was unreachable until dismissal. Control: after dismissing, the header was not inert and the select was reachable, so the scan could see both states.

#### What shipped (1 file)
- `src/App.jsx`: the picker becomes one `LanguageSelect` component (same options, Beta labels, 44px tap target, tokens only), rendered in the header and at the top right of `FirstRunNotice`. The Tab trap alternates button ↔ select; focus still starts on the button. Everything behind the dialog stays `inert` (item 110 untouched).

#### Verification
| check | result |
|---|---|
| Build | `build-out-of-tree.sh --no-copy-back` exit 0; entry `index-DPjgO_-E.js` → `index-_i67DJGL.js` (served bundle confirmed) |
| Dialog, 375px | the select in the dialog is not inert. Picking es re-renders the dialog in Spanish, writes `ecycles_lang=es`, sets `<html lang=es>`, and the header follows; ko the same. `scrollWidth` 375; select 121×44 inside the card. Screenshot taken |
| Focus trap | synthetic Tab/Shift+Tab: SELECT→BUTTON→SELECT→BUTTON→SELECT; from outside → BUTTON |
| First session, ko and es | dismiss → lesson 1 (`#/lesson/29`) → check correct → `q001` box 1 due 11-04 → Review says "the day after you first answer it", strip 1 in the 1-day box → `#/lesson/33` shows the localized "not open yet" notice. No defect beyond the one fixed |
| `npm test` | exit 0, 0 FAIL, 1 WARN (O-3's); `check-blindspot` PASS |

**Step 5: adversarial self-check.** §10.1: the disclaimer text is unchanged and still has to be dismissed before first use. What changed is that four of five languages can now read it first. §10.2/10.3 and dates aren't touched. DECISIONS.md: language still persists only to `localStorage` via the same `setLang`. Beta labeling is unchanged. I deliberately did **not** auto-select from the browser language, since that would route first visits into unreviewed Beta content, which is O-3's territory. Item 110's `inert`/h1 work is intact, and the dialog still has an h1. A reviewer re-running the served build at 375px gets the same states. **No conflict found.** Commit safety (W-12.3): staged count asserted = 2.

**Seen, not fixed:** whether a first visit should *open* in the browser's language (es/ko/zh/ja are Beta) is a product call for the review, not a run. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** a first-time visitor can now switch language from inside the welcome disclaimer. Before, they had to accept it in English first.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-02 (scheduled dev-agent; W-14.1, the W-5.3 archiving pass) — run log days 2026-10-18 → 10-31 (54 entries, 239,365 b) moved verbatim to the archive. No source change.

Rules: a standing chore, not a residual, so W-6.2 n/a; W-9.4 n/a; W-14.3 n/a (no content). W-5.3's **twenty-fifth** firing.

**Step 3.5: the premise, re-measured.** `check-log-size` at HEAD `273e3f9`, before any edit: run log **243,037 b** (97.2% of the 250,000 b warn), **2.1 runs** of headroom; 15 live days, oldest 2026-10-18, all contiguous, controls 1-4 firing. Held, matching W-14.1's figures. **Which days:** everything before the most recent weekly-review boundary (W-14, 2026-11-01), so 11-01 stays live. W-14.0 has already measured W-13's tests on the moved days, and W-14.6's test covers 11-02 → 11-08, none of which existed yet.

#### What shipped (2 files, no source change)
- `AGENT_LOG.md` **538,166 → 298,800 b** before this entry (drop 239,366 b = the moved tail + the one newline that separated it); 1 live day. Everything above `## Run log` byte-identical (floor unchanged at 295,129 b).
- `AGENT_LOG.archive.md` **5,816,891 → 6,056,296 b** under `## Archived 2026-10-18 → 2026-10-31`, before the line-start `## Archived backlog (closed items)`; title `→ 2026-10-17` becomes `→ 2026-10-31` (byte-neutral). Days ascending, entries within a day in live-file order, nothing reversed. Growth 239,405 b = heading 37 + 2 + block 239,364 + 2.
- Mover and verifier in the session scratchpad (`archive/move.mjs`, `archive/verify.mjs`); `scripts/` gained 0 lines.

#### Verification
| Check | Result |
|---|---|
| Pre-state | both files `cmp`-identical to `git show HEAD:` |
| Conservation (mover, in memory) | moved entries read back in live order and appended → original 538,166 b exactly; one-char-short control does not match |
| Conservation (independent, from disk) | archive minus section, title reverted **==** HEAD's archive; live + section regrouped by HEAD position **==** HEAD's live; one-char-short **false**; a one-byte plant inside the section is caught |
| Containment | 54/54 heading lines: new archive ×1, old archive ×0, new live ×0 |
| Order | archived heading list **==** HEAD live's for those days, days ascending (14 days) |
| Repeat | re-running the mover refuses (exit 1) |
| `npm test` | **exit 0, 0 FAIL, 1 WARN** (O-3's). MEASURED 2026-11-02, before this entry: run log 3,671 b, archive 6,056,296 b, 1 live day |

No build: no `src/` change, and `bootstrap-node.sh` reports this Mac's `node_modules/` can't build in place (x64 binaries under arm64 Node; `build-out-of-tree.sh` is the route). The tests above are scripts only and ran here.

#### Step 5: adversarial self-check
Only two markdown files changed, moved verbatim with nothing edited or deleted (W-7.2 rule 3; the conservation checks are the proof, since `npm test` can't see archive loss). Backlog, App summary and Environment note untouched; the archive held 0 of these 54 entries before. A reviewer must name this commit's parent `273e3f9`. **No conflict found.** Commit safety (W-12.3): staged count asserted = 2.

**Seen, not fixed:** nothing new. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed.

**Owner-facing, one line:** the run log was about two runs from its size budget, so 54 entries from 2026-10-18 to 10-31 moved verbatim into the archive. No learner-visible change.

**Schedule:** the cron is the owner's lever; not read, not touched.

### 2026-11-01 (scheduled dev-agent; the 10-31 parent-guide entry's "Seen, not fixed", ko 예금 계좌) — The Korean glossary now calls a savings account 저축 계좌, the word the app uses 23 times. Before, the chip on 7 lessons and the parent guide named 예금 계좌, which appears on none of them. A glossary search for 저축 계좌 or 저축 found nothing. Korean only.

Rules: W-6.2 ok (residual of `fc22872`). W-13.2 n/a (a term rename, not a narrowed claim). W-9.4: one word swapped in four strings, read below. `npm test` at `9a239b0`: exit 0 / 0 FAIL / 1 WARN (O-3's).

**Step 3.5: measured, with a control.** A Node scan (`chipmatch.mjs`, scratchpad) checked every lesson chip: does the chip's localized glossary name appear in that section's localized text? **Control: en 111/111**, which §17(d) enforces. ko missed 20. `Savings Account` missed 7 of 7 (L2, 3, 9, 13, 16, 25, 35), and each of those sections says 저축 계좌. Across `src/`, 저축 계좌 appeared 23 times (lessons 13, quiz 5, kids 3, visuals 2) and 예금 계좌 4 times (glossary 3, quiz q10 1). **Live, before the change (ko):** the search 저축 계좌 → "검색과 일치하는 용어가 없습니다" (no matching terms), and 저축 → the same. Control: 예금 계좌 → the entry. The premise held, and it was wider than filed. The 10-31 note saw one mismatched chip. The scan found seven, plus a search that couldn't find the word.

#### What shipped (2 files, 4 strings, ko only)
- `glossary.js` `Savings Account` ko `s` and `ex`: 예금 계좌 → 저축 계좌. The `f` keeps "예치 계좌", matching en's "A deposit account".
- `glossary.js` `Interest Rate` ko `f`: "그래서 저축 계좌가 버는 이자는", matching en's "a savings account earns".
- `quizText.ko.js` q10 `explain`: "주택담보대출, 저축 계좌, 신용카드까지".
Each swap is 2 characters for 2, so §67's length fingerprints don't move. The translation ledger doesn't hash glossary or quiz text.

#### Verification
| check | result |
|---|---|
| Re-scan | ko misses 20 → 13. `Savings Account` 0. 예금 계좌 left in `src/`: 0 |
| `npm test` after | exit 0, 0 FAIL, 1 WARN (O-3's) |
| Build | `build-out-of-tree.sh --no-copy-back` exit 0. Entry `index-BY0MkOJL.js` → `index-DPjgO_-E.js`. Served statically: asset 200, bogus `.js` 404 |
| Live, ko, 375px | Search: 저축 계좌 → the entry; 저축 → the entry; "Savings" → the entry; 예금 계좌 → no results (see Step 5). L2 (lesson 1 seeded done): chips 금리/주식/저축 계좌/보험료, and the paragraph above says 저축 계좌. Tapping the chip opens the new `ex`. `scrollWidth` 375. Screenshot taken: the pane was visible |

**Step 5:** this changes one Korean noun, with no advice, quote or date, and `check-blindspot` passed. DECISIONS.md holds: content stays in `.js` modules, and no decision ever chose 예금 계좌 (grep of DECISIONS and both logs). Bookmarks are keyed by the English term, so saved bookmarks survive. The ko sort moves the row from ㅇ to ㅈ, which is the collator doing its job. **One real cost:** a learner who searches 예금 계좌 now finds nothing. That word appears nowhere else in the app, while the 23 uses teach 저축 계좌, and "Savings" still matches the English key. Nothing in "Completed and pruned" is undone. **No conflict found.**

**Seen, not fixed:** ja and zh have the same failure, and neither is a one-string fix. Filed as **item 178** with the counts. `Migration/`, `UIUX/` and `scripts/fix-agent-skill.mjs` aren't mine and are left alone. **W-8.1:** committed, not deployed. **Schedule:** the cron is the owner's lever; not read, not touched.
