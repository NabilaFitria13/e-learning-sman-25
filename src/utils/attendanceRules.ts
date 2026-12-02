import { AttendanceRecord, SchoolSystemConfig, UserCheckInStatus } from '../types';
import { INDONESIAN_DAYS, INDONESIAN_MONTHS } from './dateUtils';

export const DEFAULT_ATTENDANCE_START = '06.30';
export const DEFAULT_ATTENDANCE_DEADLINE = '07.15'; // Jam masuk 07.05 + toleransi 10 menit
export const DEFAULT_SCHOOL_END_TIME = '15.00';

export interface WIBClockSnapshot {
  hours: number;
  minutes: number;
  totalMinutes: number;
  timeStr: string;
  dateKey: string;
  dayName: string;
  shortDate: string;
  formattedDate: string;
}

export interface AttendanceWindowEvaluation {
  nowWIB: WIBClockSnapshot;
  startTimeLabel: string;
  deadlineTimeLabel: string;
  checkoutTimeLabel: string;
  startMinutes: number;
  deadlineMinutes: number;
  checkoutMinutes: number;
  isPastDeadline: boolean;
  isPastCheckout: boolean;
}

export function parseTimeToMinutes(timeStr?: string, fallbackMinutes = 435): number {
  if (!timeStr) return fallbackMinutes;
  const cleaned = timeStr.replace(/WIB/gi, '').trim();
  const match = cleaned.match(/(\d{1,2})[.:](\d{2})/);
  if (!match) return fallbackMinutes;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  if (Number.isNaN(h) || Number.isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    return fallbackMinutes;
  }
  return h * 60 + m;
}

export function normalizeTimeLabel(timeStr: string | undefined, fallback: string): string {
  const mins = parseTimeToMinutes(timeStr, parseTimeToMinutes(fallback, 435));
  const h = Math.floor(mins / 60)
    .toString()
    .padStart(2, '0');
  const m = (mins % 60).toString().padStart(2, '0');
  return `${h}.${m}`;
}

export function getWIBNow(customDate?: Date): WIBClockSnapshot {
  const now = customDate || new Date();

  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
      hour12: false,
    }).formatToParts(now);

    const getPart = (type: string) => parts.find((p) => p.type === type)?.value || '';
    const year = parseInt(getPart('year'), 10);
    const month = parseInt(getPart('month'), 10);
    const day = parseInt(getPart('day'), 10);
    let hours = parseInt(getPart('hour'), 10);
    if (hours === 24) hours = 0;
    const minutes = parseInt(getPart('minute'), 10);
    const weekdayShort = getPart('weekday').toLowerCase();

    const weekdayMap: Record<string, string> = {
      sun: 'Minggu',
      mon: 'Senin',
      tue: 'Selasa',
      wed: 'Rabu',
      thu: 'Kamis',
      fri: 'Jumat',
      sat: 'Sabtu',
    };

    const dayName =
      weekdayMap[weekdayShort.slice(0, 3)] ||
      INDONESIAN_DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
    const monthFull = INDONESIAN_MONTHS[Math.max(0, Math.min(11, month - 1))];
    const monthShort = monthFull.slice(0, 3);
    const hh = hours.toString().padStart(2, '0');
    const mm = minutes.toString().padStart(2, '0');
    const dd = day.toString().padStart(2, '0');
    const mo = month.toString().padStart(2, '0');

    return {
      hours,
      minutes,
      totalMinutes: hours * 60 + minutes,
      timeStr: `${hh}.${mm} WIB`,
      dateKey: `${year}-${mo}-${dd}`,
      dayName,
      shortDate: `${day} ${monthShort} ${year}`,
      formattedDate: `${dayName}, ${day} ${monthFull} ${year}`,
    };
  } catch {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const day = now.getDate();
    const monthIdx = now.getMonth();
    const year = now.getFullYear();
    const dayName = INDONESIAN_DAYS[now.getDay()];
    const monthFull = INDONESIAN_MONTHS[monthIdx];
    const hh = hours.toString().padStart(2, '0');
    const mm = minutes.toString().padStart(2, '0');

    return {
      hours,
      minutes,
      totalMinutes: hours * 60 + minutes,
      timeStr: `${hh}.${mm} WIB`,
      dateKey: `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      dayName,
      shortDate: `${day} ${monthFull.slice(0, 3)} ${year}`,
      formattedDate: `${dayName}, ${day} ${monthFull} ${year}`,
    };
  }
}

export function evaluateAttendanceWindow(
  systemConfig?: SchoolSystemConfig,
  customDate?: Date
): AttendanceWindowEvaluation {
  const nowWIB = getWIBNow(customDate);
  const startTimeLabel = normalizeTimeLabel(
    systemConfig?.attendanceStartTime,
    DEFAULT_ATTENDANCE_START
  );
  const deadlineTimeLabel = normalizeTimeLabel(
    systemConfig?.attendanceLateThreshold,
    DEFAULT_ATTENDANCE_DEADLINE
  );
  const checkoutTimeLabel = normalizeTimeLabel(
    systemConfig?.attendanceEndTime,
    DEFAULT_SCHOOL_END_TIME
  );

  const startMinutes = parseTimeToMinutes(startTimeLabel, 390);
  const deadlineMinutes = parseTimeToMinutes(deadlineTimeLabel, 435);
  const checkoutMinutes = parseTimeToMinutes(checkoutTimeLabel, 900);

  return {
    nowWIB,
    startTimeLabel,
    deadlineTimeLabel,
    checkoutTimeLabel,
    startMinutes,
    deadlineMinutes,
    checkoutMinutes,
    isPastDeadline: nowWIB.totalMinutes > deadlineMinutes,
    isPastCheckout: nowWIB.totalMinutes >= checkoutMinutes,
  };
}

export function resolveRecordCheckOutTime(
  record: AttendanceRecord,
  systemConfig?: SchoolSystemConfig,
  customDate?: Date
): string {
  if (record.status !== 'Hadir') {
    return '-';
  }

  const evalWin = evaluateAttendanceWindow(systemConfig, customDate);
  const officialCheckout = `${evalWin.checkoutTimeLabel} WIB`;

  const raw = (record.checkOutTime || '').trim();
  const isPendingPlaceholder =
    !raw ||
    raw === '-' ||
    raw.toLowerCase().includes('menunggu') ||
    raw.includes('(Est)');

  // Historical non-today record without pending placeholder keeps its recorded checkout time
  const isTodayRecord =
    (record.dateKey && record.dateKey === evalWin.nowWIB.dateKey) ||
    record.date.includes('Hari Ini');

  if (!isTodayRecord) {
    if (!isPendingPlaceholder) return raw;
    // Past school day that was still pending automatically receives official checkout time
    return officialCheckout;
  }

  // Today's record: auto-fill once school dismissal time has passed, otherwise wait
  if (evalWin.isPastCheckout) {
    return !isPendingPlaceholder ? raw : officialCheckout;
  }

  return 'Menunggu Jam Pulang';
}

export function resolveCheckInCheckOutSummary(
  checkInStatus: UserCheckInStatus,
  systemConfig?: SchoolSystemConfig,
  customDate?: Date
): string {
  if (!checkInStatus.checkedIn) return '-';
  if (checkInStatus.status !== 'Hadir') return '-';
  const evalWin = evaluateAttendanceWindow(systemConfig, customDate);
  if (evalWin.isPastCheckout) {
    return `${evalWin.checkoutTimeLabel} WIB`;
  }
  return `Menunggu Jam Pulang (${evalWin.checkoutTimeLabel} WIB)`;
}
