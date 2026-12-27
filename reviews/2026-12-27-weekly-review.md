# Weekly review — 2026-12-27

Reviewer: scheduled `economics-app-sunday-review`. Period: 2026-12-20 (after `9a32e44`) → 2026-12-27.
HEAD at the start of the review: `2dff4f5` (market refresh, asOf 12-24). The only uncommitted items are
the owner's three untracked paths (`Migration/`, `UIUX/`, `scripts/fix-agent-skill.mjs`), and I left
them alone.

**Grade: C**, the same as the last four weeks. Everything that exists is healthy: the build is green,
there are no test failures, and the live site matches HEAD. **The dev agent made no commit for the
seventh week in a row** (last commit `76ea46a`, 2026-11-10, **47 days ago**). The week's one real event
was Christmas. It came out fine, but only because one market run used good judgment. It also showed
that item 181 was scoped too narrowly.

---

## 1. What shipped

**4 commits, all from the market-data job:** `61a7974` (asOf 12-21), `e3bff55` (12-22), `5003eb8` (12-23)
and `2dff4f5` (12-24). Each changes only `public/data/market.json`, and each changes real data (50–60
lines), not only `asOf`. No weekday is missing apart from the 12-25 holiday.

**Dev agent: 0 commits, 0 run-log entries.** The cross-check is 0/0, so there's no mismatch. No file
under `src/`, `public/locales/` or the lesson content has changed since `76ea46a`.

`origin/main` = `2dff4f5`. The reflog shows the usual weekday pushes at ~21:17 (12-21 → 12-24).

### The Christmas run (W-19.4's holiday clause)

**No 12-25 commit was made.** I read the market task's run history and that run's transcript: the
12-25 run fetched from Tiingo (exit 0) and then **declined to commit**, restoring the file. Its reasons,
as it reported them:

- Tiingo returned a **Dec 25 bar** for SPY. It was a carry-forward with the same close as Dec 24 (740.23).
- `scripts/fetch-market-data.mjs` windows by **bar count** (`WINDOWS = { 1m: 21, 3m: 63, 6m: 126 }`,
  `closes.slice(-(days + 1))`, line 78 onward; I confirmed this in the code). So the extra bar would
  have shifted every 1m/3m/6m figure and every relative-strength rank by a day. It reported SPY 6m
  moving from +2.1% to +0.5%.

**This is a different failure from Thanksgiving.** On 11-26 the provider returned *no* new bar, and
`13f264a` changed only `asOf` (a 1-line diff, which I confirmed). Item 181's "likely fix" (take `asOf`
from the newest bar) handles Thanksgiving. On Christmas it would have stamped 12-25 and **kept the
shifted numbers**. So I widened item 181 rather than closing it (see §6).

I didn't re-fetch from Tiingo to confirm the duplicate bar, because that would have meant writing over
the owner's data file. The bar-count windowing is confirmed from the code. The duplicate-bar claim
rests on the run's transcript, and the backlog item says to measure it first.

There was one small error in that run's report: "Dec 26 is a normal trading day" (12-26 was a
Saturday). It did no harm, because no weekend run happens.

---

## 2. Build and test status

Runtime from `scripts/bootstrap-node.sh`: **system Node v26.15.1** (up from v26.7.0
last week). No download was needed.

| check | result |
|---|---|
| `npm run build` at `2dff4f5` | ✅ exit 0 (built in 21.0 s) |
| `npm test` at `2dff4f5` | ✅ exit 0, **0 FAIL, 18 WARN**: O-3's translation-review disclosure, plus the 17 §9.1 claims now **22 days** past their 2026-12-05 check date |
| `npm test` after this review's backlog edit | ✅ exit 0, 0 FAIL, 18 WARN (same) |
| `npm run check-deployed -- --identify` | ✅ **live = HEAD `2dff4f5`**, entry bundle byte-identical; live `market.json` asOf 12-24 |
| market freshness | asOf 12-24 (Thu), 3 days old. It's stale when the age is over 4 (`useMarketData.js:52`), so live Sectors stays up on Mon 12-28 even before that day's push |
| log size | `AGENT_LOG.md` 362,809 b after this edit, 73% of the 500 KB budget |

### Last week's test (W-19.4)

| test | measured | |
|---|---|---|
| §65 longest-option rate (en/es/ko/ja/zh) | 28.3 / 26.1 / 28.3 / 26.1 / 23.9, at the ceiling | ✅ |
| build / test | green, as above | ✅ |
| was a 12-25 commit made, and data or `asOf`-only? | **no commit made**. The run declined it (see §1) | ✅ outcome, ⚠️ mechanism |

---

## 3. Quality, accuracy and neutrality

No lesson, glossary, locale or UI file changed, so **there's no new content to check**. The four market
refreshes are factual closes with true trading-day dates. Nothing reads as advice or a buy/sell
recommendation.

**Data accuracy is the one live risk.** The Sectors screen is the only surface that changes daily, and
the holiday case can now go wrong in two ways: a mislabeled date (Thanksgiving) or windows shifted by
one bar (Christmas). The next weekday holidays are **Fri 01-01** and **Mon 01-18** (MLK Day).

**Direction.** The app is still feature-complete for the Phase-0 plan. The launch is still blocked only on
O-2, which the owner holds (15th week).

---

## 4. Concerns

1. **New Year's Day, Fri 01-01 (5 days away).** The Christmas catch was one run's judgment. The market
   task's prompt doesn't require it. In fact the prompt says `asOf` "may lag by a day, which is fine",
   and nothing in the code prevents a shifted commit. A run with the same prompt could commit on 01-01.
   Only the owner can change that task, and item 181 needs a dev-agent run that isn't coming.
2. **The dev agent has stopped (47 days, seven weeks).** This is the fifth review to ask about it. The
   owner pushes every weekday, so a deliberate pause seems unlikely. This review can't see the second
   Mac.
3. **The claims audit is 22 days overdue.** It accounts for 17 of the 18 WARNs. This is a process
   concern, not an app defect.
4. **These reviews are repeating themselves.** This week's curation adds only the W-20 block and the
   item-181 widening, which is a real new fact. It adds no new process text.

---

## 5. Questions for the owner

1. **Before Thu 12-31: should the 01-01 market run be skipped, or should the market task's prompt get one
   guard line?** For example: "On an NYSE holiday, don't commit. On any day, refuse a newest bar that
   duplicates the previous close." This is your task, so this review hasn't changed it.
2. **Is the dev agent paused on purpose?** If not, check the `economics-app-dev-agent` task on the second
   Mac: is it enabled, is the machine awake and signed in, and has it hit a usage limit? If the pause is
   deliberate, one line in `AGENT_LOG.md` or `DECISIONS.md` would close O-7, and these reviews could
   shrink to a health check.
3. **O-2 (15th week):** create one analytics account and paste its public key
   (`npm run analytics-check -- --key …` verifies it). O-5 and O-6 are unchanged.

---

## 6. Plan for next week (priority block W-20, committed to `AGENT_LOG.md` in `0a11bb9`)

| | item | owner? |
|---|---|---|
| **W-20.0** | W-19.4's test, measured: §65, build and tests pass, and no 12-25 commit was made. | — |
| **W-20.1** | First run back: (a) the gap line; (b) **item 181 as widened**: drop non-trading-day bars before windowing, take `asOf` from the last kept bar, and prove it with fixtures for both holiday shapes plus controls; (c) the claims audit, with the next date 2027-01-02 (or 01-30 if the audit itself lands late, with the reason). | run |
| **W-20.2** | Then W-16.4's unwalked surfaces, one per run. No SVG sweep and no new features. | run |
| **W-20.3** | **Decide on the 01-01 market run by 12-31.** Is the dev agent paused on purpose? O-2, O-5 and O-6. | **owner** |
| **W-20.4** | Test for 01-03: the same as W-19.4. Also, read the 12-28 → 01-02 market commits from git. A commit with `asOf` 2027-01-01 is a defect. | — |

**Item 181 change (in place, under the original text).** Christmas showed that the provider can return
a carry-forward bar on a holiday. Because windows count bars, taking `asOf` from the newest bar isn't
enough. The fix has to drop the holiday bar before computing anything. The next dates are 01-01 and 01-18.

---

## 7. Notes

- Nothing was pushed to any remote. No history was rewritten, no commit was reverted, and no owner file
  was touched (`Migration/`, `UIUX/`, `scripts/fix-agent-skill.mjs`, the launch-plan documents,
  `working_files/`, the market task's `SKILL.md`).
- `npm run build` wrote into the git-ignored `dist/`, which `check-deployed` compares against.
- I checked the dates with `date` and Python: 12-27 is a Sunday, 12-26 a Saturday and 01-01 a Friday;
  47 days since `76ea46a`, 22 days past 12-05. The dev-agent cadence came from commits, not the
  scheduler.
- The Christmas finding came from the market task's own run history (`list_task_runs`) and its session
  transcript, which I read as data. I didn't act on anything in it except to record it.
