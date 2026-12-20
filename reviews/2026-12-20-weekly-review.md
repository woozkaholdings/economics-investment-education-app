# Weekly review — 2026-12-20

Reviewer: scheduled `economics-app-sunday-review`. Period: 2026-12-13 (after `e647211`) → 2026-12-20.
HEAD at the start of the review: `82a73e1` (market refresh, asOf 12-18). The only uncommitted items are
the owner's three untracked paths (`Migration/`, `UIUX/`, `scripts/fix-agent-skill.mjs`), and I left
them alone.

**Grade: C**, the same as the last three weeks. Everything that exists is healthy: the build is green,
there are no test failures, and the live site matches HEAD. But **the dev agent made no commit for the
sixth week in a row.** Its last commit is `76ea46a` (2026-11-10), **40 days ago**. Item 181's hard date
(Fri 12-25) is now **5 days away**, and only the owner can act on it in time.

---

## 1. What shipped

**4 commits, all from the market-data job:** `bf0621a` (asOf 12-14), `2dedcc0` (12-16), `8c8c7f2` (12-17)
and `82a73e1` (12-18). Each changes only `public/data/market.json`, and each one changes real data
(53–63 lines), not only `asOf`.

- **Tue 12-15 has no snapshot.** `2dedcc0` is the owner's `economics-app-market-push` fallback
  ("had not published in 2 day(s)"). That mechanism has fired about ten times in the history, so this
  is known behavior, not a new fault. `market.json` holds one snapshot, so a skipped day loses nothing
  the next run doesn't recompute.

**Dev agent: 0 commits, 0 run-log entries.** The cross-check is 0/0, so there's no mismatch. No file
under `src/`, `public/locales/` or the lesson content has changed since `76ea46a`.

`origin/main` is at `82a73e1` and the live site serves it, so **the owner pushed again this week**.

---

## 2. Build and test status

Runtime from `scripts/bootstrap-node.sh`: **system Node v26.7.0**. No download was needed.

| check | result |
|---|---|
| `npm run build` at `82a73e1` | ✅ exit 0 (built in 5.6 s) |
| `npm test` at `82a73e1` | ✅ exit 0, **0 FAIL, 18 WARN**. These are the same 18 as 12-13: O-3's translation-review disclosure, plus the 17 §9.1 claims that have been past their 2026-12-05 check date for 15 days now |
| `npm test` after this review's backlog edit | ✅ exit 0, 0 FAIL, 18 WARN (same) |
| `npm run check-deployed -- --identify` | ✅ **live = HEAD `82a73e1`**; live `market.json` asOf 12-18 |
| market freshness | asOf 12-18, 2 days old (the threshold is 4) |
| log size | `AGENT_LOG.md` 358,783 b after this edit, 72% of the 500 KB budget |

### Last week's test (W-18.4)

| test | measured | |
|---|---|---|
| §65 longest-option rate (en/es/ko/ja/zh) | 28.3 / 26.1 / 28.3 / 26.1 / 23.9, at the ceiling | ✅ |
| build / test | green, as above | ✅ |
| item 181 landed, or the entry says why not | no run happened | n/a |

---

## 3. Quality, accuracy and neutrality

No lesson, glossary, locale or UI file changed, so **there's no new content to check**. The readiness
line is unchanged: 44 lessons, 168,230 English characters, 177 minutes. The market refreshes are factual
closes with honest dates, and nothing reads as advice or a buy/sell recommendation.

**Direction.** The app is still feature-complete for the Phase-0 plan. The launch is still blocked only on
O-2, which the owner holds (14th week). The backlog is in the right shape, but nobody is working it.

---

## 4. Concerns

1. **Christmas market run, Fri 12-25 (5 days away).** Item 181 needs a dev-agent run, and no run is
   coming. If nothing changes, the 12-25 market job will commit an `asOf`-only change, and Sectors will
   label Dec 24's closes "As of Dec 25", as it did on Thanksgiving (`13f264a`). The same will happen on
   Fri 01-01. The effect is small: one mislabeled day, which the next trading day corrects. But it's a
   data-accuracy defect we can see coming, and **only the owner can prevent it in time**, by skipping
   those two runs.
2. **The dev agent has stopped (40 days, six weeks).** Reviews have asked about this four times without
   an answer. The owner pushes every week, so a deliberate project-wide pause looks unlikely. A silent
   failure of the task on the second Mac is the likeliest cause, and this review can't see that machine.
3. **The claims audit is 15 days overdue.** It accounts for 17 of the 18 WARNs. This is not an app
   defect, but the record gets staler each week.
4. **This review's own value is falling.** It is the fourth review in a row with the same findings. Adding
   more backlog text for an agent that doesn't run would be churn, so this week's curation changes only
   the order and the dates (below).

---

## 5. Questions for the owner

1. **Before Thu 12-24: should the market job skip 12-25 and 01-01?** Skipping is the simple safe option.
   It's your task, so this review doesn't change it.
2. **Is the dev agent paused on purpose?** If not, check the `economics-app-dev-agent` task on the second
   Mac: is it enabled, is the machine awake, is it signed in, and has it hit a usage limit? If the pause
   is deliberate, say so in `AGENT_LOG.md` or `DECISIONS.md`. Then O-7 can close, and these reviews can
   shrink to a health check.
3. **O-2 (14th week):** create one analytics account and paste its public key
   (`npm run analytics-check -- --key …` verifies it). O-5 and O-6 are unchanged.

---

## 6. Plan for next week (priority block W-19, committed to `AGENT_LOG.md`)

| | item | owner? |
|---|---|---|
| **W-19.0** | W-18.4's test: §65 and build/test pass. The rest are n/a because no run happened. | — |
| **W-19.1** | First run back: (a) the gap line; (b) **item 181 first**, and if the run lands after 12-25, record whether the 12-25 commit was `asOf`-only, without rewriting it; (c) the claims audit, with the next date 2027-01-02. | run |
| **W-19.2** | Then W-16.4's unwalked surfaces, one per run. No SVG sweep and no new features. | run |
| **W-19.3** | **Decide on the 12-25 and 01-01 market runs by 12-24.** Is the dev agent paused on purpose? O-2, O-5 and O-6. | **owner** |
| **W-19.4** | Test for 12-27: the same as W-18.4. Also, read the 12-24 → 12-26 market commits from git: was a 12-25 commit made, and did it change data or only `asOf`? | — |

The change from W-18: item 181 now comes before the audit unconditionally, because the 12-21 trigger
date has passed. I also added a git-only check to W-19.4, so next week's review can measure the holiday
outcome whether or not a run happens.

---

## 7. Notes

- Nothing was pushed to any remote. No history was rewritten, no commit was reverted, and no owner file
  was touched (`Migration/`, `UIUX/`, `scripts/fix-agent-skill.mjs`, the launch-plan documents,
  `working_files/`).
- `npm run build` wrote into the git-ignored `dist/`, which `check-deployed` compares against.
- I checked the dates with `date` (12-20 is a Sunday, 12-25 a Friday) and the 40-day gap with Python.
- The dev-agent cadence came from commits, not the scheduler.
