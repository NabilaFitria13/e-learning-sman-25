import React, { useState, useEffect } from 'react';
import {
  Users,
  GraduationCap,
  CheckCircle,
  Calendar as CalendarIcon,
  ChevronRight,
  FileText,
  ArrowRight,
  FlaskConical,
  Compass,
  BookOpen,
  Briefcase,
  Camera,
  Layers,
  Link2,
  Clock,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { UserProfile, ExamItem, AssignmentItem, AgendaItem } from '../types';
import { useLMS } from '../context/LMSContext';
import { AgendaModal, getAgendaCategoryColor } from './AgendaModal';
import {
  evaluateAttendanceWindow,
  resolveCheckInCheckOutSummary,
} from '../utils/attendanceRules';
import {
  getAgendaLiveStatus,
  getWeekDaysForDateWIB,
  parseAgendaDateKey,
} from '../utils/agendaUtils';
import { getAcademicAndCompanionCourseSummary } from '../utils/courseSummaryUtils';
import {
  getStudentAcademicContext,
  resolveSemesterLabelWithPhase,
} from '../utils/directoryUtils';

interface DashboardViewProps {
  currentUser: UserProfile;
  onOpenAttendance: () => void;
  onStartExam: (exam: ExamItem) => void;
  onOpenSimulation: (simType: 'titrasi_kimia' | 'fisika_newton') => void;
  onOpenModulAjar: (subject: string, chapterId?: string) => void;
  onNavigateTab: (tab: string) => void;
  onNavigateToCourse?: (courseId: string, subjectName?: string, chapterId?: string) => void;
  hasCheckedIn: boolean;
  todayCheckInTime?: string;
}

const isDueSoonText = (dueDate: string): boolean => {
  const lower = dueDate.toLowerCase();
  return (
    lower.includes('hari ini') ||
    lower.includes('besok') ||
    lower.includes('23.59') ||
    lower.includes('minggu ini')
  );
};

const getAssignmentStatusVisual = (asg: AssignmentItem) => {
  if (asg.status === 'Dinilai') {
    return {
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
      cardClass: 'border-slate-200/80 dark:border-slate-800 hover:border-emerald-300',
      label: typeof asg.score === 'number' ? `Dinilai · ${asg.score}` : 'Dinilai',
    };
  }
  if (asg.status === 'Diserahkan') {
    return {
      badgeClass: 'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
      cardClass: 'border-slate-200/80 dark:border-slate-800 hover:border-sky-300',
      label: 'Diserahkan',
    };
  }
  const urgent = isDueSoonText(asg.dueDate);
  return {
    badgeClass: urgent
      ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
      : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    cardClass: urgent
      ? 'border-rose-200/90 dark:border-rose-900/60 hover:border-rose-400'
      : 'border-amber-200/80 dark:border-amber-900/50 hover:border-amber-400',
    label: 'Belum Dikumpulkan',
    urgent,
  };
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  onOpenAttendance,
  onStartExam,
  onOpenSimulation,
  onOpenModulAjar,
  onNavigateTab,
  onNavigateToCourse,
  hasCheckedIn,
  todayCheckInTime,
}) => {
  const {
    state,
    getCoursesForUser,
    getExamsForUser,
    getAssignmentsForUser,
    getAgendasForUser,
    getMeetingReportsForUser,
    getStudentCBTSubmission,
    getChapterReadingStatus,
    getUserCheckInStatus,
  } = useLMS();

  const [nowTick, setNowTick] = useState<Date>(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const evalWin = evaluateAttendanceWindow(state.systemConfig, nowTick);
  const checkInStatus = getUserCheckInStatus(currentUser);
  const effectiveCheckedIn = hasCheckedIn || checkInStatus.checkedIn;
  const displayCheckInTime = checkInStatus.checkedIn
    ? checkInStatus.timeStr
    : todayCheckInTime && todayCheckInTime !== '-'
    ? todayCheckInTime
    : '-';
  const checkOutSummary = resolveCheckInCheckOutSummary(
    checkInStatus.checkedIn
      ? checkInStatus
      : { ...checkInStatus, checkedIn: effectiveCheckedIn, timeStr: displayCheckInTime },
    state.systemConfig,
    nowTick
  );
  const isBlockedPastDeadline =
    currentUser.role === 'siswa_mipa' && !effectiveCheckedIn && evalWin.isPastDeadline;
  const isAttendanceLocked = effectiveCheckedIn || isBlockedPastDeadline;

  const weekInfo = getWeekDaysForDateWIB(nowTick);
  const [manualSelectedDateKey, setManualSelectedDateKey] = useState<string | null>(null);
  const selectedDateKey =
    manualSelectedDateKey && weekInfo.days.some((d) => d.dateKey === manualSelectedDateKey)
      ? manualSelectedDateKey
      : weekInfo.todayDateKey;
  const selectedDayObj =
    weekInfo.days.find((d) => d.dateKey === selectedDateKey) || weekInfo.days[0];

  const [isAgendaModalOpen, setIsAgendaModalOpen] = useState(false);
  const [agendaModalDay, setAgendaModalDay] = useState<string | 'all'>('all');

  const studentCtx = getStudentAcademicContext(currentUser);
  const shortClass = studentCtx.rombel;
  const isIpsStudent = studentCtx.major === 'IPS';
  const userCourses = getCoursesForUser(currentUser);
  const courseSummary = getAcademicAndCompanionCourseSummary(userCourses, {
    includeIps: isIpsStudent,
  });
  const userExams = getExamsForUser(currentUser);
  const userAgendas = getAgendasForUser(currentUser);
  const selectedDayAgendas = userAgendas.filter(
    (ag) => (ag.dateKey || parseAgendaDateKey(ag.date, nowTick)) === selectedDateKey
  );
  const userAssignments = getAssignmentsForUser(currentUser);
  const pendingAssignments = userAssignments.filter((a) => a.status === 'Belum Dikumpulkan');
  const recentReports = getMeetingReportsForUser(currentUser).slice(0, 2);

  // Pick next sequential academic chapter that is not completed yet along with prev/next links
  const nextSequentialTarget = (() => {
    for (const course of userCourses) {
      if (course.id === 'course_bk' || course.id === 'course_p5') continue;
      const idx = course.chapters.findIndex((ch) => !ch.completed);
      if (idx !== -1) {
        return {
          course,
          chapter: course.chapters[idx],
          prevChapter: idx > 0 ? course.chapters[idx - 1] : undefined,
          nextChapter: idx < course.chapters.length - 1 ? course.chapters[idx + 1] : undefined,
        };
      }
    }
    const fallbackCourse = userCourses[0];
    if (fallbackCourse && fallbackCourse.chapters[0]) {
      return {
        course: fallbackCourse,
        chapter: fallbackCourse.chapters[0],
        prevChapter: undefined,
        nextChapter: fallbackCourse.chapters[1],
      };
    }
    return null;
  })();

  const calendarDays = weekInfo.days;

  const quickReadModules = (() => {
    const preferredIds = isIpsStudent
      ? [
          'course_sosiologi',
          'course_ekonomi',
          'course_geografi',
          'course_antropologi',
          'course_sejarah',
          'course_mat_wajib',
        ]
      : [
          'course_fisika',
          'course_kimia',
          'course_bio',
          'course_mat_pem',
          'course_mat_wajib',
          'course_informatika',
        ];
    const pickedCourses = preferredIds
      .map((id) => userCourses.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c && c.chapters.length > 0));

    const fallbackPool =
      pickedCourses.length >= 6
        ? pickedCourses
        : [
            ...pickedCourses,
            ...userCourses.filter(
              (c) =>
                c.id !== 'course_bk' &&
                c.id !== 'course_p5' &&
                !pickedCourses.some((p) => p.id === c.id) &&
                c.chapters.length > 0
            ),
          ].slice(0, 6);

    return fallbackPool.map((course) => {
      const targetChapter =
        course.chapters.find((ch) => !ch.completed) || course.chapters[0];
      return {
        subject: course.name,
        chapterId: targetChapter.id,
        title: targetChapter.title,
        tag: `Pertemuan ke-${targetChapter.meetingNumber || 1} · ${course.name}`,
        readingStatus: getChapterReadingStatus(
          currentUser.id,
          targetChapter.id,
          targetChapter.completed
        ),
      };
    });
  })();

  const handleAgendaClick = (agenda: AgendaItem) => {
    if (agenda.sourceExamId || agenda.category === 'Ujian') {
      const matchedExam =
        userExams.find((e) => e.id === agenda.sourceExamId) ||
        userExams.find(
          (e) =>
            (agenda.subject && e.subject.toLowerCase() === agenda.subject.toLowerCase()) ||
            e.title.toLowerCase().includes(agenda.title.toLowerCase())
        );
      if (matchedExam) {
        onStartExam(matchedExam);
        return;
      }
      onNavigateTab('exams');
      return;
    }

    if (agenda.category === 'Praktikum') {
      if (agenda.title.toLowerCase().includes('kimia')) {
        onOpenSimulation('titrasi_kimia');
        return;
      }
      if (agenda.title.toLowerCase().includes('fisika')) {
        onOpenSimulation('fisika_newton');
        return;
      }
      if (agenda.subject) {
        onOpenModulAjar(agenda.subject);
        return;
      }
    }

    if (agenda.subject) {
      onOpenModulAjar(agenda.subject);
      return;
    }

    setAgendaModalDay(agenda.dateKey || parseAgendaDateKey(agenda.date, nowTick) || 'all');
    setIsAgendaModalOpen(true);
  };

  return (
    <div className="p-3 sm:p-5 lg:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-5">
      {/* Top Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-[#0284c7] tracking-wide">
            Ringkasan Akademik · {resolveSemesterLabelWithPhase(shortClass, currentUser.semester)}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-0.5">
            {isIpsStudent
              ? 'Portal Pembelajaran Ilmu Sosial'
              : 'Portal Pembelajaran Sains & Matematika'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isAttendanceLocked}
            onClick={() => {
              if (!isAttendanceLocked) onOpenAttendance();
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap border ${
              effectiveCheckedIn
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800 cursor-not-allowed opacity-90'
                : isBlockedPastDeadline
                ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800 cursor-not-allowed opacity-90'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800 cursor-pointer'
            }`}
            title={
              isBlockedPastDeadline
                ? 'Waktu presensi masuk telah berakhir. Hubungi guru/admin untuk konfirmasi.'
                : effectiveCheckedIn
                ? 'Presensi hari ini sudah tercatat dan terkunci.'
                : 'Lakukan presensi kamera selfie'
            }
          >
            {effectiveCheckedIn ? (
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
            ) : isBlockedPastDeadline ? (
              <Lock className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Camera className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {effectiveCheckedIn
                ? `Presensi ${checkInStatus.status} (${displayCheckInTime})`
                : isBlockedPastDeadline
                ? 'Waktu Presensi Berakhir'
                : 'Presensi Selfie'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('jadwal')}
            className="px-3.5 py-2 bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800 text-[#0284c7] dark:text-sky-400 border border-sky-200 dark:border-slate-700 rounded-xl text-xs font-bold transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Lihat Jadwal Pelajaran</span>
          </button>
        </div>
      </div>

      {/* Full-Width 3-Card Summary Strip (Uniform Height, Padding & Proportions) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex items-center justify-between gap-3 h-full">
          <div className="min-w-0">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              Rombel Kelas
            </span>
            <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight block mt-0.5 truncate">
              {shortClass}
            </span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block mt-0.5 font-medium truncate">
              {studentCtx.majorShortDesc} · Kelas {studentCtx.gradeNumber} ({studentCtx.phaseLabel})
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex items-center justify-between gap-3 h-full">
          <div className="min-w-0">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              Jumlah Mata Pelajaran
            </span>
            <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight block mt-0.5 tabular-nums truncate">
              {courseSummary.totalDisplayedCount} Mata Pelajaran
            </span>
            <span className="text-[11px] text-[#0284c7] dark:text-sky-400 block mt-0.5 font-medium truncate">
              {courseSummary.peminatanCount} Peminatan + {courseSummary.umumCount} Umum
              {courseSummary.companionCount > 0
                ? ` + ${courseSummary.companionCount} ${courseSummary.companionLabel}`
                : ''}
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800 flex items-center justify-center text-[#0284c7] dark:text-sky-400 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex items-center justify-between gap-3 h-full">
          <div className="min-w-0">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              Status Presensi Hari Ini
            </span>
            <span
              className={`text-base sm:text-lg font-bold tracking-tight block mt-0.5 truncate ${
                effectiveCheckedIn
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : isBlockedPastDeadline
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {effectiveCheckedIn
                ? checkInStatus.status
                : isBlockedPastDeadline
                ? 'Terlambat Melewati Batas'
                : 'Belum Check-In'}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 tabular-nums truncate">
              {effectiveCheckedIn
                ? `Masuk ${displayCheckInTime} · Pulang: ${checkOutSummary}`
                : isBlockedPastDeadline
                ? `Lewat batas ${evalWin.deadlineTimeLabel} WIB · Konfirmasi guru/admin`
                : `Wajib presensi sebelum ${evalWin.deadlineTimeLabel} WIB`}
            </span>
          </div>
          <button
            type="button"
            disabled={isAttendanceLocked}
            onClick={() => {
              if (!isAttendanceLocked) onOpenAttendance();
            }}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
              effectiveCheckedIn
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-400 cursor-not-allowed'
                : isBlockedPastDeadline
                ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-400 cursor-not-allowed'
                : 'bg-amber-400 hover:bg-amber-300 border-amber-500 text-slate-950 cursor-pointer'
            }`}
            title={
              effectiveCheckedIn
                ? 'Presensi hari ini sudah tercatat'
                : isBlockedPastDeadline
                ? 'Waktu presensi berakhir (melewati batas toleransi)'
                : 'Presensi kamera selfie'
            }
            aria-label="Presensi kamera selfie"
          >
            {effectiveCheckedIn ? (
              <CheckCircle className="w-5 h-5" />
            ) : isBlockedPastDeadline ? (
              <Lock className="w-5 h-5" />
            ) : (
              <Camera className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Balanced 2-Column Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left Column (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          {/* Sequential Learning Continuation Highlight */}
          {nextSequentialTarget && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-sky-200/90 dark:border-sky-900/60 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0 space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="text-[#0284c7] dark:text-sky-400 tabular-nums">
                    Alur Belajar · Pertemuan Ke-{nextSequentialTarget.chapter.meetingNumber || 1}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                  <span className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {nextSequentialTarget.course.completedModules}/{nextSequentialTarget.course.totalModules} Modul Selesai
                  </span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {nextSequentialTarget.course.name}: {nextSequentialTarget.chapter.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5 truncate bg-slate-50 dark:bg-slate-800/70 px-2.5 py-1.5 rounded-lg border border-slate-200/70 dark:border-slate-700">
                    <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">
                      Dari:{' '}
                      <strong className="text-slate-800 dark:text-slate-100">
                        {nextSequentialTarget.chapter.previousChapterTitle ||
                          nextSequentialTarget.prevChapter?.title ||
                          'Awal Bab / Pertemuan 1'}
                      </strong>
                    </span>
                  </p>
                  <p className="text-sky-800 dark:text-sky-200 flex items-center gap-1.5 truncate bg-sky-50/70 dark:bg-sky-950/40 px-2.5 py-1.5 rounded-lg border border-sky-200/70 dark:border-sky-900/60">
                    <ChevronRight className="w-3 h-3 text-[#0284c7] dark:text-sky-400 shrink-0" />
                    <span className="truncate">
                      Berikutnya:{' '}
                      <strong className="text-[#0284c7] dark:text-sky-300">
                        {nextSequentialTarget.chapter.nextChapterTitle ||
                          nextSequentialTarget.nextChapter?.title ||
                          'Evaluasi Akhir Bab'}
                      </strong>
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onNavigateToCourse) {
                    onNavigateToCourse(
                      nextSequentialTarget.course.id,
                      nextSequentialTarget.course.name,
                      nextSequentialTarget.chapter.id
                    );
                  } else {
                    onNavigateTab('kelas');
                  }
                }}
                className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-colors shadow-2xs flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center whitespace-nowrap"
              >
                <span>Lanjutkan Materi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Panel: Tugas & PR Sekolah (Aligned with Sidebar) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800 flex items-center justify-center text-amber-600 shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      Tugas &amp; PR Sekolah
                    </h3>
                    {pendingAssignments.length > 0 && (
                      <span className="text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800 px-2 py-0.5 rounded-md tabular-nums">
                        {pendingAssignments.length} Belum Dikumpulkan
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Kirim laporan praktikum, esai analitik, dan portofolio ke guru pengampu.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab('tugas')}
                className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-[#0284c7] dark:text-sky-400 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
              {userAssignments.slice(0, 2).map((asg) => {
                const visual = getAssignmentStatusVisual(asg);
                return (
                  <div
                    key={asg.id}
                    onClick={() => onNavigateTab('tugas')}
                    className={`p-3.5 rounded-xl border bg-slate-50/70 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col justify-between group h-full ${visual.cardClass}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                          {asg.subject}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-md font-bold border shrink-0 whitespace-nowrap tabular-nums ${visual.badgeClass}`}
                        >
                          {visual.label}
                        </span>
                      </div>

                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-[#0284c7] transition-colors line-clamp-1">
                        {asg.title}
                      </h4>

                      {asg.linkedTopic && (
                        <p className="text-[11px] text-[#0284c7] dark:text-sky-400 font-medium line-clamp-1">
                          P{asg.meetingNumber || 1}: {asg.linkedTopic}
                        </p>
                      )}

                      <div className="flex items-center gap-1.5 text-[11px] pt-0.5">
                        {visual.urgent ? (
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <span
                          className={`truncate ${
                            visual.urgent
                              ? 'font-semibold text-rose-700 dark:text-rose-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          Tenggat: {asg.dueDate}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400 truncate pr-2">
                        {asg.teacher || 'Guru Pengampu'}
                      </span>
                      <span className="font-bold text-[#0284c7] dark:text-sky-400 group-hover:underline flex items-center gap-1 shrink-0">
                        <span>{asg.status === 'Belum Dikumpulkan' ? 'Kirim Tugas' : 'Detail'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Panel: Materi Pelajaran (In-App Reader Quick Access) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800 flex items-center justify-center text-[#0284c7] dark:text-sky-400 shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {isIpsStudent ? 'Materi Pelajaran IPS' : 'Materi Pelajaran MIPA'}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Buka modul, ringkasan teori, LKPD, dan kuis langsung di layar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('kelas')}
                className="text-xs font-semibold text-[#0284c7] dark:text-sky-400 hover:underline cursor-pointer shrink-0"
              >
                Semua Modul
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickReadModules.map((item) => (
                <div
                  key={`${item.subject}_${item.chapterId}`}
                  onClick={() => onOpenModulAjar(item.subject, item.chapterId)}
                  className="p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-[#0284c7] hover:bg-sky-50/40 dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-between gap-2 group"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-[#0284c7] dark:text-sky-400 block truncate tabular-nums">
                      {item.tag}
                    </span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs truncate mt-0.5">
                      {item.title}
                    </h4>
                    <p
                      className={`text-[11px] truncate mt-0.5 font-medium ${
                        item.readingStatus === 'selesai'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : item.readingStatus === 'sedang_dipelajari'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.readingStatus === 'selesai'
                        ? 'Selesai Dipelajari'
                        : item.readingStatus === 'sedang_dipelajari'
                          ? 'Sedang Dipelajari'
                          : 'Materi Lengkap & Latihan'}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-sky-50 dark:bg-sky-950/50 group-hover:bg-[#0284c7] group-hover:text-white text-[#0284c7] dark:text-sky-300 rounded-lg text-[11px] font-bold transition-colors shrink-0 flex items-center gap-1">
                    <span>Baca</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Science Lab Simulation CTA */}
          <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-sky-950 rounded-2xl p-4 sm:p-5 text-white border border-emerald-800/60 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-300">
                  <span>Praktikum Sains Virtual</span>
                  <span aria-hidden="true">·</span>
                  <span>Simulasi Interaktif</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Laboratorium Sains Virtual Interaktif
                </h3>
                <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                  Eksperimen titrasi kimia asam basa dan simulasi gaya gesek bidang miring Newton dengan parameter real-time.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenSimulation('titrasi_kimia')}
                  className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Lab Kimia</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSimulation('fisika_newton')}
                  className="px-3.5 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Lab Fisika</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          {/* Banner Portal Belajar */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0284c7] via-[#0369a1] to-[#075985] text-white p-5 shadow-sm min-h-[210px] flex flex-col justify-between">
            <img
              src="/images/hero_school_digital_1793805015402.jpg"
              alt="Portal Belajar Siswa SMAN 25 Jakarta"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-25 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-950/60 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-1.5">
              <span className="text-[11px] font-semibold text-sky-100 block">
                {studentCtx.majorProgramTitle} · {studentCtx.phaseLabel}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug text-white">
                Portal Belajar Siswa {shortClass}
              </h3>
              <p className="text-xs text-sky-100/95 max-w-sm leading-relaxed">
                {isIpsStudent
                  ? 'Akses modul ajar digital, kajian sosial terpadu, dan asesmen CBT Kurikulum Merdeka.'
                  : 'Akses modul ajar digital, praktikum sains virtual, dan asesmen CBT Kurikulum Merdeka.'}
              </p>
            </div>

            <div className="relative z-10 pt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('jadwal')}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>Jadwal Pelajaran</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('kelas')}
                className="bg-white/20 hover:bg-white/30 text-white px-3.5 py-2 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Semua Materi</span>
              </button>
            </div>
          </div>

          {/* Panel: Ujian CBT & Asesmen (Aligned with Sidebar) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800 flex items-center justify-center text-[#0284c7] dark:text-sky-400 shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    Ujian CBT &amp; Asesmen
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Penilaian Tengah Semester &amp; Harian
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('ujian')}
                className="text-xs font-semibold text-[#0284c7] dark:text-sky-400 hover:underline cursor-pointer shrink-0"
              >
                Lihat Semua
              </button>
            </div>

            <div className="space-y-2.5">
              {userExams.slice(0, 3).map((exam) => {
                const sub = getStudentCBTSubmission(exam.id, currentUser.id, currentUser.nisn);
                const isOngoing = exam.status === 'Sedang Berlangsung';
                const statusBadge = sub
                  ? { label: `Dinilai · ${sub.score}`, cls: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800' }
                  : isOngoing
                  ? { label: 'Berlangsung', cls: 'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800' }
                  : { label: 'Segera', cls: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800' };

                return (
                  <div
                    key={exam.id}
                    className="p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-[10px] font-semibold">
                        <span className="text-[#0284c7] dark:text-sky-400 truncate">
                          {exam.type} · {exam.subject}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded border font-bold shrink-0 tabular-nums ${statusBadge.cls}`}>
                          {statusBadge.label}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                        {exam.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>{exam.timeStr}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exam.durationMinutes} Menit</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartExam(exam)}
                      className={`px-3 py-1.5 font-bold text-xs rounded-xl transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                        sub
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-[#0284c7] hover:bg-sky-700 text-white'
                      }`}
                    >
                      {sub ? 'Lihat Nilai' : 'Mulai CBT'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Latest KBM Meeting Reports Summary */}
          {recentReports.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      Catatan Pertemuan KBM Terbaru
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      Laporan jalannya pembelajaran dari guru
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('kelas')}
                  className="text-xs font-semibold text-[#0284c7] dark:text-sky-400 hover:underline cursor-pointer shrink-0"
                >
                  Detail
                </button>
              </div>
              <div className="space-y-2.5">
                {recentReports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="text-[#0284c7] dark:text-sky-400 truncate">
                        {rep.subject} · Pertemuan Ke-{rep.meetingNumber}
                      </span>
                      <span className="text-slate-400 tabular-nums shrink-0">{rep.date}</span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">{rep.topicTitle}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                      {rep.learningSummary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: Agenda & Kegiatan Khusus Kelas */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800 flex items-center justify-center text-amber-600 shrink-0">
                  <CalendarIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">
                    Agenda &amp; Kegiatan Kelas
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Agenda Khusus · {shortClass} · {weekInfo.weekMonthYearLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAgendaModalDay('all');
                  setIsAgendaModalOpen(true);
                }}
                className="text-xs font-semibold text-[#0284c7] dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 flex items-center gap-0.5 shrink-0 cursor-pointer whitespace-nowrap"
              >
                Lihat Semua
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarDays.map((d) => {
                const isSelected = selectedDateKey === d.dateKey;
                const hasEvents = userAgendas.some(
                  (ag) => (ag.dateKey || parseAgendaDateKey(ag.date, nowTick)) === d.dateKey
                );
                return (
                  <button
                    key={d.dateKey}
                    type="button"
                    onClick={() => setManualSelectedDateKey(d.dateKey)}
                    title={d.isToday ? `${d.shortLabel} (Hari Ini)` : d.shortLabel}
                    className={`py-1.5 px-1 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex flex-col items-center relative ${
                      isSelected
                        ? 'bg-[#0284c7] text-white shadow-2xs'
                        : d.isToday
                        ? 'bg-sky-50 dark:bg-sky-950/50 text-[#0284c7] dark:text-sky-300 ring-1 ring-[#0284c7]/40 hover:bg-sky-100 dark:hover:bg-sky-900/50'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-normal ${
                        isSelected
                          ? 'text-sky-100'
                          : d.isToday
                          ? 'text-[#0284c7] dark:text-sky-400 font-semibold'
                          : 'text-slate-400'
                      }`}
                    >
                      {d.shortDay}
                    </span>
                    <span className="block font-bold mt-0.5 tabular-nums">{d.dateNum}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-1 ${
                        hasEvents
                          ? isSelected
                            ? 'bg-amber-300'
                            : 'bg-[#0284c7] dark:bg-sky-400'
                          : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              {selectedDayAgendas.length === 0 ? (
                <div className="p-3.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/30 text-center space-y-1">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Tidak ada agenda khusus pada {selectedDayObj?.shortLabel || selectedDateKey}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAgendaModalDay('all');
                      setIsAgendaModalOpen(true);
                    }}
                    className="text-[11px] font-bold text-[#0284c7] dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    Lihat seluruh agenda terjadwal ({userAgendas.length})
                  </button>
                </div>
              ) : (
                <>
                  {selectedDayAgendas.slice(0, 3).map((item) => {
                    const liveStatus = getAgendaLiveStatus(item, nowTick);
                    const timeLabel = item.time.toUpperCase().includes('WIB')
                      ? item.time
                      : `${item.time} WIB`;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAgendaClick(item)}
                        className="w-full text-left p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700 bg-white dark:bg-slate-800/40 transition-colors cursor-pointer flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold tabular-nums truncate">
                              <span className={getAgendaCategoryColor(item.category)}>
                                {item.category}
                              </span>
                              <span className="text-slate-300 dark:text-slate-600">·</span>
                              <span className="text-slate-600 dark:text-slate-300">
                                {timeLabel}
                              </span>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border shrink-0 ${liveStatus.badgeClass}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${liveStatus.dotClass}`} />
                              {liveStatus.label}
                            </span>
                          </div>
                          <h5 className="font-semibold text-xs text-slate-900 dark:text-slate-100 truncate mt-1">
                            {item.title}
                          </h5>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {item.location}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    );
                  })}

                  {selectedDayAgendas.length > 3 && (
                    <button
                      type="button"
                      onClick={() => {
                        setAgendaModalDay(selectedDateKey);
                        setIsAgendaModalOpen(true);
                      }}
                      className="w-full py-1.5 text-center text-[11px] font-semibold text-[#0284c7] dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      +{selectedDayAgendas.length - 3} agenda lainnya · Lihat Semua
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <AgendaModal
        isOpen={isAgendaModalOpen}
        onClose={() => setIsAgendaModalOpen(false)}
        currentUser={currentUser}
        shortClassLabel={shortClass}
        initialDayFilter={agendaModalDay}
        onSelectAgendaAction={handleAgendaClick}
      />
    </div>
  );
};
