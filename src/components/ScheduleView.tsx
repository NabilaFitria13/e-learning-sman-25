import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Columns,
  List,
  MapPin,
  Printer,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import { ScheduleItem, UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import { extractGradeLevel, extractMajorLabel, isActiveKbmRoom } from '../utils/directoryUtils';

type Weekday = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';
type RombelClass = string;
type CategoryFilter = 'Semua' | 'Peminatan' | 'Wajib' | 'BK & P5' | 'Istirahat';

const WEEKDAYS: Weekday[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

const STORAGE_CLASS_PREFIX = 'sman25_active_schedule_class_v1_';

const parseStartMinutes = (timeStr: string): number => {
  const match = timeStr.match(/(\d{1,2})[.:](\d{2})/);
  if (!match) return 0;
  return Number(match[1]) * 60 + Number(match[2]);
};

const getDefaultClassForUser = (user: UserProfile): RombelClass => {
  const raw = (user.className || '').toUpperCase();
  const match = raw.match(/\b(XII|XI|X)\s+(MIPA|IPS)\s+(\d+)\b/);
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]}`;
  }
  if (raw.includes('MIPA 2')) return 'XI MIPA 2';
  return 'XI MIPA 1';
};

const loadPersistedClassForUser = (user: UserProfile, allowed: RombelClass[]): RombelClass => {
  if (allowed.length === 1) return allowed[0];
  try {
    const saved = window.localStorage.getItem(`${STORAGE_CLASS_PREFIX}${user.id}`);
    if (saved && allowed.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  const fallback = getDefaultClassForUser(user);
  return allowed.includes(fallback) ? fallback : allowed[0];
};

const getCategoryBadgeStyle = (item: ScheduleItem): { label: string; className: string } => {
  if (item.isBreak || item.category === 'Pembiasaan & Istirahat') {
    return {
      label: item.isBreak ? 'Istirahat' : 'Pembiasaan',
      className: 'bg-slate-100 text-slate-600 border-slate-200',
    };
  }
  if (item.category === 'Bimbingan Konseling (BK)' || item.subject.toLowerCase().includes('bimbingan konseling')) {
    return {
      label: 'Bimbingan Konseling',
      className: 'bg-teal-50 text-teal-700 border-teal-200',
    };
  }
  if (item.category === 'Projek Penguatan P5' || item.category === 'Pengembangan & P5' || item.subject.toLowerCase().includes('p5')) {
    return {
      label: 'Projek P5',
      className: 'bg-amber-50 text-amber-800 border-amber-200',
    };
  }
  if (item.category === 'Peminatan MIPA' || item.category === 'Peminatan IPS') {
    return {
      label: item.category,
      className: 'bg-sky-50 text-[#0284c7] border-sky-200',
    };
  }
  return {
    label: 'Mapel Wajib',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
};

const matchesCategoryFilter = (item: ScheduleItem, filter: CategoryFilter): boolean => {
  if (filter === 'Semua') return true;
  const isBreakOrHabit = Boolean(item.isBreak) || item.category === 'Pembiasaan & Istirahat';
  const isBkOrP5 =
    item.category === 'Bimbingan Konseling (BK)' ||
    item.category === 'Projek Penguatan P5' ||
    item.category === 'Pengembangan & P5' ||
    item.subject.toLowerCase().includes('bimbingan konseling') ||
    item.subject.toLowerCase().includes('p5');

  if (filter === 'Istirahat') return isBreakOrHabit;
  if (filter === 'BK & P5') return isBkOrP5;
  if (filter === 'Peminatan') return item.category === 'Peminatan MIPA' || item.category === 'Peminatan IPS';
  if (filter === 'Wajib') return item.category === 'Mata Pelajaran Wajib';
  return true;
};

interface ScheduleViewProps {
  currentUser: UserProfile;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ currentUser }) => {
  const { state, getScheduleForClass, getTeacherScope } = useLMS();

  const allowedClasses = useMemo<RombelClass[]>(() => {
    if (currentUser.role === 'admin') {
      const gradeOrder = { X: 1, XI: 2, XII: 3 };
      const activeRooms = (state.classRooms || []).filter((r) =>
        isActiveKbmRoom(r, state.schedulesByClass)
      );
      if (activeRooms.length > 0) {
        return [...activeRooms]
          .sort((a, b) => {
            const gDiff =
              gradeOrder[extractGradeLevel(a.name || a.gradeLevel)] -
              gradeOrder[extractGradeLevel(b.name || b.gradeLevel)];
            if (gDiff !== 0) return gDiff;
            const mA = extractMajorLabel(a.name, a.major) === 'MIPA' ? 0 : 1;
            const mB = extractMajorLabel(b.name, b.major) === 'MIPA' ? 0 : 1;
            if (mA !== mB) return mA - mB;
            return a.name.localeCompare(b.name);
          })
          .map((r) => r.name);
      }
      return ['XI MIPA 1', 'XI MIPA 2'];
    }
    if (currentUser.role === 'guru') {
      const scope = getTeacherScope(currentUser);
      const activeNames = new Set(
        (state.classRooms || [])
          .filter((r) => isActiveKbmRoom(r, state.schedulesByClass))
          .map((r) => r.name)
      );
      const valid =
        activeNames.size > 0
          ? scope.classes.filter((c) => activeNames.has(c))
          : scope.classes;
      return valid.length > 0 ? valid : scope.classes.length > 0 ? scope.classes : ['XI MIPA 1', 'XI MIPA 2'];
    }
    // Students strictly view their own active MIPA rombel
    return [getDefaultClassForUser(currentUser)];
  }, [currentUser, getTeacherScope, state.classRooms, state.schedulesByClass]);

  const [selectedClass, setSelectedClass] = useState<RombelClass>(() =>
    loadPersistedClassForUser(currentUser, allowedClasses)
  );
  const [selectedDay, setSelectedDay] = useState<Weekday>('Senin');
  const [viewMode, setViewMode] = useState<'harian' | 'mingguan'>('harian');
  const [filterCategory, setFilterCategory] = useState<CategoryFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Keep persisted rombel synchronized when user profile changes
  useEffect(() => {
    setSelectedClass(loadPersistedClassForUser(currentUser, allowedClasses));
  }, [currentUser, allowedClasses]);

  const handleSelectClass = (nextClass: RombelClass) => {
    setSelectedClass(nextClass);
    try {
      window.localStorage.setItem(`${STORAGE_CLASS_PREFIX}${currentUser.id}`, nextClass);
    } catch {
      // Ignore storage write errors
    }
  };

  // Strictly filtered schedule for the active class/rombel and Senin–Jumat only (synced from Admin)
  const classSchedule = useMemo(
    () =>
      getScheduleForClass(selectedClass).filter(
        (item) => WEEKDAYS.includes(item.day as Weekday) && item.className === selectedClass
      ),
    [getScheduleForClass, selectedClass]
  );

  const filteredByCriteria = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return classSchedule.filter((item) => {
      if (!matchesCategoryFilter(item, filterCategory)) return false;
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.teacher.toLowerCase().includes(q) ||
        item.room.toLowerCase().includes(q) ||
        (item.periodRange || '').toLowerCase().includes(q)
      );
    });
  }, [classSchedule, filterCategory, searchQuery]);

  const daySchedulesMap = useMemo(() => {
    const map: Record<Weekday, ScheduleItem[]> = {
      Senin: [],
      Selasa: [],
      Rabu: [],
      Kamis: [],
      Jumat: [],
    };
    for (const day of WEEKDAYS) {
      map[day] = filteredByCriteria
        .filter((item) => item.day === day)
        .sort((a, b) => parseStartMinutes(a.time) - parseStartMinutes(b.time));
    }
    return map;
  }, [filteredByCriteria]);

  const activeDaySlots = daySchedulesMap[selectedDay];

  const activeDayStats = useMemo(() => {
    const rawDaySlots = classSchedule
      .filter((item) => item.day === selectedDay)
      .sort((a, b) => parseStartMinutes(a.time) - parseStartMinutes(b.time));
    const lessonSlots = rawDaySlots.filter(
      (item) => !item.isBreak && item.category !== 'Pembiasaan & Istirahat'
    );
    const totalJp = rawDaySlots.reduce((acc, item) => acc + (item.jp || 0), 0);
    const firstTime = rawDaySlots[0]?.time.split('-')[0]?.trim() || '06.45';
    const lastTime = rawDaySlots[rawDaySlots.length - 1]?.time.split('-')[1]?.trim() || '15.05';
    return {
      lessonCount: lessonSlots.length,
      totalJp,
      timeSpan: `${firstTime} – ${lastTime} WIB`,
    };
  }, [classSchedule, selectedDay]);

  const currentDayIdx = WEEKDAYS.indexOf(selectedDay);
  const handlePrevDay = () => {
    setSelectedDay(WEEKDAYS[(currentDayIdx - 1 + WEEKDAYS.length) % WEEKDAYS.length]);
  };
  const handleNextDay = () => {
    setSelectedDay(WEEKDAYS[(currentDayIdx + 1) % WEEKDAYS.length]);
  };

  return (
    <div className="p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-5">
      {/* Header & Rombel Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#0284c7] font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              Jadwal Pelajaran Resmi · Senin – Jumat
            </span>
            <span className="text-slate-300">·</span>
            <span>{currentUser.semester}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Jadwal Kelas {selectedClass}
            </h2>

            {/* Active Class / Rombel Selector (Multi-class for Guru/Admin, Strict Badge for Siswa) */}
            {allowedClasses.length > 1 ? (
              <div
                className="inline-flex items-center p-1 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold"
                role="group"
                aria-label="Pilih Kelas Rombel"
              >
                {allowedClasses.map((rombel) => {
                  const active = selectedClass === rombel;
                  return (
                    <button
                      key={rombel}
                      type="button"
                      onClick={() => handleSelectClass(rombel)}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0284c7] text-white shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                      }`}
                    >
                      {rombel}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="px-2.5 py-1 bg-sky-50 border border-sky-200 text-[#0284c7] rounded-lg text-xs font-bold">
                Rombel Aktif: {selectedClass}
              </span>
            )}
          </div>

          <p className="text-xs text-slate-500">
            Menampilkan khusus jadwal rombel <strong className="text-slate-700">{selectedClass}</strong> hari Senin sampai Jumat.
          </p>
        </div>

        {/* View Mode Switch & Print */}
        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto print:hidden">
          <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('harian')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'harian'
                  ? 'bg-white text-[#0284c7] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Per Hari</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mingguan')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'mingguan'
                  ? 'bg-white text-[#0284c7] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Mingguan (Senin–Jumat)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Cetak Jadwal Pelajaran"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Cetak</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold overflow-x-auto w-full md:w-fit">
          {(
            [
              { id: 'Semua', label: 'Semua Sesi' },
              {
                id: 'Peminatan',
                label:
                  extractMajorLabel(selectedClass, currentUser.major) === 'IPS'
                    ? 'Peminatan IPS'
                    : 'Peminatan MIPA',
              },
              { id: 'Wajib', label: 'Mapel Wajib' },
              { id: 'BK & P5', label: 'BK & P5' },
              { id: 'Istirahat', label: 'Istirahat & Pembiasaan' },
            ] as { id: CategoryFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterCategory(tab.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                filterCategory === tab.id
                  ? 'bg-white text-[#0284c7] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari mapel, guru, atau ruang..."
            className="w-full pl-8 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Hapus pencarian"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ===================== VIEW 1: PER HARI (SENIN – JUMAT) ===================== */}
      {viewMode === 'harian' && (
        <div className="space-y-4">
          {/* Day Tabs & Summary */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevDay}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title="Hari Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="px-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  Hari {selectedDay} · {selectedClass}
                </h3>
                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                  {activeDayStats.lessonCount} sesi pelajaran · {activeDayStats.totalJp} JP · {activeDayStats.timeSpan}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextDay}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title="Hari Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Senin – Jumat Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold overflow-x-auto">
              {WEEKDAYS.map((day) => {
                const count = classSchedule.filter(
                  (item) => item.day === day && !item.isBreak && item.category !== 'Pembiasaan & Istirahat'
                ).length;
                const active = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0284c7] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                    }`}
                  >
                    <span>{day}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        active ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Schedule Table / Card List */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
            {activeDaySlots.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Tidak ada jadwal kelas <strong className="text-slate-700">{selectedClass}</strong> pada hari {selectedDay} untuk filter yang dipilih.
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="py-3 px-4 w-36">Jam Ke-</th>
                        <th className="py-3 px-4 w-40">Waktu (WIB)</th>
                        <th className="py-3 px-4">Mata Pelajaran / Kegiatan</th>
                        <th className="py-3 px-4">Guru Pengampu</th>
                        <th className="py-3 px-4 w-52">Ruang / Lokasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {activeDaySlots.map((item) => {
                        const badge = getCategoryBadgeStyle(item);
                        const isBreakRow = Boolean(item.isBreak);
                        return (
                          <tr
                            key={item.id}
                            className={
                              isBreakRow
                                ? 'bg-slate-50/70 text-slate-600'
                                : 'hover:bg-sky-50/30 transition-colors'
                            }
                          >
                            <td className="py-3.5 px-4 align-top">
                              <span className="inline-block text-xs font-semibold text-slate-700 tabular-nums">
                                {item.periodRange || (item.jp ? `${item.jp} JP` : '—')}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                                {isBreakRow ? (
                                  <Coffee className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                ) : (
                                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                )}
                                <span>{item.time}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`font-semibold ${
                                    isBreakRow ? 'text-slate-600 text-xs' : 'text-slate-900'
                                  }`}
                                >
                                  {item.subject}
                                </span>
                                <span
                                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${badge.className}`}
                                >
                                  {badge.label}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs text-slate-600">
                              <div className="flex items-center gap-1.5">
                                <UserCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{item.teacher}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs text-slate-600">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{item.room}</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card List */}
                <div className="md:hidden divide-y divide-slate-100">
                  {activeDaySlots.map((item) => {
                    const badge = getCategoryBadgeStyle(item);
                    const isBreakRow = Boolean(item.isBreak);
                    return (
                      <div
                        key={item.id}
                        className={`p-3.5 space-y-2 ${isBreakRow ? 'bg-slate-50/70' : 'bg-white'}`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-700 tabular-nums">
                            {item.periodRange || (item.jp ? `${item.jp} JP` : 'Sesi')} · {item.time} WIB
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <div
                          className={`text-sm font-semibold ${
                            isBreakRow ? 'text-slate-600' : 'text-slate-900'
                          }`}
                        >
                          {item.subject}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                            {item.teacher}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {item.room}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ===================== VIEW 2: MINGGUAN (SENIN – JUMAT) ===================== */}
      {viewMode === 'mingguan' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
          {WEEKDAYS.map((day) => {
            const slots = daySchedulesMap[day];
            const lessonCount = slots.filter(
              (s) => !s.isBreak && s.category !== 'Pembiasaan & Istirahat'
            ).length;
            return (
              <div
                key={day}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col overflow-hidden"
              >
                <div className="px-3.5 py-3 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{day}</h3>
                    <span className="text-[11px] text-slate-500">{selectedClass}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#0284c7] tabular-nums">
                    {lessonCount} Mapel
                  </span>
                </div>

                <div className="divide-y divide-slate-100 flex-1">
                  {slots.length === 0 ? (
                    <div className="p-4 text-xs text-slate-400 text-center">
                      Tidak ada sesi sesuai filter.
                    </div>
                  ) : (
                    slots.map((item) => {
                      const badge = getCategoryBadgeStyle(item);
                      const isBreakRow = Boolean(item.isBreak);
                      return (
                        <div
                          key={item.id}
                          className={`p-3 space-y-1.5 ${
                            isBreakRow ? 'bg-slate-50/70' : 'bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5 text-[11px] text-slate-500 tabular-nums">
                            <span className="font-semibold text-slate-700">
                              {item.periodRange || (item.jp ? `${item.jp} JP` : 'Sesi')}
                            </span>
                            <span>{item.time}</span>
                          </div>

                          <div
                            className={`text-xs font-bold leading-snug ${
                              isBreakRow ? 'text-slate-600 font-medium' : 'text-slate-900'
                            }`}
                          >
                            {item.subject}
                          </div>

                          {!isBreakRow && (
                            <div className="space-y-0.5 text-[11px] text-slate-500">
                              <div className="truncate" title={item.teacher}>
                                {item.teacher}
                              </div>
                              <div className="flex items-center justify-between gap-2 pt-0.5">
                                <span className="text-slate-600 font-medium truncate">
                                  {item.room}
                                </span>
                                <span
                                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${badge.className}`}
                                >
                                  {badge.label}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
