import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  FlaskConical,
  CheckCircle2,
  Search,
  Sparkles,
  Calendar,
  Layers,
  Check,
  Clock,
  MapPin,
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  Compass,
  Link2,
  X,
} from 'lucide-react';
import { SubjectCourse, UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import {
  buildWeeklyScheduleChainMap,
  parseScheduleStartMinutes,
} from '../services/lmsPersistence';
import {
  getAcademicAndCompanionCourseSummary,
  isCompanionCourse,
  isPeminatanIpsCourse,
  isPeminatanMipaCourse,
} from '../utils/courseSummaryUtils';
import { getStudentAcademicContext } from '../utils/directoryUtils';

interface CoursesViewProps {
  currentUser: UserProfile;
  onOpenSimulation: (simType: 'titrasi_kimia' | 'fisika_newton') => void;
  onOpenModulAjar: (subject: string, chapterId?: string) => void;
  onNavigateTab?: (tab: string) => void;
  initialCourseId?: string | null;
  initialChapterId?: string | null;
  onClearInitialCourse?: () => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  currentUser,
  onOpenSimulation,
  onOpenModulAjar,
  onNavigateTab,
  initialCourseId,
  initialChapterId,
  onClearInitialCourse,
}) => {
  const {
    getCoursesForUser,
    getMeetingReportsForUser,
    getScheduleForClass,
    toggleChapterCompleted,
    getChapterReadingStatus,
  } = useLMS();

  const courses = useMemo(() => {
    return getCoursesForUser(currentUser);
  }, [getCoursesForUser, currentUser]);

  // Category & Schedule Day selection
  const [filterCategory, setFilterCategory] = useState<string>(`Semua Sesuai Jadwal (${courses.length})`);
  const [selectedDayFilter, setSelectedDayFilter] = useState<string>('Semua Hari');
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterListCourseId, setChapterListCourseId] = useState<string | null>(null);

  const chapterListCourse = useMemo(
    () => courses.find((c) => c.id === chapterListCourseId) || null,
    [courses, chapterListCourseId]
  );

  const allUserMeetingReports = useMemo(
    () => getMeetingReportsForUser(currentUser),
    [currentUser, getMeetingReportsForUser]
  );

  const studentCtx = useMemo(() => getStudentAcademicContext(currentUser), [currentUser]);
  const isIpsStudent = studentCtx.major === 'IPS';

  // Retrieve persisted schedule for the student's active rombel (synced with Admin edits)
  const userSchedule = useMemo(() => {
    return getScheduleForClass(studentCtx.rombel);
  }, [studentCtx.rombel, getScheduleForClass]);

  // Chronological weekly mapping: maps each subject slot (Senin -> Sabtu, sorted by time)
  // to sequential pertemuanKe (1, 2, 3...) and chapters[pertemuanKe - 1].
  const weeklySlotChainMap = useMemo(
    () =>
      buildWeeklyScheduleChainMap(
        userSchedule,
        courses,
        allUserMeetingReports,
        selectedWeek
      ),
    [userSchedule, courses, allUserMeetingReports, selectedWeek]
  );

  // Respond to initial course and chapter request from schedule/dashboard/assignments/cbt navigation
  useEffect(() => {
    if (initialCourseId) {
      const match = courses.find((c) => {
        if (c.id === initialCourseId) return true;
        const cn = c.name.toLowerCase();
        const target = initialCourseId.toLowerCase();
        return cn === target || cn.includes(target) || target.includes(cn);
      });
      if (match) {
        if (match.id === 'course_bk' || match.name.includes('Bimbingan Konseling') || match.name.includes('BK')) {
          if (onNavigateTab) onNavigateTab('konseling');
          if (onClearInitialCourse) onClearInitialCourse();
          return;
        }
        if (match.id === 'course_p5' || match.name.includes('P5') || match.name.includes('Pelajar Pancasila')) {
          if (onNavigateTab) onNavigateTab('rapor');
          if (onClearInitialCourse) onClearInitialCourse();
          return;
        }
        const targetChapterId =
          initialChapterId && match.chapters.some((c) => c.id === initialChapterId)
            ? initialChapterId
            : (match.chapters.find((c) => !c.completed) || match.chapters[0])?.id;
        onOpenModulAjar(match.name, targetChapterId);
        onClearInitialCourse?.();
      }
    }
  }, [initialCourseId, initialChapterId, courses, onNavigateTab, onClearInitialCourse, onOpenModulAjar]);

  // Helper to match timetable slot with corresponding Course
  const findMatchingCourse = (slotSubject: string): SubjectCourse | undefined => {
    const s = slotSubject.toLowerCase();
    return courses.find((c) => {
      const cn = c.name.toLowerCase();
      if (cn.includes(s) || s.includes(cn)) return true;
      if (s.includes('kimia') && cn.includes('kimia')) return true;
      if (s.includes('fisika') && cn.includes('fisika')) return true;
      if (s.includes('biologi') && cn.includes('biologi')) return true;
      if (s.includes('matematika tingkat lanjut') && (cn.includes('peminatan') || cn.includes('kalkulus'))) return true;
      if (s.includes('matematika wajib') && cn.includes('matematika wajib')) return true;
      if (s.includes('bahasa indonesia') && cn.includes('bahasa indonesia')) return true;
      if (s.includes('bahasa inggris') && cn.includes('bahasa inggris')) return true;
      if (s.includes('agama') && cn.includes('agama')) return true;
      if (s.includes('sejarah') && cn.includes('sejarah')) return true;
      if (s.includes('seni') && cn.includes('seni')) return true;
      if (s.includes('pjok') && cn.includes('pjok')) return true;
      if (s.includes('pancasila') && cn.includes('pancasila')) return true;
      if (s.includes('informatika') && cn.includes('informatika')) return true;
      if (s.includes('sosiologi') && cn.includes('sosiologi')) return true;
      if (s.includes('ekonomi') && cn.includes('ekonomi')) return true;
      if (s.includes('geografi') && cn.includes('geografi')) return true;
      if (s.includes('antropologi') && cn.includes('antropologi')) return true;
      if (s.includes('akuntansi') && cn.includes('akuntansi')) return true;
      if (s.includes('riset') && cn.includes('riset')) return true;
      if (s.includes('bk') && cn.includes('bk')) return true;
      if (s.includes('p5') && cn.includes('p5')) return true;
      return false;
    });
  };

  // Helper to extract specific timetable slots for any course
  const getCourseScheduleSlots = (courseName: string) => {
    const c = courseName.toLowerCase();
    return userSchedule.filter((slot) => {
      if (slot.isBreak || slot.subject.includes('Upacara') || slot.subject.includes('Pembiasaan')) return false;
      const s = slot.subject.toLowerCase();
      if (c.includes(s) || s.includes(c)) return true;
      if (s.includes('kimia') && c.includes('kimia')) return true;
      if (s.includes('fisika') && c.includes('fisika')) return true;
      if (s.includes('biologi') && c.includes('biologi')) return true;
      if (s.includes('matematika tingkat lanjut') && (c.includes('peminatan') || c.includes('polinomial') || c.includes('kalkulus'))) return true;
      if (s.includes('matematika wajib') && c.includes('matematika wajib')) return true;
      if (s.includes('bahasa indonesia') && c.includes('bahasa indonesia')) return true;
      if (s.includes('bahasa inggris') && c.includes('bahasa inggris')) return true;
      if (s.includes('agama') && (c.includes('agama') || c.includes('muamalah'))) return true;
      if (s.includes('sejarah') && c.includes('sejarah')) return true;
      if (s.includes('seni') && c.includes('seni')) return true;
      if (s.includes('pjok') && c.includes('pjok')) return true;
      if (s.includes('pancasila') && c.includes('pancasila')) return true;
      if (s.includes('informatika') && c.includes('informatika')) return true;
      if (s.includes('sosiologi') && c.includes('sosiologi')) return true;
      if (s.includes('ekonomi') && c.includes('ekonomi')) return true;
      if (s.includes('geografi') && c.includes('geografi')) return true;
      if (s.includes('antropologi') && c.includes('antropologi')) return true;
      if (s.includes('akuntansi') && c.includes('akuntansi')) return true;
      if (s.includes('riset') && c.includes('riset')) return true;
      if (s.includes('bk') && c.includes('bk')) return true;
      if (s.includes('p5') && c.includes('p5')) return true;
      return false;
    });
  };

  // Helper to check if course is part of the student's schedule
  const isCourseInSchedule = (course: SubjectCourse) => {
    return getCourseScheduleSlots(course.name).length > 0;
  };

  // Helper to check if course matches selected day
  const courseMatchesDay = (course: SubjectCourse, day: string) => {
    if (day === 'Semua Hari') return true;
    const slots = getCourseScheduleSlots(course.name);
    return slots.some((s) => s.day === day);
  };

  // Reset category when user, class, major, or course count changes
  useEffect(() => {
    setFilterCategory(`Semua Sesuai Jadwal (${courses.length})`);
    setSelectedDayFilter('Semua Hari');
  }, [currentUser.id, currentUser.role, currentUser.className, currentUser.major, courses.length]);

  const handleCloseModal = () => {
    setChapterListCourseId(null);
    onClearInitialCourse?.();
  };

  const courseSummary = useMemo(
    () =>
      getAcademicAndCompanionCourseSummary(courses, {
        includeIps: isIpsStudent,
      }),
    [courses, isIpsStudent]
  );
  const peminatanCount = courseSummary.peminatanCount;
  const wajibCount = courseSummary.umumCount;
  const pengembanganCount = courseSummary.companionCount;
  const academicCount = courseSummary.academicCount;
  const totalCount = courseSummary.totalDisplayedCount;

  // Filter Categories Tailored to Curriculum & Student Schedule
  const categories = [
    `Semua Sesuai Jadwal (${totalCount})`,
    `${academicCount} Mata Pelajaran Akademik`,
    `Peminatan ${studentCtx.major} (${peminatanCount})`,
    `Mata Pelajaran Wajib (${wajibCount})`,
    `Modul Pendamping: ${courseSummary.companionLabel} (${pengembanganCount})`
  ];

  const isCoursePeminatan = (course: SubjectCourse) =>
    isIpsStudent ? isPeminatanIpsCourse(course) : isPeminatanMipaCourse(course);

  // Filter Courses based on active category, day filter, & search query
  const filteredCourses = courses.filter((course) => {
    // Search query matching
    const matchesQuery = 
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.teacher.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesQuery) return false;

    // Day filter matching
    if (selectedDayFilter !== 'Semua Hari') {
      if (!courseMatchesDay(course, selectedDayFilter)) {
        return false;
      }
    }

    // Category matching
    if (filterCategory.startsWith('Semua Sesuai Jadwal') || filterCategory === 'Semua Pelajaran') {
      return true;
    }
    if (filterCategory.includes('Mata Pelajaran Akademik')) {
      return !isCompanionCourse(course);
    }
    if (filterCategory.startsWith('Peminatan')) {
      return isCoursePeminatan(course);
    }
    if (filterCategory.startsWith('Mata Pelajaran Wajib') || filterCategory.startsWith('Wajib')) {
      return !isCompanionCourse(course) && !isCoursePeminatan(course);
    }
    if (filterCategory.includes('Pendamping') || filterCategory.includes('Pengembangan')) {
      return isCompanionCourse(course);
    }

    return true;
  });

  // Specific timetable slots for active selected day, sorted chronologically by start time
  const dayScheduleSlots = userSchedule
    .filter((slot) => {
      if (selectedDayFilter === 'Semua Hari') return false;
      return (
        slot.day === selectedDayFilter &&
        !slot.isBreak &&
        !slot.subject.includes('Upacara') &&
        !slot.subject.includes('Pembiasaan') &&
        !slot.subject.includes('Refleksi')
      );
    })
    .sort((a, b) => parseScheduleStartMinutes(a.time) - parseScheduleStartMinutes(b.time));

  const hasSaturdayInSchedule = userSchedule.some((s) => s.day === 'Sabtu');
  const daysOfWeek = hasSaturdayInSchedule
    ? ['Semua Hari', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
    : ['Semua Hari', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  return (
    <div className="p-3 sm:p-4 md:p-5 max-w-7xl mx-auto space-y-3.5">
      {/* Compact Single-Area Header: Title, Schedule Sync Indicator, Search & Roster Jadwal */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs px-4 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              Kelas &amp; Materi Pembelajaran {studentCtx.major} ({totalCount} Mata Pelajaran)
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>
                {peminatanCount} Peminatan + {wajibCount} Umum + {pengembanganCount} {courseSummary.companionLabel}
              </span>
            </span>
          </div>
          <p className="text-xs text-slate-500 truncate">
            Kurikulum Merdeka {studentCtx.phaseLabel} · {currentUser.school} · Kelas {studentCtx.rombel} · Terhubung langsung dengan jam tatap muka
          </p>
        </div>

        {/* Search Input & Quick Roster Jadwal Button */}
        <div className="flex items-center gap-2 w-full lg:w-auto shrink-0">
          <div className="relative flex-1 lg:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari mapel, materi, guru..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-7 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Hapus pencarian"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab('jadwal')}
              className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-[#0284c7] border border-sky-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Buka Roster Jadwal Pelajaran Lengkap"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Roster Jadwal</span>
            </button>
          )}
        </div>
      </div>

      {/* Unified Filter Toolbar: Day (Senin-Jumat), Week (1-3), Category & Compact Module Count */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3 space-y-2.5">
        {/* Row 1: Day Filter & Week Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mr-1 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#0284c7]" />
              <span>Hari:</span>
            </span>
            {daysOfWeek.map((day) => {
              const isSelected = selectedDayFilter === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDayFilter(day)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0284c7] text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0">
            <span className="text-[11px] text-slate-500 hidden xl:inline">
              {selectedDayFilter === 'Semua Hari'
                ? `Seluruh hari · Minggu ${selectedWeek}`
                : `Pertemuan ${selectedDayFilter} · Minggu ${selectedWeek}`}
            </span>
            <div className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200/80 rounded-lg text-[11px] font-semibold shrink-0">
              {[1, 2, 3].map((wk) => (
                <button
                  key={wk}
                  type="button"
                  onClick={() => setSelectedWeek(wk)}
                  className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedWeek === wk
                      ? 'bg-white text-[#0284c7] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Minggu {wk}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Wrapped Category Filters + Compact Module Count Badge */}
        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = filterCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-sky-50 text-[#0284c7] border-sky-200'
                      : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {cat.includes('Semua') && <Calendar className="w-3 h-3 text-amber-500 shrink-0" />}
                  {cat.includes('Mata Pelajaran Akademik') && <GraduationCap className="w-3 h-3 text-indigo-600 shrink-0" />}
                  {cat.includes('Peminatan') && <Layers className="w-3 h-3 text-[#0284c7] shrink-0" />}
                  {cat.includes('Wajib') && <BookOpen className="w-3 h-3 text-emerald-600 shrink-0" />}
                  {(cat.includes('Pendamping') || cat.includes('Pengembangan')) && <Sparkles className="w-3 h-3 text-purple-600 shrink-0" />}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-lg tabular-nums whitespace-nowrap shrink-0 ml-auto">
            <BookOpen className="w-3 h-3 text-[#0284c7] shrink-0" />
            <span>Menampilkan {filteredCourses.length} Modul</span>
          </span>
        </div>

        {/* Contextual Timetable Breakdown for Selected Day (Senin–Jumat) */}
        {selectedDayFilter !== 'Semua Hari' && dayScheduleSlots.length > 0 && (
          <div className="pt-2.5 border-t border-slate-100 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">
                Alur Pembelajaran Hari {selectedDayFilter} ({dayScheduleSlots.length} Sesi)
              </span>
              <span className="text-[11px] text-[#0284c7] font-semibold tabular-nums">
                Total {dayScheduleSlots.reduce((acc, s) => acc + (s.jp || 0), 0)} JP
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {dayScheduleSlots.map((slot) => {
                const matchingCourse = findMatchingCourse(slot.subject);
                const slotChain = weeklySlotChainMap[slot.id];

                return (
                  <div
                    key={slot.id}
                    className="p-3 bg-sky-50/50 hover:bg-sky-50 border border-sky-200/80 rounded-xl transition-colors flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#0284c7] font-bold mb-1 tabular-nums">
                        <span className="flex items-center gap-1 font-mono">
                          <Clock className="w-3 h-3" />
                          <span>{slot.time}</span>
                        </span>
                        <span>{slot.jp || 2} JP</span>
                      </div>

                      <h4 className="font-bold text-xs text-slate-900 group-hover:text-[#0284c7] transition-colors">
                        {slot.subject}
                      </h4>

                      <div className="text-[11px] text-slate-500 mt-0.5 flex items-center justify-between gap-2">
                        <span className="truncate">{slot.teacher}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5 shrink-0">
                          <MapPin className="w-3 h-3" />
                          {slot.room}
                        </span>
                      </div>

                      {slotChain && (() => {
                        const slotReadStatus = getChapterReadingStatus(
                          currentUser.id,
                          slotChain.chapter.id,
                          slotChain.chapter.completed
                        );
                        return (
                        <div className="mt-2 p-2 rounded-lg bg-white border border-sky-200/80 space-y-1 text-[10px]">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-bold text-[#0284c7] tabular-nums">
                              Pertemuan ke-{slotChain.chapter.meetingNumber || slotChain.pertemuanKe}
                              {slotReadStatus === 'sedang_dipelajari' && !slotChain.isCompletedOrReported && (
                                <span className="ml-1.5 text-amber-700 font-semibold">· Sedang Dipelajari</span>
                              )}
                            </span>
                            {matchingCourse && (
                              <button
                                type="button"
                                onClick={() =>
                                  toggleChapterCompleted(
                                    currentUser.id,
                                    matchingCourse.id,
                                    slotChain.chapter.id
                                  )
                                }
                                className={`px-1.5 py-0.5 rounded-md font-bold border cursor-pointer transition-colors ${
                                  slotChain.isCompletedOrReported
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100'
                                }`}
                              >
                                {slotChain.isReportedInKBM
                                  ? 'Dilaporkan ✓'
                                  : slotChain.chapter.completed
                                  ? 'Selesai ✓'
                                  : 'Tandai Selesai'}
                              </button>
                            )}
                          </div>
                          <p className="font-bold text-slate-800 leading-snug line-clamp-1">
                            {slotChain.chapter.title}
                          </p>
                          <p className="text-slate-600 flex items-center gap-1 truncate">
                            <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="truncate">
                              {slotChain.prevChapter ? (
                                <>
                                  Melanjutkan dari:{' '}
                                  <strong className="text-slate-800">{slotChain.prevChapter.title}</strong>
                                </>
                              ) : (
                                <strong className="text-slate-800">Awal Bab / Materi Pembuka</strong>
                              )}
                            </span>
                          </p>
                          {slotChain.nextChapter && (
                            <p className="text-sky-800 flex items-center gap-1 truncate">
                              <ArrowRight className="w-3 h-3 text-[#0284c7] shrink-0" />
                              <span className="truncate">
                                Berikutnya: <strong className="text-[#0284c7]">{slotChain.nextChapter.title}</strong>
                              </span>
                            </p>
                          )}
                        </div>
                        );
                      })()}
                    </div>

                    {/* Quick 1-Click Action Buttons */}
                    <div className="pt-2 mt-2 border-t border-sky-100 flex items-center gap-1.5">
                      {(() => {
                        const isSlotBK = slot.subject.includes('Bimbingan Konseling') || slot.subject.includes('BK');
                        const isSlotP5 = slot.subject.includes('P5') || slot.subject.includes('Pelajar Pancasila');

                        if (isSlotBK) {
                          return (
                            <>
                              <button
                                onClick={() => onNavigateTab?.('konseling')}
                                className="flex-1 py-1.5 px-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Buka Layanan Konsultasi BK"
                              >
                                <HeartHandshake className="w-3 h-3" />
                                <span>Konsultasi BK</span>
                              </button>
                              <button
                                onClick={() => onNavigateTab?.('konseling')}
                                className="py-1.5 px-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Lihat Jadwal Bimbingan BK"
                              >
                                <Calendar className="w-3 h-3" />
                                <span>Jadwal Bimbingan</span>
                              </button>
                            </>
                          );
                        }

                        if (isSlotP5) {
                          return (
                            <>
                              <button
                                onClick={() => onOpenModulAjar('Projek Penguatan Profil Pelajar Pancasila (P5)')}
                                className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Lihat Panduan Projek P5"
                              >
                                <Compass className="w-3 h-3" />
                                <span>Panduan Projek</span>
                              </button>
                              <button
                                onClick={() => onNavigateTab?.('rapor')}
                                className="py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Lihat Jurnal & Progress P5 6 Dimensi"
                              >
                                <Sparkles className="w-3 h-3 text-emerald-600" />
                                <span>Jurnal P5</span>
                              </button>
                            </>
                          );
                        }

                        return (
                          <>
                            <button
                              onClick={() => onOpenModulAjar(slot.subject, slotChain?.chapter.id)}
                              className="flex-1 py-1.5 px-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                              title="Baca Modul Ajar Lengkap"
                            >
                              <BookOpen className="w-3 h-3" />
                              <span>Baca Materi</span>
                            </button>

                            {matchingCourse && (
                              <button
                                onClick={() => setChapterListCourseId(matchingCourse.id)}
                                className="py-1.5 px-2.5 bg-white hover:bg-sky-100 text-[#0284c7] border border-sky-200 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Lihat Daftar Pertemuan Mata Pelajaran"
                              >
                                <Layers className="w-3 h-3" />
                                <span>Pertemuan</span>
                              </button>
                            )}
                          </>
                        );
                      })()}

                      {slot.subject.includes('Kimia') && (
                        <button
                          onClick={() => onOpenSimulation('titrasi_kimia')}
                          className="p-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                          title="Buka Lab Titrasi Kimia"
                        >
                          <FlaskConical className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {slot.subject.includes('Fisika') && (
                        <button
                          onClick={() => onOpenSimulation('fisika_newton')}
                          className="p-1.5 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                          title="Buka Lab Dinamika Fisika"
                        >
                          <FlaskConical className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Course Grid: Compact 3-Column Informative Cards */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center space-y-2.5">
          <p className="text-sm font-semibold text-slate-700">
            Tidak ada mata pelajaran atau modul yang cocok dengan filter saat ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedDayFilter('Semua Hari');
              setFilterCategory(`Semua Sesuai Jadwal (${courses.length})`);
            }}
            className="px-3.5 py-1.5 bg-[#0284c7] hover:bg-sky-700 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Tampilkan Semua Modul
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map((course) => {
            const progressPercent = Math.round((course.completedModules / Math.max(1, course.totalModules)) * 100);
            const inSchedule = isCourseInSchedule(course);
            const scheduleSlots = getCourseScheduleSlots(course.name);
            const scheduleDays = Array.from(new Set(scheduleSlots.map((s) => s.day)));
            const totalJp = scheduleSlots.reduce((acc, s) => acc + (s.jp || 0), 0);

            const isBK = course.id === 'course_bk' || course.name.includes('Bimbingan Konseling') || course.name.includes('BK');
            const isP5 = course.id === 'course_p5' || course.name.includes('P5') || course.name.includes('Pelajar Pancasila');

            const courseSlotEntries = Object.values(weeklySlotChainMap).filter(
              (entry) => entry.course.id === course.id
            );
            const selectedDayEntry =
              selectedDayFilter !== 'Semua Hari'
                ? courseSlotEntries.find((entry) => entry.slot.day === selectedDayFilter)
                : undefined;

            const activeIdxRaw = course.chapters.findIndex((ch) => !ch.completed);
            const fallbackIdx =
              activeIdxRaw !== -1 ? activeIdxRaw : Math.max(0, course.chapters.length - 1);
            const activeNextCh =
              selectedDayEntry?.chapter ||
              course.chapters[fallbackIdx];

            const activeIdx = activeNextCh
              ? course.chapters.findIndex((ch) => ch.id === activeNextCh.id)
              : 0;
            const prevCh =
              selectedDayEntry?.prevChapter ||
              (activeIdx > 0 ? course.chapters[activeIdx - 1] : undefined);
            const nextCh =
              selectedDayEntry?.nextChapter ||
              (activeIdx < course.chapters.length - 1 ? course.chapters[activeIdx + 1] : undefined);
            const displayPertemuan = activeNextCh ? activeNextCh.meetingNumber || activeIdx + 1 : 1;
            const activeChReadingStatus = activeNextCh
              ? getChapterReadingStatus(currentUser.id, activeNextCh.id, activeNextCh.completed)
              : 'belum_dibaca';
            const displayProgress = progressPercent;

            const headerGradient = isBK
              ? 'from-purple-700 via-purple-800 to-indigo-900'
              : isP5
              ? 'from-emerald-700 via-emerald-800 to-teal-900'
              : 'from-[#0284c7] via-sky-700 to-slate-900';

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group hover:border-sky-300"
              >
                <div>
                  {/* Clean Text-Focused Academic Card Header */}
                  <div
                    onClick={() => {
                      if (isBK) {
                        onNavigateTab?.('konseling');
                      } else if (isP5) {
                        onOpenModulAjar('Projek Penguatan Profil Pelajar Pancasila (P5)');
                      } else {
                        onOpenModulAjar(course.name, activeNextCh?.id);
                      }
                    }}
                    className={`bg-gradient-to-br ${headerGradient} px-4 py-3.5 text-white cursor-pointer space-y-2`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-white/90">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-sky-200">{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.grade}</span>
                        {inSchedule && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-300">Sesuai Jadwal</span>
                          </>
                        )}
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-white/15 text-amber-200 font-bold text-[10px] shrink-0 tabular-nums">
                        Pertemuan ke-{displayPertemuan}
                        {selectedDayEntry ? ` (${selectedDayEntry.slot.day})` : ''}
                      </span>
                    </div>

                    <p className="text-xs font-bold leading-snug line-clamp-1 text-white">
                      {activeNextCh?.title || course.topic || course.name}
                    </p>
                  </div>

                  {/* Compact Course Body */}
                  <div className="p-4 space-y-2.5">
                    <div>
                      <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5 mb-0.5">
                        <Calendar className="w-3 h-3 text-[#0284c7] shrink-0" />
                        <span className="font-medium text-slate-600">
                          {scheduleDays.length > 0
                            ? `${scheduleDays.join(', ')}${totalJp > 0 ? ` · ${totalJp} JP` : ''}`
                            : 'Modul Kurikulum Merdeka'}
                        </span>
                        {course.interactiveSimType && course.interactiveSimType !== 'none' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-amber-700">Lab Sains</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-[#0284c7] transition-colors leading-snug line-clamp-1">
                        {course.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        Pengampu: <span className="font-medium text-slate-700">{course.teacher}</span>
                      </p>
                    </div>

                    {/* Compact Sequential Active Chapter Box */}
                    {activeNextCh && (
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#0284c7] tabular-nums">
                            Pertemuan ke-{displayPertemuan}
                            {selectedDayEntry ? ` (${selectedDayEntry.slot.day})` : ` (${course.chapters.length} Materi)`}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                            {activeChReadingStatus === 'sedang_dipelajari' ? (
                              <span className="text-amber-700">Sedang Dipelajari · </span>
                            ) : null}
                            {course.completedModules}/{course.totalModules} Selesai
                          </span>
                        </div>
                        <p className="font-semibold text-slate-800 truncate">{activeNextCh.title}</p>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 truncate">
                          <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">
                            {prevCh ? (
                              <>
                                Lanjut dari:{' '}
                                <strong className="text-slate-700">
                                  {activeNextCh.previousChapterTitle || prevCh.title}
                                </strong>
                              </>
                            ) : (
                              <>
                                Awal Bab: <strong className="text-slate-700">Materi Pembuka</strong>
                              </>
                            )}
                          </span>
                        </p>
                        <p className="text-[11px] text-sky-800 flex items-center gap-1 truncate">
                          <ArrowRight className="w-3 h-3 text-[#0284c7] shrink-0" />
                          <span className="truncate">
                            Berikutnya:{' '}
                            <strong className="text-[#0284c7]">
                              {activeNextCh.nextChapterTitle || nextCh?.title || 'Evaluasi Akhir Bab'}
                            </strong>
                          </span>
                        </p>

                        {selectedDayFilter === 'Semua Hari' && courseSlotEntries.length > 1 && (
                          <div className="pt-1 mt-1 border-t border-slate-200/70 space-y-0.5">
                            {courseSlotEntries.map((entry) => (
                              <div
                                key={entry.slot.id}
                                className="flex items-center justify-between gap-1.5 text-[10px] text-slate-600"
                              >
                                <span className="font-semibold text-[#0284c7] shrink-0 tabular-nums">
                                  {entry.slot.day} · P{entry.chapter.meetingNumber || entry.pertemuanKe}
                                </span>
                                <span className="truncate">{entry.chapter.title}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Learning Progress Indicator */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">
                          {isBK
                            ? 'Progres Bimbingan'
                            : isP5
                            ? 'Progres Projek P5'
                            : 'Progres Belajar'}
                        </span>
                        <span className="font-bold text-slate-800 tabular-nums">
                          {displayProgress}% Selesai
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isBK ? 'bg-purple-600' : isP5 ? 'bg-emerald-600' : 'bg-[#0284c7]'
                          }`}
                          style={{ width: `${displayProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                {(() => {
                  if (isBK) {
                    return (
                      <div className="px-4 pb-4 pt-0 flex items-center gap-2">
                        <button
                          onClick={() => onNavigateTab?.('konseling')}
                          className="flex-1 py-2 px-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                          title="Ajukan Sesi Konsultasi dengan Guru BK"
                        >
                          <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                          <span>Konsultasi BK</span>
                        </button>

                        <button
                          onClick={() => onNavigateTab?.('konseling')}
                          className="py-2 px-3 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          title="Lihat Jadwal & Riwayat Bimbingan Siswa"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>Jadwal BK</span>
                        </button>
                      </div>
                    );
                  }

                  if (isP5) {
                    return (
                      <div className="px-4 pb-4 pt-0 flex items-center gap-2">
                        <button
                          onClick={() => onOpenModulAjar('Projek Penguatan Profil Pelajar Pancasila (P5)')}
                          className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                          title="Buka Dokumen Panduan Projek P5 SMAN 25"
                        >
                          <Compass className="w-3.5 h-3.5 shrink-0" />
                          <span>Lihat Panduan Projek</span>
                        </button>

                        <button
                          onClick={() => onNavigateTab?.('rapor')}
                          className="py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          title="Buka Lembar Penilaian Jurnal & Progress P5 (6 Dimensi)"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Jurnal P5</span>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="px-4 pb-4 pt-0 flex items-center gap-2">
                      <button
                        onClick={() => onOpenModulAjar(course.name, activeNextCh?.id)}
                        className="flex-1 py-2 px-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        title="Buka Modul Ajar Lengkap"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>Baca Materi</span>
                      </button>

                      <button
                        onClick={() => setChapterListCourseId(course.id)}
                        className="py-2 px-3 bg-sky-50 hover:bg-sky-100 text-[#0284c7] border border-sky-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        title="Lihat Semua Pertemuan Materi"
                      >
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>Daftar Pertemuan ({course.chapters.length})</span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}

      {/* Clean Text-Only Sequential Meeting Picker Modal */}
      {chapterListCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-gradient-to-r from-[#0284c7] to-sky-800 text-white flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0 space-y-0.5">
                <span className="text-[11px] font-semibold text-sky-200 block">
                  {chapterListCourse.category} · {chapterListCourse.grade} · {chapterListCourse.teacher}
                </span>
                <h3 className="text-base sm:text-lg font-bold truncate">
                  Daftar Pertemuan: {chapterListCourse.name}
                </h3>
                <p className="text-[11px] text-sky-100">
                  Pilih pertemuan di bawah untuk membaca uraian materi, contoh soal, dan latihan mandiri.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
                aria-label="Tutup daftar pertemuan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto divide-y divide-slate-100">
              {[...chapterListCourse.chapters]
                .sort((a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999))
                .map((ch, idx) => {
                  const readStatus = getChapterReadingStatus(currentUser.id, ch.id, ch.completed);
                  const isDone = readStatus === 'selesai' || ch.completed;
                  return (
                    <div
                      key={ch.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="px-2 py-0.5 rounded-md bg-sky-50 text-[#0284c7] border border-sky-200 font-bold tabular-nums">
                            Pertemuan {ch.meetingNumber || idx + 1}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md font-semibold border ${
                              isDone
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : readStatus === 'sedang_dipelajari'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {isDone
                              ? 'Selesai Dipelajari'
                              : readStatus === 'sedang_dipelajari'
                              ? 'Sedang Dipelajari'
                              : 'Belum Dibaca'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 leading-snug">
                          {ch.title}
                        </h4>
                        {ch.subTopic && (
                          <p className="text-xs text-slate-500 line-clamp-1">{ch.subTopic}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            toggleChapterCompleted(currentUser.id, chapterListCourse.id, ch.id)
                          }
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1 ${
                            isDone
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                          title={isDone ? 'Batalkan status selesai' : 'Tandai selesai'}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isDone ? 'Selesai' : 'Tandai'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const courseName = chapterListCourse.name;
                            handleCloseModal();
                            onOpenModulAjar(courseName, ch.id);
                          }}
                          className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Baca Materi</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
