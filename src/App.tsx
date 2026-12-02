import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { AttendanceView } from './components/AttendanceView';
import { ExamsListView } from './components/ExamsListView';
import { InteractiveSimulations } from './components/InteractiveSimulations';
import { CoursesView } from './components/CoursesView';
import { AssignmentsView } from './components/AssignmentsView';
import { ScheduleView } from './components/ScheduleView';
import { ReportCardView } from './components/ReportCardView';
import { SettingsView } from './components/SettingsView';
import { CounselingView } from './components/CounselingView';
import { CBTExamModal } from './components/CBTExamModal';
import { AttendanceModal } from './components/AttendanceModal';
import { ModulAjarModal } from './components/ModulAjarModal';
import { LoginModal } from './components/LoginModal';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { CURRENT_STUDENT_XI_IPA, resolveModulAjar } from './data/mockData';
import { ExamItem, UserProfile, ModulAjarData } from './types';
import { authService } from './services/authService';
import { useLMS } from './context/LMSContext';
import { resolvePersistedUserProfile } from './services/lmsPersistence';
import {
  Home,
  Calendar,
  Camera,
  BookOpen,
  FileText,
  Settings,
  GraduationCap,
  Users,
  BarChart3,
  Sliders,
  Lock,
} from 'lucide-react';
import { evaluateAttendanceWindow } from './utils/attendanceRules';
import {
  extractMajorLabel,
  getStudentAcademicContext,
  resolveSemesterLabelWithPhase,
} from './utils/directoryUtils';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('beranda');
  const [currentSchool, setCurrentSchool] = useState<string>('SMAN 25 Jakarta Barat');

  // Mobile drawer state
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  // Modals & Active Workflows
  const [activeExam, setActiveExam] = useState<ExamItem | null>(null);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState<boolean>(false);
  const [activeModulAjar, setActiveModulAjar] = useState<ModulAjarData | null>(null);
  const [activeModulChapterId, setActiveModulChapterId] = useState<string | null>(null);
  const [activeSimInitial, setActiveSimInitial] = useState<'titrasi_kimia' | 'fisika_newton'>('titrasi_kimia');
  const [selectedCourseForView, setSelectedCourseForView] = useState<string | null>(null);
  const [selectedChapterForView, setSelectedChapterForView] = useState<string | null>(null);
  
  const {
    state,
    getUserCheckInStatus,
    getStudentCBTSubmission,
    submitStudentCBT,
    syncFromServer,
    updateUserProfile,
    updateUIPreferences,
  } = useLMS();

  // Authentication & Session State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!authService.getToken();
  });
  const [welcomeBanner, setWelcomeBanner] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const cached = authService.getCachedUser();
    if (cached && (cached.role === 'admin' || cached.role === 'guru' || cached.role === 'siswa_mipa')) {
      return cached;
    }
    return CURRENT_STUDENT_XI_IPA;
  });

  // Synchronize effectiveUser with persisted student/teacher/system records & saved userProfiles
  const effectiveUser = React.useMemo<UserProfile>(() => {
    const sys = state.systemConfig;
    const baseSchool = sys?.schoolName || currentUser.school || currentSchool;
    const baseSemester = sys?.activeSemester || currentUser.semester;
    const baseYear = sys?.academicYear || currentUser.academicYear;

    let resolved: UserProfile;

    if (currentUser.role === 'guru') {
      const matchedTeacher = (state.teacherRecords || []).find(
        (t) =>
          (currentUser.nisn && t.nip === currentUser.nisn) ||
          t.email.toLowerCase() === currentUser.email.toLowerCase() ||
          t.name.toLowerCase() === currentUser.name.toLowerCase()
      );
      if (matchedTeacher) {
        const activeRoomSet = new Set(
          (state.classRooms || [])
            .filter((r) => r.isActiveKbm !== false)
            .map((r) => r.name)
        );
        const syncedClasses =
          activeRoomSet.size > 0
            ? matchedTeacher.assignedClasses.filter((cls) => activeRoomSet.has(cls))
            : matchedTeacher.assignedClasses;
        resolved = {
          ...currentUser,
          name: matchedTeacher.name,
          school: baseSchool,
          semester: baseSemester,
          academicYear: baseYear,
          assignedSubject: matchedTeacher.subjects[0] || currentUser.assignedSubject || 'Kimia Peminatan',
          assignedClasses:
            syncedClasses.length > 0
              ? syncedClasses
              : currentUser.assignedClasses || ['XI MIPA 1', 'XI MIPA 2'],
        };
      } else {
        resolved = { ...currentUser, school: baseSchool, semester: baseSemester, academicYear: baseYear };
      }
    } else if (currentUser.role === 'siswa_mipa') {
      const matchedStudent = state.studentRecords.find(
        (s) =>
          (currentUser.nisn && s.nisn === currentUser.nisn) ||
          s.id === currentUser.id
      );
      if (matchedStudent) {
        resolved = {
          ...currentUser,
          name: matchedStudent.name,
          nisn: matchedStudent.nisn,
          className: matchedStudent.className,
          major: extractMajorLabel(matchedStudent.className, matchedStudent.major),
          role: 'siswa_mipa',
          school: baseSchool,
          semester: resolveSemesterLabelWithPhase(matchedStudent.className, baseSemester),
          academicYear: baseYear,
        };
      } else {
        resolved = {
          ...currentUser,
          major: extractMajorLabel(currentUser.className, currentUser.major),
          school: baseSchool,
          semester: resolveSemesterLabelWithPhase(currentUser.className, baseSemester),
          academicYear: baseYear,
        };
      }
    } else {
      resolved = {
        ...currentUser,
        school: baseSchool,
        semester: baseSemester,
        academicYear: baseYear,
      };
    }

    const savedProfile = resolvePersistedUserProfile(state.userProfiles, resolved);
    if (!savedProfile) return resolved;

    return {
      ...resolved,
      ...(savedProfile.name !== undefined && savedProfile.name.trim() !== ''
        ? { name: savedProfile.name }
        : {}),
      ...(savedProfile.email !== undefined ? { email: savedProfile.email } : {}),
      ...(savedProfile.phone !== undefined ? { phone: savedProfile.phone } : {}),
      ...(savedProfile.parentPhone !== undefined
        ? { parentPhone: savedProfile.parentPhone }
        : {}),
      ...(savedProfile.bio !== undefined ? { bio: savedProfile.bio } : {}),
      ...(savedProfile.avatarUrl !== undefined
        ? { avatarUrl: savedProfile.avatarUrl === '' ? undefined : savedProfile.avatarUrl }
        : {}),
    };
  }, [
    currentUser,
    currentSchool,
    state.studentRecords,
    state.teacherRecords,
    state.classRooms,
    state.systemConfig,
    state.userProfiles,
  ]);

  const effectiveSchool = state.systemConfig?.schoolName || currentSchool;

  // Persisted Attendance State derived per active user
  const userCheckIn = getUserCheckInStatus(effectiveUser);
  const hasCheckedIn = userCheckIn.checkedIn;
  const todayCheckInTime = userCheckIn.timeStr;
  const evalWin = evaluateAttendanceWindow(state.systemConfig);
  const isStudentAttendanceLocked =
    effectiveUser.role === 'siswa_mipa' && (hasCheckedIn || evalWin.isPastDeadline);

  // Verify active session on mount
  useEffect(() => {
    const checkAuth = async () => {
      const res = await authService.getCurrentUser();
      if (res.success && res.user) {
        setCurrentUser(res.user);
        setIsAuthenticated(true);
        if (res.user.school) {
          setCurrentSchool(res.user.school);
        }
      } else {
        // If no valid session token exists, open login modal
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  const showWelcomeToast = (user: UserProfile) => {
    const roleLabel =
      user.role === 'admin'
        ? 'Dashboard Admin Sekolah'
        : user.role === 'guru'
          ? 'Dashboard Guru & Pengajar'
          : `Dashboard Siswa ${getStudentAcademicContext(user).rombel}`;
    setWelcomeBanner(`Selamat datang kembali, ${user.name}! Diarahkan ke ${roleLabel}.`);
    setTimeout(() => setWelcomeBanner(''), 3800);
  };

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    if (user.school) {
      setCurrentSchool(user.school);
    }
    setIsAuthenticated(true);
    setActiveTab('beranda');
    syncFromServer();
    showWelcomeToast(user);
  };

  const handleLogout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
    setActiveTab('beranda');
    setWelcomeBanner('');
    setIsMobileDrawerOpen(false);
    setActiveExam(null);
    setIsAttendanceModalOpen(false);
    setActiveModulAjar(null);
    setActiveModulChapterId(null);
    setSelectedCourseForView(null);
    setSelectedChapterForView(null);
  };

  // Theme & Language (persisted in centralized LMS state)
  const isDarkMode = Boolean(state.uiPreferences?.isDarkMode);
  const language: 'id' | 'en' = state.uiPreferences?.language === 'en' ? 'en' : 'id';

  const setIsDarkMode = (val: boolean | ((prev: boolean) => boolean)) => {
    const nextVal = typeof val === 'function' ? val(isDarkMode) : val;
    updateUIPreferences({ isDarkMode: nextVal });
  };

  const setLanguage = (lang: 'id' | 'en') => {
    updateUIPreferences({ language: lang });
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    const normalizedAvatar =
      'avatarUrl' in updated
        ? updated.avatarUrl === '' || updated.avatarUrl === undefined
          ? undefined
          : updated.avatarUrl
        : undefined;
    updateUserProfile(effectiveUser, updated);
    authService.updateProfile(updated).catch(() => {});
    setCurrentUser((prev) => ({
      ...prev,
      ...updated,
      ...('avatarUrl' in updated ? { avatarUrl: normalizedAvatar } : {}),
    }));
  };

  const handleStartExam = (exam: ExamItem) => {
    setActiveExam(exam);
  };

  const handleOpenSimulation = (simType: 'titrasi_kimia' | 'fisika_newton') => {
    setActiveSimInitial(simType);
    setActiveTab('lab_simulasi');
  };

  const handleOpenModulAjar = (subjectName: string, chapterId?: string) => {
    const found = resolveModulAjar(subjectName);
    setActiveModulChapterId(chapterId || null);
    setActiveModulAjar(found);
  };

  const handleNavigateToCourse = (courseId: string, _subjectName?: string, chapterId?: string) => {
    setSelectedCourseForView(courseId);
    setSelectedChapterForView(chapterId || null);
    setActiveTab('kelas');
  };

  const handleSuccessCheckIn = (_timeStr: string) => {
    // Check-in status is persisted directly in LMSContext (todayAttendanceByUser & attendanceLogs)
  };

  return (
    <div className={`min-h-screen flex flex-col antialiased transition-colors duration-200 ${
      isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F4F6F9] text-slate-800'
    }`}>
      <div className="flex flex-1 min-h-screen">
        {/* Responsive Sidebar (Sticky on Desktop, Slide-over Drawer on Mobile) */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentUser={effectiveUser}
          isMobileOpen={isMobileDrawerOpen}
          onCloseMobile={() => setIsMobileDrawerOpen(false)}
          onLogout={handleLogout}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header */}
          <Header
            currentUser={effectiveUser}
            currentSchool={effectiveSchool}
            onSwitchSchool={setCurrentSchool}
            onOpenAttendance={() => setIsAttendanceModalOpen(true)}
            onOpenSettings={() => setActiveTab('pengaturan')}
            onToggleMobileMenu={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onLogout={handleLogout}
            hasCheckedIn={hasCheckedIn}
          />

          {/* Dynamic Tab Views */}
          <main className="flex-1 pb-20 md:pb-12">
            {welcomeBanner && (
              <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 pt-3">
                <div className="px-4 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-semibold flex items-center justify-between gap-2">
                  <span>{welcomeBanner}</span>
                  <button
                    type="button"
                    onClick={() => setWelcomeBanner('')}
                    className="text-emerald-700 dark:text-emerald-300 hover:underline font-bold cursor-pointer shrink-0"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            )}
            {/* ROLE ADMIN SEKOLAH */}
            {effectiveUser.role === 'admin' ? (
              activeTab === 'pengaturan' ? (
                <SettingsView
                  currentUser={effectiveUser}
                  currentSchool={effectiveSchool}
                  onNavigateTab={setActiveTab}
                  onUpdateProfile={handleUpdateProfile}
                  isDarkMode={isDarkMode}
                  onToggleDarkMode={setIsDarkMode}
                  language={language}
                  onChangeLanguage={setLanguage}
                  onLogout={handleLogout}
                />
              ) : (
                <AdminDashboardView
                  currentUser={effectiveUser}
                  currentSchool={effectiveSchool}
                  onNavigateTab={setActiveTab}
                  initialAdminTab={
                    activeTab === 'admin_pengguna'
                      ? 'pengguna'
                      : activeTab === 'admin_kurikulum'
                      ? 'kurikulum'
                      : activeTab === 'admin_monitoring'
                      ? 'monitoring'
                      : activeTab === 'admin_sistem'
                      ? 'sistem'
                      : 'ikhtisar'
                  }
                />
              )
            ) : effectiveUser.role === 'guru' ? (
              /* ROLE GURU / PENGAJAR SPECIFIC VIEWS */
              <>
                {activeTab === 'beranda' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="ikhtisar"
                  />
                )}

                {activeTab === 'jadwal_guru' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="jadwal"
                  />
                )}

                {activeTab === 'manajemen_kelas' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="nilai"
                  />
                )}

                {activeTab === 'bank_soal' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="cbt"
                  />
                )}

                {activeTab === 'kelola_materi' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="materi"
                  />
                )}

                {activeTab === 'laporan_pertemuan' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="laporan"
                  />
                )}

                {activeTab === 'kelola_tugas' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="tugas"
                  />
                )}

                {activeTab === 'presensi_guru' && (
                  <TeacherDashboardView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    initialTeacherTab="presensi"
                  />
                )}

                {activeTab === 'pengaturan' && (
                  <SettingsView 
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    onUpdateProfile={handleUpdateProfile}
                    isDarkMode={isDarkMode}
                    onToggleDarkMode={setIsDarkMode}
                    language={language}
                    onChangeLanguage={setLanguage}
                    onLogout={handleLogout}
                  />
                )}
              </>
            ) : (
              /* ROLE SISWA VIEWS */
              <>
                {activeTab === 'beranda' && (
                  <DashboardView
                    currentUser={effectiveUser}
                    onOpenAttendance={() => setIsAttendanceModalOpen(true)}
                    onStartExam={handleStartExam}
                    onOpenSimulation={handleOpenSimulation}
                    onOpenModulAjar={handleOpenModulAjar}
                    onNavigateTab={setActiveTab}
                    onNavigateToCourse={handleNavigateToCourse}
                    hasCheckedIn={hasCheckedIn}
                    todayCheckInTime={todayCheckInTime}
                  />
                )}

                {activeTab === 'kehadiran' && (
                  <AttendanceView
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    hasCheckedIn={hasCheckedIn}
                    todayCheckInTime={todayCheckInTime}
                    onOpenAttendanceModal={() => setIsAttendanceModalOpen(true)}
                  />
                )}

                {activeTab === 'ujian' && (
                  <ExamsListView
                    currentUser={effectiveUser}
                    onStartExam={handleStartExam}
                    onNavigateToCourse={handleNavigateToCourse}
                  />
                )}

                {activeTab === 'lab_simulasi' && (
                  <InteractiveSimulations
                    key={activeSimInitial}
                    initialTab={activeSimInitial}
                  />
                )}

                {activeTab === 'kelas' && (
                  <CoursesView 
                    currentUser={effectiveUser}
                    onOpenSimulation={handleOpenSimulation}
                    onOpenModulAjar={handleOpenModulAjar}
                    onNavigateTab={setActiveTab}
                    initialCourseId={selectedCourseForView}
                    initialChapterId={selectedChapterForView}
                    onClearInitialCourse={() => {
                      setSelectedCourseForView(null);
                      setSelectedChapterForView(null);
                    }}
                  />
                )}

                {activeTab === 'tugas' && (
                  <AssignmentsView
                    currentUser={effectiveUser}
                    onNavigateToCourse={handleNavigateToCourse}
                  />
                )}

                {activeTab === 'konseling' && (
                  <CounselingView currentUser={effectiveUser} />
                )}

                {activeTab === 'jadwal' && (
                  <ScheduleView currentUser={effectiveUser} />
                )}

                {activeTab === 'rapor' && (
                  <ReportCardView currentUser={effectiveUser} />
                )}

                {activeTab === 'pengaturan' && (
                  <SettingsView 
                    currentUser={effectiveUser}
                    currentSchool={effectiveSchool}
                    onNavigateTab={setActiveTab}
                    onUpdateProfile={handleUpdateProfile}
                    isDarkMode={isDarkMode}
                    onToggleDarkMode={setIsDarkMode}
                    language={language}
                    onChangeLanguage={setLanguage}
                    onLogout={handleLogout}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Visible only on smartphones < 768px) */}
      <nav className={`md:hidden fixed bottom-0 inset-x-0 backdrop-blur-md border-t z-40 px-2 py-1.5 flex items-center justify-around shadow-lg transition-colors ${
        isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
      }`}>
        {effectiveUser.role === 'admin' ? (
          <>
            <button
              onClick={() => setActiveTab('beranda')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer ${
                activeTab === 'beranda' ? 'text-[#0284c7] font-bold' : 'text-slate-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px]">Admin</span>
            </button>
            <button
              onClick={() => setActiveTab('admin_pengguna')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer ${
                activeTab === 'admin_pengguna' ? 'text-[#0284c7] font-bold' : 'text-slate-500'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="text-[10px]">Pengguna</span>
            </button>
            <button
              onClick={() => setActiveTab('admin_kurikulum')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer ${
                activeTab === 'admin_kurikulum' ? 'text-[#0284c7] font-bold' : 'text-slate-500'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-[10px]">Jadwal</span>
            </button>
            <button
              onClick={() => setActiveTab('admin_monitoring')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer ${
                activeTab === 'admin_monitoring' ? 'text-[#0284c7] font-bold' : 'text-slate-500'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="text-[10px]">Monitoring</span>
            </button>
            <button
              onClick={() => setActiveTab('admin_sistem')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer ${
                activeTab === 'admin_sistem' ? 'text-[#0284c7] font-bold' : 'text-slate-500'
              }`}
            >
              <Sliders className="w-5 h-5" />
              <span className="text-[10px]">Sistem</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('beranda')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'beranda' ? 'text-[#0284c7] dark:text-sky-400 font-bold' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px]">Beranda</span>
            </button>

            <button
              onClick={() => setActiveTab(effectiveUser.role === 'guru' ? 'manajemen_kelas' : 'jadwal')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === (effectiveUser.role === 'guru' ? 'manajemen_kelas' : 'jadwal') ? 'text-[#0284c7] dark:text-sky-400 font-bold' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {effectiveUser.role === 'guru' ? <GraduationCap className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
              <span className="text-[10px]">{effectiveUser.role === 'guru' ? 'Nilai' : 'Jadwal'}</span>
            </button>

            {/* Floating Center Action: Presensi Kamera Selfie / Mengajar */}
            <button
              type="button"
              disabled={isStudentAttendanceLocked}
              onClick={() => {
                if (!isStudentAttendanceLocked) setIsAttendanceModalOpen(true);
              }}
              className={`flex flex-col items-center -mt-4 p-2 rounded-full shadow-lg transition-transform ring-4 ring-white dark:ring-slate-900 ${
                isStudentAttendanceLocked
                  ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white active:scale-95 cursor-pointer'
              }`}
              title={
                effectiveUser.role === 'guru'
                  ? 'Presensi mengajar guru'
                  : isStudentAttendanceLocked
                  ? hasCheckedIn
                    ? 'Presensi hari ini sudah tercatat'
                    : 'Waktu presensi berakhir'
                  : 'Presensi kamera selfie'
              }
            >
              {isStudentAttendanceLocked ? <Lock className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setActiveTab(effectiveUser.role === 'guru' ? 'bank_soal' : 'kelas')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === (effectiveUser.role === 'guru' ? 'bank_soal' : 'kelas') ? 'text-[#0284c7] dark:text-sky-400 font-bold' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {effectiveUser.role === 'guru' ? <FileText className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
              <span className="text-[10px]">{effectiveUser.role === 'guru' ? 'Bank CBT' : 'Materi'}</span>
            </button>

            <button
              onClick={() => setActiveTab('pengaturan')}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'pengaturan' ? 'text-[#0284c7] dark:text-sky-400 font-bold' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="text-[10px]">Pengaturan</span>
            </button>
          </>
        )}
      </nav>

      {/* CBT Exam Modal */}
      {activeExam && (
        <CBTExamModal
          exam={activeExam}
          studentName={effectiveUser.name}
          existingSubmission={getStudentCBTSubmission(
            activeExam.id,
            effectiveUser.id,
            effectiveUser.nisn
          )}
          onSubmitResult={(result) =>
            submitStudentCBT({
              examId: activeExam.id,
              examTitle: activeExam.title,
              subject: activeExam.subject,
              studentId: effectiveUser.id,
              studentNisn: effectiveUser.nisn,
              studentName: effectiveUser.name,
              className: effectiveUser.className,
              score: result.score,
              correctCount: result.correctCount,
              totalQuestions: result.totalQuestions,
              answers: result.answers,
            })
          }
          onClose={() => setActiveExam(null)}
        />
      )}

      {/* Attendance Verification Modal with Real Camera Snapshot */}
      {isAttendanceModalOpen && (
        <AttendanceModal
          currentUser={effectiveUser}
          currentSchool={effectiveSchool}
          hasCheckedIn={hasCheckedIn}
          onSuccessCheckIn={handleSuccessCheckIn}
          onClose={() => setIsAttendanceModalOpen(false)}
        />
      )}

      {/* Modul Ajar Interactive Modal (Direct Reading Without Downloading PDF) */}
      {activeModulAjar && (
        <ModulAjarModal
          modul={activeModulAjar}
          initialChapterId={activeModulChapterId}
          currentUser={effectiveUser}
          onClose={() => {
            setActiveModulAjar(null);
            setActiveModulChapterId(null);
          }}
          onOpenSimulation={handleOpenSimulation}
        />
      )}

      {/* Login & Session Authentication Modal */}
      <LoginModal
        isOpen={!isAuthenticated}
        onLoginSuccess={handleLoginSuccess}
        currentSchool={effectiveSchool}
      />
    </div>
  );
}
