import { dateLocale, formatUkraineDate, serverTimeMs } from "../../../utils/ukraineTime";

const TIME = { hour: "2-digit", minute: "2-digit" };
const DAY = { weekday: "long", month: "short", day: "2-digit", year: "numeric" };
const JOIN_WINDOW_MS = 5 * 60 * 1000;

// Session times are Ukraine time; students abroad also see their own local time
export const formatSessionTimeRaw = (dateString) => {
  const ms = serverTimeMs(dateString);
  if (Number.isNaN(ms)) return null;
  const local = (options) => new Intl.DateTimeFormat(dateLocale(), options).format(ms);
  return {
    localFull: `${local(DAY)} • ${local(TIME)}`,
    localTime: local(TIME),
    localDate: local(DAY),
    ukraineTime: formatUkraineDate(dateString, TIME),
    ukraineDate: formatUkraineDate(dateString, DAY),
  };
};

export const formatSessionTime = (dateString, t) => {
  const raw = formatSessionTimeRaw(dateString);
  if (!raw) return dateString;

  return (
    <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
      <span className="font-bold text-primary">{raw.localFull}</span>
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
        {t("liveCourses.localTime", "Your Local Time")}
      </span>
      <span className="text-[10px] text-text-muted opacity-70">
        ({raw.ukraineTime} Ukraine)
      </span>
    </span>
  );
};

export const isLinkActive = (startTime, serverTimeOffset, currentTimeMs) => {
  const start = serverTimeMs(startTime);
  // Corrects a wrong clock on the student's device
  return !Number.isNaN(start) && currentTimeMs + serverTimeOffset >= start - JOIN_WINDOW_MS;
};

export const getTimeUntilStart = (startTime, serverTimeOffset, currentTimeMs) => {
  const diff = serverTimeMs(startTime) - (currentTimeMs + serverTimeOffset);
  if (Number.isNaN(diff) || diff <= 0) return null;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  if (hours > 24) return null;
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
};
