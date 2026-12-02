import React, { useState, useEffect } from 'react';
import {
  Bell,
  Menu,
  CheckCircle2,
  AlertCircle,
  Clock,
  School,
  X,
  Settings,
  Sun,
  Moon,
  LogOut,
  Check,
  Lock,
} from 'lucide-react';
import { UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import { evaluateAttendanceWindow } from '../utils/attendanceRules';
import { getStudentAcademicContext } from '../utils/directoryUtils';

interface HeaderProps {
  currentUser: UserProfile;
  currentSchool: string;
  onSwitchSchool: (school: string) => void;
  onOpenAttendance: () => void;
  onOpenSettings?: () => void;
  onToggleMobileMenu?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
  hasCheckedIn?: boolean;
}

const getShortClassLabel = (user: UserProfile): string => {
  if (user.role === 'admin') return 'Administrator Sistem';
  if (user.role === 'guru') return `Guru ${user.assignedSubject || 'Kimia Peminatan'}`;
  const raw = user.className || '';
  const match = raw.match(/\b(XII|XI|X)\s+(MIPA|IPS)\s+\d+\b/i);
  if (match) return match[0].toUpperCase();
  return raw.replace(/^Kelas\s+/i, '').trim() || 'XI MIPA 1';
};

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentSchool,
  onOpenAttendance,
  onOpenSettings,
  onToggleMobileMenu,
  isDarkMode = false,
  onToggleDarkMode,
  onLogout,
  hasCheckedIn = false,
}) => {
  const { state, getUserCheckInStatus } = useLMS();
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const evalWin = evaluateAttendanceWindow(state.systemConfig, nowTick);
  const persistedCheckIn = getUserCheckInStatus(currentUser);
  const effectiveCheckedIn = hasCheckedIn || persistedCheckIn.checkedIn;
  const isStudent = currentUser.role === 'siswa_mipa';
  const isBlockedPastDeadline = isStudent && !effectiveCheckedIn && evalWin.isPastDeadline;
  const isAttendanceLocked = isStudent && (effectiveCheckedIn || isBlockedPastDeadline);

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Modul Fisika & Kimia Siap Dipelajari',
      desc: 'Materi Dinamika Newton dan Titrasi Asam Basa lengkap dapat langsung dibaca.',
      time: 'Baru saja',
      type: 'info',
      read: false,
    },
    {
      id: 2,
      title: 'PTS Kimia Peminatan & CBT',
      desc: 'Jadwal ujian penilaian tengah semester akan berlangsung pukul 13.00 WIB.',
      time: '25 menit lalu',
      type: 'warning',
      read: false,
    },
    {
      id: 3,
      title: 'Presensi Kamera Selfie Aktif',
      desc: `Silakan ambil foto selfie kehadiran harian sebelum pukul ${evalWin.deadlineTimeLabel} WIB.`,
      time: '40 menit lalu',
      type: 'info',
      read: true,
    },
  ]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isAdmin = currentUser.role === 'admin';
  const isTeacher = currentUser.role === 'guru';
  const studentCtx = getStudentAcademicContext(currentUser);
  const shortClass = getShortClassLabel(currentUser);
  const firstName = isAdmin || isTeacher ? currentUser.name : currentUser.name.split(' ')[0];

  return (
    <header
      className={`border-b px-3 sm:px-5 lg:px-6 py-3 sticky top-0 z-20 shadow-2xs transition-colors ${
        isDarkMode
          ? 'bg-slate-900 border-slate-800 text-slate-100'
          : 'bg-white border-slate-200/80 text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left Section: Mobile Menu Trigger + Avatar + Aligned User Context */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className={`md:hidden p-2 rounded-xl transition-colors cursor-pointer border shrink-0 ${
                isDarkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-slate-200'
              }`}
              aria-label="Buka Menu Navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              onClick={onOpenSettings}
              title="Buka Pengaturan Profil"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-sky-500/30 shrink-0 cursor-pointer"
            />
          ) : (
            <button
              type="button"
              onClick={onOpenSettings}
              title="Buka Pengaturan Profil"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-400 text-slate-950 font-bold flex items-center justify-center text-sm ring-2 ring-amber-300/40 shrink-0 cursor-pointer"
            >
              {currentUser.name.charAt(0)}
            </button>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium truncate">
              <School className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
              <span className={`font-semibold truncate ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                {currentSchool}
              </span>
              <span className="hidden sm:inline text-slate-400" aria-hidden="true">·</span>
              <span className={`hidden sm:inline truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAdmin
                  ? 'Portal Administrasi & Master Data'
                  : isTeacher
                  ? 'Kurikulum Merdeka · Portal Pendidik'
                  : `Kurikulum Merdeka ${studentCtx.phaseLabel} · ${studentCtx.major}`}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-0.5 min-w-0">
              <h1
                className={`text-base sm:text-lg lg:text-xl font-bold tracking-tight truncate ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Halo, {firstName}
              </h1>
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-medium truncate ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span aria-hidden="true">·</span>
                <span className={`font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {shortClass}
                </span>
                <span className="hidden lg:inline" aria-hidden="true">·</span>
                <span className="hidden lg:inline tabular-nums">
                  {isAdmin || isTeacher ? 'NIP' : 'NISN'} {currentUser.nisn}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Quick Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

          {!isAdmin && (
            <button
              type="button"
              disabled={isAttendanceLocked}
              onClick={() => {
                if (!isAttendanceLocked) onOpenAttendance();
              }}
              className={`h-9 flex items-center gap-1.5 px-2.5 sm:px-3.5 rounded-xl text-xs font-bold transition-colors shadow-2xs whitespace-nowrap shrink-0 ${
                effectiveCheckedIn
                  ? isStudent
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed opacity-90'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                  : isBlockedPastDeadline
                  ? 'bg-rose-100 text-rose-700 border border-rose-200 cursor-not-allowed opacity-90'
                  : 'bg-amber-500 hover:bg-amber-600 text-white cursor-pointer'
              }`}
              title={
                isTeacher
                  ? 'Presensi mengajar guru harian'
                  : isBlockedPastDeadline
                  ? `Waktu presensi berakhir (${evalWin.deadlineTimeLabel} WIB). Konfirmasi ke guru/admin.`
                  : effectiveCheckedIn
                  ? 'Presensi hari ini sudah tercatat dan terkunci'
                  : 'Presensi kamera selfie harian'
              }
            >
              {effectiveCheckedIn ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : isBlockedPastDeadline ? (
                <Lock className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Clock className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {effectiveCheckedIn
                  ? 'Sudah Presensi'
                  : isBlockedPastDeadline
                  ? 'Presensi Berakhir'
                  : isTeacher
                  ? 'Presensi Mengajar'
                  : 'Presensi Selfie'}
              </span>
              <span className="sm:hidden">
                {effectiveCheckedIn ? 'Hadir' : isBlockedPastDeadline ? 'Ditutup' : 'Presensi'}
              </span>
            </button>
          )}

          {onToggleDarkMode && (
            <button
              type="button"
              onClick={onToggleDarkMode}
              className={`h-9 w-9 flex items-center justify-center rounded-xl transition-colors border cursor-pointer shrink-0 ${
                isDarkMode
                  ? 'bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title={isDarkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
              aria-label="Mode Gelap / Terang"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className={`hidden sm:flex h-9 w-9 items-center justify-center rounded-xl transition-colors border cursor-pointer shrink-0 ${
                isDarkMode
                  ? 'text-slate-300 hover:text-sky-400 hover:bg-slate-800 border-slate-700'
                  : 'text-slate-600 hover:text-[#0284c7] hover:bg-sky-50 border-slate-200'
              }`}
              title="Pengaturan Akun & Pembelajaran"
              aria-label="Pengaturan"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors border cursor-pointer shrink-0 ${
                isDarkMode
                  ? 'text-rose-400 hover:text-white hover:bg-rose-900/40 border-rose-800/60'
                  : 'text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200'
              }`}
              title="Keluar / Ganti Akun"
              aria-label="Keluar dari Akun"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}

          {/* Notification Bell Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative h-9 w-9 flex items-center justify-center rounded-xl transition-colors border cursor-pointer shrink-0 ${
                isDarkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-slate-200'
              }`}
              aria-label="Notifikasi"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div
                className={`absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl shadow-2xl border p-4 z-50 ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-100'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">Pemberitahuan</span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] bg-sky-100 text-[#0284c7] font-semibold px-2 py-0.5 rounded-md tabular-nums">
                        {unreadCount} baru
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllRead}
                        className="text-[11px] text-[#0284c7] hover:underline font-medium cursor-pointer"
                      >
                        Tandai dibaca
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Tutup Pemberitahuan"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`py-3 flex gap-3 ${n.read ? 'opacity-65' : 'opacity-100'}`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {n.type === 'warning' ? (
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-bold leading-snug">{n.title}</p>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">{n.desc}</p>
                        <span className="text-[10px] text-slate-400 block mt-1">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
