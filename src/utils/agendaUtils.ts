import { AgendaItem } from '../types';
import { getWIBNow } from './attendanceRules';
import { INDONESIAN_DAYS, INDONESIAN_MONTHS } from './dateUtils';

export interface WeekDaySlot {
  dateKey: string; // YYYY-MM-DD
  shortDay: string; // Sen, Sel, ...
  dayName: string; // Senin, Selasa, ...
  dateNum: number; // 1..31
  monthIndex: number; // 0..11
  year: number;
  shortMonth: string; // Nov, Des, ...
  fullMonth: string; // November, Desember, ...
  displayDate: string; // "2 Desember 2026"
  shortLabel: string; // "Rabu, 2 Des 2026"
  isToday: boolean;
}

export interface CurrentWeekCalendarInfo {
  todayDateKey: string;
  days: WeekDaySlot[];
  weekRangeLabel: string; // e.g. "30 Nov – 6 Des 2026"
  weekMonthYearLabel: string; // e.g. "Nov – Des 2026" or "Desember 2026"
}

export type AgendaLiveStatus = 'Berlangsung' | 'Mendatang' | 'Selesai';

export interface AgendaLiveStatusMeta {
  status: AgendaLiveStatus;
  label: string;
  badgeClass: string;
  dotClass: string;
}

const MONTH_NAME_MAP: Record<string, number> = {
  januari: 0,
  january: 0,
  jan: 0,
  februari: 1,
  february: 1,
  feb: 1,
  maret: 2,
  march: 2,
  mar: 2,
  april: 3,
  apr: 3,
  mei: 4,
  may: 4,
  juni: 5,
  june: 5,
  jun: 5,
  juli: 6,
  july: 6,
  jul: 6,
  agustus: 7,
  august: 7,
  agu: 7,
  agt: 7,
  aug: 7,
  september: 8,
  sep: 8,
  sept: 8,
  oktober: 9,
  october: 9,
  okt: 9,
  oct: 9,
  november: 10,
  nov: 10,
  desember: 11,
  december: 11,
  des: 11,
  dec: 11,
};

function toDateKeyUTC(year: number, monthIndex: number, day: number): string {
  const y = String(year);
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildWeekDaySlotFromUTC(utcDate: Date, todayDateKey: string): WeekDaySlot {
  const year = utcDate.getUTCFullYear();
  const monthIndex = utcDate.getUTCMonth();
  const dateNum = utcDate.getUTCDate();
  const dayIdx = utcDate.getUTCDay(); // 0=Sun..6=Sat
  const dayName = INDONESIAN_DAYS[dayIdx];
  const shortDay = dayName.slice(0, 3);
  const fullMonth = INDONESIAN_MONTHS[monthIndex];
  const shortMonth = fullMonth.slice(0, 3);
  const dateKey = toDateKeyUTC(year, monthIndex, dateNum);

  return {
    dateKey,
    shortDay,
    dayName,
    dateNum,
    monthIndex,
    year,
    shortMonth,
    fullMonth,
    displayDate: `${dateNum} ${fullMonth} ${year}`,
    shortLabel: `${dayName}, ${dateNum} ${shortMonth} ${year}`,
    isToday: dateKey === todayDateKey,
  };
}

export function getWeekDaysForDateWIB(customDate?: Date): CurrentWeekCalendarInfo {
  const nowWIB = getWIBNow(customDate);
  const [yStr, mStr, dStr] = nowWIB.dateKey.split('-');
  const year = parseInt(yStr, 10);
  const month = parseInt(mStr, 10) - 1;
  const day = parseInt(dStr, 10);

  const anchorUTC = new Date(Date.UTC(year, month, day));
  const jsDay = anchorUTC.getUTCDay(); // 0=Sun..6=Sat
  const diffFromMonday = jsDay === 0 ? -6 : 1 - jsDay;

  const mondayUTC = new Date(Date.UTC(year, month, day + diffFromMonday));
  const days: WeekDaySlot[] = [];

  for (let i = 0; i < 7; i++) {
    const slotDate = new Date(mondayUTC.getTime() + i * 86400000);
    days.push(buildWeekDaySlotFromUTC(slotDate, nowWIB.dateKey));
  }

  const first = days[0];
  const last = days[6];

  const weekRangeLabel =
    first.monthIndex === last.monthIndex && first.year === last.year
      ? `${first.dateNum}–${last.dateNum} ${last.shortMonth} ${last.year}`
      : first.year === last.year
      ? `${first.dateNum} ${first.shortMonth} – ${last.dateNum} ${last.shortMonth} ${last.year}`
      : `${first.dateNum} ${first.shortMonth} ${first.year} – ${last.dateNum} ${last.shortMonth} ${last.year}`;

  const weekMonthYearLabel =
    first.monthIndex === last.monthIndex && first.year === last.year
      ? `${first.fullMonth} ${first.year}`
      : first.year === last.year
      ? `${first.shortMonth} – ${last.shortMonth} ${last.year}`
      : `${first.shortMonth} ${first.year} – ${last.shortMonth} ${last.year}`;

  return {
    todayDateKey: nowWIB.dateKey,
    days,
    weekRangeLabel,
    weekMonthYearLabel,
  };
}

export function formatAgendaDateIndonesian(dateKey: string): string {
  const match = (dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateKey;
  const year = parseInt(match[1], 10);
  const monthIdx = parseInt(match[2], 10) - 1;
  const day = parseInt(match[3], 10);
  const monthName = INDONESIAN_MONTHS[monthIdx] || INDONESIAN_MONTHS[0];
  return `${day} ${monthName} ${year}`;
}

export function parseAgendaDateKey(
  dateStr?: string,
  fallbackDate?: Date
): string | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();

  // Direct ISO YYYY-MM-DD
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  // Indonesian/English text e.g. "Senin, 2 Desember 2026" or "9 Nov 2026" or "2 Des"
  const nowWIB = getWIBNow(fallbackDate);
  const fallbackYear = parseInt(nowWIB.dateKey.slice(0, 4), 10);
  const fallbackMonthIdx = parseInt(nowWIB.dateKey.slice(5, 7), 10) - 1;

  const cleaned = trimmed.replace(/^[A-Za-zÀ-ÿ]+,\s*/, '').trim();
  const textMatch = cleaned.match(/(\d{1,2})\s+([A-Za-z]+)(?:\s+(\d{4}))?/i);
  if (textMatch) {
    const dayNum = parseInt(textMatch[1], 10);
    const monthToken = textMatch[2].toLowerCase();
    const monthIdx =
      monthToken in MONTH_NAME_MAP ? MONTH_NAME_MAP[monthToken] : fallbackMonthIdx;
    const yearNum = textMatch[3] ? parseInt(textMatch[3], 10) : fallbackYear;
    if (!Number.isNaN(dayNum) && dayNum >= 1 && dayNum <= 31) {
      return toDateKeyUTC(yearNum, monthIdx, dayNum);
    }
  }

  // Day-only fallback (e.g. "12")
  const dayOnly = cleaned.match(/^(\d{1,2})$/);
  if (dayOnly) {
    const dayNum = parseInt(dayOnly[1], 10);
    if (dayNum >= 1 && dayNum <= 31) {
      return toDateKeyUTC(fallbackYear, fallbackMonthIdx, dayNum);
    }
  }

  return null;
}

export function parseAgendaTimeRangeMinutes(timeStr?: string): { start: number; end: number } {
  const cleaned = (timeStr || '').replace(/WIB/gi, '').trim();
  const matches = cleaned.match(/(\d{1,2})[.:](\d{2})/g);
  if (!matches || matches.length === 0) {
    return { start: 420, end: 480 };
  }
  const toMinutes = (token: string) => {
    const [h, m] = token.split(/[.:]/).map((n) => parseInt(n, 10));
    return (Number.isNaN(h) ? 7 : h) * 60 + (Number.isNaN(m) ? 0 : m);
  };
  const start = toMinutes(matches[0]);
  const end = matches.length > 1 ? toMinutes(matches[1]) : start + 60;
  return { start, end: end > start ? end : start + 45 };
}

export function getAgendaLiveStatus(
  agenda: Pick<AgendaItem, 'date' | 'dateKey' | 'time'>,
  customDate?: Date
): AgendaLiveStatusMeta {
  const nowWIB = getWIBNow(customDate);
  const itemDateKey = agenda.dateKey || parseAgendaDateKey(agenda.date, customDate);

  let status: AgendaLiveStatus = 'Mendatang';

  if (itemDateKey) {
    if (itemDateKey < nowWIB.dateKey) {
      status = 'Selesai';
    } else if (itemDateKey > nowWIB.dateKey) {
      status = 'Mendatang';
    } else {
      const { start, end } = parseAgendaTimeRangeMinutes(agenda.time);
      if (nowWIB.totalMinutes < start) {
        status = 'Mendatang';
      } else if (nowWIB.totalMinutes >= start && nowWIB.totalMinutes <= end) {
        status = 'Berlangsung';
      } else {
        status = 'Selesai';
      }
    }
  }

  if (status === 'Berlangsung') {
    return {
      status,
      label: 'Berlangsung',
      badgeClass:
        'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
      dotClass: 'bg-emerald-500 animate-pulse',
    };
  }

  if (status === 'Mendatang') {
    return {
      status,
      label: 'Mendatang',
      badgeClass:
        'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
      dotClass: 'bg-[#0284c7]',
    };
  }

  return {
    status,
    label: 'Selesai',
    badgeClass:
      'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    dotClass: 'bg-slate-400',
  };
}

/**
 * Maps static November 9..15 2026 seed agendas to the current active Monday..Sunday WIB week
 * so fresh/upgraded seed records immediately reflect the active calendar week.
 */
export function shiftSeedAgendasToCurrentWeek(
  seedList: AgendaItem[],
  customDate?: Date
): AgendaItem[] {
  const weekInfo = getWeekDaysForDateWIB(customDate);
  return (seedList || []).map((item) => {
    const rawKey = item.dateKey || parseAgendaDateKey(item.date, customDate);
    if (!rawKey) return item;

    const legacyMatch = rawKey.match(/^2026-11-(0[9]|1[0-5])$/);
    if (legacyMatch) {
      const legacyDay = parseInt(legacyMatch[1], 10);
      const offset = Math.max(0, Math.min(6, legacyDay - 9));
      const targetDay = weekInfo.days[offset];
      if (targetDay) {
        return {
          ...item,
          dateKey: targetDay.dateKey,
          date: targetDay.displayDate,
        };
      }
    }

    return {
      ...item,
      dateKey: rawKey,
      date: formatAgendaDateIndonesian(rawKey),
    };
  });
}
