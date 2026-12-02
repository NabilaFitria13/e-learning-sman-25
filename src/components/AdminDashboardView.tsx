import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Download,
  Edit3,
  GraduationCap,
  Layers,
  Link2,
  Plus,
  Printer,
  Save,
  Search,
  Sliders,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  AgendaItem,
  ClassRombelRecord,
  ScheduleItem,
  SchoolSystemConfig,
  StudentGradeRecord,
  SubjectCourse,
  TeacherDirectoryRecord,
  UserProfile,
} from '../types';
import { useLMS } from '../context/LMSContext';
import {
  INITIAL_CLASS_ROOMS,
  INITIAL_SYSTEM_CONFIG,
  INITIAL_TEACHER_RECORDS,
} from '../data/mockData';
import { parseScheduleStartMinutes } from '../services/lmsPersistence';
import { getWIBNow } from '../utils/attendanceRules';
import {
  formatAgendaDateIndonesian,
  getAgendaLiveStatus,
  parseAgendaDateKey,
} from '../utils/agendaUtils';
import { getAcademicAndCompanionCourseSummary } from '../utils/courseSummaryUtils';
import {
  DirectoryMajor,
  extractGradeLevel,
  extractMajorLabel,
  getTeacherSubjectGroupFlags,
  GradeLevelCode,
  isActiveKbmRoom,
} from '../utils/directoryUtils';

export type AdminTabId = 'ikhtisar' | 'pengguna' | 'kurikulum' | 'monitoring' | 'sistem';

interface AdminDashboardViewProps {
  currentUser: UserProfile;
  currentSchool: string;
  onNavigateTab?: (tab: string) => void;
  initialAdminTab?: AdminTabId;
}

const WEEKDAYS: Array<'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat'> = [
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
];

const ROMBEL_OPTIONS = ['XI MIPA 1', 'XI MIPA 2'];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  currentUser,
  onNavigateTab,
  initialAdminTab = 'ikhtisar',
}) => {
  const {
    state,
    getScheduleForClass,
    getAgendasForUser,
    addStudentRecord,
    updateStudentRecord,
    deleteStudentRecord,
    addTeacherRecord,
    updateTeacherRecord,
    deleteTeacherRecord,
    addClassRoom,
    updateClassRoom,
    deleteClassRoom,
    addSubjectCourse,
    updateSubjectCourse,
    deleteSubjectCourse,
    reorderCourseChapter,
    addScheduleSlot,
    updateScheduleSlot,
    deleteScheduleSlot,
    updateStudentAttendance,
    addAgendaItem,
    updateAgendaItem,
    deleteAgendaItem,
    updateSystemConfig,
  } = useLMS();

  const [activeTab, setActiveTab] = useState<AdminTabId>(initialAdminTab);
  const [toastMsg, setToastMsg] = useState<string>('');

  useEffect(() => {
    setActiveTab(initialAdminTab);
  }, [initialAdminTab]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  const students = state.studentRecords;
  const teachers = state.teacherRecords || INITIAL_TEACHER_RECORDS;
  const classRooms = state.classRooms || INITIAL_CLASS_ROOMS;
  const rombelOptions = useMemo(
    () => (classRooms.length > 0 ? classRooms.map((r) => r.name) : ROMBEL_OPTIONS),
    [classRooms]
  );
  const activeKbmRooms = useMemo(() => {
    const gradeOrder: Record<GradeLevelCode, number> = { X: 1, XI: 2, XII: 3 };
    const filtered = classRooms.filter((r) => isActiveKbmRoom(r, state.schedulesByClass));
    const list = filtered.length > 0 ? filtered : classRooms;
    return [...list].sort((a, b) => {
      const gDiff =
        gradeOrder[extractGradeLevel(a.name || a.gradeLevel)] -
        gradeOrder[extractGradeLevel(b.name || b.gradeLevel)];
      if (gDiff !== 0) return gDiff;
      const mA = extractMajorLabel(a.name, a.major) === 'MIPA' ? 0 : 1;
      const mB = extractMajorLabel(b.name, b.major) === 'MIPA' ? 0 : 1;
      if (mA !== mB) return mA - mB;
      return a.name.localeCompare(b.name);
    });
  }, [classRooms, state.schedulesByClass]);
  const activeKbmRombelOptions = useMemo(
    () => (activeKbmRooms.length > 0 ? activeKbmRooms.map((r) => r.name) : ROMBEL_OPTIONS),
    [activeKbmRooms]
  );
  const activeKbmRoomSet = useMemo(
    () => new Set(activeKbmRombelOptions),
    [activeKbmRombelOptions]
  );
  const activeKbmStudents = useMemo(
    () => students.filter((s) => activeKbmRoomSet.has(s.className) && s.status !== 'Nonaktif'),
    [students, activeKbmRoomSet]
  );
  const activeGradeCounts = useMemo(() => {
    const counts: Record<GradeLevelCode, number> = { X: 0, XI: 0, XII: 0 };
    activeKbmStudents.forEach((s) => {
      const g = s.gradeLevel || extractGradeLevel(s.className);
      counts[g] += 1;
    });
    return counts;
  }, [activeKbmStudents]);
  const roomStudentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    students.forEach((s) => {
      if (s.status === 'Nonaktif') return;
      counts[s.className] = (counts[s.className] || 0) + 1;
    });
    return counts;
  }, [students]);
  const mipaStudentCount = useMemo(
    () =>
      activeKbmStudents.filter((s) => extractMajorLabel(s.className, s.major) === 'MIPA').length,
    [activeKbmStudents]
  );
  const ipsStudentCount = useMemo(
    () =>
      activeKbmStudents.filter((s) => extractMajorLabel(s.className, s.major) === 'IPS').length,
    [activeKbmStudents]
  );
  const mipaRoomCount = useMemo(
    () =>
      activeKbmRooms.filter((r) => extractMajorLabel(r.name, r.major) === 'MIPA').length,
    [activeKbmRooms]
  );
  const ipsRoomCount = useMemo(
    () =>
      activeKbmRooms.filter((r) => extractMajorLabel(r.name, r.major) === 'IPS').length,
    [activeKbmRooms]
  );

  const groupedRoomsByGrade = useMemo(() => {
    const groups: Record<GradeLevelCode, ClassRombelRecord[]> = {
      X: [],
      XI: [],
      XII: [],
    };
    classRooms.forEach((r) => {
      groups[extractGradeLevel(r.name || r.gradeLevel)].push(r);
    });
    return groups;
  }, [classRooms]);

  const activeCourses = useMemo(() => state.courses || [], [state.courses]);
  const adminCourseSummary = useMemo(
    () => getAcademicAndCompanionCourseSummary(activeCourses, { includeIps: true }),
    [activeCourses]
  );
  const systemConfig = state.systemConfig || INITIAL_SYSTEM_CONFIG;
  const meetingReports = useMemo(
    () =>
      [...state.meetingReports].sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.meetingNumber - a.meetingNumber;
      }),
    [state.meetingReports]
  );

  // =========================================================================
  // SUB-TABS STATE
  // =========================================================================
  const [dashboardRombelFilter, setDashboardRombelFilter] = useState<
    'ALL' | GradeLevelCode | DirectoryMajor
  >('ALL');
  const [userSubTab, setUserSubTab] = useState<'siswa' | 'guru' | 'rombel'>('siswa');
  const [curriculumSubTab, setCurriculumSubTab] = useState<'jadwal' | 'mapel'>('jadwal');
  const [monitoringSubTab, setMonitoringSubTab] = useState<
    'presensi' | 'laporan' | 'rapor' | 'tugas_cbt'
  >('presensi');

  // =========================================================================
  // TAB 2: MANAJEMEN PENGGUNA & ROMBEL
  // =========================================================================
  const [studentGradeFilter, setStudentGradeFilter] = useState<'ALL' | GradeLevelCode>('ALL');
  const [studentMajorFilter, setStudentMajorFilter] = useState<'ALL' | DirectoryMajor>('ALL');
  const [studentClassFilter, setStudentClassFilter] = useState<string>('ALL');
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentGradeRecord | null>(null);
  const [stdName, setStdName] = useState('');
  const [stdNisn, setStdNisn] = useState('');
  const [stdGender, setStdGender] = useState<'L' | 'P'>('L');
  const [stdStatus, setStdStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [stdClass, setStdClass] = useState('XI MIPA 1');

  const [teacherGradeFilter, setTeacherGradeFilter] = useState<'ALL' | GradeLevelCode>('ALL');
  const [teacherCategoryFilter, setTeacherCategoryFilter] = useState<
    'ALL' | 'MIPA' | 'IPS' | 'UMUM' | 'PENDAMPING'
  >('ALL');
  const [teacherClassFilter, setTeacherClassFilter] = useState<string>('ALL');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<TeacherDirectoryRecord | null>(null);
  const [tchName, setTchName] = useState('');
  const [tchNip, setTchNip] = useState('');
  const [tchEmail, setTchEmail] = useState('');
  const [tchPhone, setTchPhone] = useState('');
  const [tchSubjects, setTchSubjects] = useState('Kimia Peminatan');
  const [tchClasses, setTchClasses] = useState<string[]>(['XI MIPA 1', 'XI MIPA 2']);
  const [tchIsHomeroom, setTchIsHomeroom] = useState(false);
  const [tchHomeroomClass, setTchHomeroomClass] = useState('XI MIPA 1');
  const [tchStatus, setTchStatus] = useState<'Aktif' | 'Cuti' | 'Nonaktif'>('Aktif');

  const [rombelGradeFilter, setRombelGradeFilter] = useState<'ALL' | GradeLevelCode>('ALL');
  const [rombelMajorFilter, setRombelMajorFilter] = useState<'ALL' | DirectoryMajor>('ALL');
  const [rombelSearch, setRombelSearch] = useState('');
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [roomWaliInput, setRoomWaliInput] = useState('');
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [roomCapInput, setRoomCapInput] = useState(36);
  const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomGrade, setNewRoomGrade] = useState<GradeLevelCode>('XI');
  const [newRoomMajor, setNewRoomMajor] = useState<DirectoryMajor>('MIPA');
  const [newRoomWali, setNewRoomWali] = useState('');
  const [newRoomCode, setNewRoomCode] = useState('');
  const [newRoomCap, setNewRoomCap] = useState(36);

  const handleCreateClassRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    addClassRoom({
      name: newRoomName.trim(),
      major: extractMajorLabel(newRoomName.trim(), newRoomMajor),
      gradeLevel: `Kelas ${extractGradeLevel(newRoomName.trim() || newRoomGrade)}`,
      homeroomTeacher: newRoomWali.trim() || 'Belum Ditentukan',
      room: newRoomCode.trim() || 'R. Baru',
      capacity: Math.max(10, Number(newRoomCap) || 36),
      isActiveKbm: true,
    });
    showToast(`Rombel ${newRoomName.trim()} berhasil ditambahkan & disimpan.`);
    setNewRoomName('');
    setNewRoomWali('');
    setNewRoomCode('');
    setNewRoomCap(36);
    setIsAddRoomModalOpen(false);
  };

  const availableStudentRombels = useMemo(() => {
    return classRooms
      .filter((r) => {
        if (studentGradeFilter !== 'ALL' && extractGradeLevel(r.name || r.gradeLevel) !== studentGradeFilter) {
          return false;
        }
        if (studentMajorFilter !== 'ALL' && extractMajorLabel(r.name, r.major) !== studentMajorFilter) {
          return false;
        }
        return true;
      })
      .map((r) => r.name);
  }, [classRooms, studentGradeFilter, studentMajorFilter]);

  useEffect(() => {
    if (studentClassFilter !== 'ALL' && !availableStudentRombels.includes(studentClassFilter)) {
      setStudentClassFilter('ALL');
    }
  }, [availableStudentRombels, studentClassFilter]);

  const studentGradeCounts = useMemo(() => {
    const counts: Record<'ALL' | GradeLevelCode, number> = {
      ALL: students.length,
      X: 0,
      XI: 0,
      XII: 0,
    };
    students.forEach((s) => {
      const g = s.gradeLevel || extractGradeLevel(s.className);
      counts[g] += 1;
    });
    return counts;
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      const grade = s.gradeLevel || extractGradeLevel(s.className);
      const matchedRoom = classRooms.find((r) => r.name === s.className);
      const major = extractMajorLabel(s.className, s.major || matchedRoom?.major);
      if (studentGradeFilter !== 'ALL' && grade !== studentGradeFilter) return false;
      if (studentMajorFilter !== 'ALL' && major !== studentMajorFilter) return false;
      if (studentClassFilter !== 'ALL' && s.className !== studentClassFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.nisn.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q) ||
        major.toLowerCase().includes(q)
      );
    });
  }, [students, classRooms, studentGradeFilter, studentMajorFilter, studentClassFilter, studentSearch]);

  const availableTeacherRombels = useMemo(() => {
    return classRooms
      .filter((r) => {
        if (teacherGradeFilter !== 'ALL' && extractGradeLevel(r.name || r.gradeLevel) !== teacherGradeFilter) {
          return false;
        }
        return true;
      })
      .map((r) => r.name);
  }, [classRooms, teacherGradeFilter]);

  useEffect(() => {
    if (teacherClassFilter !== 'ALL' && !availableTeacherRombels.includes(teacherClassFilter)) {
      setTeacherClassFilter('ALL');
    }
  }, [availableTeacherRombels, teacherClassFilter]);

  const teacherMatchesGrade = (t: TeacherDirectoryRecord, grade: GradeLevelCode) => {
    if (t.homeroomClass && extractGradeLevel(t.homeroomClass) === grade) return true;
    return t.assignedClasses.some((cls) => extractGradeLevel(cls) === grade);
  };

  const teacherCategoryCounts = useMemo(() => {
    return {
      ALL: teachers.length,
      MIPA: teachers.filter((t) => getTeacherSubjectGroupFlags(t.subjects).hasMipa).length,
      IPS: teachers.filter((t) => getTeacherSubjectGroupFlags(t.subjects).hasIps).length,
      UMUM: teachers.filter((t) => getTeacherSubjectGroupFlags(t.subjects).hasUmum).length,
      PENDAMPING: teachers.filter((t) => getTeacherSubjectGroupFlags(t.subjects).hasPendamping).length,
    };
  }, [teachers]);

  const filteredTeachers = useMemo(() => {
    const q = teacherSearch.trim().toLowerCase();
    return teachers.filter((t) => {
      if (teacherGradeFilter !== 'ALL' && !teacherMatchesGrade(t, teacherGradeFilter)) {
        return false;
      }
      const flags = getTeacherSubjectGroupFlags(t.subjects);
      if (teacherCategoryFilter === 'MIPA' && !flags.hasMipa) return false;
      if (teacherCategoryFilter === 'IPS' && !flags.hasIps) return false;
      if (teacherCategoryFilter === 'UMUM' && !flags.hasUmum) return false;
      if (teacherCategoryFilter === 'PENDAMPING' && !flags.hasPendamping) return false;
      if (
        teacherClassFilter !== 'ALL' &&
        !t.assignedClasses.includes(teacherClassFilter) &&
        t.homeroomClass !== teacherClassFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.nip.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        (t.phone || '').toLowerCase().includes(q) ||
        t.subjects.some((s) => s.toLowerCase().includes(q)) ||
        t.assignedClasses.some((c) => c.toLowerCase().includes(q)) ||
        (t.homeroomClass || '').toLowerCase().includes(q)
      );
    });
  }, [teachers, teacherGradeFilter, teacherCategoryFilter, teacherClassFilter, teacherSearch]);

  const filteredClassRooms = useMemo(() => {
    const q = rombelSearch.trim().toLowerCase();
    return classRooms.filter((r) => {
      const grade = extractGradeLevel(r.name || r.gradeLevel);
      const major = extractMajorLabel(r.name, r.major);
      if (rombelGradeFilter !== 'ALL' && grade !== rombelGradeFilter) return false;
      if (rombelMajorFilter !== 'ALL' && major !== rombelMajorFilter) {
        return false;
      }
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.homeroomTeacher.toLowerCase().includes(q) ||
        r.room.toLowerCase().includes(q) ||
        major.toLowerCase().includes(q)
      );
    });
  }, [classRooms, rombelGradeFilter, rombelMajorFilter, rombelSearch]);

  const dashboardDisplayedRooms = useMemo(() => {
    const gradeOrder: Record<GradeLevelCode, number> = { X: 1, XI: 2, XII: 3 };
    const sorted = [...classRooms].sort((a, b) => {
      const gDiff =
        gradeOrder[extractGradeLevel(a.name || a.gradeLevel)] -
        gradeOrder[extractGradeLevel(b.name || b.gradeLevel)];
      if (gDiff !== 0) return gDiff;
      return a.name.localeCompare(b.name);
    });
    if (dashboardRombelFilter === 'ALL') {
      return sorted;
    }
    if (dashboardRombelFilter === 'MIPA' || dashboardRombelFilter === 'IPS') {
      return sorted.filter((r) => extractMajorLabel(r.name, r.major) === dashboardRombelFilter);
    }
    return sorted.filter((r) => extractGradeLevel(r.name || r.gradeLevel) === dashboardRombelFilter);
  }, [classRooms, dashboardRombelFilter]);

  const openAddStudent = () => {
    setEditingStudent(null);
    setStdName('');
    setStdNisn('');
    setStdGender('L');
    setStdStatus('Aktif');
    setStdClass(
      studentClassFilter !== 'ALL'
        ? studentClassFilter
        : availableStudentRombels[0] || rombelOptions[0] || 'XI MIPA 1'
    );
    setIsStudentModalOpen(true);
  };

  const openEditStudent = (s: StudentGradeRecord) => {
    setEditingStudent(s);
    setStdName(s.name);
    setStdNisn(s.nisn);
    setStdGender(s.gender || 'L');
    setStdStatus(s.status || 'Aktif');
    setStdClass(s.className);
    setIsStudentModalOpen(true);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stdName.trim() || !stdNisn.trim()) return;
    const matchedRoom = classRooms.find((r) => r.name === stdClass);
    const resolvedGrade = extractGradeLevel(stdClass);
    const resolvedMajor = extractMajorLabel(stdClass, matchedRoom?.major);
    if (editingStudent) {
      updateStudentRecord(editingStudent.id, {
        name: stdName.trim(),
        nisn: stdNisn.trim(),
        gender: stdGender,
        status: stdStatus,
        className: stdClass,
        gradeLevel: resolvedGrade,
        major: resolvedMajor,
      });
      showToast(`Data siswa ${stdName.trim()} diperbarui & disinkronkan.`);
    } else {
      addStudentRecord({
        name: stdName.trim(),
        nisn: stdNisn.trim(),
        gender: stdGender,
        status: stdStatus,
        className: stdClass,
        gradeLevel: resolvedGrade,
        major: resolvedMajor,
        attendanceToday: 'Hadir',
        checkInTime: '06.50 WIB',
        assignmentSubmitted: false,
        formatif1: 80,
        formatif2: 82,
        uhSumatif: 80,
        ptsExam: 80,
        notes: `Siswa ${resolvedGrade} ${resolvedMajor} terdaftar oleh Admin`,
      });
      showToast(`Siswa baru ${stdName.trim()} (${stdClass}) berhasil ditambahkan.`);
    }
    setIsStudentModalOpen(false);
  };

  const openAddTeacher = () => {
    setEditingTeacher(null);
    setTchName('');
    setTchNip('');
    setTchEmail('');
    setTchPhone('0812-0000-0000');
    setTchSubjects('Kimia Peminatan');
    setTchClasses(
      teacherClassFilter !== 'ALL' ? [teacherClassFilter] : ['XI MIPA 1', 'XI MIPA 2']
    );
    setTchIsHomeroom(false);
    setTchHomeroomClass(rombelOptions[0] || 'XI MIPA 1');
    setTchStatus('Aktif');
    setIsTeacherModalOpen(true);
  };

  const openEditTeacher = (t: TeacherDirectoryRecord) => {
    setEditingTeacher(t);
    setTchName(t.name);
    setTchNip(t.nip);
    setTchEmail(t.email);
    setTchPhone(t.phone || '');
    setTchSubjects(t.subjects.join(', '));
    setTchClasses(t.assignedClasses);
    setTchIsHomeroom(Boolean(t.isHomeroomTeacher));
    setTchHomeroomClass(t.homeroomClass || rombelOptions[0] || 'XI MIPA 1');
    setTchStatus(t.status);
    setIsTeacherModalOpen(true);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tchName.trim() || !tchNip.trim()) return;
    const subjectsArr = tchSubjects
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload: Omit<TeacherDirectoryRecord, 'id'> = {
      name: tchName.trim(),
      nip: tchNip.trim(),
      email: tchEmail.trim() || `${tchNip.trim()}@sman25jkt.sch.id`,
      phone: tchPhone.trim(),
      subjects: subjectsArr.length > 0 ? subjectsArr : ['Kimia Peminatan'],
      assignedClasses: tchClasses.length > 0 ? tchClasses : ['XI MIPA 1'],
      isHomeroomTeacher: tchIsHomeroom,
      homeroomClass: tchIsHomeroom ? tchHomeroomClass : undefined,
      status: tchStatus,
    };

    if (editingTeacher) {
      updateTeacherRecord(editingTeacher.id, payload);
      showToast(`Data guru ${payload.name} berhasil diperbarui.`);
    } else {
      addTeacherRecord(payload);
      showToast(`Guru baru ${payload.name} berhasil ditambahkan ke direktori.`);
    }
    setIsTeacherModalOpen(false);
  };

  // =========================================================================
  // TAB 3: KURIKULUM, MAPEL & JADWAL PELAJARAN (SENIN - JUMAT)
  // =========================================================================
  const [scheduleClass, setScheduleClass] = useState<string>('XI MIPA 1');
  const [scheduleDay, setScheduleDay] = useState<'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat'>(
    'Senin'
  );
  const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<ScheduleItem | null>(null);
  const [slotPeriod, setSlotPeriod] = useState('Jam 1–2');
  const [slotTime, setSlotTime] = useState('07.15 - 08.45');
  const [slotJp, setSlotJp] = useState(2);
  const [slotSubject, setSlotSubject] = useState('Kimia Peminatan');
  const [slotTeacher, setSlotTeacher] = useState('Dra. Hj. Sri Wahyuni, M.Pd');
  const [slotRoom, setSlotRoom] = useState('Lab Kimia Lt. 2');
  const [slotCategory, setSlotCategory] =
    useState<NonNullable<ScheduleItem['category']>>('Peminatan MIPA');

  const activeScheduleSlots = useMemo(() => {
    return getScheduleForClass(scheduleClass)
      .filter((s) => s.day === scheduleDay)
      .sort((a, b) => parseScheduleStartMinutes(a.time) - parseScheduleStartMinutes(b.time));
  }, [getScheduleForClass, scheduleClass, scheduleDay]);

  useEffect(() => {
    if (activeKbmRombelOptions.length > 0 && !activeKbmRombelOptions.includes(scheduleClass)) {
      setScheduleClass(activeKbmRombelOptions[0]);
    }
  }, [activeKbmRombelOptions, scheduleClass]);

  const openAddSlot = () => {
    const isIpsClass = extractMajorLabel(scheduleClass) === 'IPS';
    setEditingSlot(null);
    setSlotPeriod('Jam 1–2');
    setSlotTime('07.15 - 08.45');
    setSlotJp(2);
    setSlotSubject(isIpsClass ? 'Ekonomi' : 'Kimia Peminatan');
    setSlotTeacher(
      isIpsClass
        ? 'Hj. Rahmawati, M.E'
        : teachers[0]?.name || 'Dra. Hj. Sri Wahyuni, M.Pd'
    );
    setSlotRoom(`R. ${scheduleClass}`);
    setSlotCategory(isIpsClass ? 'Peminatan IPS' : 'Peminatan MIPA');
    setIsSlotModalOpen(true);
  };

  const openEditSlot = (slot: ScheduleItem) => {
    setEditingSlot(slot);
    setSlotPeriod(slot.periodRange || 'Jam 1–2');
    setSlotTime(slot.time);
    setSlotJp(slot.jp || 2);
    setSlotSubject(slot.subject);
    setSlotTeacher(slot.teacher);
    setSlotRoom(slot.room);
    setSlotCategory(slot.category || 'Mata Pelajaran Wajib');
    setIsSlotModalOpen(true);
  };

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotSubject.trim() || !slotTime.trim()) return;
    if (editingSlot) {
      updateScheduleSlot(scheduleClass, editingSlot.id, {
        day: scheduleDay,
        periodRange: slotPeriod.trim(),
        time: slotTime.trim(),
        jp: Number(slotJp) || 2,
        subject: slotSubject.trim(),
        teacher: slotTeacher.trim(),
        room: slotRoom.trim(),
        category: slotCategory,
        isBreak: slotCategory === 'Pembiasaan & Istirahat',
      });
      showToast(`Slot jadwal ${slotSubject} (${scheduleClass} · ${scheduleDay}) diperbarui.`);
    } else {
      addScheduleSlot(scheduleClass, {
        className: scheduleClass,
        day: scheduleDay,
        periodRange: slotPeriod.trim(),
        time: slotTime.trim(),
        jp: Number(slotJp) || 2,
        subject: slotSubject.trim(),
        teacher: slotTeacher.trim(),
        room: slotRoom.trim(),
        status: 'Akan Datang',
        category: slotCategory,
        isBreak: slotCategory === 'Pembiasaan & Istirahat',
      });
      showToast(`Slot jadwal baru ditambahkan ke ${scheduleClass} hari ${scheduleDay}.`);
    }
    setIsSlotModalOpen(false);
  };

  // Master Mapel & Urutan Pertemuan
  const [selectedCourseIdForSequence, setSelectedCourseIdForSequence] = useState<string>(
    state.courses[0]?.id || 'course_kimia'
  );
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<SubjectCourse | null>(null);
  const [courseNameInput, setCourseNameInput] = useState('');
  const [courseCatInput, setCourseCatInput] = useState<SubjectCourse['category']>('SMA MIPA');
  const [courseTeacherInput, setCourseTeacherInput] = useState('');
  const [courseDescInput, setCourseDescInput] = useState('');

  const selectedCourseForSequence = useMemo(
    () => state.courses.find((c) => c.id === selectedCourseIdForSequence) || state.courses[0],
    [state.courses, selectedCourseIdForSequence]
  );

  const openAddCourse = () => {
    setEditingCourse(null);
    setCourseNameInput('');
    setCourseCatInput('SMA MIPA');
    setCourseTeacherInput(teachers[0]?.name || '');
    setCourseDescInput('');
    setIsCourseModalOpen(true);
  };

  const openEditCourse = (c: SubjectCourse) => {
    setEditingCourse(c);
    setCourseNameInput(c.name);
    setCourseCatInput(c.category);
    setCourseTeacherInput(c.teacher);
    setCourseDescInput(c.description);
    setIsCourseModalOpen(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseNameInput.trim()) return;
    if (editingCourse) {
      updateSubjectCourse(editingCourse.id, {
        name: courseNameInput.trim(),
        category: courseCatInput,
        teacher: courseTeacherInput.trim() || editingCourse.teacher,
        description: courseDescInput.trim() || editingCourse.description,
      });
      showToast(`Mata pelajaran ${courseNameInput.trim()} diperbarui.`);
    } else {
      const inferredGrade =
        courseCatInput === 'SMA MIPA'
          ? 'X–XII SMA MIPA'
          : courseCatInput === 'SMA IPS'
          ? 'X–XII SMA IPS'
          : 'X–XII SMA MIPA & IPS';
      addSubjectCourse({
        name: courseNameInput.trim(),
        category: courseCatInput,
        teacher: courseTeacherInput.trim() || 'Tim Guru SMAN 25',
        grade: inferredGrade,
        description: courseDescInput.trim() || `Kurikulum Merdeka ${courseNameInput.trim()}`,
      });
      showToast(`Mata pelajaran ${courseNameInput.trim()} berhasil ditambahkan.`);
    }
    setIsCourseModalOpen(false);
  };

  // =========================================================================
  // TAB 4: MONITORING & REKAP RAPOR
  // =========================================================================
  const [monClassFilter, setMonClassFilter] = useState<string>('ALL');
  const [monSearch, setMonSearch] = useState('');

  const monFilteredStudents = useMemo(() => {
    const q = monSearch.trim().toLowerCase();
    return activeKbmStudents.filter((s) => {
      if (monClassFilter !== 'ALL' && s.className !== monClassFilter) return false;
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.nisn.toLowerCase().includes(q);
    });
  }, [activeKbmStudents, monClassFilter, monSearch]);

  const handleExportRaporCSV = () => {
    const headers = [
      'Nama Siswa',
      'NISN',
      'Rombel',
      'Formatif 1',
      'Formatif 2',
      'UH Sumatif',
      'PTS',
      'Nilai Akhir',
      'Status KKTP (75)',
      'Capaian Pembelajaran',
    ];
    const escape = (val: string | number | undefined) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = monFilteredStudents.map((s) => {
      const avg = Math.round((s.formatif1 + s.formatif2 + s.uhSumatif + s.ptsExam) / 4);
      return [
        s.name,
        s.nisn,
        s.className,
        s.formatif1,
        s.formatif2,
        s.uhSumatif,
        s.ptsExam,
        avg,
        avg >= 75 ? 'Tuntas' : 'Perlu Pendampingan',
        s.capaianPembelajaran || s.notes || '-',
      ]
        .map(escape)
        .join(',');
    });
    const csv = '\uFEFF' + [headers.map(escape).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap_eRapor_${monClassFilter === 'ALL' ? 'Semua_Rombel' : monClassFilter}_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Rekap Nilai & e-Rapor berhasil diekspor ke CSV.');
  };

  // =========================================================================
  // TAB 5: AGENDA SEKOLAH & PENGATURAN SISTEM
  // =========================================================================
  const [nowTick, setNowTick] = useState<Date>(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const allAgendas = useMemo(() => getAgendasForUser(currentUser), [getAgendasForUser, currentUser]);
  const [editingAgendaId, setEditingAgendaId] = useState<string | null>(null);
  const [agTitle, setAgTitle] = useState('');
  const [agCategory, setAgCategory] = useState<AgendaItem['category']>('Kegiatan');
  const [agDateKey, setAgDateKey] = useState<string>(() => getWIBNow().dateKey);
  const [agTime, setAgTime] = useState('15.15 - 16.30 WIB');
  const [agLocation, setAgLocation] = useState('Aula SMAN 25 Jakarta');
  const [agTargetClass, setAgTargetClass] = useState('Semua Kelas XI');
  const [agDescription, setAgDescription] = useState('');
  const [agError, setAgError] = useState('');

  const [cfgForm, setCfgForm] = useState<SchoolSystemConfig>(systemConfig);
  useEffect(() => {
    setCfgForm(systemConfig);
  }, [systemConfig]);

  const resetAdminAgendaForm = () => {
    setEditingAgendaId(null);
    setAgTitle('');
    setAgCategory('Kegiatan');
    setAgDateKey(getWIBNow().dateKey);
    setAgTime('15.15 - 16.30 WIB');
    setAgLocation('Aula SMAN 25 Jakarta');
    setAgTargetClass('Semua Kelas XI');
    setAgDescription('');
    setAgError('');
  };

  const handleStartEditAdminAgenda = (ag: AgendaItem) => {
    setEditingAgendaId(ag.id);
    setAgTitle(ag.title);
    setAgCategory(ag.category);
    setAgDateKey(ag.dateKey || parseAgendaDateKey(ag.date, nowTick) || getWIBNow().dateKey);
    setAgTime(ag.time);
    setAgLocation(ag.location);
    setAgTargetClass(ag.targetClass || 'Semua Kelas XI');
    setAgDescription(ag.description || '');
    setAgError('');
  };

  const handleSaveAdminAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    setAgError('');
    if (!agTitle.trim()) {
      setAgError('Judul agenda wajib diisi.');
      return;
    }
    if (!agDateKey) {
      setAgError('Tanggal agenda wajib dipilih.');
      return;
    }
    const payload = {
      title: agTitle.trim(),
      category: agCategory,
      date: formatAgendaDateIndonesian(agDateKey),
      dateKey: agDateKey,
      time: agTime.trim(),
      location: agLocation.trim() || 'Lingkungan SMAN 25 Jakarta',
      targetClass: agTargetClass,
      description: agDescription.trim() || undefined,
    };

    const res = editingAgendaId
      ? updateAgendaItem(editingAgendaId, payload)
      : addAgendaItem(payload, currentUser);

    if (!res.ok) {
      setAgError(res.error || 'Terjadi bentrok jadwal agenda.');
      return;
    }

    const wasEditing = Boolean(editingAgendaId);
    resetAdminAgendaForm();
    showToast(
      wasEditing
        ? 'Perubahan agenda sekolah berhasil disimpan dan disinkronkan secara real-time.'
        : 'Agenda sekolah berhasil diterbitkan secara real-time ke guru & siswa.'
    );
  };

  const handleSaveSystemConfig = (e: React.FormEvent) => {
    e.preventDefault();
    updateSystemConfig(cfgForm);
    showToast('Konfigurasi sistem sekolah berhasil disimpan secara permanen.');
  };

  // Aggregate KPI metrics: Presensi & KBM dihitung akurat pada rombel KBM aktif
  const activeHadirTotal = activeKbmStudents.filter((s) => s.attendanceToday === 'Hadir').length;
  const attendancePct = Math.round(
    (activeHadirTotal / Math.max(1, activeKbmStudents.length)) * 100
  );

  return (
    <div className="p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-5">
      {toastMsg && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 1: DASHBOARD ADMIN (IKHTISAR)                                   */}
      {/* =================================================================== */}
      {activeTab === 'ikhtisar' && (
        <div className="space-y-5">
          {/* Header Overview Banner */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300 font-semibold">
                <span>Administrator Sistem & Kurikulum</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">NIP {currentUser.nisn}</span>
                <span aria-hidden="true">·</span>
                <span>{systemConfig.activeSemester}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                Selamat Datang, {currentUser.name}
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl">
                Kelola direktori siswa, penempatan rombel, penugasan guru, jadwal pelajaran Senin–Jumat,
                urutan materi pertemuan, serta pemantauan kehadiran dan capaian e-Rapor sekolah.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('pengguna');
                  setUserSubTab('siswa');
                  onNavigateTab?.('admin_pengguna');
                }}
                className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-600 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Kelola Siswa & Rombel</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('kurikulum');
                  setCurriculumSubTab('jadwal');
                  onNavigateTab?.('admin_kurikulum');
                }}
                className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Atur Jadwal Senin–Jumat</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>Siswa Aktif KBM (X–XII)</span>
                <Users className="w-4 h-4 text-[#0284c7]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                {activeKbmStudents.length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums leading-snug">
                <span className="font-semibold text-[#0284c7]">{mipaStudentCount} MIPA</span> ·{' '}
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  {ipsStudentCount} IPS
                </span>{' '}
                · X ({activeGradeCounts.X}), XI ({activeGradeCounts.XI}), XII (
                {activeGradeCounts.XII})
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>Guru &amp; Pendidik</span>
                <GraduationCap className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                {teachers.filter((t) => t.status === 'Aktif').length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums leading-snug">
                {teachers.length} Total Guru Aktif (MIPA, IPS, Wajib &amp; Umum, BK &amp; P5)
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>Rombel KBM &amp; Mapel</span>
                <BookOpen className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                {activeKbmRooms.length} Rombel
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums leading-snug">
                {mipaRoomCount} MIPA + {ipsRoomCount} IPS Aktif ·{' '}
                {adminCourseSummary.academicCount} Mapel ({adminCourseSummary.peminatanMipaCount}{' '}
                MIPA, {adminCourseSummary.peminatanIpsCount} IPS, {adminCourseSummary.umumCount}{' '}
                Umum) + {adminCourseSummary.companionCount} Pendamping
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>Presensi KBM Aktif</span>
                <ClipboardList className="w-4 h-4 text-sky-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {attendancePct}%
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums leading-snug">
                {activeHadirTotal}/{activeKbmStudents.length} hadir (X–XII MIPA &amp; IPS) ·{' '}
                {meetingReports.length} laporan KBM
              </div>
            </div>
          </div>

          {/* Rombel Breakdown + Recent KBM Reports */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#0284c7]" />
                  <span>Rombel KBM Aktif Sekolah (X–XII MIPA &amp; IPS)</span>
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('pengguna');
                    setUserSubTab('rombel');
                    onNavigateTab?.('admin_pengguna');
                  }}
                  className="text-xs font-semibold text-[#0284c7] hover:underline cursor-pointer"
                >
                  Kelola Rombel →
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                {(
                  [
                    { id: 'ALL', label: `Semua KBM Aktif (${activeKbmRooms.length})` },
                    { id: 'X', label: `Kelas X (${groupedRoomsByGrade.X.length})` },
                    { id: 'XI', label: `Kelas XI (${groupedRoomsByGrade.XI.length})` },
                    { id: 'XII', label: `Kelas XII (${groupedRoomsByGrade.XII.length})` },
                    { id: 'MIPA', label: `MIPA (${mipaRoomCount})` },
                    { id: 'IPS', label: `IPS (${ipsRoomCount})` },
                  ] as const
                ).map((flt) => (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() => setDashboardRombelFilter(flt.id)}
                    className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                      dashboardRombelFilter === flt.id
                        ? 'bg-[#0284c7] text-white border-[#0284c7]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {flt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
                {dashboardDisplayedRooms.map((room) => {
                  const classStds = students.filter(
                    (s) => s.className === room.name && s.status !== 'Nonaktif'
                  );
                  const roomMajor = extractMajorLabel(room.name, room.major);
                  const avgScore =
                    classStds.length > 0
                      ? Math.round(
                          classStds.reduce(
                            (acc, s) =>
                              acc + (s.formatif1 + s.formatif2 + s.uhSumatif + s.ptsExam) / 4,
                            0
                          ) / classStds.length
                        )
                      : 0;
                  return (
                    <div
                      key={room.id}
                      className={`p-3.5 rounded-xl border space-y-1.5 ${
                        roomMajor === 'MIPA'
                          ? 'border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/30'
                          : 'border-amber-200/80 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {room.name}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                            KBM Aktif
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-[#0284c7] tabular-nums shrink-0">
                          {classStds.length} / {room.capacity}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                        Wali Kelas: {room.homeroomTeacher}
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums pt-1 border-t border-slate-200/70 dark:border-slate-700/70">
                        <span>
                          {room.room} · {extractMajorLabel(room.name, room.major)}
                        </span>
                        <span>Rerata: {avgScore}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-emerald-600" />
                  <span>Rekap Laporan Pertemuan Terbaru</span>
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('monitoring');
                    setMonitoringSubTab('laporan');
                    onNavigateTab?.('admin_monitoring');
                  }}
                  className="text-xs font-semibold text-[#0284c7] hover:underline cursor-pointer"
                >
                  Lihat Semua →
                </button>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {meetingReports.slice(0, 4).map((rep) => (
                  <div key={rep.id} className="py-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900 dark:text-white truncate">
                        {rep.subject} · Pertemuan Ke-{rep.meetingNumber}
                      </span>
                      <span className="text-[11px] text-slate-500 shrink-0 tabular-nums">
                        {rep.targetClass}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                      {rep.topicTitle}
                    </p>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 tabular-nums">
                      <span>{rep.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{rep.teacherName}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: MANAJEMEN PENGGUNA & ROMBEL                                  */}
      {/* =================================================================== */}
      {activeTab === 'pengguna' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit text-xs font-semibold">
              {(
                [
                  { id: 'siswa', label: `Data Siswa (${students.length})` },
                  { id: 'guru', label: `Data Guru (${teachers.length})` },
                  { id: 'rombel', label: `Rombel & Wali Kelas (${classRooms.length})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setUserSubTab(t.id)}
                  className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                    userSubTab === t.id
                      ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {userSubTab === 'siswa' && (
              <button
                type="button"
                onClick={openAddStudent}
                className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Siswa</span>
              </button>
            )}
            {userSubTab === 'guru' && (
              <button
                type="button"
                onClick={openAddTeacher}
                className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Guru</span>
              </button>
            )}
          </div>

          {userSubTab === 'siswa' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                    {(
                      [
                        { id: 'ALL', label: `Semua Tingkat (${studentGradeCounts.ALL})` },
                        { id: 'X', label: `Kelas X (${studentGradeCounts.X})` },
                        { id: 'XI', label: `Kelas XI (${studentGradeCounts.XI})` },
                        { id: 'XII', label: `Kelas XII (${studentGradeCounts.XII})` },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setStudentGradeFilter(g.id)}
                        className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                          studentGradeFilter === g.id
                            ? 'bg-[#0284c7] text-white border-[#0284c7]'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <select
                      aria-label="Filter Jurusan Siswa"
                      value={studentMajorFilter}
                      onChange={(e) =>
                        setStudentMajorFilter(e.target.value as 'ALL' | DirectoryMajor)
                      }
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <option value="ALL">Semua Jurusan</option>
                      <option value="MIPA">Jurusan MIPA</option>
                      <option value="IPS">Jurusan IPS</option>
                    </select>

                    <select
                      aria-label="Filter Rombel Siswa"
                      value={studentClassFilter}
                      onChange={(e) => setStudentClassFilter(e.target.value)}
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <option value="ALL">Semua Rombel ({availableStudentRombels.length})</option>
                      {availableStudentRombels.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls} ({roomStudentCounts[cls] ?? 0})
                        </option>
                      ))}
                    </select>

                    <div className="relative w-full sm:w-64">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        placeholder="Cari nama, NISN, atau rombel..."
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="tabular-nums">
                    Menampilkan <strong className="text-slate-800 dark:text-slate-200">{filteredStudents.length}</strong> dari{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{students.length}</strong> siswa KBM aktif ({activeKbmRooms.length} rombel MIPA &amp; IPS kelas X–XII)
                  </span>
                  {(studentGradeFilter !== 'ALL' ||
                    studentMajorFilter !== 'ALL' ||
                    studentClassFilter !== 'ALL' ||
                    studentSearch.trim() !== '') && (
                    <button
                      type="button"
                      onClick={() => {
                        setStudentGradeFilter('ALL');
                        setStudentMajorFilter('ALL');
                        setStudentClassFilter('ALL');
                        setStudentSearch('');
                      }}
                      className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto max-h-[540px] overflow-y-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                      <th className="py-3 px-3.5 min-w-[180px]">Nama Siswa</th>
                      <th className="py-3 px-3 w-[112px] whitespace-nowrap">NISN</th>
                      <th className="py-3 px-2.5 w-[64px] text-center whitespace-nowrap">L/P</th>
                      <th className="py-3 px-3 w-[150px] whitespace-nowrap">Tingkat &amp; Jurusan</th>
                      <th className="py-3 px-3 w-[160px] whitespace-nowrap">Penempatan / Pindah Rombel</th>
                      <th className="py-3 px-3 w-[135px] text-center whitespace-nowrap">Status / Presensi</th>
                      <th className="py-3 px-3.5 w-[88px] text-right whitespace-nowrap">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 px-4 text-center text-slate-500 dark:text-slate-400"
                        >
                          Tidak ada data siswa yang sesuai dengan filter tingkat, jurusan/rombel, atau pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => {
                        const grade = s.gradeLevel || extractGradeLevel(s.className);
                        const matchedRoom = classRooms.find((r) => r.name === s.className);
                        const major = extractMajorLabel(s.className, s.major || matchedRoom?.major);
                        const isActiveStudent = s.status !== 'Nonaktif';
                        const genderCode = s.gender || 'L';
                        return (
                          <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-3.5 font-semibold text-slate-900 dark:text-white">
                              {s.name}
                            </td>
                            <td className="py-3 px-3 font-mono tabular-nums whitespace-nowrap text-slate-500 dark:text-slate-400">
                              {s.nisn}
                            </td>
                            <td className="py-3 px-2.5 text-center whitespace-nowrap">
                              <span
                                className={`inline-flex items-center justify-center w-6 h-5 rounded text-[11px] font-bold ${
                                  genderCode === 'P'
                                    ? 'bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300'
                                    : 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                                }`}
                                title={genderCode === 'P' ? 'Perempuan' : 'Laki-laki'}
                              >
                                {genderCode}
                              </span>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">
                                  Kelas {grade}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                    major === 'MIPA'
                                      ? 'bg-sky-50 text-[#0284c7] dark:bg-sky-950/60 dark:text-sky-300'
                                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                                  }`}
                                >
                                  {major}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <select
                                value={s.className}
                                onChange={(e) => {
                                  updateStudentRecord(s.id, { className: e.target.value });
                                  showToast(
                                    `${s.name} dipindahkan ke rombel ${e.target.value} (tersinkronisasi).`
                                  );
                                }}
                                aria-label={`Rombel ${s.name}`}
                                className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                              >
                                {(['X', 'XI', 'XII'] as const).map((grp) =>
                                  groupedRoomsByGrade[grp].length > 0 ? (
                                    <optgroup key={grp} label={`Kelas ${grp}`}>
                                      {groupedRoomsByGrade[grp].map((r) => (
                                        <option key={r.id} value={r.name}>
                                          {r.name}
                                        </option>
                                      ))}
                                    </optgroup>
                                  ) : null
                                )}
                              </select>
                            </td>
                            <td className="py-3 px-3 text-center whitespace-nowrap">
                              <div className="flex items-center justify-center gap-1.5">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    isActiveStudent
                                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                  }`}
                                >
                                  {s.status || 'Aktif'}
                                </span>
                                <span
                                  className={`text-xs font-semibold ${
                                    s.attendanceToday === 'Hadir'
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : s.attendanceToday === 'Izin'
                                      ? 'text-amber-600 dark:text-amber-300'
                                      : s.attendanceToday === 'Sakit'
                                      ? 'text-sky-600 dark:text-sky-300'
                                      : 'text-rose-600 dark:text-rose-300'
                                  }`}
                                >
                                  {s.attendanceToday}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-3.5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditStudent(s)}
                                  className="p-1.5 text-slate-500 hover:text-[#0284c7] rounded-lg cursor-pointer"
                                  title="Edit Data Siswa"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteStudentRecord(s.id);
                                    showToast(`Data siswa ${s.name} dihapus.`);
                                  }}
                                  className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg cursor-pointer"
                                  title="Hapus Siswa"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {userSubTab === 'guru' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                    {(
                      [
                        { id: 'ALL', label: `Semua (${teacherCategoryCounts.ALL})` },
                        { id: 'MIPA', label: `MIPA (${teacherCategoryCounts.MIPA})` },
                        { id: 'IPS', label: `IPS (${teacherCategoryCounts.IPS})` },
                        { id: 'UMUM', label: `Wajib & Umum (${teacherCategoryCounts.UMUM})` },
                        {
                          id: 'PENDAMPING',
                          label: `BK & P5 (${teacherCategoryCounts.PENDAMPING})`,
                        },
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setTeacherCategoryFilter(cat.id)}
                        className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                          teacherCategoryFilter === cat.id
                            ? 'bg-[#0284c7] text-white border-[#0284c7]'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                    {(['ALL', 'X', 'XI', 'XII'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setTeacherGradeFilter(g)}
                        className={`px-2.5 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                          teacherGradeFilter === g
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-sky-500 dark:border-sky-500'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {g === 'ALL' ? 'Semua Tingkat' : `Kelas ${g}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    Menampilkan <strong className="text-slate-800 dark:text-slate-200">{filteredTeachers.length}</strong> dari{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{teachers.length}</strong> guru &amp; pendidik (X–XII MIPA &amp; IPS)
                  </span>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <select
                      aria-label="Filter Rombel Guru"
                      value={teacherClassFilter}
                      onChange={(e) => setTeacherClassFilter(e.target.value)}
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <option value="ALL">Semua Rombel ({availableTeacherRombels.length})</option>
                      {availableTeacherRombels.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>

                    <div className="relative w-full sm:w-72">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={teacherSearch}
                        onChange={(e) => setTeacherSearch(e.target.value)}
                        placeholder="Cari nama guru, NIP, mapel, atau rombel..."
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto max-h-[540px] overflow-y-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                      <th className="py-3 px-4">Nama Lengkap, Gelar & Identitas</th>
                      <th className="py-3 px-4">Mata Pelajaran Diampu</th>
                      <th className="py-3 px-4">Rombel Diampu (X–XII)</th>
                      <th className="py-3 px-4">Wali Kelas</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredTeachers.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 px-4 text-center text-slate-500 dark:text-slate-400"
                        >
                          Tidak ada data guru yang sesuai dengan filter atau pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredTeachers.map((t) => {
                        const subjFlags = getTeacherSubjectGroupFlags(t.subjects);
                        return (
                          <tr key={t.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-900 dark:text-white">
                                {t.name}
                              </div>
                              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                NIP {t.nip} · {t.email}
                                {t.phone ? ` · ${t.phone}` : ''}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex flex-wrap gap-1.5">
                                {t.subjects.map((subj) => {
                                  const f = getTeacherSubjectGroupFlags([subj]);
                                  return (
                                    <span
                                      key={subj}
                                      className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                                        f.hasPendamping
                                          ? 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300'
                                          : f.hasMipa
                                          ? 'bg-sky-50 text-[#0284c7] dark:bg-sky-950/60 dark:text-sky-300'
                                          : f.hasIps
                                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                      }`}
                                    >
                                      {subj}
                                    </span>
                                  );
                                })}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex flex-wrap gap-1">
                                {t.assignedClasses.map((cls) => (
                                  <span
                                    key={cls}
                                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums ${
                                      activeKbmRoomSet.has(cls)
                                        ? 'bg-sky-50 text-[#0284c7] dark:bg-sky-950/60 dark:text-sky-300'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {cls}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {t.isHomeroomTeacher && t.homeroomClass ? (
                                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 text-[11px] font-semibold tabular-nums">
                                  {t.homeroomClass}
                                </span>
                              ) : (
                                <span className="text-slate-400">
                                  {subjFlags.hasPendamping ? 'Koordinator' : '—'}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                                  t.status === 'Aktif'
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                    : t.status === 'Cuti'
                                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                                    : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                }`}
                              >
                                {t.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditTeacher(t)}
                                  className="p-1.5 text-slate-500 hover:text-[#0284c7] rounded-lg cursor-pointer"
                                  title="Edit Data Guru"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteTeacherRecord(t.id);
                                    showToast(`Data guru ${t.name} dihapus.`);
                                  }}
                                  className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg cursor-pointer"
                                  title="Hapus Guru"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {userSubTab === 'rombel' && (
            <div className="space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                  {(['ALL', 'X', 'XI', 'XII'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setRombelGradeFilter(g)}
                      className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                        rombelGradeFilter === g
                          ? 'bg-[#0284c7] text-white border-[#0284c7]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {g === 'ALL' ? `Semua Tingkat (${classRooms.length})` : `Kelas ${g}`}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <select
                    aria-label="Filter Jurusan Rombel"
                    value={rombelMajorFilter}
                    onChange={(e) =>
                      setRombelMajorFilter(e.target.value as 'ALL' | DirectoryMajor)
                    }
                    className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                  >
                    <option value="ALL">Semua Jurusan (MIPA &amp; IPS)</option>
                    <option value="MIPA">Jurusan MIPA ({mipaRoomCount})</option>
                    <option value="IPS">Jurusan IPS ({ipsRoomCount})</option>
                  </select>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={rombelSearch}
                      onChange={(e) => setRombelSearch(e.target.value)}
                      placeholder="Cari rombel, wali kelas, ruang..."
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNewRoomGrade(rombelGradeFilter !== 'ALL' ? rombelGradeFilter : 'XI');
                      setNewRoomMajor(rombelMajorFilter !== 'ALL' ? rombelMajorFilter : 'MIPA');
                      setNewRoomName('');
                      setNewRoomWali('');
                      setNewRoomCode('');
                      setNewRoomCap(36);
                      setIsAddRoomModalOpen(true);
                    }}
                    className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Rombel</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredClassRooms.map((room) => {
                  const count = students.filter(
                    (s) => s.className === room.name && s.status !== 'Nonaktif'
                  ).length;
                  const isEditing = editingRoomId === room.id;
                  const roomMajor = extractMajorLabel(room.name, room.major);
                  return (
                    <div
                      key={room.id}
                      className={`p-4 rounded-xl border space-y-3 ${
                        roomMajor === 'MIPA'
                          ? 'border-sky-200 dark:border-sky-800 bg-sky-50/40 dark:bg-sky-950/20'
                          : 'border-amber-200/80 dark:border-amber-800/60 bg-amber-50/30 dark:bg-amber-950/15'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold text-slate-900 dark:text-white">
                              {room.name}
                            </h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                              KBM Aktif
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {room.gradeLevel} · Jurusan {roomMajor}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#0284c7] tabular-nums shrink-0">
                          {count} / {room.capacity} Siswa
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                          <div>
                            <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                              Wali Kelas
                            </label>
                            <input
                              type="text"
                              list="admin-teacher-options"
                              value={roomWaliInput}
                              onChange={(e) => setRoomWaliInput(e.target.value)}
                              className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                Ruang Utama
                              </label>
                              <input
                                type="text"
                                value={roomCodeInput}
                                onChange={(e) => setRoomCodeInput(e.target.value)}
                                className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                Kapasitas
                              </label>
                              <input
                                type="number"
                                value={roomCapInput}
                                onChange={(e) => setRoomCapInput(Number(e.target.value) || 36)}
                                className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                              />
                            </div>
                          </div>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingRoomId(null)}
                              className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 rounded-lg cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updateClassRoom(room.id, {
                                  homeroomTeacher: roomWaliInput.trim() || room.homeroomTeacher,
                                  room: roomCodeInput.trim() || room.room,
                                  capacity: roomCapInput,
                                });
                                setEditingRoomId(null);
                                showToast(`Data rombel ${room.name} diperbarui.`);
                              }}
                              className="px-3 py-1.5 bg-[#0284c7] text-white font-bold rounded-lg cursor-pointer"
                            >
                              Simpan Rombel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1.5 text-xs pt-2 border-t border-slate-200/80 dark:border-slate-700/80">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Wali Kelas:</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {room.homeroomTeacher}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Ruang Kelas:</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              {room.room}
                            </span>
                          </div>
                          <div className="pt-2 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingRoomId(room.id);
                                setRoomWaliInput(room.homeroomTeacher);
                                setRoomCodeInput(room.room);
                                setRoomCapInput(room.capacity);
                              }}
                              className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold text-[#0284c7] hover:bg-sky-50 cursor-pointer flex items-center gap-1"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Atur Rombel</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteClassRoom(room.id);
                                showToast(`Rombel ${room.name} dihapus secara permanen.`);
                              }}
                              className="px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 rounded-lg font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer flex items-center gap-1"
                              title={`Hapus Rombel ${room.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Hapus</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: KURIKULUM, MAPEL & JADWAL PELAJARAN (SENIN - JUMAT)          */}
      {/* =================================================================== */}
      {activeTab === 'kurikulum' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurriculumSubTab('jadwal')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  curriculumSubTab === 'jadwal'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Jadwal Pelajaran (Senin–Jumat)
              </button>
              <button
                type="button"
                onClick={() => setCurriculumSubTab('mapel')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  curriculumSubTab === 'mapel'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Master Mapel &amp; Urutan Pertemuan ({adminCourseSummary.academicCount} +{' '}
                {adminCourseSummary.companionCount})
              </button>
            </div>

            {curriculumSubTab === 'jadwal' ? (
              <button
                type="button"
                onClick={openAddSlot}
                className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Slot Jadwal</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={openAddCourse}
                className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Mata Pelajaran</span>
              </button>
            )}
          </div>

          {curriculumSubTab === 'jadwal' ? (
            <div className="space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                  {activeKbmRombelOptions.map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setScheduleClass(cls)}
                      className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                        scheduleClass === cls
                          ? 'bg-[#0284c7] text-white border-[#0284c7]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold overflow-x-auto">
                  {WEEKDAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setScheduleDay(day)}
                      className={`px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap ${
                        scheduleDay === day
                          ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                      <th className="py-3 px-4">Jam Ke-</th>
                      <th className="py-3 px-4">Waktu (WIB)</th>
                      <th className="py-3 px-4">Mata Pelajaran</th>
                      <th className="py-3 px-4">Guru Pengampu</th>
                      <th className="py-3 px-4">Ruang</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeScheduleSlots.map((slot) => (
                      <tr key={slot.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4 font-semibold tabular-nums">
                          {slot.periodRange || `${slot.jp || 2} JP`}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                          {slot.time}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                          {slot.subject}
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {slot.teacher}
                        </td>
                        <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                          {slot.room}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditSlot(slot)}
                              className="p-1.5 text-slate-500 hover:text-[#0284c7] rounded-lg cursor-pointer"
                              title="Edit Slot Jadwal"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteScheduleSlot(scheduleClass, slot.id);
                                showToast(`Slot ${slot.subject} dihapus dari jadwal.`);
                              }}
                              className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg cursor-pointer"
                              title="Hapus Slot"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Master Mata Pelajaran */}
              <div className="lg:col-span-5 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Daftar Mata Pelajaran Kurikulum
                </h4>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden max-h-[520px] overflow-y-auto">
                  {state.courses.map((course) => {
                    const active = selectedCourseForSequence?.id === course.id;
                    return (
                      <div
                        key={course.id}
                        className={`p-3 flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? 'bg-sky-50/90 dark:bg-sky-950/50'
                            : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedCourseIdForSequence(course.id)}
                          className="flex-1 text-left min-w-0 cursor-pointer"
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {course.name}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {course.category} · {course.chapters.length} Pertemuan · {course.teacher}
                          </div>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditCourse(course)}
                            className="p-1.5 text-slate-400 hover:text-[#0284c7] rounded cursor-pointer"
                            title="Edit Mata Pelajaran"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteSubjectCourse(course.id);
                              showToast(`Mata pelajaran ${course.name} dihapus.`);
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                            title="Hapus Mata Pelajaran"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Sequential Meeting Order Control */}
              <div className="lg:col-span-7 space-y-3">
                {selectedCourseForSequence && (
                  <div className="border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          Urutan Materi Pertemuan: {selectedCourseForSequence.name}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          Gunakan tombol panah atas/bawah untuk mengatur urutan pertemuan. Tautan
                          materi antar-pertemuan diperbarui otomatis untuk guru dan siswa.
                        </p>
                      </div>
                      <Layers className="w-4 h-4 text-[#0284c7] shrink-0" />
                    </div>

                    <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
                      {[...selectedCourseForSequence.chapters]
                        .sort((a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999))
                        .map((ch, idx, arr) => (
                          <div
                            key={ch.id}
                            className="p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex items-center gap-2 text-[11px] font-bold text-[#0284c7] tabular-nums">
                                <span>Pertemuan Ke-{ch.meetingNumber || idx + 1}</span>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span className="text-slate-500 font-medium">{ch.duration}</span>
                              </div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {ch.title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                                <Link2 className="w-3 h-3 shrink-0" />
                                <span>
                                  Melanjutkan dari:{' '}
                                  {ch.previousChapterTitle || 'Awal Bab / Pertemuan 1'}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => {
                                  reorderCourseChapter(selectedCourseForSequence.id, ch.id, 'up');
                                  showToast('Urutan pertemuan materi diperbarui & dirantai ulang.');
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
                                title="Naikkan Urutan"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === arr.length - 1}
                                onClick={() => {
                                  reorderCourseChapter(selectedCourseForSequence.id, ch.id, 'down');
                                  showToast('Urutan pertemuan materi diperbarui & dirantai ulang.');
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
                                title="Turunkan Urutan"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: MONITORING KEHADIRAN, LAPORAN KBM & REKAP NILAI / E-RAPOR    */}
      {/* =================================================================== */}
      {activeTab === 'monitoring' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMonitoringSubTab('presensi')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                  monitoringSubTab === 'presensi'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Rekap Kehadiran
              </button>
              <button
                type="button"
                onClick={() => setMonitoringSubTab('laporan')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                  monitoringSubTab === 'laporan'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Laporan Pertemuan KBM ({meetingReports.length})
              </button>
              <button
                type="button"
                onClick={() => setMonitoringSubTab('rapor')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                  monitoringSubTab === 'rapor'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Rekap Nilai & e-Rapor
              </button>
              <button
                type="button"
                onClick={() => setMonitoringSubTab('tugas_cbt')}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                  monitoringSubTab === 'tugas_cbt'
                    ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Tugas & CBT Guru ({(state.assignmentsByRole?.guru || []).length + (state.examsByRole?.guru || []).length})
              </button>
            </div>

            {monitoringSubTab === 'rapor' && (
              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={handleExportRaporCSV}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Ekspor CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>
              </div>
            )}
          </div>

          {monitoringSubTab !== 'laporan' && monitoringSubTab !== 'tugas_cbt' && (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                {(['ALL', ...activeKbmRombelOptions] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setMonClassFilter(cls)}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                      monClassFilter === cls
                        ? 'bg-[#0284c7] text-white border-[#0284c7]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {cls === 'ALL'
                      ? `Semua KBM Aktif (${activeKbmStudents.length})`
                      : `${cls} (${roomStudentCounts[cls] ?? 0})`}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={monSearch}
                  onChange={(e) => setMonSearch(e.target.value)}
                  placeholder="Cari siswa atau NISN..."
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {monitoringSubTab === 'presensi' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                {(
                  [
                    {
                      label: 'Hadir',
                      count: monFilteredStudents.filter((s) => s.attendanceToday === 'Hadir').length,
                      cls: 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300',
                    },
                    {
                      label: 'Izin',
                      count: monFilteredStudents.filter((s) => s.attendanceToday === 'Izin').length,
                      cls: 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-300',
                    },
                    {
                      label: 'Sakit',
                      count: monFilteredStudents.filter((s) => s.attendanceToday === 'Sakit').length,
                      cls: 'bg-sky-50 border-sky-200 text-[#0284c7] dark:bg-sky-950/40 dark:border-sky-900 dark:text-sky-300',
                    },
                    {
                      label: 'Alpha',
                      count: monFilteredStudents.filter((s) => s.attendanceToday === 'Alpha').length,
                      cls: 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300',
                    },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.label}
                    className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between ${item.cls}`}
                  >
                    <span className="font-semibold">{item.label}</span>
                    <span className="font-mono font-bold text-sm tabular-nums">
                      {item.count} Siswa
                    </span>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                      <th className="py-3 px-4">Nama Siswa</th>
                      <th className="py-3 px-4">Rombel</th>
                      <th className="py-3 px-4">Jam Masuk</th>
                      <th className="py-3 px-4">Status Kehadiran</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {monFilteredStudents.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                          {s.name}{' '}
                          <span className="text-[11px] font-mono text-slate-400 ml-1">
                            {s.nisn}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {s.className}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-500">
                          {s.checkInTime}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={s.attendanceToday}
                            onChange={(e) => {
                              const nextStatus = e.target.value as
                                | 'Hadir'
                                | 'Izin'
                                | 'Sakit'
                                | 'Alpha';
                              const nextTime =
                                nextStatus === 'Hadir'
                                  ? s.checkInTime && s.checkInTime !== '-'
                                    ? s.checkInTime
                                    : getWIBNow().timeStr
                                  : '-';
                              updateStudentAttendance(s.id, nextStatus, nextTime);
                              showToast(
                                `Status presensi ${s.name} diperbarui ke ${nextStatus} & disinkronkan.`
                              );
                            }}
                            className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            <option value="Hadir">Hadir</option>
                            <option value="Izin">Izin</option>
                            <option value="Sakit">Sakit</option>
                            <option value="Alpha">Alpha</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {monitoringSubTab === 'laporan' && (
            <div className="space-y-3">
              {meetingReports.map((rep) => (
                <div
                  key={rep.id}
                  className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {rep.subject} · Pertemuan Ke-{rep.meetingNumber} · {rep.targetClass}
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                      {rep.date} · {rep.timeRange}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#0284c7]">{rep.topicTitle}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{rep.learningSummary}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1 border-t border-slate-200/70 dark:border-slate-700/70 tabular-nums">
                    <span>
                      Hadir: {rep.hadirCount} · Izin: {rep.izinCount} · Sakit: {rep.sakitCount} ·
                      Alpha: {rep.alphaCount}
                    </span>
                    <span>Guru: {rep.teacherName}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {monitoringSubTab === 'rapor' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                    <th className="py-3 px-4">Nama Siswa</th>
                    <th className="py-3 px-4">Rombel</th>
                    <th className="py-3 px-4 text-center">F1</th>
                    <th className="py-3 px-4 text-center">F2</th>
                    <th className="py-3 px-4 text-center">UH</th>
                    <th className="py-3 px-4 text-center">PTS</th>
                    <th className="py-3 px-4 text-center">Nilai Akhir</th>
                    <th className="py-3 px-4">Status & Capaian Pembelajaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {monFilteredStudents.map((s) => {
                    const avg = Math.round(
                      (s.formatif1 + s.formatif2 + s.uhSumatif + s.ptsExam) / 4
                    );
                    const tuntas = avg >= 75;
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{s.name}</div>
                          <div className="text-[11px] font-mono text-slate-400">{s.nisn}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {s.className}
                        </td>
                        <td className="py-3 px-4 text-center font-mono tabular-nums">
                          {s.formatif1}
                        </td>
                        <td className="py-3 px-4 text-center font-mono tabular-nums">
                          {s.formatif2}
                        </td>
                        <td className="py-3 px-4 text-center font-mono tabular-nums">
                          {s.uhSumatif}
                        </td>
                        <td className="py-3 px-4 text-center font-mono tabular-nums">{s.ptsExam}</td>
                        <td className="py-3 px-4 text-center font-mono font-bold tabular-nums text-[#0284c7]">
                          {avg}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-[11px] font-bold ${
                              tuntas ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {tuntas ? 'Tuntas (≥75)' : 'Perlu Pendampingan'}
                          </span>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                            {s.capaianPembelajaran || s.notes}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {monitoringSubTab === 'tugas_cbt' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-500">Tugas / PR Aktif</p>
                  <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {(state.assignmentsByRole?.guru || []).length}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-500">Jawaban Tugas Masuk</p>
                  <p className="text-lg font-extrabold text-[#0284c7] mt-0.5 tabular-nums">
                    {state.assignmentSubmissions.length}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-500">Paket Ujian CBT</p>
                  <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {(state.examsByRole?.guru || []).length}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-500">Hasil CBT Tersimpan</p>
                  <p className="text-lg font-extrabold text-emerald-600 mt-0.5 tabular-nums">
                    {state.cbtSubmissions.length}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <ClipboardList className="w-3.5 h-3.5 text-amber-500" />
                    <span>Daftar Tugas &amp; PR Guru ({(state.assignmentsByRole?.guru || []).length})</span>
                  </h4>
                  <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                    {(state.assignmentsByRole?.guru || []).map((asg) => {
                      const subCount = state.assignmentSubmissions.filter(
                        (s) => s.assignmentId === asg.id
                      ).length;
                      return (
                        <div
                          key={asg.id}
                          className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950 text-[#0284c7] dark:text-sky-300 text-[10px] font-bold">
                              {asg.subject}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              {asg.targetClass || 'XI MIPA 1 & 2'}
                            </span>
                          </div>
                          <p className="font-bold text-slate-900 dark:text-white">{asg.title}</p>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                            <span>Guru: {asg.teacher || asg.createdByTeacher || '-'}</span>
                            <span className="font-semibold text-[#0284c7]">
                              {subCount} pengumpulan siswa
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#0284c7]" />
                    <span>Daftar Paket Ujian CBT Guru ({(state.examsByRole?.guru || []).length})</span>
                  </h4>
                  <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                    {(state.examsByRole?.guru || []).map((ex) => {
                      const cbtSubs = state.cbtSubmissions.filter((s) => s.examId === ex.id);
                      return (
                        <div
                          key={ex.id}
                          className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                              {ex.status}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              {ex.questions.length} Soal · {ex.durationMinutes}m
                            </span>
                          </div>
                          <p className="font-bold text-slate-900 dark:text-white">{ex.title}</p>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                            <span>
                              {ex.subject} · {ex.targetClass}
                            </span>
                            <span className="font-semibold text-emerald-600">
                              {cbtSubs.length} siswa selesai
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: AGENDA SEKOLAH & PENGATURAN SISTEM                           */}
      {/* =================================================================== */}
      {activeTab === 'sistem' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Agenda Sekolah Manager */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0284c7]" />
                <span>Manajemen Agenda & Kegiatan Sekolah</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Agenda baru otomatis dicek terhadap bentrok waktu dan langsung tampil di dashboard
                guru serta siswa.
              </p>
            </div>

            {agError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{agError}</span>
              </div>
            )}

            <form onSubmit={handleSaveAdminAgenda} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Judul Agenda / Kegiatan {editingAgendaId ? '(Mode Edit)' : ''}
                </label>
                <input
                  type="text"
                  value={agTitle}
                  onChange={(e) => setAgTitle(e.target.value)}
                  placeholder="Contoh: Rapat Evaluasi Akademik Tengah Semester"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Kategori
                </label>
                <select
                  value={agCategory}
                  onChange={(e) => setAgCategory(e.target.value as AgendaItem['category'])}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Rapat">Rapat</option>
                  <option value="Ujian">Ujian</option>
                  <option value="Praktikum">Praktikum</option>
                  <option value="Hari Nasional">Hari Nasional</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Target Sasaran
                </label>
                <select
                  value={agTargetClass}
                  onChange={(e) => setAgTargetClass(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="Semua Kelas (X–XII MIPA & IPS)">Semua Kelas (X–XII MIPA &amp; IPS)</option>
                  <option value="Semua Kelas XI">Semua Kelas XI</option>
                  {activeKbmRombelOptions.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Tanggal Pelaksanaan
                </label>
                <input
                  type="date"
                  value={agDateKey}
                  onChange={(e) => setAgDateKey(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Waktu
                </label>
                <input
                  type="text"
                  value={agTime}
                  onChange={(e) => setAgTime(e.target.value)}
                  placeholder="15.15 - 16.30 WIB"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Lokasi & Keterangan
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={agLocation}
                    onChange={(e) => setAgLocation(e.target.value)}
                    placeholder="Lokasi kegiatan"
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                  <input
                    type="text"
                    value={agDescription}
                    onChange={(e) => setAgDescription(e.target.value)}
                    placeholder="Catatan singkat (opsional)"
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                  {editingAgendaId && (
                    <button
                      type="button"
                      onClick={resetAdminAgendaForm}
                      className="px-3 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold cursor-pointer shrink-0"
                    >
                      Batal
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl font-bold cursor-pointer shrink-0"
                  >
                    {editingAgendaId ? 'Simpan Perubahan' : '+ Tambah Agenda'}
                  </button>
                </div>
              </div>
            </form>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto pt-2 border-t border-slate-100 dark:border-slate-800">
              {allAgendas.map((ag) => {
                const liveStatus = getAgendaLiveStatus(ag, nowTick);
                const isBeingEdited = editingAgendaId === ag.id;
                return (
                  <div
                    key={ag.id}
                    className={`py-2.5 flex items-start justify-between gap-3 text-xs ${
                      isBeingEdited ? 'bg-sky-50/70 dark:bg-sky-950/30 px-2 rounded-xl' : ''
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-slate-900 dark:text-white truncate">
                          {ag.title}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border ${liveStatus.badgeClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${liveStatus.dotClass}`} />
                          {liveStatus.label}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {ag.date} · {ag.time} · {ag.targetClass || 'Semua'} · {ag.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartEditAdminAgenda(ag)}
                        className="p-1.5 text-slate-400 hover:text-[#0284c7] rounded-lg cursor-pointer"
                        title="Edit Agenda"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (editingAgendaId === ag.id) resetAdminAgendaForm();
                          deleteAgendaItem(ag.id);
                          showToast(`Agenda "${ag.title}" dihapus.`);
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                        title="Hapus Agenda"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Konfigurasi Sistem Sekolah */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#0284c7]" />
                <span>Pengaturan Sistem Sekolah</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Identitas sekolah, tahun ajaran aktif, dan aturan presensi / CBT.
              </p>
            </div>

            <form onSubmit={handleSaveSystemConfig} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  value={cfgForm.schoolName}
                  onChange={(e) => setCfgForm({ ...cfgForm, schoolName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    NPSN
                  </label>
                  <input
                    type="text"
                    value={cfgForm.npsn}
                    onChange={(e) => setCfgForm({ ...cfgForm, npsn: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Tahun Ajaran
                  </label>
                  <input
                    type="text"
                    value={cfgForm.academicYear}
                    onChange={(e) => setCfgForm({ ...cfgForm, academicYear: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Semester Aktif
                </label>
                <input
                  type="text"
                  value={cfgForm.activeSemester}
                  onChange={(e) => setCfgForm({ ...cfgForm, activeSemester: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Jam Masuk
                  </label>
                  <input
                    type="text"
                    value={cfgForm.attendanceStartTime}
                    onChange={(e) =>
                      setCfgForm({ ...cfgForm, attendanceStartTime: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Batas Telat
                  </label>
                  <input
                    type="text"
                    value={cfgForm.attendanceLateThreshold}
                    onChange={(e) =>
                      setCfgForm({ ...cfgForm, attendanceLateThreshold: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Jam Pulang
                  </label>
                  <input
                    type="text"
                    value={cfgForm.attendanceEndTime || '15.00'}
                    onChange={(e) =>
                      setCfgForm({ ...cfgForm, attendanceEndTime: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Radius GPS (m)
                  </label>
                  <input
                    type="number"
                    value={cfgForm.gpsRadiusMeters}
                    onChange={(e) =>
                      setCfgForm({ ...cfgForm, gpsRadiusMeters: Number(e.target.value) || 150 })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cfgForm.cbtStrictMode}
                  onChange={(e) => setCfgForm({ ...cfgForm, cbtStrictMode: e.target.checked })}
                  className="w-4 h-4 rounded text-[#0284c7]"
                />
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Aktifkan Mode Pengawasan Ketat Ujian CBT
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Konfigurasi Sistem</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODALS: STUDENT, TEACHER, SCHEDULE SLOT, SUBJECT COURSE             */}
      {/* =================================================================== */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStudent}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-5 space-y-4 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {editingStudent ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block font-semibold mb-1">Nama Lengkap Siswa</label>
              <input
                type="text"
                required
                value={stdName}
                onChange={(e) => setStdName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">NISN</label>
                <input
                  type="text"
                  required
                  value={stdNisn}
                  onChange={(e) => setStdNisn(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Jenis Kelamin</label>
                <select
                  value={stdGender}
                  onChange={(e) => setStdGender(e.target.value as 'L' | 'P')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="L">Laki-laki (L)</option>
                  <option value="P">Perempuan (P)</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Rombel / Kelas</label>
                <select
                  value={stdClass}
                  onChange={(e) => setStdClass(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  {(['X', 'XI', 'XII'] as const).map((grp) =>
                    groupedRoomsByGrade[grp].length > 0 ? (
                      <optgroup key={grp} label={`Kelas ${grp}`}>
                        {groupedRoomsByGrade[grp].map((r) => (
                          <option key={r.id} value={r.name}>
                            {r.name} ({extractMajorLabel(r.name, r.major)})
                          </option>
                        ))}
                      </optgroup>
                    ) : null
                  )}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Status Siswa</label>
                <select
                  value={stdStatus}
                  onChange={(e) => setStdStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(false)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0284c7] text-white rounded-xl font-bold cursor-pointer"
              >
                Simpan Siswa
              </button>
            </div>
          </form>
        </div>
      )}

      {isTeacherModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveTeacher}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 space-y-3.5 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {editingTeacher ? 'Edit Data Guru' : 'Tambah Guru Pengampu'}
              </h3>
              <button
                type="button"
                onClick={() => setIsTeacherModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Nama & Gelar Guru</label>
                <input
                  type="text"
                  required
                  value={tchName}
                  onChange={(e) => setTchName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">NIP</label>
                <input
                  type="text"
                  required
                  value={tchNip}
                  onChange={(e) => setTchNip(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={tchEmail}
                  onChange={(e) => setTchEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">No. Telepon / HP</label>
                <input
                  type="text"
                  value={tchPhone}
                  onChange={(e) => setTchPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">
                  Mata Pelajaran Diampu (pisahkan koma)
                </label>
                <input
                  type="text"
                  value={tchSubjects}
                  onChange={(e) => setTchSubjects(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Status Keaktifan</label>
                <select
                  value={tchStatus}
                  onChange={(e) => setTchStatus(e.target.value as TeacherDirectoryRecord['status'])}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Cuti">Cuti</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-semibold">Penugasan Kelas / Rombel (X–XII)</label>
              {(['X', 'XI', 'XII'] as const).map((grp) =>
                groupedRoomsByGrade[grp].length > 0 ? (
                  <div key={grp} className="space-y-1">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Kelas {grp}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {groupedRoomsByGrade[grp].map((r) => {
                        const checked = tchClasses.includes(r.name);
                        return (
                          <label
                            key={r.id}
                            className={`px-2.5 py-1 rounded-lg border cursor-pointer flex items-center gap-1.5 text-[11px] ${
                              checked
                                ? 'bg-sky-50 border-[#0284c7] text-[#0284c7] font-bold dark:bg-sky-950/60 dark:text-sky-300'
                                : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setTchClasses((prev) =>
                                  checked ? prev.filter((c) => c !== r.name) : [...prev, r.name]
                                )
                              }
                              className="sr-only"
                            />
                            <span>{r.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ) : null
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={tchIsHomeroom}
                  onChange={(e) => setTchIsHomeroom(e.target.checked)}
                />
                <span className="font-semibold">Wali Kelas</span>
              </label>
              {tchIsHomeroom && (
                <select
                  value={tchHomeroomClass}
                  onChange={(e) => setTchHomeroomClass(e.target.value)}
                  className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  {(['X', 'XI', 'XII'] as const).map((grp) =>
                    groupedRoomsByGrade[grp].length > 0 ? (
                      <optgroup key={grp} label={`Kelas ${grp}`}>
                        {groupedRoomsByGrade[grp].map((r) => (
                          <option key={r.id} value={r.name}>
                            {r.name}
                          </option>
                        ))}
                      </optgroup>
                    ) : null
                  )}
                </select>
              )}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsTeacherModalOpen(false)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0284c7] text-white rounded-xl font-bold cursor-pointer"
              >
                Simpan Guru
              </button>
            </div>
          </form>
        </div>
      )}

      {isSlotModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSlot}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-5 space-y-3.5 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {editingSlot ? 'Edit Slot Jadwal' : 'Tambah Slot Jadwal'} ({scheduleClass} ·{' '}
                {scheduleDay})
              </h3>
              <button
                type="button"
                onClick={() => setIsSlotModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-semibold mb-1">Jam Ke-</label>
                <input
                  type="text"
                  value={slotPeriod}
                  onChange={(e) => setSlotPeriod(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Rentang Waktu</label>
                <input
                  type="text"
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">JP</label>
                <input
                  type="number"
                  value={slotJp}
                  onChange={(e) => setSlotJp(Number(e.target.value) || 2)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Mata Pelajaran</label>
              <input
                type="text"
                required
                value={slotSubject}
                onChange={(e) => setSlotSubject(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Guru Pengampu</label>
              <input
                type="text"
                list="admin-teacher-options"
                value={slotTeacher}
                onChange={(e) => setSlotTeacher(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Ruang</label>
                <input
                  type="text"
                  value={slotRoom}
                  onChange={(e) => setSlotRoom(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Kategori</label>
                <select
                  value={slotCategory}
                  onChange={(e) =>
                    setSlotCategory(e.target.value as NonNullable<ScheduleItem['category']>)
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="Peminatan MIPA">Peminatan MIPA</option>
                  <option value="Peminatan IPS">Peminatan IPS</option>
                  <option value="Mata Pelajaran Wajib">Mata Pelajaran Wajib</option>
                  <option value="Bimbingan Konseling (BK)">Bimbingan Konseling (BK)</option>
                  <option value="Projek Penguatan P5">Projek Penguatan P5</option>
                  <option value="Pengembangan & P5">Pengembangan &amp; P5</option>
                  <option value="Pembiasaan & Istirahat">Pembiasaan &amp; Istirahat</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsSlotModalOpen(false)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0284c7] text-white rounded-xl font-bold cursor-pointer"
              >
                Simpan Jadwal
              </button>
            </div>
          </form>
        </div>
      )}

      {isCourseModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCourse}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-5 space-y-3.5 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {editingCourse ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran'}
              </h3>
              <button
                type="button"
                onClick={() => setIsCourseModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block font-semibold mb-1">Nama Mata Pelajaran</label>
              <input
                type="text"
                required
                value={courseNameInput}
                onChange={(e) => setCourseNameInput(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Kelompok</label>
                <select
                  value={courseCatInput}
                  onChange={(e) => setCourseCatInput(e.target.value as SubjectCourse['category'])}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="SMA MIPA">SMA MIPA</option>
                  <option value="SMA IPS">SMA IPS</option>
                  <option value="Umum">Umum (Wajib)</option>
                  <option value="Pengembangan">Pengembangan</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Guru Koordinator</label>
                <input
                  type="text"
                  list="admin-teacher-options"
                  value={courseTeacherInput}
                  onChange={(e) => setCourseTeacherInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Deskripsi Singkat</label>
              <textarea
                rows={2}
                value={courseDescInput}
                onChange={(e) => setCourseDescInput(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsCourseModalOpen(false)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0284c7] text-white rounded-xl font-bold cursor-pointer"
              >
                Simpan Mapel
              </button>
            </div>
          </form>
        </div>
      )}
      {isAddRoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateClassRoom}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md p-5 space-y-3.5 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Tambah Rombel Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsAddRoomModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block font-semibold mb-1">Nama Rombel</label>
              <input
                type="text"
                required
                placeholder="Contoh: XI MIPA 3 atau XII IPS 3"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Tingkat</label>
                <select
                  value={newRoomGrade}
                  onChange={(e) => setNewRoomGrade(e.target.value as GradeLevelCode)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="X">Kelas X</option>
                  <option value="XI">Kelas XI</option>
                  <option value="XII">Kelas XII</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Jurusan</label>
                <select
                  value={newRoomMajor}
                  onChange={(e) => setNewRoomMajor(e.target.value as DirectoryMajor)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <option value="MIPA">MIPA</option>
                  <option value="IPS">IPS</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Wali Kelas</label>
              <input
                type="text"
                list="admin-teacher-options"
                placeholder="Pilih atau ketik nama wali kelas"
                value={newRoomWali}
                onChange={(e) => setNewRoomWali(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Ruang Kelas</label>
                <input
                  type="text"
                  placeholder="Contoh: R. 209"
                  value={newRoomCode}
                  onChange={(e) => setNewRoomCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Kapasitas Siswa</label>
                <input
                  type="number"
                  min={10}
                  max={50}
                  value={newRoomCap}
                  onChange={(e) => setNewRoomCap(Number(e.target.value) || 36)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddRoomModalOpen(false)}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0284c7] text-white rounded-xl font-bold cursor-pointer"
              >
                Simpan Rombel
              </button>
            </div>
          </form>
        </div>
      )}
      <datalist id="admin-teacher-options">
        {teachers.map((t) => (
          <option key={t.id} value={t.name} />
        ))}
      </datalist>
    </div>
  );
};
