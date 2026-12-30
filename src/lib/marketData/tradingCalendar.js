// ═══════════════════════════════════════════════════════════════════════════
// NYSE TRADING CALENDAR — which dates are real trading days (backlog item 181)
//
// Only the daily market-data job imports this; the app never does.
//
// WHY. The job's windows count BARS (21 / 63 / 126 trading days), so a bar
// dated on a day the market was closed shifts every window and every
// relative-strength rank by one day, and the file gets stamped with a date
// that carries no trading. Both holiday shapes have happened here:
//   - Thanksgiving 2026-11-26: no bar, but `asOf` was the run date, so the
//     Sectors screen read "As of Nov 26" over Nov 25's closes (`13f264a`).
//   - Christmas 2026-12-25: the market run reported a Dec 25 SPY bar carrying
//     Dec 24's close (740.23), which shifted every window by a day. That run
//     declined to commit on its own judgment. Re-fetched 2026-12-30, Tiingo no
//     longer serves that bar, so its shape (zero volume? flat OHLC?) cannot be
//     measured after the fact — which is why this keys off the CALENDAR and
//     not off what a provisional bar happens to look like.
//
// RULES (NYSE Rule 7.2): weekends; New Year's Day, Martin Luther King Jr. Day,
// Washington's Birthday, Good Friday, Memorial Day, Juneteenth (from 2022),
// Independence Day, Labor Day, Thanksgiving, Christmas. A holiday on Saturday
// is observed the Friday before, and on Sunday the Monday after — EXCEPT New
// Year's Day on a Saturday, which is not observed at all (the exchange does
// not close on Dec 31 for it; 2022-01-01 and 2028-01-01).
//
// Unscheduled closures (days of mourning, storms) can't be computed, so they
// are listed. A closure missing from this list fails SAFE in one direction
// only: a provider that serves no bar for it is unaffected; one that serves a
// carry-forward bar would let it through, exactly as before this file.
// ═══════════════════════════════════════════════════════════════════════════

export const SPECIAL_CLOSURES = new Set([
  "2012-10-29", "2012-10-30",   // Hurricane Sandy
  "2018-12-05",                 // President George H. W. Bush, day of mourning
  "2025-01-09",                 // President Jimmy Carter, day of mourning
]);

const pad = (n) => String(n).padStart(2, "0");
const ymd = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
// Day of week for a civil date, computed in UTC so the machine's timezone
// can't move it. 0 = Sunday.
const dow = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

// The n-th given weekday of a month (n = -1 for the last one).
function nthWeekday(y, m, weekday, n) {
  if (n > 0) {
    const first = dow(y, m, 1);
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }
  const lastDay = daysIn(y, m);
  return lastDay - ((dow(y, m, lastDay) - weekday + 7) % 7);
}

// Gregorian Easter Sunday (anonymous / Meeus–Jones–Butcher algorithm).
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return [month, day];
}

// Shift a fixed-date holiday to the weekday it is observed on.
function observed(y, m, d) {
  const wd = dow(y, m, d);
  const t = new Date(Date.UTC(y, m - 1, d + (wd === 6 ? -1 : wd === 0 ? 1 : 0)));
  return ymd(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

const cache = new Map();

/** The full-day NYSE holiday closures that fall in calendar year `y`, as YYYY-MM-DD. */
export function nyseHolidays(y) {
  if (cache.has(y)) return cache.get(y);
  const out = new Set();
  // New Year's: Sunday → Monday; Saturday → not observed (Rule 7.2).
  if (dow(y, 1, 1) !== 6) out.add(observed(y, 1, 1));
  out.add(ymd(y, 1, nthWeekday(y, 1, 1, 3)));          // MLK Day: 3rd Monday of January
  out.add(ymd(y, 2, nthWeekday(y, 2, 1, 3)));          // Washington's Birthday: 3rd Monday of February
  const [em, ed] = easter(y);                          // Good Friday: two days before Easter
  const gf = new Date(Date.UTC(y, em - 1, ed - 2));
  out.add(ymd(y, gf.getUTCMonth() + 1, gf.getUTCDate()));
  out.add(ymd(y, 5, nthWeekday(y, 5, 1, -1)));         // Memorial Day: last Monday of May
  if (y >= 2022) out.add(observed(y, 6, 19));          // Juneteenth
  out.add(observed(y, 7, 4));                          // Independence Day
  out.add(ymd(y, 9, nthWeekday(y, 9, 1, 1)));          // Labor Day: 1st Monday of September
  out.add(ymd(y, 11, nthWeekday(y, 11, 4, 4)));        // Thanksgiving: 4th Thursday of November
  out.add(observed(y, 12, 25));                        // Christmas
  // A Saturday Jan 1 of NEXT year is not observed, so nothing spills into
  // Dec 31 — and observed() never moves a holiday across a year boundary for
  // any other fixed date in this list.
  for (const day of SPECIAL_CLOSURES) if (day.startsWith(`${y}-`)) out.add(day);
  cache.set(y, out);
  return out;
}

/** True when the NYSE held a regular trading session on YYYY-MM-DD. */
export function isTradingDay(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr));
  if (!match) throw new Error(`isTradingDay: expected YYYY-MM-DD, got ${JSON.stringify(dateStr)}`);
  const [y, m, d] = match.slice(1).map(Number);
  const wd = dow(y, m, d);
  if (wd === 0 || wd === 6) return false;
  return !nyseHolidays(y).has(dateStr);
}

/**
 * Split oldest-first bars `[{ date, close }]` into the ones dated on a trading
 * day and the ones that are not. Order is preserved.
 */
export function keepTradingDays(bars) {
  const kept = [];
  const dropped = [];
  for (const bar of bars) (isTradingDay(bar.date) ? kept : dropped).push(bar);
  return { kept, dropped };
}

/** The most recent trading day on or before YYYY-MM-DD. */
export function lastTradingDayOnOrBefore(dateStr) {
  const [y, m, d] = String(dateStr).split("-").map(Number);
  for (let back = 0; back < 10; back++) {
    const t = new Date(Date.UTC(y, m - 1, d - back));
    const s = ymd(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
    if (isTradingDay(s)) return s;
  }
  throw new Error(`no trading day within 10 days before ${dateStr}`);
}

/** The `count` trading days ending on or before YYYY-MM-DD, oldest first. */
export function tradingDaysEnding(dateStr, count) {
  const out = [];
  const [y, m, d] = lastTradingDayOnOrBefore(dateStr).split("-").map(Number);
  for (let back = 0; out.length < count; back++) {
    const t = new Date(Date.UTC(y, m - 1, d - back));
    const s = ymd(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
    if (isTradingDay(s)) out.push(s);
  }
  return out.reverse();
}
