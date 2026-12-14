export interface CountdownParts {
  totalSeconds: number;
  days: number;
  hours: number;
  mins: number;
  secs: number;
  hasValidTarget: boolean;
  isExpired: boolean;
}

export interface HackathonDateFields {
  registrationCloseDate?: string;
  registrationCutoff?: string;
  eventStartDate?: string;
  eventEndDate?: string;
  timelineRange?: string;
  daysRemaining?: number;
  hoursRemaining?: number;
  minsRemaining?: number;
  secsRemaining?: number;
}

const PLACEHOLDER_DATES = new Set(['', 'tbd', 'tba', 'to be announced', 'none', 'n/a', 'strict deadline']);

/**
 * Parses either an ISO date/datetime string (from `<input type="date">` /
 * `<input type="datetime-local">`) or a legacy display string (e.g. "Mar 01, 2027 • 23:59 SLST")
 * into epoch milliseconds in local time.
 */
export function parseHackathonDateTarget(raw?: string | null): number | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || PLACEHOLDER_DATES.has(trimmed.toLowerCase())) return null;

  // Exact YYYY-MM-DD from <input type="date"> -> treat as local end-of-day 23:59:59
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (dateOnlyMatch) {
    const [, y, m, d] = dateOnlyMatch;
    const ms = new Date(Number(y), Number(m) - 1, Number(d), 23, 59, 59, 999).getTime();
    return Number.isNaN(ms) ? null : ms;
  }

  // Local datetime YYYY-MM-DDTHH:mm(:ss)? without timezone offset
  const localDtMatch = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (localDtMatch) {
    const [, y, m, d, hh, mm, ss] = localDtMatch;
    const ms = new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss || '0'),
      0
    ).getTime();
    return Number.isNaN(ms) ? null : ms;
  }

  // ISO timestamp with timezone (Z or +/-HH:MM)
  if (/^\d{4}-\d{2}-\d{2}T/.test(trimmed)) {
    const ms = Date.parse(trimmed);
    return Number.isNaN(ms) ? null : ms;
  }

  // Legacy formatted cutoff strings like "Mar 01, 2027 • 23:59 SLST"
  const normalized = trimmed
    .replace(/[•·|]/g, ' ')
    .replace(/\b(SLST|IST|LKT)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const parsed = Date.parse(normalized);
  if (!Number.isNaN(parsed)) {
    // If legacy string had no time part, advance to end of day so date doesn't expire early
    const hasTime = /\d{1,2}:\d{2}/.test(normalized);
    if (!hasTime) {
      const dt = new Date(parsed);
      dt.setHours(23, 59, 59, 999);
      return dt.getTime();
    }
    return parsed;
  }

  return null;
}

/**
 * Returns the remaining days/hours/mins/secs toward a hackathon registration close date.
 * Falls back to stored static fields only when no parseable date exists.
 */
export function getHackathonCountdown(
  source?: HackathonDateFields | null,
  nowMs: number = Date.now()
): CountdownParts {
  const targetMs =
    parseHackathonDateTarget(source?.registrationCloseDate) ??
    parseHackathonDateTarget(source?.registrationCutoff);

  if (targetMs !== null) {
    const diffMs = Math.max(0, targetMs - nowMs);
    const totalSeconds = Math.floor(diffMs / 1000);
    return {
      totalSeconds,
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      mins: Math.floor((totalSeconds % 3600) / 60),
      secs: totalSeconds % 60,
      hasValidTarget: true,
      isExpired: targetMs <= nowMs,
    };
  }

  const fallbackTotal =
    Math.max(0, source?.daysRemaining || 0) * 86400 +
    Math.max(0, source?.hoursRemaining || 0) * 3600 +
    Math.max(0, source?.minsRemaining || 0) * 60 +
    Math.max(0, source?.secsRemaining || 0);

  return {
    totalSeconds: fallbackTotal,
    days: Math.floor(fallbackTotal / 86400),
    hours: Math.floor((fallbackTotal % 86400) / 3600),
    mins: Math.floor((fallbackTotal % 3600) / 60),
    secs: fallbackTotal % 60,
    hasValidTarget: false,
    isExpired: fallbackTotal <= 0,
  };
}

/**
 * Formats an ISO close date/datetime value into a concise display label (e.g. "Mar 01, 2027 • 23:59").
 */
export function formatRegistrationCutoffLabel(isoValue?: string): string {
  const ms = parseHackathonDateTarget(isoValue);
  if (ms === null || !isoValue?.trim()) return '';
  const dt = new Date(ms);
  const datePart = dt.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  return `${datePart} • ${hh}:${mm}`;
}

/**
 * Formats event start/end ISO date strings (YYYY-MM-DD) into a readable timeline range string.
 */
export function formatEventTimelineRange(startDate?: string, endDate?: string): string {
  const startMs = parseHackathonDateTarget(startDate);
  const endMs = parseHackathonDateTarget(endDate);

  if (startMs === null && endMs === null) return '';

  const fmtMonthDay = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  const fmtFull = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

  if (startMs !== null && endMs === null) {
    return fmtFull(new Date(startMs));
  }
  if (startMs === null && endMs !== null) {
    return fmtFull(new Date(endMs));
  }

  const s = new Date(startMs!);
  const e = new Date(endMs!);

  if (
    s.getFullYear() === e.getFullYear() &&
    s.getMonth() === e.getMonth() &&
    s.getDate() === e.getDate()
  ) {
    return fmtFull(s);
  }

  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
    const month = s.toLocaleDateString('en-US', { month: 'short' });
    const d1 = String(s.getDate()).padStart(2, '0');
    const d2 = String(e.getDate()).padStart(2, '0');
    return `${month} ${d1} - ${d2}, ${s.getFullYear()}`;
  }

  if (s.getFullYear() === e.getFullYear()) {
    return `${fmtMonthDay(s)} - ${fmtFull(e)}`;
  }

  return `${fmtFull(s)} - ${fmtFull(e)}`;
}

/**
 * Converts a stored ISO or legacy date string to `<input type="datetime-local">` value (`YYYY-MM-DDTHH:mm`).
 */
export function toDateTimeLocalValue(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 16);
  }
  const ms = parseHackathonDateTarget(trimmed);
  if (ms === null) return '';
  const dt = new Date(ms);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d}T${hh}:${mm}`;
}

/**
 * Converts a stored ISO or date string to `<input type="date">` value (`YYYY-MM-DD`).
 */
export function toDateInputValue(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  const ms = parseHackathonDateTarget(trimmed);
  if (ms === null) return '';
  const dt = new Date(ms);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
