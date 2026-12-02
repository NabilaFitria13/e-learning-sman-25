import {
  ClassRombelRecord,
  PersistedLMSState,
  PersistedUserProfile,
  SchoolSystemConfig,
  StudentGradeRecord,
  TeacherDirectoryRecord,
  UserProfile,
} from '../types';
import {
  CURRENT_STUDENT_XI_IPA,
  DEMO_ACCOUNTS,
  INITIAL_CLASS_ROOMS,
  INITIAL_DIRECTORY_STUDENTS,
  INITIAL_SYSTEM_CONFIG,
  INITIAL_TEACHER_RECORDS,
} from '../data/mockData';
import { extractGradeLevel, extractMajorLabel } from '../utils/directoryUtils';
import {
  LMS_STORAGE_KEY,
  resolvePersistedUserProfile,
} from './lmsPersistence';

export interface ActiveSession {
  id: string;
  deviceName: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  browser: string;
  ipAddress: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface LoginDirectoryContext {
  teachers?: TeacherDirectoryRecord[];
  students?: StudentGradeRecord[];
  classRooms?: ClassRombelRecord[];
  systemConfig?: SchoolSystemConfig;
}

const TOKEN_KEY = 'sman25_elearning_token';
const USER_KEY = 'sman25_elearning_user';
const SESSIONS_KEY = 'sman25_elearning_sessions';
const PASSWORD_STORE_KEY = 'sman25_elearning_passwords';

function buildStudentEmailVariants(name: string): { primary: string; legacy: string } {
  const clean = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '');
  const legacy = name.trim().toLowerCase().replace(/[^a-z0-9]/g, '.');
  return {
    primary: `${clean || 'siswa'}@sman25jkt.sch.id`,
    legacy: `${legacy || 'siswa'}@sman25jkt.sch.id`,
  };
}

function resolveSemesterLabel(className: string, baseSemester?: string): string {
  const grade = extractGradeLevel(className);
  const phase = grade === 'X' ? 'Fase E' : grade === 'XII' ? 'Fase F Lanjut' : 'Fase F';
  if (baseSemester) {
    if (baseSemester.includes('Fase')) {
      return baseSemester.replace(/\(Fase[^)]*\)/i, `(${phase})`);
    }
    return `${baseSemester} (${phase})`;
  }
  return `Semester Ganjil 2026/2027 (${phase})`;
}

function readPersistedProfilesFromStorage(): Record<string, PersistedUserProfile> {
  try {
    const raw = localStorage.getItem(LMS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<PersistedLMSState>;
    return parsed?.userProfiles || {};
  } catch {
    return {};
  }
}

function overlayPersistedProfile(
  user: UserProfile,
  profiles?: Record<string, PersistedUserProfile>
): UserProfile {
  const source = profiles || readPersistedProfilesFromStorage();
  const saved = resolvePersistedUserProfile(source, user);
  if (!saved) return user;
  return {
    ...user,
    ...(saved.name !== undefined && saved.name.trim() !== '' ? { name: saved.name } : {}),
    ...(saved.email !== undefined ? { email: saved.email } : {}),
    ...(saved.phone !== undefined ? { phone: saved.phone } : {}),
    ...(saved.parentPhone !== undefined ? { parentPhone: saved.parentPhone } : {}),
    ...(saved.bio !== undefined ? { bio: saved.bio } : {}),
    ...(saved.avatarUrl !== undefined
      ? { avatarUrl: saved.avatarUrl === '' ? undefined : saved.avatarUrl }
      : {}),
  };
}

// Seed initial companion device sessions so user can monitor and manage multi-sessions
const INITIAL_MOCK_SESSIONS: ActiveSession[] = [
  {
    id: 'sess_browser_current',
    deviceName: 'Google Chrome Desktop (Windows 11)',
    deviceType: 'desktop',
    browser: 'Chrome 131.0 (Windows)',
    ipAddress: '182.253.160.84 (Telkom Indonesia)',
    location: 'Jakarta Barat, DKI Jakarta, ID',
    lastActive: 'Aktif sekarang',
    isCurrent: true,
  },
  {
    id: 'sess_companion_samsung',
    deviceName: 'Samsung Galaxy S24 Ultra (Android 15)',
    deviceType: 'mobile',
    browser: 'SMAN25 E-Learning App v2.4',
    ipAddress: '114.122.39.112 (Telkomsel 5G)',
    location: 'Jakarta Barat, DKI Jakarta, ID',
    lastActive: '25 menit yang lalu',
    isCurrent: false,
  },
  {
    id: 'sess_companion_tablet',
    deviceName: 'Samsung Galaxy Tab S9 (CBT Exam Lab)',
    deviceType: 'tablet',
    browser: 'SMAN25 Safe Exam Browser',
    ipAddress: '192.168.25.104 (Wi-Fi SMAN 25 Lab 2)',
    location: 'Grogol Petamburan, Jakarta Barat, ID',
    lastActive: 'Kemarin, 14.15 WIB',
    isCurrent: false,
  },
];

export const authService = {
  getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },

  setToken(token: string) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {}
  },

  clearToken() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {}
  },

  getCachedUser(): UserProfile | null {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setCachedUser(user: UserProfile) {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {}
  },

  // =========================================================================
  // CLIENT-SIDE AUTHENTICATION OVER FULL MASTER DIRECTORY (GURU & SISWA X–XII)
  // =========================================================================
  async login(
    identifier: string,
    password: string,
    directoryContext?: LoginDirectoryContext
  ): Promise<{ success: boolean; user?: UserProfile; token?: string; error?: string }> {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanId) {
      return {
        success: false,
        error: 'Harap masukkan NIP (Guru), atau NISN / Nama / Email Sekolah (Siswa) yang terdaftar.',
      };
    }
    if (!cleanPass) {
      return { success: false, error: 'Harap masukkan kata sandi akun Anda.' };
    }

    // Periksa password yang tersimpan di localStorage (jika sudah diubah)
    let savedPasswords: Record<string, string> = {};
    try {
      const pStore = localStorage.getItem(PASSWORD_STORE_KEY);
      if (pStore) savedPasswords = JSON.parse(pStore);
    } catch {}

    // Kumpulkan sumber data master: live context -> localStorage -> seed master
    let persisted: {
      teacherRecords?: TeacherDirectoryRecord[];
      studentRecords?: StudentGradeRecord[];
      classRooms?: ClassRombelRecord[];
      systemConfig?: SchoolSystemConfig;
      userProfiles?: Record<string, PersistedUserProfile>;
      deletedTeacherIds?: string[];
      deletedStudentIds?: string[];
      deletedClassRoomIds?: string[];
    } | null = null;
    try {
      const persistedRaw = localStorage.getItem(LMS_STORAGE_KEY);
      if (persistedRaw) persisted = JSON.parse(persistedRaw);
    } catch {
      persisted = null;
    }

    const deletedTeacherSet = new Set(persisted?.deletedTeacherIds || []);
    const deletedStudentSet = new Set(persisted?.deletedStudentIds || []);
    const deletedRoomSet = new Set(persisted?.deletedClassRoomIds || []);

    const hasExplicitTeachers =
      Boolean(directoryContext?.teachers) || Array.isArray(persisted?.teacherRecords);
    const baseTeachers =
      directoryContext?.teachers !== undefined
        ? directoryContext.teachers
        : Array.isArray(persisted?.teacherRecords)
        ? persisted.teacherRecords
        : INITIAL_TEACHER_RECORDS;

    const allTeachers: TeacherDirectoryRecord[] = (
      hasExplicitTeachers ? baseTeachers : INITIAL_TEACHER_RECORDS
    ).filter((t) => !deletedTeacherSet.has(t.id));

    const hasExplicitStudents =
      Boolean(directoryContext?.students) || Array.isArray(persisted?.studentRecords);
    const baseStudents =
      directoryContext?.students !== undefined
        ? directoryContext.students
        : Array.isArray(persisted?.studentRecords)
        ? persisted.studentRecords
        : INITIAL_DIRECTORY_STUDENTS;

    const allStudents: StudentGradeRecord[] = (
      hasExplicitStudents ? baseStudents : INITIAL_DIRECTORY_STUDENTS
    ).filter((s) => !deletedStudentSet.has(s.id));

    const hasExplicitRooms =
      Boolean(directoryContext?.classRooms) || Array.isArray(persisted?.classRooms);
    const rooms = (
      hasExplicitRooms
        ? directoryContext?.classRooms ?? persisted?.classRooms ?? INITIAL_CLASS_ROOMS
        : INITIAL_CLASS_ROOMS
    ).filter((r) => !deletedRoomSet.has(r.id));

    const sysConfig =
      directoryContext?.systemConfig || persisted?.systemConfig || INITIAL_SYSTEM_CONFIG;
    const activeRoomSet = new Set(
      rooms.filter((r) => r.isActiveKbm !== false).map((r) => r.name)
    );

    let matchedUser: UserProfile | null = null;
    let expectedPassword = 'siswa123';

    const buildTeacherProfile = (t: TeacherDirectoryRecord): UserProfile => {
      const scopedClasses =
        activeRoomSet.size > 0
          ? t.assignedClasses.filter((cls) => activeRoomSet.has(cls))
          : t.assignedClasses;
      const resolvedClasses =
        scopedClasses.length > 0
          ? scopedClasses
          : t.assignedClasses.length > 0
          ? t.assignedClasses
          : ['XI MIPA 1', 'XI MIPA 2'];
      const primarySubject = t.subjects[0] || 'Kimia Peminatan';
      const demoGuru = DEMO_ACCOUNTS.guru?.user;
      const isDefaultDemoGuru =
        t.nip === demoGuru?.nisn || t.email.toLowerCase() === demoGuru?.email.toLowerCase();

      return {
        id: isDefaultDemoGuru ? demoGuru.id : t.id,
        name: t.name,
        role: 'guru',
        school: sysConfig.schoolName || 'SMAN 25 Jakarta Barat',
        className: `Pengajar ${primarySubject}`,
        major: extractMajorLabel(resolvedClasses[0] || 'XI MIPA 1', 'MIPA'),
        nisn: t.nip,
        email: t.email,
        phone: t.phone || '0811-2345-6789',
        parentPhone: '-',
        bio: t.isHomeroomTeacher && t.homeroomClass
          ? `Guru Pengampu ${t.subjects.join(', ')} · Wali Kelas ${t.homeroomClass}.`
          : `Guru Pengampu ${t.subjects.join(', ')} (${resolvedClasses.join(', ')}).`,
        avatarUrl:
          isDefaultDemoGuru && demoGuru.avatarUrl
            ? demoGuru.avatarUrl
            : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
        semester: sysConfig.activeSemester || 'Semester Ganjil 2026/2027 (Fase F)',
        academicYear: sysConfig.academicYear || '2026/2027',
        assignedSubject: primarySubject,
        assignedClasses: resolvedClasses,
      };
    };

    const buildStudentProfile = (s: StudentGradeRecord): UserProfile => {
      const matchedRoom = rooms.find((r) => r.name === s.className);
      const resolvedMajor = extractMajorLabel(s.className, s.major || matchedRoom?.major);
      const emails = buildStudentEmailVariants(s.name);
      const demoStudent = DEMO_ACCOUNTS.siswa_mipa?.user;
      const isDefaultDemoStudent = s.nisn === demoStudent?.nisn;

      return {
        id: isDefaultDemoStudent ? demoStudent.id : s.id,
        name: s.name,
        role: 'siswa_mipa',
        school: sysConfig.schoolName || 'SMAN 25 Jakarta Barat',
        className: s.className,
        major: resolvedMajor,
        nisn: s.nisn,
        email: isDefaultDemoStudent ? demoStudent.email : emails.primary,
        phone: isDefaultDemoStudent ? demoStudent.phone : '0812-3456-7890',
        parentPhone: isDefaultDemoStudent ? demoStudent.parentPhone : '0812-9876-5432',
        bio: `Siswa Kelas ${s.className} (Jurusan ${resolvedMajor}) SMAN 25 Jakarta.`,
        avatarUrl:
          isDefaultDemoStudent && demoStudent.avatarUrl
            ? demoStudent.avatarUrl
            : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
        semester: resolveSemesterLabel(s.className, sysConfig.activeSemester),
        academicYear: sysConfig.academicYear || '2026/2027',
      };
    };

    // Helper to resolve saved email/name overrides for any account
    const matchesPersistedProfileExact = (userRef: { id?: string; nisn?: string }) => {
      const prof = resolvePersistedUserProfile(persisted?.userProfiles, userRef);
      if (!prof) return false;
      return (
        (prof.email && prof.email.trim().toLowerCase() === cleanId) ||
        (prof.name && prof.name.trim().toLowerCase() === cleanId)
      );
    };

    const matchesPersistedProfilePartial = (userRef: { id?: string; nisn?: string }) => {
      const prof = resolvePersistedUserProfile(persisted?.userProfiles, userRef);
      if (!prof) return false;
      return (
        (prof.email && prof.email.trim().toLowerCase().includes(cleanId)) ||
        (prof.name && prof.name.trim().toLowerCase().includes(cleanId))
      );
    };

    // 1. Exact Match Check: Demo Accounts -> All Teachers -> All Students
    for (const key of Object.keys(DEMO_ACCOUNTS)) {
      const acc = DEMO_ACCOUNTS[key];
      const matchesDemo =
        acc.user.nisn.toLowerCase() === cleanId ||
        acc.user.email.toLowerCase() === cleanId ||
        acc.user.name.toLowerCase() === cleanId ||
        matchesPersistedProfileExact(acc.user);

      if (matchesDemo) {
        if (acc.user.role === 'guru') {
          const liveTeacher = allTeachers.find(
            (t) => t.nip.toLowerCase() === acc.user.nisn.toLowerCase()
          );
          if (!liveTeacher && hasExplicitTeachers) {
            return {
              success: false,
              error: `Akun guru ${acc.user.name} telah dihapus atau dinonaktifkan oleh Admin.`,
            };
          }
          if (liveTeacher?.status === 'Nonaktif') {
            return {
              success: false,
              error: `Akun guru ${liveTeacher.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
            };
          }
          matchedUser = liveTeacher ? buildTeacherProfile(liveTeacher) : acc.user;
        } else if (acc.user.role === 'siswa_mipa') {
          const liveStudent = allStudents.find(
            (s) => s.nisn.toLowerCase() === acc.user.nisn.toLowerCase()
          );
          if (!liveStudent && hasExplicitStudents) {
            return {
              success: false,
              error: `Akun siswa ${acc.user.name} telah dihapus atau dinonaktifkan oleh Admin.`,
            };
          }
          if (liveStudent?.status === 'Nonaktif') {
            return {
              success: false,
              error: `Akun siswa ${liveStudent.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
            };
          }
          matchedUser = liveStudent ? buildStudentProfile(liveStudent) : acc.user;
        } else {
          matchedUser = acc.user;
        }
        expectedPassword = savedPasswords[matchedUser.id] || acc.password;
        break;
      }
    }

    if (!matchedUser) {
      const exactTeacher = allTeachers.find(
        (t) =>
          t.nip.trim().toLowerCase() === cleanId ||
          t.email.trim().toLowerCase() === cleanId ||
          t.name.trim().toLowerCase() === cleanId ||
          matchesPersistedProfileExact({ id: t.id, nisn: t.nip })
      );
      if (exactTeacher) {
        if (exactTeacher.status === 'Nonaktif') {
          return {
            success: false,
            error: `Akun guru ${exactTeacher.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
          };
        }
        matchedUser = buildTeacherProfile(exactTeacher);
        expectedPassword = savedPasswords[matchedUser.id] || 'guru123';
      }
    }

    if (!matchedUser) {
      const exactStudent = allStudents.find((s) => {
        const emails = buildStudentEmailVariants(s.name);
        return (
          s.nisn.trim().toLowerCase() === cleanId ||
          emails.primary === cleanId ||
          emails.legacy === cleanId ||
          s.name.trim().toLowerCase() === cleanId ||
          matchesPersistedProfileExact({ id: s.id, nisn: s.nisn })
        );
      });
      if (exactStudent) {
        if (exactStudent.status === 'Nonaktif') {
          return {
            success: false,
            error: `Akun siswa ${exactStudent.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
          };
        }
        matchedUser = buildStudentProfile(exactStudent);
        expectedPassword = savedPasswords[matchedUser.id] || 'siswa123';
      }
    }

    // 2. Partial Name Match (minimal 3 karakter) jika tidak ditemukan exact match
    if (!matchedUser && cleanId.length >= 3) {
      for (const key of Object.keys(DEMO_ACCOUNTS)) {
        const acc = DEMO_ACCOUNTS[key];
        const partialHit =
          acc.user.name.toLowerCase().includes(cleanId) ||
          matchesPersistedProfilePartial(acc.user);
        if (partialHit) {
          if (acc.user.role === 'guru') {
            const liveTeacher = allTeachers.find(
              (t) => t.nip.toLowerCase() === acc.user.nisn.toLowerCase()
            );
            if (!liveTeacher && hasExplicitTeachers) continue;
            if (liveTeacher?.status === 'Nonaktif') {
              return {
                success: false,
                error: `Akun guru ${liveTeacher.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
              };
            }
            matchedUser = liveTeacher ? buildTeacherProfile(liveTeacher) : acc.user;
          } else if (acc.user.role === 'siswa_mipa') {
            const liveStudent = allStudents.find(
              (s) => s.nisn.toLowerCase() === acc.user.nisn.toLowerCase()
            );
            if (!liveStudent && hasExplicitStudents) continue;
            if (liveStudent?.status === 'Nonaktif') {
              return {
                success: false,
                error: `Akun siswa ${liveStudent.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
              };
            }
            matchedUser = liveStudent ? buildStudentProfile(liveStudent) : acc.user;
          } else {
            matchedUser = acc.user;
          }
          expectedPassword = savedPasswords[matchedUser.id] || acc.password;
          break;
        }
      }

      if (!matchedUser) {
        const partialTeacher = allTeachers.find(
          (t) =>
            t.name.toLowerCase().includes(cleanId) ||
            matchesPersistedProfilePartial({ id: t.id, nisn: t.nip })
        );
        if (partialTeacher) {
          if (partialTeacher.status === 'Nonaktif') {
            return {
              success: false,
              error: `Akun guru ${partialTeacher.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
            };
          }
          matchedUser = buildTeacherProfile(partialTeacher);
          expectedPassword = savedPasswords[matchedUser.id] || 'guru123';
        }
      }

      if (!matchedUser) {
        const partialStudent = allStudents.find((s) => {
          const emails = buildStudentEmailVariants(s.name);
          return (
            s.name.toLowerCase().includes(cleanId) ||
            emails.primary.includes(cleanId) ||
            matchesPersistedProfilePartial({ id: s.id, nisn: s.nisn })
          );
        });
        if (partialStudent) {
          if (partialStudent.status === 'Nonaktif') {
            return {
              success: false,
              error: `Akun siswa ${partialStudent.name} saat ini berstatus Nonaktif. Hubungi Tata Usaha / Admin.`,
            };
          }
          matchedUser = buildStudentProfile(partialStudent);
          expectedPassword = savedPasswords[matchedUser.id] || 'siswa123';
        }
      }
    }

    if (!matchedUser) {
      return {
        success: false,
        error:
          'Akun dengan NIP, NISN, Nama, atau Email Sekolah tersebut tidak ditemukan di data master SMAN 25 Jakarta.',
      };
    }

    // Verifikasi password (jika pengguna sudah mengganti sandi, wajib cocok dengan sandi baru)
    const hasCustomPassword = Boolean(savedPasswords[matchedUser.id]);
    const isPassValid = hasCustomPassword
      ? cleanPass === expectedPassword
      : cleanPass === expectedPassword ||
        (matchedUser.role === 'admin' && cleanPass === 'admin123') ||
        (matchedUser.role === 'guru' && cleanPass === 'guru123') ||
        (matchedUser.role === 'siswa_mipa' && cleanPass === 'siswa123');

    if (!isPassValid) {
      return {
        success: false,
        error:
          'Kata sandi tidak sesuai. Gunakan sandi akun terdaftar (bawaan guru: guru123, siswa: siswa123) atau pilih Akun Demo Cepat.',
      };
    }

    // Overlay persisted profile changes (avatarUrl, phone, bio, email, name)
    const hydratedUser = overlayPersistedProfile(matchedUser, persisted?.userProfiles);

    // Buat token sesi client-side
    const token = `token_client_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    this.setToken(token);
    this.setCachedUser(hydratedUser);

    // Inisialisasi daftar sesi jika belum ada
    this.getActiveSessions().catch(() => {});

    return {
      success: true,
      user: hydratedUser,
      token,
    };
  },

  async getCurrentUser(): Promise<{ success: boolean; user?: UserProfile; session?: ActiveSession; error?: string }> {
    const token = this.getToken();
    const cached = this.getCachedUser();

    if (!token && !cached) {
      return { success: false, error: 'Tidak ada sesi login aktif.' };
    }

    const allowedRoles = ['admin', 'guru', 'siswa_mipa'];
    if (cached && !allowedRoles.includes(cached.role)) {
      this.clearToken();
      return { success: false, error: 'Peran akun lama telah diperbarui. Silakan masuk kembali.' };
    }

    const baseUser = cached || CURRENT_STUDENT_XI_IPA;
    const user = overlayPersistedProfile(baseUser);
    this.setCachedUser(user);

    return { 
      success: true, 
      user,
      session: INITIAL_MOCK_SESSIONS[0]
    };
  },

  async logout(): Promise<boolean> {
    this.clearToken();
    return true;
  },

  async getActiveSessions(): Promise<{ success: boolean; sessions: ActiveSession[]; error?: string }> {
    try {
      const stored = localStorage.getItem(SESSIONS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return { success: true, sessions: parsed };
        }
      }
      // Simpan initial mock sessions jika belum ada
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(INITIAL_MOCK_SESSIONS));
      return { success: true, sessions: INITIAL_MOCK_SESSIONS };
    } catch {
      return { success: true, sessions: INITIAL_MOCK_SESSIONS };
    }
  },

  async terminateSession(sessionId: string): Promise<{ success: boolean; wasCurrent?: boolean; error?: string }> {
    try {
      const { sessions } = await this.getActiveSessions();
      const target = sessions.find(s => s.id === sessionId);
      const wasCurrent = target?.isCurrent || false;
      
      const filtered = sessions.filter(s => s.id !== sessionId);
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(filtered));

      if (wasCurrent) {
        this.clearToken();
      }

      return { success: true, wasCurrent };
    } catch {
      return { success: false, error: 'Gagal memutuskan sesi perangkat.' };
    }
  },

  async terminateAllOtherSessions(): Promise<{ success: boolean; terminatedCount?: number; error?: string }> {
    try {
      const { sessions } = await this.getActiveSessions();
      const current = sessions.filter(s => s.isCurrent);
      const count = sessions.length - current.length;
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(current));
      return { success: true, terminatedCount: count };
    } catch {
      return { success: false, error: 'Gagal mengeluarkan sesi lain.' };
    }
  },

  async changePassword(oldPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
    const user = this.getCachedUser();
    if (!user) {
      return { success: false, error: 'Tidak ada sesi login.' };
    }

    if (!newPassword || newPassword.length < 8) {
      return { success: false, error: 'Kata sandi baru minimal 8 karakter.' };
    }

    try {
      let savedPasswords: Record<string, string> = {};
      const pStore = localStorage.getItem(PASSWORD_STORE_KEY);
      if (pStore) savedPasswords = JSON.parse(pStore);

      const defaultPass =
        user.role === 'admin'
          ? 'admin123'
          : user.role === 'guru'
            ? 'guru123'
            : 'siswa123';
      const currentExpected = savedPasswords[user.id] || defaultPass;

      if ((oldPassword || '').trim() !== currentExpected) {
        return { success: false, error: 'Kata sandi lama yang Anda masukkan tidak sesuai.' };
      }

      savedPasswords[user.id] = newPassword;
      localStorage.setItem(PASSWORD_STORE_KEY, JSON.stringify(savedPasswords));
      return { success: true };
    } catch {
      return { success: false, error: 'Gagal menyimpan kata sandi baru.' };
    }
  },

  async updateProfile(profileData: Partial<UserProfile>): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
    const current = this.getCachedUser() || CURRENT_STUDENT_XI_IPA;
    const normalizedAvatar =
      'avatarUrl' in profileData
        ? profileData.avatarUrl === '' || profileData.avatarUrl === undefined
          ? undefined
          : profileData.avatarUrl
        : current.avatarUrl;
    const updated: UserProfile = {
      ...current,
      ...profileData,
      avatarUrl: normalizedAvatar,
    };

    this.setCachedUser(updated);
    return { success: true, user: updated };
  },
};
