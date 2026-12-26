import i18n from "../i18n";

/**
 * The platform runs on Ukraine time. The backend sends either a full instant
 * ("2026-12-27T00:42:57+02:00", "...Z") or a Ukraine wall-clock time with no zone
 * ("2026-09-01 19:00:00", "17-07-2026 10:51 PM"). Read and show dates through this
 * file, never with `new Date(string)`, which would use the visitor's own time zone.
 * The browser's zone data decides between winter (+2) and summer (+3).
 */
// Older name of Europe/Kyiv, understood by every browser
export const UKRAINE_TIME_ZONE = "Europe/Kiev";

const NAIVE_DATE =
  /^(?:(\d{4})-(\d{1,2})-(\d{1,2})|(\d{1,2})-(\d{1,2})-(\d{4}))(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*([AP]M)?)?$/i;

const wallClock = new Intl.DateTimeFormat("en-US", {
  timeZone: UKRAINE_TIME_ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
});

const ukraineOffsetMs = (timestamp) => {
  const p = Object.fromEntries(
    wallClock.formatToParts(timestamp).map(({ type, value }) => [type, Number(value)])
  );
  return (
    Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) -
    Math.floor(timestamp / 1000) * 1000
  );
};

/** Timestamp in ms, or NaN when the value is empty or unreadable. */
export const serverTimeMs = (value) => {
  if (value === null || value === undefined || value === "") return NaN;
  if (typeof value !== "string") return new Date(value).getTime();

  const match = value.trim().match(NAIVE_DATE);
  if (!match) return new Date(value).getTime();

  const [, y1, m1, d1, d2, m2, y2, h = 0, min = 0, sec = 0, meridiem] = match;
  let hour = Number(h);
  if (/pm/i.test(meridiem || "") && hour < 12) hour += 12;
  if (/am/i.test(meridiem || "") && hour === 12) hour = 0;

  const wall = Date.UTC(y1 || y2, (m1 || m2) - 1, d1 || d2, hour, min, sec);
  // The second pass settles times close to a summer/winter clock change
  const guess = wall - ukraineOffsetMs(wall);
  return wall - ukraineOffsetMs(guess);
};

export const dateLocale = () => (i18n.language === "ua" ? "uk-UA" : "en-US");

/** Formats a backend date in Ukraine time and the site language. */
export const formatUkraineDate = (
  value,
  options = { year: "numeric", month: "short", day: "numeric" }
) => {
  const ms = serverTimeMs(value);
  if (Number.isNaN(ms)) return value ? String(value) : "";
  return new Intl.DateTimeFormat(dateLocale(), {
    ...options,
    timeZone: UKRAINE_TIME_ZONE,
  }).format(ms);
};

export const DATE_TIME = {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
};
