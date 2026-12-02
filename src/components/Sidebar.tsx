import React, { useEffect } from 'react';
import {
  Home,
  UserCheck,
  FileText,
  BookOpen,
  Briefcase,
  Calendar,
  Award,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  School,
  X,
  BadgeCheck,
  Settings,
  LogOut,
  ClipboardList,
  Users,
  BarChart3,
  Sliders,
} from 'lucide-react';
import { UserProfile } from '../types';
import { getStudentAcademicContext } from '../utils/directoryUtils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  onLogout?: () => void;
}

const getShortClassLabel = (user: UserProfile): string => {
  const raw = user.className || '';
  const match = raw.match(/\b(XII|XI|X)\s+(MIPA|IPS)\s+\d+\b/i);
  if (match) return match[0].toUpperCase();
  return raw.replace(/^Kelas\s+/i, '').trim() || 'XI MIPA 1';
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  isMobileOpen = false,
  onCloseMobile,
  onLogout,
}) => {
  const isAdmin = currentUser.role === 'admin';
  const isTeacher = currentUser.role === 'guru';
  const studentCtx = getStudentAcademicContext(currentUser);
  const shortClass = isAdmin || isTeacher ? getShortClassLabel(currentUser) : studentCtx.rombel;

  useEffect(() => {
    if (!isMobileOpen || !onCloseMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  const adminMenuItems = [
    { id: 'beranda', label: 'Dashboard Admin', icon: Home },
    { id: 'admin_pengguna', label: 'Pengguna & Rombel', icon: Users },
    { id: 'admin_kurikulum', label: 'Kurikulum & Jadwal', icon: Calendar },
    { id: 'admin_monitoring', label: 'Monitoring & e-Rapor', icon: BarChart3 },
    { id: 'admin_sistem', label: 'Agenda & Sistem', icon: Sliders },
    { id: 'pengaturan', label: 'Pengaturan Akun', icon: Settings },
  ];

  const teacherMenuItems = [
    { id: 'beranda', label: 'Dashboard Guru', icon: Home },
    { id: 'jadwal_guru', label: 'Jadwal Mengajar', icon: Calendar },
    { id: 'kelola_materi', label: 'Kelola Materi Berurutan', icon: BookOpen },
    { id: 'kelola_tugas', label: 'Kelola Tugas & PR', icon: Briefcase },
    { id: 'bank_soal', label: 'Bank Soal & CBT', icon: FileText },
    { id: 'laporan_pertemuan', label: 'Laporan Pertemuan KBM', icon: ClipboardList },
    { id: 'presensi_guru', label: 'Kehadiran Kelas', icon: UserCheck },
    { id: 'manajemen_kelas', label: 'Input Nilai & CP', icon: GraduationCap },
    { id: 'pengaturan', label: 'Pengaturan Akun', icon: Settings },
  ];

  const isIpsStudent = studentCtx.major === 'IPS';
  const studentMenuItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'jadwal', label: 'Jadwal Pelajaran', icon: Calendar },
    {
      id: 'kelas',
      label: isIpsStudent ? 'Kelas & Materi IPS' : 'Kelas & Materi MIPA',
      icon: BookOpen,
    },
    { id: 'tugas', label: 'Tugas & PR Sekolah', icon: Briefcase },
    { id: 'ujian', label: 'Ujian CBT & Asesmen', icon: FileText },
    { id: 'kehadiran', label: 'Kehadiran Siswa', icon: UserCheck },
    { id: 'rapor', label: 'Nilai & e-Rapor', icon: Award },
    { id: 'konseling', label: 'Konseling & Karir (BK)', icon: HeartHandshake },
    { id: 'lab_simulasi', label: 'Lab Sains Virtual', icon: FlaskConical },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  const menuItems = isAdmin
    ? adminMenuItems
    : isTeacher
    ? teacherMenuItems
    : studentMenuItems;

  const handleTabClick = (itemId: string) => {
    setActiveTab(itemId);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#0284c7] via-[#0369a1] to-[#075985] text-white">
      {/* Brand Logo Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
            <School className="w-5 h-5 text-[#0284c7]" />
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-sm lg:text-base tracking-tight text-white leading-tight truncate">
              {currentUser.school || 'SMAN 25 Jakarta'}
            </h1>
            <p className="text-[11px] text-sky-200 truncate">
              {isAdmin
                ? 'Panel Administrasi Sekolah'
                : isTeacher
                ? 'Portal Pendidik & LMS'
                : 'Portal E-Learning SMA'}
            </p>
          </div>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="md:hidden p-1.5 hover:bg-white/20 rounded-lg text-white cursor-pointer shrink-0"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Compact Profile Summary Card */}
      <div className="p-3.5 mx-3 mt-3 bg-white/10 rounded-2xl border border-white/15 shrink-0">
        <div className="flex items-center gap-2.5">
          {currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-white/30 shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-bold flex items-center justify-center text-sm ring-2 ring-white/30 shrink-0">
              {currentUser.name.charAt(0)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-white truncate block">
                {currentUser.name}
              </span>
              <BadgeCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            </div>
            <span className="text-[10px] text-amber-200 font-semibold block truncate">
              {isAdmin
                ? currentUser.jobTitle || 'Administrator Sistem'
                : isTeacher
                ? `Guru ${currentUser.assignedSubject || 'Kimia Peminatan'}`
                : `Siswa Kelas ${studentCtx.gradeNumber} Jurusan ${studentCtx.major}`}
            </span>
            <span className="text-[10px] text-sky-200 block truncate font-mono tabular-nums">
              {isAdmin || isTeacher ? `NIP: ${currentUser.nisn}` : `NISN: ${currentUser.nisn}`}
            </span>
          </div>
        </div>

        <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[10px]">
          <span className="text-sky-200 shrink-0">
            {isAdmin ? 'Unit:' : isTeacher ? 'Mengajar:' : 'Rombel:'}
          </span>
          <span className="font-bold bg-sky-900/60 text-sky-100 px-2 py-0.5 rounded-md truncate">
            {isAdmin
              ? 'TU & Kurikulum'
              : isTeacher
              ? currentUser.assignedClasses?.join(' & ') || 'XI MIPA 1 & 2'
              : shortClass}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        <div>
          <div className="px-3 pb-1.5 text-[10px] font-semibold text-sky-200/90 uppercase tracking-wider truncate">
            {isAdmin
              ? 'Administrasi & Master Data'
              : isTeacher
              ? 'Menu Pengajar & Pendidik'
              : `Menu Siswa Kelas ${studentCtx.gradeRoman} ${studentCtx.major}`}
          </div>
          <nav className="space-y-1" aria-label="Navigasi Utama">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs lg:text-[13px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/20 text-white font-bold shadow-2xs ring-1 ring-white/25 pl-4'
                      : 'text-sky-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-400 rounded-r-full" />
                  )}

                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-amber-300' : 'text-sky-200'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.id === 'ujian' && (
                    <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.5 rounded-md shrink-0">
                      CBT
                    </span>
                  )}
                  {item.id === 'lab_simulasi' && (
                    <span className="text-[10px] bg-emerald-400 text-slate-950 font-bold px-1.5 py-0.5 rounded-md shrink-0">
                      Sains
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {onLogout && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                if (onCloseMobile) onCloseMobile();
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs lg:text-[13px] font-semibold text-rose-100 hover:bg-rose-500/25 hover:text-white transition-colors cursor-pointer border border-rose-300/20"
            >
              <LogOut className="w-4 h-4 text-rose-200 shrink-0" />
              <span className="truncate">Keluar dari Akun</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-white/10 bg-black/10 shrink-0 text-center text-[10px] text-sky-200 truncate">
        {isAdmin || isTeacher
          ? `Kurikulum Merdeka · ${currentUser.school}`
          : `Kurikulum Merdeka ${studentCtx.phaseLabel} · ${currentUser.school}`}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop & Tablet Sticky Sidebar */}
      <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 h-screen sticky top-0 shadow-lg z-30 select-none flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex" role="dialog" aria-modal="true" aria-label="Menu Navigasi Mobile">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
