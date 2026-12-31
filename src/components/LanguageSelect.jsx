// ═══════════════════════════════════════════════════════════════════════════
// LANGUAGE PICKER
//
// One component because it renders in two places — the first-run notice and
// Library › Settings — and two copies of the option list would be free to
// drift. Non-English stays marked beta until a native speaker reviews it
// (LAUNCH_PLAN §3.5 / §10.4).
//
// Moved out of App.jsx 2026-12-31 by the owner-directed Today-first redesign,
// which took the picker out of the header (where it sat on every screen) and
// put it at the top of Settings, opened from the header's gear. The first-run
// notice keeps its own copy for the reason App.jsx gives: a first visit opens
// in English, and the reader must be able to change that before accepting.
// ═══════════════════════════════════════════════════════════════════════════

import { forwardRef } from "react";
import { ink, line, MIN_TAP, radius, space, surface } from "../theme.js";

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "ko", name: "한국어" },
  { code: "zh", name: "中文" },
  { code: "ja", name: "日本語" },
];

const LanguageSelect = forwardRef(function LanguageSelect({ t, lang, setLang, id, style }, ref) {
  return (
    <select
      ref={ref}
      id={id}
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      // Named by a visible <label for> where one exists (Settings); the
      // aria-label covers the first-run notice, which has no room for one.
      aria-label={id ? undefined : t.langLabel}
      style={{
        background: surface.card, color: ink.body,
        border: `1px solid ${line.strong}`, borderRadius: radius.sm,
        padding: `4px ${space["2"]}px`, fontSize: "0.875rem", cursor: "pointer",
        fontFamily: "inherit",
        minHeight: MIN_TAP,
        ...style,
      }}
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.name}{l.code !== "en" ? " (Beta)" : ""}
        </option>
      ))}
    </select>
  );
});

export default LanguageSelect;
