#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════════
// DAILY MARKET DATA JOB
//
// Runs once a day after the close. Fetches, computes, and writes a static
// `public/data/market.json` that the app loads like any other asset. The app
// never calls a provider and never holds a key (see DECISIONS.md).
//
//   node scripts/fetch-market-data.mjs                    # fixtures, no network
//   node scripts/fetch-market-data.mjs --adapter=finnhub  # real data
//
// Environment: FINNHUB_API_KEY, FRED_API_KEY.
//
// WHAT IS PUBLISHED: derived values only — percent change, relative-strength
// value and rank, and latest economic readings. Never raw OHLCV. Caching a
// provider's series and serving it to users is redistribution, which several
// free tiers prohibit even where calling the API is fine.
//
// The relative-strength number comes from a PLACEHOLDER strategy that a
// proprietary formula will replace; `relativeStrength.method` in the output
// records which one produced the file. See src/lib/relativeStrength.js.
// ═══════════════════════════════════════════════════════════════════════════

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { BENCHMARK, SECTOR_SYMBOLS } from "../src/content/sectors.js";
import { todayStr } from "../src/utils/date.js";
import { getAdapter } from "../src/lib/marketData/adapters.js";
import { keepTradingDays } from "../src/lib/marketData/tradingCalendar.js";
import { fetchEconomics, fixtureEconomics } from "../src/lib/marketData/fred.js";
import { MIN_BARS, OUTPERFORM_THRESHOLD, WJ_PERIODS, activeStrategy, computeRelativeStrength } from "../src/lib/relativeStrength.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "data", "market.json");

// ── keys ──────────────────────────────────────────────────────────────────
// Read from a gitignored file at the repo root, so no key ever reaches git or
// the browser. Two filenames are accepted, in this order:
//
//   1. `api-keys.txt`  — VISIBLE in Finder. Copy `API_KEYS.template.txt` to
//                        this name and fill it in. Recommended.
//   2. `.env.local`    — the dotfile convention, for anyone who prefers it.
//                        macOS hides dotfiles, which is precisely why the
//                        visible name exists as well.
//
// Real environment variables always win over both, so a one-off run can
// override the file without editing it.
//
// Deliberately a hand-rolled parser rather than a dependency: this runs in a
// scheduled job against a pinned portable Node, and one fewer install step is
// worth more here than dotenv's edge-case handling.
const KEY_FILES = ["api-keys.txt", ".env.local"];

function loadKeyFile() {
  for (const name of KEY_FILES) {
    const path = join(ROOT, name);
    if (!existsSync(path)) continue;

    for (const rawLine of readFileSync(path, "utf8").split("\n")) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq === -1) continue;
      const key = line.slice(0, eq).trim();
      // Strip optional surrounding quotes; leave the value otherwise untouched.
      const value = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (key && process.env[key] === undefined) process.env[key] = value;
    }
    return name;   // first file found wins; don't merge two sources
  }
  return null;
}

const keyFileUsed = loadKeyFile();

// Windows the UI offers. Trading days, not calendar days.
const WINDOWS = { "1m": 21, "3m": 63, "6m": 126 };

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split("=")[1] : fallback;
};

const pctChange = (closes, days) => {
  if (!closes || closes.length < days + 1) return null;
  const slice = closes.slice(-(days + 1));
  const [first] = slice;
  const last = slice[slice.length - 1];
  return first ? (last - first) / first : null;
};

// Today, in the machine's own timezone — the upper bound on the trading day
// this file describes (see the note just below) and the
// same `todayStr` the browser compares it against in `useMarketData`, so the
// writer and the reader cannot disagree about what day it is.
//
// This was `new Date().toISOString().slice(0, 10)` (backlog item 38). The job
// runs at 6:30pm Eastern, which is 22:30 UTC in EDT and 23:30 UTC in EST — so
// the UTC day was still the right one, by ninety minutes in summer and thirty
// in winter. A late start, a retry, or a slow fetch in January was enough to
// stamp the file with tomorrow's date, which reads as a negative age and would
// have kept a genuinely stale file looking fresh past STALE_AFTER_DAYS.

// ── asOf comes from the DATA, not the clock (backlog item 181) ────────────
// `today` above is now only an upper bound. Bars dated on a day the NYSE was
// closed are dropped BEFORE any window is taken, because the windows count
// bars: one carry-forward holiday bar shifts every 1m/3m/6m figure and every
// rank by a day (Christmas 2026). `asOf` is then the date of the benchmark's
// last kept bar, so a run on a holiday, or before the day's bar is posted,
// describes the last real session instead of stamping today over it
// (Thanksgiving 2026). When that date is the one already in the file, the job
// writes nothing — there is no new session to publish, and an unchanged file
// means the market task has nothing to commit. `--rewrite` overrides.
//
// `--bars-file=<json>` replaces the adapter's response with a saved
// { [symbol]: [{ date, close }] } so the holiday handling can be proven with
// fixtures and no network; `--out=<path>` keeps such runs off the real file.

async function main() {
  const adapterName = arg("adapter", "fixture");
  const adapter = getAdapter(adapterName);
  const useFixtures = adapterName === "fixture";
  const today = arg("as-of", todayStr());
  const out = arg("out", OUT);
  const barsFile = arg("bars-file", null);

  // Each adapter declares which variable holds its key, so adding a provider
  // never means editing this function.
  const keyEnv = adapter.keyEnv ?? "FINNHUB_API_KEY";
  const apiKey = process.env[keyEnv];
  if (adapter.needsKey && !apiKey && !barsFile) {
    throw new Error(
      `adapter "${adapterName}" needs ${keyEnv}. Add it to api-keys.txt `
      + `(copy API_KEYS.template.txt) — see that file for where to get one.`
    );
  }

  const symbols = [...SECTOR_SYMBOLS, BENCHMARK.symbol];
  console.log(`[market] adapter=${adapterName} symbols=${symbols.length}`);

  const rawBars = barsFile
    ? JSON.parse(readFileSync(barsFile, "utf8"))
    : await adapter.dailyBars(symbols, { days: 260, apiKey, asOf: today });

  const closes = {};
  let asOf = null;
  for (const [symbol, bars] of Object.entries(rawBars)) {
    // Never describe a day that hasn't happened here yet.
    const { kept, dropped } = keepTradingDays(bars.filter((b) => b.date <= today));
    if (dropped.length) {
      console.log(`[market] ${symbol}: dropped ${dropped.length} bar(s) dated on a closed-market day: `
        + dropped.slice(-3).map((b) => b.date).join(", "));
    }
    closes[symbol] = kept.map((b) => b.close);
    if (symbol === BENCHMARK.symbol) asOf = kept.at(-1)?.date ?? null;
    rawBars[symbol] = kept;
  }
  const benchmark = closes[BENCHMARK.symbol];
  if (!benchmark || !asOf) throw new Error(`no closes returned for benchmark ${BENCHMARK.symbol}`);

  // Every window and every relative-strength lookback is positional, so a
  // series that ends on a different session from the benchmark would compare
  // different days. Refuse rather than publish a misaligned ranking; the app
  // keeps serving the previous file and shows its age.
  const misaligned = SECTOR_SYMBOLS.filter((s) => rawBars[s]?.length && rawBars[s].at(-1).date !== asOf);
  if (misaligned.length) {
    throw new Error(
      `series end on a different session from ${BENCHMARK.symbol} (${asOf}): `
      + misaligned.map((s) => `${s}=${rawBars[s].at(-1).date}`).join(", ")
    );
  }

  if (existsSync(out) && !process.argv.includes("--rewrite")) {
    try {
      const current = JSON.parse(readFileSync(out, "utf8"));
      const source = useFixtures ? "fixture" : adapterName;
      if (current.asOf === asOf && current.source === source) {
        console.log(`[market] no new trading session: the newest kept bar is ${asOf}, `
          + `which ${out} already describes. Wrote nothing: there is nothing to commit, `
          + `and committing anyway would make an empty commit.`);
        return;
      }
    } catch (err) {
      if (!(err instanceof SyntaxError)) throw err;
    }
  }

  // The measure needs at least MIN_BARS of history (its longest lookback plus
  // the current bar). Pass a margin above that rather than the exact minimum,
  // and slice asset and benchmark identically so the positional lookbacks stay
  // aligned to the same trading days.
  const rsBars = Math.max(MIN_BARS, WINDOWS["3m"] + 1);
  if (benchmark.length < MIN_BARS) {
    throw new Error(
      `benchmark ${BENCHMARK.symbol} returned ${benchmark.length} closes; `
      + `relative strength needs at least ${MIN_BARS}`
    );
  }
  const sectorSeries = Object.fromEntries(
    SECTOR_SYMBOLS
      .filter((s) => Array.isArray(closes[s]) && closes[s].length >= MIN_BARS)
      .map((s) => [s, closes[s].slice(-rsBars)])
  );
  const rs = computeRelativeStrength(
    sectorSeries,
    benchmark.slice(-rsBars),
    activeStrategy
  );
  const rsBySymbol = Object.fromEntries(rs.map((r) => [r.symbol, r]));

  const sectors = SECTOR_SYMBOLS.map((symbol) => ({
    symbol,
    change: Object.fromEntries(
      Object.entries(WINDOWS).map(([label, days]) => [label, pctChange(closes[symbol], days)])
    ),
    relativeStrength: rsBySymbol[symbol]
      ? { value: rsBySymbol[symbol].value, rank: rsBySymbol[symbol].rank, of: rsBySymbol[symbol].of }
      : null,
  }));

  const economics = useFixtures
    ? fixtureEconomics(asOf)
    : await fetchEconomics(process.env.FRED_API_KEY);

  const payload = {
    asOf,
    // `source` is the honesty switch the UI keys off: anything built from
    // fixtures is labeled as sample data rather than shown as a reading.
    source: useFixtures ? "fixture" : adapterName,
    benchmark: {
      symbol: BENCHMARK.symbol,
      name: BENCHMARK.name,
      change: Object.fromEntries(
        Object.entries(WINDOWS).map(([label, days]) => [label, pctChange(benchmark, days)])
      ),
    },
    relativeStrength: {
      method: rs[0]?.method ?? null,
      // No single "window": the measure sums excess return across all three
      // lookbacks in `periods`, which is what distinguishes it from a return.
      unit: "percentage-points",
      outperformThreshold: OUTPERFORM_THRESHOLD,
      // False now that the owner's own measure is in place; kept in the
      // payload so any future stand-in has to declare itself.
      provisional: rs[0]?.method !== "wj-sector-comparison",
      periods: WJ_PERIODS,
    },
    sectors,
    economics,
  };

  // Guard: never let an accidental fixture run clobber real data. Without this,
  // one scheduled run with a missing key (or a hand-run that forgot --adapter)
  // silently replaces live figures with synthetic ones that still look
  // plausible on screen. Failing loudly and leaving yesterday's real file in
  // place is strictly better — the UI already shows its age.
  if (useFixtures && existsSync(out)) {
    try {
      const current = JSON.parse(readFileSync(out, "utf8"));
      if (current.source && current.source !== "fixture" && !process.argv.includes("--force")) {
        throw new Error(
          `refusing to overwrite real data (source="${current.source}", asOf=${current.asOf}) `
          + `with fixtures. Pass --force if that is genuinely what you want.`
        );
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        console.warn("[market] existing file is unreadable; overwriting");
      } else {
        throw err;
      }
    }
  }

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`[market] wrote ${out} (asOf=${asOf}, source=${payload.source})`);
}

main().catch((err) => {
  console.error(`[market] FAILED: ${err.message}`);
  // Non-zero so a scheduler surfaces the failure. The app keeps serving the
  // previous file and shows its age — better than overwriting good data with
  // a partial or empty result.
  process.exit(1);
});
