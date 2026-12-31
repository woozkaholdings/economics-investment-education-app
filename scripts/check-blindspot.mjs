#!/usr/bin/env node
// Automated regression checks for LAUNCH_PLAN.md's blindspot register (§10) and
// the §2.3 "no live-looking market data" rule. Run via `npm run check-blindspot`
// (also chained into `npm test`). Every check here mirrors a grep command that
// AGENT_LOG.md / LAUNCH_READINESS.md previously asked each dev-agent run to type
// out by hand before committing — codified so a run can't forget one, and so a
// content edit that reintroduces a closed issue fails loudly instead of waiting
// for the next manual self-check or weekly review to notice.
//
// This does not replace the per-run adversarial self-check (dev-agent SKILL.md)
// — it only automates the mechanical part (grep-shaped regressions). Judgment
// calls (does new prose *read* like advice, does a framing change need the
// owner) still need a human or an agent reading the actual diff.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

let failures = 0;
function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures++;
}
function ok(msg) {
  console.log(`ok: ${msg}`);
}

function walk(dir, exts) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p, exts));
    else if (exts.includes(extname(entry.name))) out.push(p);
  }
  return out;
}

// EXPAND THE LITERAL `\n` ESCAPE BEFORE MATCHING. This is not a tidy-up; it
// fixes a measured hole in §10.1 and §2.3, and it is the reason this function
// is not a one-line `pattern.test(line)`.
//
// THE DEFECT, proven by injection 2026-08-29 (backlog item 145). Lesson prose
// in `src/content/*.js` is stored as ONE PHYSICAL LINE per body, with
// paragraph breaks written as the two-character escape `\n`. So the character
// immediately before a paragraph-initial word is the LETTER `n` — and `n` is a
// word character. Every pattern here that opens with `\b` therefore CANNOT
// MATCH at the start of a paragraph, because there is no word boundary between
// `n` and the first letter of the word.
//
// What that cost, measured both ways on the same phrase in the same file:
// `"We recommend buying now."` injected at a paragraph start was reported
// CLEAN by §10.1; the identical string injected mid-paragraph FAILED the
// build. Same for `"January 2026 was the turning point."` against §2.3. Seven
// patterns opened with `\b` — six §10.1 advice patterns (en + es) and the
// §2.3 month-year date pattern — so the two checks that exist to stop
// investment-advice language and live-looking dates from reaching learners
// were both blind to the single most likely position for a new sentence.
//
// SCOPE OF THE FIX, stated because it is narrower than it looks. Only `\n`
// matters: the other escapes that occur in this corpus (`\"`, `\\`) put a
// NON-word character before the following word, so a boundary already exists
// there. The CJK patterns were never affected — those scripts have no word
// boundaries and the patterns are plain substrings. `you should (buy|sell)`
// and the other unanchored patterns were never affected either.
//
// WHY EXPAND RATHER THAN SPLIT. Splitting on the expanded newlines would
// renumber every hit, and the file:line in a failure message is how the owner
// finds the string. Expanding only the text handed to the matcher keeps
// physical line numbers exact while giving `\b` the boundary it needs.
function matchesLine(line, pattern) {
  // A real newline is a non-word character, which is precisely what the
  // leading `\b` needs and what the two-character escape denies it.
  const probe = line.replace(/\\n/g, "\n");
  pattern.lastIndex = 0; // reset global-flag regexes between lines
  const hit = pattern.test(probe);
  pattern.lastIndex = 0;
  return hit;
}

function grepFiles(files, pattern, { excludeSelf = true } = {}) {
  const hits = [];
  for (const f of files) {
    if (excludeSelf && f.endsWith("check-blindspot.mjs")) continue;
    const text = readFileSync(f, "utf8");
    const lines = text.split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (matchesLine(lines[i], pattern)) hits.push(`${f}:${i + 1}: ${lines[i].trim()}`);
    }
  }
  return hits;
}

// Populated by the §10.1 and §2.3 blocks below so the escape-expansion control
// at the end of this file exercises THE REAL PATTERN OBJECTS. A control that
// declares its own copy of the list inherits that copy's gaps forever — the
// defect item 141 fixed in the US-English net, and the reason these are holders
// rather than a second array.
let ADVICE_PATTERNS = null;
let MONTH_YEAR_PATTERN = null;
// The timing class added 2026-09-02 (item 164), with the advice sentence each
// of its patterns exists to catch. Held here so the control at the end of this
// file can prove every one of them still fires — a pattern that matches nothing
// is the same clean-looking negative as a clean corpus, and one of these WAS
// dead when it was written (see the control's header).
let TIMING_ADVICE = null;
// The "you should <verb>" class, widened 2026-10-21, held for the same control.
let DIRECTIVE_ADVICE = null;
// The bare-imperative class ("Buy stocks now."), added 2026-10-28, held for the same control.
let IMPERATIVE_ADVICE = null;

const srcFiles = walk(join(ROOT, "src"), [".js", ".jsx"]);
const contentFiles = walk(join(ROOT, "src", "content"), [".js"]);
// Excludes index.js, which only re-exports the five per-language modules and
// carries no content keys of its own.
const localeFiles = walk(join(ROOT, "src", "locales"), [".js"]).filter(
  (f) => /(en|es|ko|zh|ja)\.js$/.test(f),
);
// The v5 prototype is scanned when present but is no longer part of the repo:
// the owner untracked it 2026-08-16 (kept on disk, gitignored — see
// .gitignore's note), so a fresh clone won't have it. The existsSync guard
// already handled that; what follows reports which of the two actually
// happened, because "checked v5 and it was clean" and "there was no v5 to
// check" are different facts and the old message asserted the first either way.
const v5Path = join(ROOT, "economic-cycles-v5.jsx");
const v5Present = existsSync(v5Path);
const allCheckedFiles = [...srcFiles, ...(v5Present ? [v5Path] : [])];

// --- §10.2 Dalio dependency (closed 2026-08-01) ---
//
// README.md is scanned too, added 2026-08-17. It was not, and it carried the
// violation the whole time: "inspired by the framework popularized by Ray
// Dalio and other economists," in the first sentence of the project's
// front-door document, for as long as the file has existed. §10.2 has been
// reported closed since 2026-08-01 on the strength of a check that scanned
// `src/` and the v5 prototype — the two places the rule was already obeyed.
// LAUNCH_PLAN.md §38 even records replacing exactly this sentence pattern
// elsewhere. Found by backlog item 49, which put README under a *different*
// guard (check-data.mjs §26) and read the file properly for the first time.
//
// Only README joins the scan, not the other docs: LAUNCH_PLAN.md and
// LAUNCH_READINESS.md name Dalio while *stating the rule* ("no name-brand
// framing"), and a check that forbids describing its own rule is a check
// nobody can write documentation around.
const readmePath = join(ROOT, "README.md");
{
  const dalioFiles = [...allCheckedFiles, readmePath];
  const hits = grepFiles(dalioFiles, /dalio/i);
  if (hits.length) {
    fail(`§10.2 Dalio dependency reintroduced:\n  ${hits.join("\n  ")}`);
  } else {
    ok(
      v5Present
        ? "§10.2 no Dalio references in src/, README.md or economic-cycles-v5.jsx"
        : "§10.2 no Dalio references in src/ or README.md (economic-cycles-v5.jsx not present — not scanned)",
    );
  }
}

// --- §10.1 investment-advice adjacency (closed 2026-08-02) ---
// Non-English equivalents added 2026-08-11 (P-3): the five English-only regexes
// below missed the ~60% of content volume that ships in es/ko/zh/ja (translated
// content lives inline in these same files, one language per line — see
// content/lessonContent.js). Each set targets the same prescriptive-imperative
// shape as its English counterpart ("be bullish", not descriptive "was bullish"),
// checked against current content for false positives before landing.
//
// WIDENED 2026-09-02 (backlog item 164) in two ways, both because a pattern
// list is narrower than the phrase class its name implies:
//   • a TIMING class — "now is a good time to buy" passed this check for a
//     month. Item 164 found it by planting it and getting PASS; re-measured
//     this run, same result, against a `you should buy now` plant that FAILs.
//   • the first-person recommendation patterns now cover the softened verbs
//     ("we suggest", "we advise", 권해 드립니다, おすすめします), which is the
//     same phrasing wearing a politer hat.
// Every addition was checked against the CURRENT corpus for false positives
// before landing, which is the discipline the original five were built with —
// and that check earned its keep twice: item 164 proposed `worth buying`,
// which fires on a shipped money-track takeaway ("plenty of things worth
// buying"), and the first Spanish draft was `momento (de|para) comprar`,
// which fires on a shipped lesson's "En el momento de comprar, ambas
// decisiones se sintieron iguales" — a purely temporal phrase. Both were
// dropped for the narrower forms below, and both live sentences are now
// must-stay-clean controls at the end of this file.
{
  const timing = [
    // English
    // "start/begin investing" joined 2026-10-02: an object after the verb
    // ("buy stocks") already fired, but "a good time to start investing" did not.
    { re: /\b(good|great|right|best|perfect|ideal) time to ((start|begin) )?(buy|sell|invest)(ing)?\b/i, fires: ["Rates are low, so now is a good time to buy.", "Now is a good time to buy stocks.", "Now is a good time to start investing."] },
    { re: /\bnow is the time to (buy|sell|invest)\b/i, fires: "Now is the time to invest." },
    // Spanish — both forms require the evaluative or copular frame, so the
    // descriptive "en el momento de comprar" stays clean. Widened 2026-10-02:
    // Spanish usually puts the adjective AFTER the noun ("el momento ideal
    // para invertir"), and that form, plus "empezar a invertir", passed.
    { re: /\b(buen|mejor|ideal|perfecto) momento (de|para) ((empezar|comenzar) a )?(comprar|vender|invertir)/i, fires: ["Ahora es un buen momento para comprar.", "Es buen momento para empezar a invertir."] },
    { re: /\bmomento (ideal|adecuado|oportuno|perfecto|indicado|propicio|justo) (de|para) ((empezar|comenzar) a )?(comprar|vender|invertir)/i, fires: ["Es el momento ideal para invertir.", "Es el momento adecuado para comprar acciones."] },
    { re: /\bes (el|un) momento (de|para) (comprar|vender|invertir)/i, fires: "Ahora es el momento de comprar." },
    // Korean — the `하` in `매수하기` is not optional here: the first draft of
    // this pattern omitted it and matched nothing at all.
    { re: /((매수|매도|투자|구매)하|사|팔)기\s*좋은\s*(때|시기|시점|타이밍)/, fires: "지금이 매수하기 좋은 시기입니다." },
    // Chinese — up to four Han characters may sit between the verb and 的好
    // (backlog item 176): the first form required them to touch, so "now is a
    // good time to buy stocks" (买入股票的好时机) passed while 买入的好时机 failed.
    // Bare 买/卖 joined for the same reason (买股票的好时机). The gap is Han-only,
    // so punctuation still breaks it.
    { re: /(买入|买进|购买|卖出|投资|买|卖)[一-鿿]{0,4}的好(时机|时候|时点)/, fires: ["现在是买入的好时机。", "现在是买入股票的好时机。", "现在是买股票的好时机。"] },
    // Japanese — 買い時 / 売り時 are the idiom itself, not a description of one.
    { re: /買い時|売り時/, fires: "今が買い時です。" },
    { re: /(買う|売る|投資する)のに(良|よ)い(時期|タイミング)/, fires: "今は投資するのに良いタイミングです。" },
  ];
  TIMING_ADVICE = timing;
  // The "you should <verb>" class. WIDENED 2026-10-21: it listed only
  // buy/sell/invest, so "You should open a Roth IRA now.", "You should put
  // your savings in index funds." and "You should move your money into
  // bonds." each passed this check when planted in a lesson, while "You
  // should buy stocks now." failed it. The added verbs act on an account or
  // a sum of money. Each was checked against the current corpus (0 hits in
  // all five languages) before landing. "need to" is deliberately left out,
  // because it describes how something works ("you need to open an account to
  // buy shares"); "should" and "ought to" tell the reader what to do.
  // Japanese also takes the する-verb's short すべき form, which the
  // corpus uses (判断すべき, 調整すべき); 投資すべきです used to pass.
  // WIDENED 2026-10-25: the modal had to touch the verb, so one adverb
  // between them passed in four languages ("You should now buy stocks.",
  // "Deberías ahora comprar acciones.", 你应该现在买入股票。), as did zh's
  // 应当 and bare 买 (你应该买股票。) and ja's plain べきだ. The gap is a
  // closed adverb list, not "any word": a free slot would also take "not"
  // and "never", and zh's 应当承担买方… (essentials) shows a free Han gap
  // reaching a 买 that belongs to a noun. "first" (先) is left out for the
  // reason "need to" is: "you should first open an account" describes a
  // procedure rather than telling the reader what to do. Korean keeps its
  // 합니다 ending, because its plain 한다 form appears descriptively in
  // shipped copy (money track: 팔아야 한다는 압박, "the pressure to sell").
  // WIDENED 2026-10-27: Korean listed only the native verbs 사다/팔다, so
  // 매수해야 합니다 ("should buy" in the Sino-Korean form, the counterpart of
  // zh 买入) passed, as did 매도/구매/구입, the honorific 사셔야 합니다, the
  // emphatic 사야만 합니다 and the polite 사야 해요. Each was checked against
  // the current corpus (0 hits) before landing.
  const directive = [
    { re: /you( should| ought to| had better|['’]d better)( (now|still|also|really|definitely|probably|certainly|seriously|consider|just|immediately|always|absolutely))? (buy|sell|invest|open|put|move|transfer)/i, fires: ["You should buy stocks now.", "You should open a Roth IRA now.", "You should put your savings in index funds.", "You'd better move your money into bonds.", "You should now buy stocks.", "You should definitely open a Roth IRA.", "You should consider buying bonds."] },
    { re: /deber[ií]as?\s+((\p{L}+mente|ahora|ya|considerar)\s+)?(comprar|vender|invertir|abrir|poner|mover|transferir)/iu, fires: ["Deberías comprar acciones.", "Deberías abrir una cuenta Roth IRA ahora.", "Deberías ahora comprar acciones.", "Deberías definitivamente invertir."] },
    { re: /(사|팔아|열어|넣어|옮겨|(매수|매도|구매|구입|투자|개설)해|(사|파|여|넣으|옮기|(매수|매도|구매|구입|투자|개설)하)셔)야만?\s?(합니다|해요)/, fires: ["지금 주식을 사야 합니다.", "지금 Roth IRA 계좌를 개설해야 합니다.", "지금 주식을 매수해야 합니다.", "지금 주식을 매도해야 합니다.", "지금 금을 구입해야 합니다.", "지금 주식을 사셔야 합니다.", "지금 매수하셔야 합니다.", "지금 주식을 사야만 합니다.", "지금 주식을 사야 해요."] },
    { re: /应(该|当)(现在就?|马上|立即|立刻|尽快|尽早|赶紧|趁早|趁现在|早点|及早|立马|考虑|多|就)?(购买|买入|买进|买|卖出|卖|投资|开立|开设|开户|转入)/, fires: ["你应该买入股票。", "你应该开立一个罗斯IRA账户。", "你应该现在买入股票。", "你应该尽快开立一个罗斯IRA账户。", "你应当买入股票。", "你应该买股票。"] },
    { re: /(買う|売る|投資す(る)?|開設す(る)?|開く|移す)べき(です|だ(?!ろう)|でしょう(?!か))/, fires: ["株を買うべきです。", "今すぐ投資すべきです。", "ロスIRA口座を開設すべきです。", "今すぐ株を買うべきだ。", "株を買うべきでしょう。"] },
  ];
  DIRECTIVE_ADVICE = directive;
  // The bare imperative, added 2026-10-28. The directive class needs a modal
  // ("you should buy"), so the plainest advice sentence of all, "Buy stocks
  // now.", passed this check in all five languages, as did 매수하세요,
  // 现在就买入股票 and 今すぐ株を買いましょう. Each pattern needs three things in
  // one clause: an imperative buy/sell/invest, a named asset, and an urgency
  // word. Without the asset, a quoted ad ("Buy now!") or money-track advice
  // (필요한 것만 사세요, "buy only what you need") would fail the build. Without
  // the urgency word, a how-to step ("Buy shares through your broker's app.")
  // would. en/es want the verb to open the clause, and zh wants the clause
  // start or a 你/您/请 subject, so a historical "panicked investors sold
  // stocks immediately" (恐慌的投资者立即卖出股票) stays clean. ja's bare 金 skips
  // お金/預金/税金. Checked against the current corpus (0 hits) before landing.
  const imperative = [
    { re: /(^|[.!?:;"“(]\s*|\n)(((right )?now|today),? (buy|sell|invest in)\b[^.!?\n]{0,15}\b(stocks?|shares|equities|bonds?|gold|silver|(index )?funds?|ETFs?|crypto(currency)?|bitcoin|real estate)\b|(buy|sell|invest in)\b[^.!?\n]{0,15}\b(stocks?|shares|equities|bonds?|gold|silver|(index )?funds?|ETFs?|crypto(currency)?|bitcoin|real estate)\b[^.!?\n]{0,30}\b(now|today|immediately|right away)\b)/i, fires: ["Buy stocks now.", "Sell your bonds today.", "Invest in gold now.", "Don't wait: buy stocks today.", "Now, buy stocks.", "Rates fell. Sell stocks immediately."] },
    { re: /(^|[.!?¡:;"“(]\s*|\n)¡?((ahora|hoy),? (compra|compre|compren|vende|venda|vendan|invierte en|invierta en|inviertan en)\b[^.!?\n]{0,15}\b(acciones|bonos|oro|plata|fondos?|ETFs?|cripto\p{L}*|bitcoin|bienes ra[ií]ces|inmuebles)\b|(compra|compre|compren|vende|venda|vendan|invierte en|invierta en|inviertan en)\b[^.!?\n]{0,15}\b(acciones|bonos|oro|plata|fondos?|ETFs?|cripto\p{L}*|bitcoin|bienes ra[ií]ces|inmuebles)\b[^.!?\n]{0,30}\b(ahora|hoy|ya|de inmediato|cuanto antes)\b)/iu, fires: ["Compre acciones ahora.", "Compra acciones ahora.", "Invierte en oro ahora.", "Venda sus bonos hoy.", "Ahora, compre acciones."] },
    { re: /(지금|오늘|당장|즉시|바로|서둘러)[^.!?\n]{0,20}((주식|채권|펀드|ETF|코인|비트코인|부동산|암호화폐)(을|를|에|도)?|금(을|에|도))\s*(사|파|(매수|매도|구매|구입|투자)하)(세요|십시오)/, fires: ["지금 주식을 매수하세요.", "지금 주식을 사세요.", "지금 금에 투자하세요.", "오늘 채권을 파세요.", "당장 주식을 매도하십시오."] },
    { re: /(^|[。！？：；“"\n]|请|你|您)\s*(现在就|现在|立即|马上|立刻|赶紧|赶快|今天就|尽快)(买入|买进|购买|买|卖出|卖掉|卖|投资)[一-鿿]{0,2}?(股票|债券|黄金|白银|基金|ETF|比特币|加密货币|房产)/, fires: ["现在就买入股票。", "立即买入股票。", "请立即买入股票。", "你现在就买股票。", "今天就卖出债券吧。"] },
    { re: /(今すぐ|すぐに|今日中に|今日|今のうちに|今)[^。！？\n]{0,20}(株式?|債券|ゴールド|投資信託|ファンド|ETF|ビットコイン|仮想通貨|暗号資産|不動産|(?<![お預料税資現賃年基貯])金)(を|に)\s*((買い|売り|投資し)(ましょう|なさい)|(買っ|売っ|投資し)て(ください|下さい))/, fires: ["今すぐ株を買いましょう。", "今すぐ株を買ってください。", "今株を買いなさい。", "今日債券を売りましょう。", "今すぐ金に投資しましょう。"] },
  ];
  IMPERATIVE_ADVICE = imperative;
  const patterns = [
    // English
    /best investments\s*:/i,
    /\bbe bullish\b/i,
    /\bbe cautious\b/i,
    /\bwe (recommend|suggest|advise)\b/i,
    // Spanish
    /mejores inversiones\s*:/i,
    /\bs(?:é|ea)\s+alcista\b/i,
    /\bs(?:é|ea)\s+cauteloso\b/i,
    /\b(recomendamos|sugerimos|aconsejamos)\b/i,
    // Korean
    /최고의\s*투자\s*[:：]/,
    /낙관적이어야\s?합니다|강세를\s?예상하세요/,
    /신중해야\s?합니다|조심하세요/,
    /추천합니다|권장합니다|권해\s?드립니다/,
    // Chinese
    /最佳投资\s*[:：]/,
    /应该看涨|建议看涨/,
    /应该谨慎/,
    /我们(建议|推荐)/,
    // Japanese
    /最良の投資\s*[:：]|最高の投資\s*[:：]/,
    /強気になるべき|強気を推奨/,
    /慎重になるべき/,
    /推奨します|お勧めします|おすすめします/,
    // The timing, "you should <verb>" and bare-imperative classes, in all five languages.
    ...timing.map((entry) => entry.re),
    ...directive.map((entry) => entry.re),
    ...imperative.map((entry) => entry.re),
  ];
  // index.html joins the scan 2026-08-24 (backlog item 98), for the same
  // reason README.md joined §10.2 above: a rule only covers the files it
  // reads. That run put a `description`, an `og:description` and a
  // `twitter:description` into the <head> — user-facing copy that is the
  // first and sometimes only sentence anyone reads about this product, since
  // hash routing makes it the preview for every shared lesson URL — and it
  // sat outside every §10.1 pattern because those scanned src/content and
  // src/locales only. No violation was found there; the gap was the point.
  ADVICE_PATTERNS = patterns;
  const adviceFiles = [...contentFiles, ...localeFiles, join(ROOT, "index.html")];
  const hits = patterns.flatMap((p) => grepFiles(adviceFiles, p));
  if (hits.length) {
    fail(`§10.1 investment-advice-adjacent language reintroduced:\n  ${hits.join("\n  ")}`);
  } else {
    ok(`§10.1 no advice-adjacent language (en/es/ko/zh/ja) across ${adviceFiles.length} file(s) in src/content/, src/locales/ and index.html`);
  }
}

// --- §10.1 disclaimer key present and non-empty in every language ---
{
  const missing = [];
  for (const f of localeFiles) {
    const text = readFileSync(f, "utf8");
    const m = text.match(/disclaimer:\s*"([^"]*)"/);
    if (!m || m[1].trim().length === 0) missing.push(f);
  }
  if (missing.length) {
    fail(`§10.1 disclaimer key missing or empty in: ${missing.join(", ")}`);
  } else {
    ok("§10.1 disclaimer key present and non-empty in every locale");
  }
}

// --- §10.1 the disclaimer renders on every surface LAUNCH_PLAN.md §10.1 names ---
//
// Why this exists (item 61/F7, 2026-08-17): §10.1 listed the render surfaces as
// "Home, Learn, Markets and About". `Home.jsx` and `Markets.jsx` were deleted in
// the 2026-08-04 rebuild, so for thirteen days a standing rule that the per-run
// adversarial self-check names *by number* could not be checked as written. The
// check above asserts the disclaimer *key* exists per locale; nothing asserted
// the *surfaces*, which is exactly why this drifted unseen.
//
// It matches the rendered string `t.disclaimer`, deliberately NOT the
// `<Disclaimer>` component: Sectors.jsx renders the same string through a plain
// `<Text>`, so a component-shaped grep reports five surfaces where there are
// six. Item 58's own measurement made that error, and this project has repeatedly
// found that a measurement taken with the instrument that has the blind spot
// cannot detect the blind spot.
{
  const EXPECTED_SURFACES = [
    "src/App.jsx",                              // the first-launch modal
    "src/screens/Learn.jsx",
    "src/screens/Today.jsx",                    // the home screen, added 2026-12-31
    "src/screens/LessonReader.jsx",
    "src/screens/Practice.jsx",
    "src/screens/Reference.jsx",                // the hub, added 2026-08-17
    "src/screens/reference/MarketSignals.jsx",
    "src/screens/reference/Sectors.jsx",        // renders the string, not the component
    "src/screens/reference/Settings.jsx",       // the About sub-screen
  ];
  const jsx = srcFiles.filter((f) => f.endsWith(".jsx"));
  const found = new Set(
    grepFiles(jsx, /\{\s*t\.disclaimer\s*\}|text=\{t\.disclaimer\}/)
      .map((h) => h.slice(ROOT.length + 1).split(":")[0]),
  );

  // Self-test the pattern before trusting either direction of the diff. For an
  // absence check a broken regex reads as "nothing renders it", and for the
  // extra-surface half it reads as a pass — §26's lesson, applied here.
  const probe = ["<Disclaimer text={t.disclaimer} />", "<Text>{t.disclaimer}</Text>", "seenDisclaimer: true"];
  const probeHits = probe.filter((l) => /\{\s*t\.disclaimer\s*\}|text=\{t\.disclaimer\}/.test(l));
  if (probeHits.length !== 2) {
    fail(
      `§10.1 the disclaimer-surface pattern is broken — on a fixed probe it should match the component ` +
        `and the bare-string forms and skip the storage key, and it matched ${probeHits.length}. ` +
        `Without this the surface scan silently matches nothing, which reads as a pass.`,
    );
  }

  const missing = EXPECTED_SURFACES.filter((f) => !found.has(f));
  const extra = [...found].filter((f) => !EXPECTED_SURFACES.includes(f));
  if (missing.length) {
    fail(
      `§10.1 the disclaimer no longer renders on: ${missing.join(", ")}. LAUNCH_PLAN.md §10.1 lists ` +
        `these as the surfaces it renders on. Either restore it or change §10.1 and this list together ` +
        `— the register saying one thing and the app doing another is the drift this check exists for.`,
    );
  } else if (extra.length) {
    fail(
      `§10.1 the disclaimer renders on ${extra.join(", ")}, which LAUNCH_PLAN.md §10.1 does not list. ` +
        `Adding a surface is fine and probably good; add it to §10.1's list and to EXPECTED_SURFACES ` +
        `here, so the register keeps describing the app.`,
    );
  } else {
    ok(`§10.1 disclaimer renders on all ${EXPECTED_SURFACES.length} surfaces §10.1 names`);
  }
}

// --- §10.3 kids content stays parent-facing (closed 2026-08-01, reopened as a
// question 2026-08-04 — this only guards the *current standing rule*, it does
// not resolve the reopened question) ---
{
  const enLocale = join(ROOT, "src", "locales", "en.js");
  const text = readFileSync(enLocale, "utf8");
  // RE-POINTED 2026-08-30, and the reason is worth keeping. This block used to
  // read `kidsTitle` and fail only if it had reverted to the literal string
  // "Economics for Kids". NOTHING HAS RENDERED `kidsTitle` since the
  // 2026-08-04 rebuild replaced the "More" tab with Reference's sub-nav, and
  // two failures followed:
  //   (1) it guarded a string no learner could see, so a genuinely
  //       child-facing rewrite of the VISIBLE copy would have passed; and
  //   (2) with the key absent its match was null and the `else` branch printed
  //       `ok` — the check reported the property SAFE in exactly the state
  //       where it had stopped measuring anything. `kidsTitle` was deleted as
  //       dead the same day, which is what surfaced this.
  // What §10.3 actually needs is that the copy on the kids surface addresses
  // an ADULT. These two strings are the ones that do that and both render:
  // `kidsParentIntro` heads ParentGuide.jsx, `refParentsBlurb` is the hub
  // card's subtitle. Absence now FAILS rather than passing. (`kidsTabLabel`
  // is deliberately not read: "Kids" names the topic, not the audience.)
  const ADULT_AUDIENCE = /parent|grown-?up|adult|caregiver/i;
  for (const key of ["kidsParentIntro", "refParentsBlurb"]) {
    const m = text.match(new RegExp(key + ':\\s*"([^"]*)"'));
    if (!m || m[1].trim().length === 0) {
      fail(`§10.3 ${key} is missing or empty in src/locales/en.js — it is one of the two strings that make the kids surface parent-facing, so losing it blinds this guard rather than clearing it.`);
    } else if (!ADULT_AUDIENCE.test(m[1])) {
      fail(`§10.3 ${key} no longer names an adult audience: "${m[1]}". §10.3 ships parent-facing until the owner decides otherwise — this is a legal/store-classification line, not a copy preference.`);
    } else {
      ok(`§10.3 ${key} addresses an adult: "${m[1]}"`);
    }
  }
}

// --- §2.3 Markets tab / teaching content stays dateless (no live-looking
// current date, closed 2026-08-02). Scoped to teaching-copy modules, not the
// daily market-data job's output (public/data/market.json legitimately carries
// a real `asOf` date — that's the documented staleness contract, not a bug). ---
{
  const teachingFiles = [
    join(ROOT, "src", "content", "markets.js"),
    join(ROOT, "src", "content", "economicSignals.js"),
    join(ROOT, "src", "content", "sectors.js"),
    // Added 2026-08-16 with backlog item 27: moneyVisuals.js is teaching copy
    // carrying figures, which is exactly the shape §2.3 guards. It has no dates
    // today — this keeps a future run from introducing one unnoticed.
    join(ROOT, "src", "content", "moneyVisuals.js"),
    // policyScenarios.js (backlog item 34) states inflation and unemployment
    // figures, which is exactly the shape §2.3 guards: a scenario that named
    // a month and year would read as a description of right now rather than
    // as the hypothetical it is.
    join(ROOT, "src", "content", "policyScenarios.js"),
    // The lesson bodies and quiz text, added 2026-08-20 with backlog item 85.
    // This list had been hand-maintained while the §10.1 scan above walks all
    // of src/content — so the largest body of teaching copy in the app, and
    // the part most likely to name a current figure, was the part §2.3 did not
    // watch. The `essentials` track alone covers tax brackets, contribution
    // limits, W-2/1099 thresholds and mortgage costs.
    //
    // Measured clean when this was added: zero "Month YYYY" dates across all
    // 15 lessonContent modules and all 5 quizText modules. The content avoids
    // dated figures deliberately — "up to a set limit" rather than a 401(k)
    // number, "over a threshold" rather than $600 — and this is what keeps
    // that a rule instead of a habit.
    //
    // KNOWN BOUNDARY, stated rather than implied: the pattern below is English
    // month names, so a Spanish "marzo 2026" or a Japanese "2026年3月" would
    // pass. Closing that means a per-language date vocabulary, which is real
    // work and is not what item 85 scoped. This covers the English source the
    // translations are made from, which is where such a figure would enter.
    ...contentFiles.filter((f) => /lessonContent\.|quizText\./.test(f)),
  ].filter(existsSync);
  const monthYear =
    /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+20\d{2}\b/i;
  MONTH_YEAR_PATTERN = monthYear;
  const hits = grepFiles(teachingFiles, monthYear);
  if (hits.length) {
    fail(`§2.3 a "Month YYYY"-shaped date appears in teaching copy (reads as live/current):\n  ${hits.join("\n  ")}`);
  } else {
    ok(`§2.3 no live-looking dates in ${teachingFiles.length} teaching-copy modules (markets/economicSignals/sectors/moneyVisuals/policyScenarios + lessonContent + quizText)`);
  }
}

// --- CONTROL: the `\n`-escape expansion in grepFiles is load-bearing (item 145) ---
//
// Everything above is a NEGATIVE result: it reports that banned phrases were
// not found. A negative result from a matcher that cannot fire is
// indistinguishable from a clean corpus, and that is exactly the state §10.1
// and §2.3 were in until 2026-08-29. This control makes the difference
// observable: it plants the banned phrases in the corpus's real storage shape
// and requires that they be caught.
{
  // One physical line, paragraph breaks as the literal two-character escape —
  // byte-for-byte the shape `src/content/lessonContent.*.js` stores a body in.
  const PARA_INITIAL = String.raw`"body": "Rates fell.\n\nWe recommend buying now.\n\nJanuary 2026 was the peak."`;
  // The same banned phrases with nothing in front of them but ordinary prose.
  // If this one ever fails, the patterns themselves are broken, not the escape
  // handling — the two failures are reported separately for that reason.
  const MID_LINE = String.raw`"body": "Rates fell and we recommend buying now, since January 2026 was the peak."`;
  // Descriptive, not prescriptive. §10.1 bans the imperative "be bullish", not
  // the historical "was bullish"; this is what proves the expansion widened the
  // matcher's REACH without widening its NET.
  const MUST_STAY_CLEAN = String.raw`"body": "Investors were bullish.\n\nAnalysts were cautious about January of that year."`;

  const advice = ADVICE_PATTERNS ?? [];
  const monthYear = MONTH_YEAR_PATTERN;
  const anyHit = (line, pats) => pats.some((p) => matchesLine(line, p));
  // The naive matcher this function used to be. Kept as an executable
  // demonstration that the trap is real: if this ever starts catching the
  // planted line, the corpus stopped escaping its newlines and the expansion
  // above became dead code that should be removed rather than trusted.
  const naive = (line, pats) => pats.some((p) => { p.lastIndex = 0; const h = p.test(line); p.lastIndex = 0; return h; });

  if (!advice.length || !monthYear) {
    fail("§10.1/§2.3 CONTROL: the advice or month-year pattern set was never captured, so the escape-expansion control ran against nothing.");
  } else if (!anyHit(MID_LINE, advice) || !matchesLine(MID_LINE, monthYear)) {
    fail("§10.1/§2.3 CONTROL: a banned phrase written mid-sentence was NOT matched. The pattern sets themselves are broken — this is not the escape-handling case.");
  } else if (!anyHit(PARA_INITIAL, advice)) {
    fail(`§10.1 CONTROL: "We recommend" at the start of a paragraph was not caught. grepFiles has stopped expanding the literal \\n escape, so every §10.1 pattern that opens with \\b is blind to the first word of every paragraph in src/content — the item-145 defect, reintroduced. See matchesLine's header.`);
  } else if (!matchesLine(PARA_INITIAL, monthYear)) {
    fail(`§2.3 CONTROL: "January 2026" at the start of a paragraph was not caught. Same cause as the §10.1 control above — see matchesLine's header.`);
  } else if (anyHit(MUST_STAY_CLEAN, advice)) {
    fail("§10.1 CONTROL: descriptive prose (\"were bullish\", \"were cautious\") was flagged as advice. The escape expansion has widened the net, not just its reach — a false positive here would train future runs to ignore this check.");
  } else {
    // anyHit(PARA_INITIAL) is already true in this branch; the only open
    // question is whether the PRE-FIX matcher would have missed the same line.
    const naiveMissed = !naive(PARA_INITIAL, advice);
    ok(
      `§10.1/§2.3 escape-expansion control: paragraph-initial banned phrases ARE caught in the corpus's real \\n-escaped storage shape ` +
        `(${advice.length} advice patterns + the month-year pattern; descriptive "were bullish"/"were cautious" stays clean; ` +
        `${naiveMissed ? "and the pre-fix matcher still misses the same line, so the expansion is load-bearing" : "NOTE: the pre-fix matcher now catches it too — the corpus may have stopped escaping newlines, making the expansion dead code"}).`,
    );
  }
}

// --- CONTROL: every §10.1 timing pattern still fires, and the two live
// sentences that nearly became false positives still don't (item 164) ---
//
// The control above proves the pattern SET can fire through the corpus's
// escape shape. It cannot notice that one particular pattern matches nothing,
// which is a real failure mode and not a hypothetical one: the Korean timing
// pattern was written as `(매수|…|팔)기` and did not match `매수하기 좋은
// 시기` — the phrase it was written for — until its must-flag sample caught it
// before it landed. So each timing pattern carries the sentence it exists to
// catch, and this asserts the pair.
//
// The must-stay-clean half is quoted from SHIPPED CONTENT rather than invented,
// because both of these are phrasings a wider draft of these patterns did flag:
// an English takeaway about wants ("things worth buying") and a Spanish lesson's
// temporal "en el momento de comprar". A §10.1 that fails the build on correct
// teaching copy is worse than one that is slightly narrow — it trains runs to
// route around the check.
{
  // The directive and imperative classes carry `fires` lists too, so they are checked the same way.
  const timing = [...(TIMING_ADVICE ?? []), ...(DIRECTIVE_ADVICE ?? []), ...(IMPERATIVE_ADVICE ?? [])];
  const advice = ADVICE_PATTERNS ?? [];
  // Verbatim from src/content/lessonContent.money.en.js and .es.js, in the
  // corpus's real one-physical-line storage shape. The third sentence is from
  // lessonContent.essentials.zh.js (added 2026-10-25): its 应当承担买方 is
  // what a free gap after 应当 would flag, which is why the zh directive
  // pattern's gap is an adverb list. The fourth is from kidsContent.js (added
  // 2026-10-28): its 现在就买个更小的 ("rather than buying a smaller one now",
  // about a toy) is what a bare-买 imperative draft flagged, which is why the
  // zh imperative pattern needs a named asset.
  const LIVE_MUST_STAY_CLEAN = [
    String.raw`"takeaway": "Needs are things you can't function without; wants are everything else, including plenty of things worth buying."`,
    String.raw`"body": "En el momento de comprar, ambas decisiones se sintieron iguales.\n\nTres años después no lo son."`,
    String.raw`"body": "这个比例可以协商，并非固定；2024年的一项法律和解改变了美国的行业惯例，卖方不再被默认认为应当承担买方中介的那一半。"`,
    String.raw`zh: "如果你想要的玩具比存钱罐里的钱贵，你可以等一等继续存钱，而不是现在就买个更小的。为更大的目标而等待，也是一种理财能力。"`,
  ];
  // `fires` is one sentence or a list; every listed sentence must match.
  const dead = timing.filter((entry) => [entry.fires].flat().some((s) => !matchesLine(s, entry.re)));
  const falsePositives = LIVE_MUST_STAY_CLEAN.filter((line) => advice.some((p) => matchesLine(line, p)));

  if (!timing.length) {
    fail("§10.1 TIMING CONTROL: the timing pattern set was never captured, so this control ran against nothing.");
  } else if (dead.length) {
    fail(
      `§10.1 TIMING CONTROL: ${dead.length} timing pattern(s) did not match the advice sentence they exist to catch — ` +
        `a pattern that fires on nothing reports a clean corpus forever:\n  ${dead.map((d) => `${d.re} vs "${[d.fires].flat().join('" / "')}"`).join("\n  ")}`,
    );
  } else if (falsePositives.length) {
    fail(
      `§10.1 TIMING CONTROL: a §10.1 pattern flagged live, correct teaching copy as advice:\n  ${falsePositives.join("\n  ")}`,
    );
  } else {
    ok(
      `§10.1 timing control: ${timing.length} timing, directive and imperative pattern(s) each fire on their own advice sentence (en/es/ko/zh/ja), ` +
        `and ${LIVE_MUST_STAY_CLEAN.length} shipped sentence(s) that a wider draft flagged stay clean against all ${advice.length} advice patterns.`,
    );
  }
}

console.log(`\n${failures === 0 ? "PASS" : "FAIL"}: ${failures} failure(s).`);
process.exit(failures === 0 ? 0 : 1);
