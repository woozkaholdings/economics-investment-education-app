# Weekly review — 2026-11-29

Reviewer: scheduled `economics-app-sunday-review`. Period: 2026-11-08 (after `bcc29d2`) → 2026-11-29.
That is **three weeks, not one.** No review ran on 11-15 (the task has no run that day), and the
11-22 run failed at start on a usage limit ("You've hit your weekly limit").
HEAD at the start of the review and before the commit: `2a5556c` (market refresh, asOf 11-27).
The only uncommitted items are three untracked paths (`Migration/`, `UIUX/`,
`scripts/fix-agent-skill.mjs`). They belong to the owner and were left alone.

**Grade: B.** The two dev-agent runs in the period were both good. One cleared the missed claims
audit, and the other made three lesson charts readable on a phone. All six of last week's tests pass,
and the live site matches HEAD. But **the dev agent has made no commit for 19 days** (last: `76ea46a`,
2026-11-10 00:09), so the app didn't move for most of the period. The launch is still blocked only on
O-2, which the owner holds (11th week).

---

## 1. What shipped

**15 commits since the last review:**
- 2 dev-agent commits from 2 runs (11-09, 11-10)
- 13 market-data refreshes (11-09 → 11-27; none on 11-10 or 11-13)

**Cross-check.** Commits match run-log entries **2/2**. There was no mismatch in either direction,
and no commit was empty.

| commit | what changed for the learner |
|---|---|
| `7271a1b` | Item 180, the §9.3 claims audit that fell due 11-07: all 17 `CLAIMS.md` rows were re-measured with controls and moved to 2026-12-05. Nothing was refuted. `npm test` went from 18 WARNs back to 1. The run caught and fixed its own miscount ("twelve" O-2-blocked rows; the scripted count was seven) before committing. |
| `76ea46a` | Item 179(b): the axis labels on the lesson 3, 12 and 23 charts are now an HTML caption row: 12px at 320px (up from 7.6px), wrapping, following the text-size setting. The phone letterbox is gone, and the plot scale is unchanged at 320/375/768px. The test now expects 0 SVG `<text>` nodes in SplitBand, and the run proved this with injected controls. |

**Then silence.** Since 11-10 the only commits are the market job's. The dev agent runs on the second
Mac, and the entry on this Mac has been disabled since 09-07, so this review can't see why. The
11-22 review died on a usage limit, so a shared limit is plausible, but that's a guess. §5 asks.

---

## 2. Build and test status

Runtime from `scripts/bootstrap-node.sh`: **system Node v26.7.0**. No download was needed.

| check | result |
|---|---|
| `npm run build` at `2a5556c` | ✅ exit 0 (built in 4.4 s) |
| `npm test` at `2a5556c` | ✅ exit 0, **0 FAIL, 1 WARN** (O-3's translation-review disclosure, accepted 10-10) |
| `npm test` after this review's backlog edit | ✅ exit 0, 0 FAIL, 1 WARN (same) |
| `npm run check-deployed -- --identify` | ✅ **live = HEAD `2a5556c`**, byte-identical; live `market.json` asOf 11-27 |

**Nothing was broken, so no build fix was needed.** The deploy gap from 11-08 (live at `c94f5a0`) is
closed. The owner pushed, and `origin/main` = `main`.

### Last week's tests (W-15.5), measured by this review

| test | target | measured | |
|---|---|---|---|
| §65 longest-option rate (en/es/ko/ja/zh) | ≤ 28.3 / 26.1 / 28.3 / 26.1 / 23.9 | **28.3 / 26.1 / 28.3 / 26.1 / 23.9** | ✅ (at ceiling) |
| mean run-entry size, 11-09 → 11-15 | ≤ 5,000 b | **4,284 b** (n=2: 3,882 / 4,686) | ✅ |
| largest heading | ≤ 400 chars | **348** | ✅ |
| past-due claim WARNs | 0 | **0** (`npm test` 1 WARN) | ✅ |
| `CLAIMS.md` growth | ≤ 4,000 b from 38,444 | **41,619 (+3,175)** | ✅ |
| English lesson text | ≤ +0.3% | no English lesson or locale file changed since `2a00324` | ✅ |
| no empty commit / no new tally | 0 / 0 | **0 / 0** | ✅ |

---

## 3. Quality, accuracy and neutrality

**I found no factual errors or regressions, and nothing that reads as advice.** No lesson,
glossary or locale string changed in the period. I read both source diffs:
- **`76ea46a`** is layout-only. The labels are the same strings in the same left/right order, so the
  positional checks (§50, §70(b)) still hold. They now sit outside `role="img"`, so a screen reader
  reads them after the `aria-label`. That adds speech but no claim.
- **`7271a1b`** changes no product file. Each row's new line names what was measured and its
  control.

**One new data-accuracy defect: the market date on a holiday (item 181).** On Thanksgiving
(Thu 11-26) the market job ran and committed `13f264a`, which changed only `"asOf"`, from 11-25 to
11-26. The provider had no new closes, so the Sectors screen said "As of Nov 26" over Nov 25's
data. The cause is `scripts/fetch-market-data.mjs:108`, which sets `asOf` to the run date
(`todayStr()`), not to the date of the newest bar. It's small: one day, honestly labeled as
recent. But it's a false statement on screen, and the next weekday market holiday is
**Fri 2026-12-25**. Filed as item 181 with a measure-first brief. The fix belongs in the repo's
script. The owner's scheduled market task isn't touched.

**Direction.** The app is still feature-complete for the Phase-0 plan. The work that did happen went
to defects a learner reaches, which is the right use of runs while O-2 is open. Item 179 is done
except the optional (c). W-15.2's three surfaces that haven't been walked (a ja/zh first session,
non-English parent guide and Reference at 320px/130%, a keyboard-only lesson and quiz) were never
reached, and W-16.4 carries them forward.

---

## 4. Concerns

### 4.1 The dev agent stopped on 11-10 (19 days)
The cadence was 4 runs a day in late October, 1 a day in early November, and **0** since 11-10.
From here, a paused task, a sleeping machine and a usage limit all look the same. W-16.1 tells the
first run back to record the gap as a fact (the last commit and the market commits since) and not
to theorize. **This needs the owner's answer, not a run's (§5 Q2).**

### 4.2 The next claims audit is due Saturday 2026-12-05
It went 2 days late last time because no run was scheduled on the due date. With the dev agent
stopped, it may go later this time. W-16.2 makes it the first job of the first run on or after 12-05.
If no run happens, `npm test` will show 17 WARNs from 12-06. That's expected, not a regression.

### 4.3 The weekly review itself missed two weeks
On 11-15 there's no run record. On 11-22 the run failed at start on the usage limit. That week's
review was never written. This report covers both.

### 4.4 The critical path is still held by the owner (11th week)
O-2 (an analytics account and a public key) hasn't moved since 09-05. The Phase-0 gate (≥40% finish
lesson 1) is still **❌ Unmeasurable**.

### 4.5 Minor: the backlog keeps growing
The log floor is **309,502 b**, 62% of its 500 KB budget. The W-16 block cost about 5 KB. The run
log is 42,470 b, so no archive pass is due.

---

## 5. Questions for the owner

1. **O-2 (week eleven): will you create one analytics account and paste its public key?** If you
   choose PostHog, also turn on Settings › Project › "Discard client IP data" first.
   `npm run analytics-check -- --key …` verifies the key.
2. **Is the dev agent paused on purpose?** Its last commit was 2026-11-10. If it's meant to be
   running, check the task on the second Mac (enabled? machine awake? usage limit?). If it's paused,
   say so and O-7 can close.
3. **The 11-15 review never ran, and the 11-22 one hit the weekly usage limit.** If the limit is
   shared across all your scheduled tasks, the dev agent may be stopping for the same reason.
4. **O-5 / O-6** are unchanged: should the market job push, and should the archive move be automated?

---

## 6. Plan for next week (priority block W-16, committed to `AGENT_LOG.md`)

| | item | owner? |
|---|---|---|
| **W-16.0** | W-15's tests: all six pass. | — |
| **W-16.1** | The first run after the gap measures it (last commit, market commits since) and doesn't explain it. It doesn't change the cron or start an early archive pass. | run |
| **W-16.2** | **PRIORITY by date:** the §9.3 claims audit is due Sat 12-05. It goes first on the first run on or after that date, with the next date 2027-01-02 and `CLAIMS.md` growth ≤ 3,500 b. | run |
| **W-16.3** | **Item 181** before Fri 12-25: take `asOf` from the data, not the clock, and make no commit when nothing changed. Measure first; prove it with a fixture holiday and a control. | run |
| **W-16.4** | Then W-15.2's unwalked surfaces: a ja/zh first session, non-English parent guide and Reference at 320px/130%, a keyboard-only lesson and quiz. No SVG sweep. 179(c) stays optional. | run |
| **W-16.5** | O-2 (11th week), "is the dev agent paused?", O-5, O-6. Deploy: ✅ live = HEAD. | **owner** |
| **W-16.6** | Test for 12-06: §65 at or below the ceiling; mean entry ≤ 5,000 b, no heading > 400; if a run happened on or after 12-05, 0 past-due claims and `CLAIMS.md` growth ≤ 3,500 b; English text unchanged except for item 181's strings; no empty commit; no new tally. | — |

---

## 7. Notes

- Nothing was pushed to any remote. No history was rewritten, no commit was reverted, and no file
  belonging to the owner was touched. `Migration/`, `UIUX/`, `scripts/fix-agent-skill.mjs`, the
  launch-plan documents and `working_files/` were left alone. I read `Migration/` for context only:
  it's the 09-07 package for moving the dev agent to the second Mac.
- `npm run build` wrote into the git-ignored `dist/`, which `check-deployed` compares against.
- Entry sizes and heading lengths came from a scratchpad script that splits `## Run log` on
  `### YYYY-MM-DD` headings. Run-attempt history came from the scheduler's run list for this task.
- 2027-01-02 was checked as a Saturday with `Date`.
