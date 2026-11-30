// Seasonal palettes (2026-11-18). Two named themes, both defined as token
// sets in globals.css:
//   "original"  — Original GritCheck: the §4.1 navy palette, used all year.
//   "christmas" — Christmas GritCheck: evergreen + snow, Nov 18 – Dec 31.
// Only surfaces and neutrals change. Gold (signal) and go/hold/skip/closed
// (status) keep their meaning, so a seasonal skin can never make a "skip"
// look like decoration.
//
// Picked on the server per request (America/New_York, so the switch happens
// at UMBC midnight, not UTC). THEME=christmas|original forces one — for
// previewing locally, never needed in production.
export type ThemeName = "original" | "christmas";

/** Christmas GritCheck starts on this day of November each year. */
const CHRISTMAS_START_DAY = 18;

/**
 * Christmas GritCheck COLORS on/off. Off since 2026-11-30 (Alan: back to
 * Original GritCheck colors; keep the banner as is). The palette, lights and
 * candy-cane handle stay defined in globals.css — set this to true to bring
 * them back for the season. The banner greeting follows isChristmasSeason()
 * and is unaffected.
 */
const CHRISTMAS_COLORS_ON = false;

/** Nov 18 through Dec 31, UMBC time. */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  return month === 12 || (month === 11 && day >= CHRISTMAS_START_DAY);
}

export function activeTheme(now: Date = new Date()): ThemeName {
  const forced = process.env.THEME;
  if (forced === "original" || forced === "christmas") return forced;
  return CHRISTMAS_COLORS_ON && isChristmasSeason(now) ? "christmas" : "original";
}
