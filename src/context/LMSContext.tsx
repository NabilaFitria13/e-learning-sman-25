import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  AgendaItem,
  AssignmentItem,
  AssignmentSubmissionRecord,
  AttendanceRecord,
  CBTSubmission,
  ChapterReadingProgressItem,
  ClassRombelRecord,
  CounselingSession,
  CourseChapter,
  ExamItem,
  ExamQuestion,
  MeetingReport,
  PersistedLMSState,
  PersistedUIPreferences,
  PersistedUserProfile,
  ReadingProgressStatus,
  ScheduleItem,
  SchoolSystemConfig,
  StudentGradeRecord,
  StudentNote,
  SubjectCourse,
  TeacherDirectoryRecord,
  UserCheckInStatus,
  UserCounselingData,
  UserProfile,
} from '../types';
import {
  buildInitialLMSState,
  enrichCoursesSequentially,
  fetchLMSStateFromServer,
  findAgendaCollision,
  getCanonicalUserStorageKey,
  getChapterChainContext,
  getUserIdentityAliases,
  getUserProfileKeys,
  LMS_STORAGE_KEY,
  loadLMSStateFromLocal,
  matchesTargetClass,
  mergeStudentProgressIntoCourse,
  normalizeAndSortAgendas,
  parseScheduleStartMinutes,
  pushLMSStatePatchToServer,
  reconcileSeededState,
  resolvePersistedUserProfile,
  saveLMSStateToLocal,
} from '../services/lmsPersistence';
import {
  DEMO_ACCOUNTS,
  getCourseIdBySubjectName,
  INITIAL_CLASS_ROOMS,
  INITIAL_SCHEDULES_BY_CLASS,
  INITIAL_SYSTEM_CONFIG,
  INITIAL_TEACHER_RECORDS,
  MOCK_AGENDAS_BY_ROLE,
  MOCK_ATTENDANCE_HISTORY,
  QUESTIONS_PAS_KIMIA_11,
  QUESTIONS_PTS_BINDO_11,
} from '../data/mockData';
import { generateDraftContentFromTitle } from '../utils/lessonContentGenerator';
import {
  extractGradeLevel,
  extractMajorLabel,
  getStudentAcademicContext,
  isActiveKbmRoom,
} from '../utils/directoryUtils';
import {
  evaluateAttendanceWindow,
  getWIBNow,
  resolveRecordCheckOutTime,
} from '../utils/attendanceRules';
import {
  formatAgendaDateIndonesian,
  parseAgendaDateKey,
} from '../utils/agendaUtils';

const CLIENT_TAB_ID =
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `client_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

const LMS_SYNC_CHANNEL = 'sman25_lms_sync';

export interface AddTeacherMaterialInput {
  courseId: string;
  title: string;
  subTopic?: string;
  type: 'modul_pdf' | 'lab_sim' | 'kuis';
  duration: string;
  targetClass: string;
  meetingNumber: number;
  previousChapterId?: string;
  previousChapterTitle?: string;
  learningObjectives?: string[];
  contentBody?: string;
  keyPoints?: string[];
  workedExample?: { question: string; solution: string };
  shortExercise?: { prompt: string; options?: string[]; correctIndex?: number; answerKey: string };
  teacherVoiceScript?: string;
  isVisibleToStudents: boolean;
  teacherName: string;
  fileSize?: string;
}

export interface AddTeacherCBTInput {
  title: string;
  subject: string;
  type: 'PTS' | 'PAS' | 'UKK' | 'Kuis Harian';
  targetClass: string;
  dateStr: string;
  timeStr: string;
  durationMinutes: number;
  status: 'Sedang Berlangsung' | 'Segera Berlangsung' | 'Selesai';
  linkedMeetingNumber?: number;
  linkedTopic?: string;
  questions: ExamQuestion[];
  teacherName: string;
}

export interface AddTeacherAssignmentInput {
  title: string;
  subject: string;
  targetClass: string;
  dueDate: string;
  maxScore: number;
  description: string;
  meetingNumber?: number;
  linkedTopic?: string;
  teacherName: string;
}

export interface AddMeetingReportInput {
  subject: string;
  courseId: string;
  targetClass: string;
  meetingNumber: number;
  date: string;
  timeRange: string;
  topicTitle: string;
  previousTopic?: string;
  linkedChapterId?: string;
  learningSummary: string;
  studentActivityNotes: string;
  followUpPlan: string;
  hadirCount: number;
  izinCount: number;
  sakitCount: number;
  alphaCount: number;
  teacherName: string;
}

export interface AddAgendaInput {
  title: string;
  category: AgendaItem['category'];
  date: string;
  dateKey?: string;
  time: string;
  location: string;
  targetClass: string;
  description?: string;
  subject?: string;
  roleScope?: 'auto' | 'guru' | 'siswa_mipa';
}

interface LMSContextValue {
  state: PersistedLMSState;
  isSyncing: boolean;
  syncFromServer: () => Promise<void>;

  // Derived Helpers per User
  getCoursesForUser: (user: UserProfile) => SubjectCourse[];
  getExamsForUser: (user: UserProfile) => ExamItem[];
  getAssignmentsForUser: (user: UserProfile) => AssignmentItem[];
  getAgendasForUser: (user: UserProfile) => AgendaItem[];
  getMeetingReportsForUser: (user: UserProfile, subjectFilter?: string) => MeetingReport[];
  getScheduleForClass: (className: string) => ScheduleItem[];
  getTeacherScope: (user: UserProfile) => { subjects: string[]; classes: string[] };
  getTeacherTeachingSchedule: (user: UserProfile) => ScheduleItem[];
  getUserCheckInStatus: (user: UserProfile) => UserCheckInStatus;
  getUserAttendanceHistory: (user: UserProfile) => AttendanceRecord[];
  getStudentCBTSubmission: (
    examId: string,
    studentId: string,
    studentNisn?: string
  ) => CBTSubmission | undefined;
  getChapterReadingStatus: (
    userId: string,
    chapterId: string,
    fallbackCompleted?: boolean
  ) => ReadingProgressStatus;

  // Student & Reading Progress Actions
  markChapterReading: (
    userId: string,
    courseId: string,
    chapterId: string,
    status: 'sedang_dipelajari' | 'selesai'
  ) => void;
  toggleChapterCompleted: (
    studentId: string,
    courseId: string,
    chapterId: string,
    explicitCompleted?: boolean
  ) => void;
  submitStudentCBT: (submission: Omit<CBTSubmission, 'id' | 'submittedAt'>) => void;
  submitStudentAssignment: (
    assignmentId: string,
    user: UserProfile,
    payload: {
      submittedFileName?: string;
      fileSize?: string;
      submittedText?: string;
      studentNotes?: string;
      submittedLink?: string;
    }
  ) => void;
  createStudentCustomAssignment: (
    user: UserProfile,
    payload: { subject: string; title: string; description: string }
  ) => void;
  recordUserCheckIn: (
    user: UserProfile,
    status: 'Hadir' | 'Izin' | 'Sakit',
    timeStr?: string,
    photoUrl?: string,
    notes?: string
  ) => { ok: boolean; error?: string };

  // Teacher Actions
  addTeacherMaterial: (input: AddTeacherMaterialInput) => void;
  updateTeacherMaterial: (
    courseId: string,
    chapterId: string,
    updates: Partial<CourseChapter>
  ) => void;
  deleteTeacherMaterial: (courseId: string, chapterId: string) => void;

  addTeacherCBTExam: (input: AddTeacherCBTInput) => void;
  updateTeacherCBTExam: (examId: string, updates: Partial<AddTeacherCBTInput>) => void;
  deleteTeacherCBTExam: (examId: string) => void;
  toggleExamScoreRelease: (examId: string) => void;
  updateExamStatus: (examId: string, status: ExamItem['status']) => void;

  addTeacherAssignment: (input: AddTeacherAssignmentInput) => void;
  updateTeacherAssignment: (
    assignmentId: string,
    updates: Partial<AddTeacherAssignmentInput>
  ) => void;
  deleteTeacherAssignment: (assignmentId: string) => void;
  gradeAssignmentSubmission: (
    assignmentId: string,
    submissionId: string | null,
    score: number,
    feedback: string
  ) => void;

  addMeetingReport: (input: AddMeetingReportInput) => void;
  updateMeetingReport: (id: string, updates: Partial<MeetingReport>) => void;
  deleteMeetingReport: (id: string) => void;

  addAgendaItem: (input: AddAgendaInput, createdByUser: UserProfile) => { ok: boolean; error?: string };
  updateAgendaItem: (
    agendaId: string,
    updates: Partial<AddAgendaInput>
  ) => { ok: boolean; error?: string };
  deleteAgendaItem: (agendaId: string) => void;

  updateStudentGrade: (
    studentId: string,
    field: keyof StudentGradeRecord,
    value: number | string
  ) => void;
  updateStudentAttendance: (
    studentId: string,
    status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpha',
    checkInTime: string
  ) => void;

  // Admin & Master Data Actions
  addStudentRecord: (input: Omit<StudentGradeRecord, 'id'>) => void;
  updateStudentRecord: (studentId: string, updates: Partial<StudentGradeRecord>) => void;
  deleteStudentRecord: (studentId: string) => void;
  addTeacherRecord: (input: Omit<TeacherDirectoryRecord, 'id'>) => void;
  updateTeacherRecord: (teacherId: string, updates: Partial<TeacherDirectoryRecord>) => void;
  deleteTeacherRecord: (teacherId: string) => void;
  addClassRoom: (input: Omit<ClassRombelRecord, 'id'>) => void;
  updateClassRoom: (classId: string, updates: Partial<ClassRombelRecord>) => void;
  deleteClassRoom: (classId: string) => void;
  addSubjectCourse: (input: {
    name: string;
    category: SubjectCourse['category'];
    teacher: string;
    grade: string;
    description: string;
    scheduleGroup?: SubjectCourse['scheduleGroup'];
  }) => void;
  updateSubjectCourse: (courseId: string, updates: Partial<SubjectCourse>) => void;
  deleteSubjectCourse: (courseId: string) => void;
  reorderCourseChapter: (courseId: string, chapterId: string, direction: 'up' | 'down') => void;
  addScheduleSlot: (className: string, slot: Omit<ScheduleItem, 'id'>) => void;
  updateScheduleSlot: (
    className: string,
    slotId: string,
    updates: Partial<ScheduleItem>
  ) => void;
  deleteScheduleSlot: (className: string, slotId: string) => void;
  updateSystemConfig: (updates: Partial<SchoolSystemConfig>) => void;
  updateUserProfile: (user: UserProfile, updates: Partial<UserProfile>) => void;
  updateUIPreferences: (updates: Partial<PersistedUIPreferences>) => void;
  getCounselingForUser: (
    user: UserProfile,
    defaultSessions: CounselingSession[],
    defaultNotes: StudentNote[]
  ) => UserCounselingData;
  addCounselingSession: (
    user: UserProfile,
    session: CounselingSession,
    fallbackData: UserCounselingData
  ) => void;
  addCounselingNote: (
    user: UserProfile,
    note: StudentNote,
    fallbackData: UserCounselingData
  ) => void;
}

const LMSContext = createContext<LMSContextValue | null>(null);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedLMSState>(() => {
    const local = loadLMSStateFromLocal();
    if (local) {
      return reconcileSeededState(local);
    }
    const seeded = buildInitialLMSState();
    saveLMSStateToLocal(seeded);
    return seeded;
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const isFetchingRef = useRef(false);
  const pendingWritesRef = useRef(0);

  // Sync with Express backend disk store on mount and on live update notifications
  const syncFromServer = useCallback(async () => {
    if (isFetchingRef.current || pendingWritesRef.current > 0) return;
    isFetchingRef.current = true;
    setIsSyncing(true);
    try {
      const currentLocal = loadLMSStateFromLocal();
      const serverRes = await fetchLMSStateFromServer();
      if (pendingWritesRef.current > 0) return;
      if (serverRes.initialized && serverRes.state) {
        const latestLocal = loadLMSStateFromLocal() || currentLocal;
        const localTs = Date.parse(latestLocal?.updatedAt || '') || 0;
        const serverTs = Date.parse(serverRes.state.updatedAt || '') || 0;
        if (latestLocal && localTs > serverTs) {
          const reconciledLocal = reconcileSeededState(latestLocal);
          setState(reconciledLocal);
          saveLMSStateToLocal(reconciledLocal);
          await pushLMSStatePatchToServer(reconciledLocal, CLIENT_TAB_ID);
        } else if (serverTs > localTs || !latestLocal) {
          const serverVersion = serverRes.state.version || 1;
          const merged = reconcileSeededState(serverRes.state);
          setState(merged);
          saveLMSStateToLocal(merged);
          if (serverVersion < merged.version) {
            await pushLMSStatePatchToServer(merged, CLIENT_TAB_ID);
          }
        }
      } else {
        await pushLMSStatePatchToServer(
          currentLocal ? reconcileSeededState(currentLocal) : buildInitialLMSState(),
          CLIENT_TAB_ID
        );
      }
    } finally {
      isFetchingRef.current = false;
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncFromServer();
  }, [syncFromServer]);

  // Real-time multi-tab and cross-browser synchronization (SSE + BroadcastChannel + storage + visibility)
  useEffect(() => {
    let es: EventSource | null = null;
    if (typeof EventSource !== 'undefined') {
      es = new EventSource('/api/lms/events');
      es.addEventListener('state-updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data || '{}') as {
            sourceClientId?: string;
          };
          if (payload.sourceClientId && payload.sourceClientId === CLIENT_TAB_ID) {
            return;
          }
          syncFromServer();
        } catch {
          syncFromServer();
        }
      });
    }

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(LMS_SYNC_CHANNEL);
      channel.onmessage = (evt) => {
        const msg = evt.data as { sourceClientId?: string; state?: PersistedLMSState } | null;
        if (!msg || msg.sourceClientId === CLIENT_TAB_ID || !msg.state) return;
        const merged = reconcileSeededState(msg.state);
        setState(merged);
        saveLMSStateToLocal(merged);
      };
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LMS_STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as PersistedLMSState;
          if (parsed && Array.isArray(parsed.courses)) {
            setState(reconcileSeededState(parsed));
          }
        } catch {
          // ignore malformed storage updates
        }
      }
    };
    window.addEventListener('storage', handleStorage);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        syncFromServer();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      if (es) es.close();
      if (channel) channel.close();
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [syncFromServer]);

  // Unified updater that synchronously updates React state, localStorage, BroadcastChannel, and persists to server
  const commitStatePatch = useCallback(
    (updater: (prev: PersistedLMSState) => { next: PersistedLMSState; patch: Partial<PersistedLMSState> }) => {
      setState((prev) => {
        const { next, patch } = updater(prev);
        const finalNext: PersistedLMSState = {
          ...next,
          updatedAt: new Date().toISOString(),
        };
        saveLMSStateToLocal(finalNext);
        if (typeof BroadcastChannel !== 'undefined') {
          try {
            const ch = new BroadcastChannel(LMS_SYNC_CHANNEL);
            ch.postMessage({ sourceClientId: CLIENT_TAB_ID, state: finalNext });
            ch.close();
          } catch {
            // ignore BroadcastChannel errors in restricted contexts
          }
        }
        pendingWritesRef.current += 1;
        pushLMSStatePatchToServer(
          {
            ...patch,
            updatedAt: finalNext.updatedAt,
          },
          CLIENT_TAB_ID
        ).finally(() => {
          pendingWritesRef.current = Math.max(0, pendingWritesRef.current - 1);
        });
        return finalNext;
      });
    },
    []
  );

  // Automatic Jam Pulang sync & daily rollover check (every 30 seconds)
  useEffect(() => {
    const syncAutomaticCheckout = () => {
      const evalWin = evaluateAttendanceWindow(state.systemConfig);
      let logsChanged = false;
      let todayChanged = false;

      const nextAttendanceLogs: Record<string, AttendanceRecord[]> = { ...state.attendanceLogs };
      Object.keys(nextAttendanceLogs).forEach((uid) => {
        const list = nextAttendanceLogs[uid] || [];
        let listDirty = false;
        const mapped = list.map((rec) => {
          const isDifferentDay = rec.dateKey && rec.dateKey !== evalWin.nowWIB.dateKey;
          const cleanDate = isDifferentDay ? rec.date.replace(/\s*\(Hari Ini\)/gi, '') : rec.date;
          const resolvedOut = resolveRecordCheckOutTime(
            { ...rec, date: cleanDate },
            state.systemConfig
          );
          if (cleanDate !== rec.date || resolvedOut !== (rec.checkOutTime || '-')) {
            listDirty = true;
            return {
              ...rec,
              date: cleanDate,
              checkOutTime: resolvedOut,
            };
          }
          return rec;
        });
        if (listDirty) {
          logsChanged = true;
          nextAttendanceLogs[uid] = mapped;
        }
      });

      const nextTodayAttendance: Record<string, UserCheckInStatus> = {
        ...state.todayAttendanceByUser,
      };
      Object.keys(nextTodayAttendance).forEach((uid) => {
        const entry = nextTodayAttendance[uid];
        if (!entry || !entry.checkedIn) return;
        if (entry.dateKey && entry.dateKey !== evalWin.nowWIB.dateKey) {
          delete nextTodayAttendance[uid];
          todayChanged = true;
          return;
        }
        const expectedOut =
          entry.status === 'Hadir'
            ? evalWin.isPastCheckout
              ? `${evalWin.checkoutTimeLabel} WIB`
              : 'Menunggu Jam Pulang'
            : '-';
        if (entry.checkOutTime !== expectedOut) {
          nextTodayAttendance[uid] = {
            ...entry,
            checkOutTime: expectedOut,
          };
          todayChanged = true;
        }
      });

      if (logsChanged || todayChanged) {
        commitStatePatch((prev) => ({
          next: {
            ...prev,
            ...(logsChanged ? { attendanceLogs: nextAttendanceLogs } : {}),
            ...(todayChanged ? { todayAttendanceByUser: nextTodayAttendance } : {}),
          },
          patch: {
            ...(logsChanged ? { attendanceLogs: nextAttendanceLogs } : {}),
            ...(todayChanged ? { todayAttendanceByUser: nextTodayAttendance } : {}),
          },
        }));
      }
    };

    syncAutomaticCheckout();
    const timer = setInterval(syncAutomaticCheckout, 30000);
    return () => clearInterval(timer);
  }, [state.attendanceLogs, state.todayAttendanceByUser, state.systemConfig, commitStatePatch]);

  // =========================================================================
  // DERIVED GETTERS PER USER
  // =========================================================================
  const getCoursesForUser = useCallback(
    (user: UserProfile): SubjectCourse[] => {
      const ctx = getStudentAcademicContext(user);
      const scoped =
        user.role === 'siswa_mipa'
          ? state.courses.filter((c) =>
              ctx.major === 'IPS' ? c.category !== 'SMA MIPA' : c.category !== 'SMA IPS'
            )
          : state.courses;
      return scoped.map((course) => {
        const merged = mergeStudentProgressIntoCourse(state, user, course);
        if (user.role === 'siswa_mipa') {
          const normalizedGrade =
            !merged.grade || merged.grade.includes('11') || /\bXI\b/.test(merged.grade)
              ? `Kelas ${ctx.gradeNumber} SMA`
              : merged.grade;
          return {
            ...merged,
            grade: normalizedGrade,
          };
        }
        return merged;
      });
    },
    [state]
  );

  const getExamsForUser = useCallback(
    (user: UserProfile): ExamItem[] => {
      if (user.role === 'guru' || user.role === 'admin') {
        return state.examsByRole['guru'] || [];
      }
      const list = state.examsByRole['siswa_mipa'] || [];
      return list.filter((exam) => matchesTargetClass(exam.targetClass, user));
    },
    [state.examsByRole]
  );

  const getAssignmentsForUser = useCallback(
    (user: UserProfile): AssignmentItem[] => {
      if (user.role === 'guru' || user.role === 'admin') {
        return state.assignmentsByRole['guru'] || [];
      }
      const list = state.assignmentsByRole['siswa_mipa'] || [];
      const userAliases = getUserIdentityAliases(user.id, user.nisn);
      return list
        .filter((asg) => {
          if (asg.createdByStudentId) {
            return (
              userAliases.includes(asg.createdByStudentId) ||
              (Boolean(user.nisn) && asg.createdByStudentId === user.nisn)
            );
          }
          return matchesTargetClass(asg.targetClass, user);
        })
        .map((asg) => {
          // Overlay per-student submission if exists (match by studentId/aliases or NISN)
          const sub = state.assignmentSubmissions.find(
            (s) =>
              s.assignmentId === asg.id &&
              (s.studentId === user.id ||
                userAliases.includes(s.studentId) ||
                (Boolean(user.nisn) && s.studentNisn === user.nisn))
          );
          if (sub) {
            return {
              ...asg,
              status: sub.status,
              submissionDate: sub.submissionDate,
              submittedFileName: sub.submittedFileName,
              fileSize: sub.fileSize,
              submittedText: sub.submittedText,
              studentNotes: sub.studentNotes,
              submittedLink: sub.submittedLink,
              score: sub.score,
              teacherFeedback: sub.teacherFeedback,
            };
          }
          return {
            ...asg,
            status: 'Belum Dikumpulkan' as const,
            submissionDate: undefined,
            submittedFileName: undefined,
            fileSize: undefined,
            submittedText: undefined,
            studentNotes: undefined,
            submittedLink: undefined,
            score: undefined,
            teacherFeedback: undefined,
          };
        });
    },
    [state.assignmentsByRole, state.assignmentSubmissions]
  );

  const getAgendasForUser = useCallback(
    (user: UserProfile): AgendaItem[] => {
      const isSpecialAgenda = (ag: AgendaItem) =>
        Boolean(ag.title && ag.category) && !ag.id.startsWith('sch_');

      if (user.role === 'admin') {
        const mergedMap = new Map<string, AgendaItem>();
        (['guru', 'siswa_mipa'] as const).forEach((rk) => {
          const list = state.agendasByRole?.[rk] || MOCK_AGENDAS_BY_ROLE[rk] || [];
          list.filter(isSpecialAgenda).forEach((ag) => {
            if (!mergedMap.has(ag.id)) {
              mergedMap.set(ag.id, ag);
            }
          });
        });
        return normalizeAndSortAgendas(Array.from(mergedMap.values()));
      }

      const roleKey = user.role === 'guru' ? 'guru' : 'siswa_mipa';
      const baseList =
        state.agendasByRole?.[roleKey] || MOCK_AGENDAS_BY_ROLE[roleKey] || [];
      const filtered = baseList.filter(
        (ag) =>
          isSpecialAgenda(ag) &&
          (user.role === 'guru' ? true : matchesTargetClass(ag.targetClass, user))
      );

      // Sync any exams for this user that don't yet have a matching agenda entry (unless explicitly deleted)
      const deletedExamIds = new Set(state.deletedExamAgendaIds || []);
      const userExams = getExamsForUser(user);
      const syncedFromExams: AgendaItem[] = [...filtered];

      userExams.forEach((ex) => {
        if (deletedExamIds.has(ex.id) || ex.status === 'Selesai') return;
        const alreadyListed = syncedFromExams.some(
          (ag) =>
            ag.sourceExamId === ex.id ||
            ag.title.toLowerCase().trim() === ex.title.toLowerCase().trim()
        );
        if (alreadyListed) return;

        const cleanedRawDate = ex.dateStr.replace(/^[A-Za-z]+,\s*/, '').trim();
        const resolvedDateKey =
          parseAgendaDateKey(cleanedRawDate) || getWIBNow().dateKey;
        const formattedDate = formatAgendaDateIndonesian(resolvedDateKey);

        const candidate: AgendaItem = {
          id: `ag_sync_${ex.id}`,
          title: ex.title,
          category: 'Ujian',
          time: ex.timeStr,
          date: formattedDate,
          dateKey: resolvedDateKey,
          location: 'Ruang CBT SMAN 25 & Online',
          targetClass: ex.targetClass,
          sourceExamId: ex.id,
          subject: ex.subject,
          description: ex.linkedTopic
            ? `${ex.type} · Topik: ${ex.linkedTopic}`
            : `${ex.type} Berbasis CBT`,
        };
        if (!findAgendaCollision(candidate, syncedFromExams)) {
          syncedFromExams.push(candidate);
        }
      });

      return normalizeAndSortAgendas(syncedFromExams);
    },
    [state.agendasByRole, state.deletedExamAgendaIds, getExamsForUser]
  );

  const getMeetingReportsForUser = useCallback(
    (user: UserProfile, subjectFilter?: string): MeetingReport[] => {
      return state.meetingReports
        .filter((rep) => {
          if (user.role !== 'guru' && user.role !== 'admin' && !matchesTargetClass(rep.targetClass, user)) {
            return false;
          }
          if (subjectFilter) {
            const s1 = rep.subject.toLowerCase();
            const s2 = subjectFilter.toLowerCase();
            if (!s1.includes(s2) && !s2.includes(s1)) return false;
          }
          return true;
        })
        .sort((a, b) => {
          if (b.date !== a.date) return b.date.localeCompare(a.date);
          return b.meetingNumber - a.meetingNumber;
        });
    },
    [state.meetingReports]
  );

  const getScheduleForClass = useCallback(
    (className: string): ScheduleItem[] => {
      const map = state.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
      const list = map[className] || INITIAL_SCHEDULES_BY_CLASS[className] || [];
      return list.filter(
        (item) =>
          item.day === 'Senin' ||
          item.day === 'Selasa' ||
          item.day === 'Rabu' ||
          item.day === 'Kamis' ||
          item.day === 'Jumat'
      );
    },
    [state.schedulesByClass]
  );

  const getTeacherScope = useCallback(
    (user: UserProfile): { subjects: string[]; classes: string[] } => {
      const teachers = state.teacherRecords || INITIAL_TEACHER_RECORDS;
      const activeRoomSet = new Set(
        (state.classRooms || INITIAL_CLASS_ROOMS)
          .filter((r) => isActiveKbmRoom(r, state.schedulesByClass))
          .map((r) => r.name)
      );
      const sortRombels = (list: string[]): string[] => {
        const gradeOrder = { X: 1, XI: 2, XII: 3 };
        return [...list].sort((a, b) => {
          const gDiff = gradeOrder[extractGradeLevel(a)] - gradeOrder[extractGradeLevel(b)];
          if (gDiff !== 0) return gDiff;
          const mA = extractMajorLabel(a) === 'MIPA' ? 0 : 1;
          const mB = extractMajorLabel(b) === 'MIPA' ? 0 : 1;
          if (mA !== mB) return mA - mB;
          return a.localeCompare(b);
        });
      };
      const found = teachers.find(
        (t) =>
          (user.nisn && t.nip === user.nisn) ||
          t.email.toLowerCase() === user.email.toLowerCase() ||
          t.name.toLowerCase() === user.name.toLowerCase()
      );
      if (found) {
        const filteredClasses =
          activeRoomSet.size > 0
            ? found.assignedClasses.filter((cls) => activeRoomSet.has(cls))
            : found.assignedClasses;
        const resolvedClasses =
          filteredClasses.length > 0
            ? sortRombels(filteredClasses)
            : user.assignedClasses && user.assignedClasses.length > 0
            ? sortRombels(user.assignedClasses)
            : ['XI MIPA 1', 'XI MIPA 2'];
        return {
          subjects:
            found.subjects.length > 0
              ? found.subjects
              : [user.assignedSubject || 'Kimia Peminatan'],
          classes: resolvedClasses,
        };
      }
      const fallbackClasses =
        user.assignedClasses && user.assignedClasses.length > 0
          ? user.assignedClasses.filter((cls) => activeRoomSet.size === 0 || activeRoomSet.has(cls))
          : ['XI MIPA 1', 'XI MIPA 2'];
      return {
        subjects: user.assignedSubject ? [user.assignedSubject] : ['Kimia Peminatan'],
        classes: sortRombels(fallbackClasses.length > 0 ? fallbackClasses : ['XI MIPA 1', 'XI MIPA 2']),
      };
    },
    [state.teacherRecords, state.classRooms, state.schedulesByClass]
  );

  const getTeacherTeachingSchedule = useCallback(
    (user: UserProfile): ScheduleItem[] => {
      const scope = getTeacherScope(user);
      const dayOrder: Record<string, number> = {
        Senin: 1,
        Selasa: 2,
        Rabu: 3,
        Kamis: 4,
        Jumat: 5,
      };
      const results: ScheduleItem[] = [];
      scope.classes.forEach((cls) => {
        const clsSchedule = getScheduleForClass(cls);
        clsSchedule.forEach((slot) => {
          if (slot.isBreak || slot.category === 'Pembiasaan & Istirahat') return;
          const matchesSubj = scope.subjects.some(
            (s) =>
              slot.subject.toLowerCase().includes(s.toLowerCase()) ||
              s.toLowerCase().includes(slot.subject.toLowerCase())
          );
          const matchesTeacher =
            slot.teacher.toLowerCase().includes(user.name.split(',')[0].toLowerCase()) ||
            user.name.toLowerCase().includes(slot.teacher.split(',')[0].toLowerCase());
          if (matchesSubj || matchesTeacher) {
            results.push(slot);
          }
        });
      });

      return results.sort((a, b) => {
        const dDiff = (dayOrder[a.day] || 99) - (dayOrder[b.day] || 99);
        if (dDiff !== 0) return dDiff;
        return parseScheduleStartMinutes(a.time) - parseScheduleStartMinutes(b.time);
      });
    },
    [getTeacherScope, getScheduleForClass]
  );

  const getUserCheckInStatus = useCallback(
    (user: UserProfile): UserCheckInStatus => {
      const evalWin = evaluateAttendanceWindow(state.systemConfig);
      const aliases = getUserIdentityAliases(user.id, user.nisn);
      const saved =
        aliases.map((aid) => state.todayAttendanceByUser[aid]).find(Boolean) ||
        state.todayAttendanceByUser[user.id];

      if (!saved || !saved.checkedIn || (saved.dateKey && saved.dateKey !== evalWin.nowWIB.dateKey)) {
        return {
          checkedIn: false,
          timeStr: '-',
          checkOutTime: '-',
          status: 'Hadir',
          dateStr: evalWin.nowWIB.formattedDate,
          dateKey: evalWin.nowWIB.dateKey,
        };
      }

      return {
        ...saved,
        dateKey: saved.dateKey || evalWin.nowWIB.dateKey,
        dateStr: saved.dateStr || evalWin.nowWIB.formattedDate,
        checkOutTime:
          saved.status === 'Hadir'
            ? evalWin.isPastCheckout
              ? `${evalWin.checkoutTimeLabel} WIB`
              : 'Menunggu Jam Pulang'
            : '-',
      };
    },
    [state.todayAttendanceByUser, state.systemConfig]
  );

  const getUserAttendanceHistory = useCallback(
    (user: UserProfile): AttendanceRecord[] => {
      const aliases = getUserIdentityAliases(user.id, user.nisn);
      const rawLogs =
        aliases.map((aid) => state.attendanceLogs[aid]).find((l) => Array.isArray(l) && l.length > 0) ||
        MOCK_ATTENDANCE_HISTORY;

      return rawLogs.map((rec) => ({
        ...rec,
        checkOutTime: resolveRecordCheckOutTime(rec, state.systemConfig),
      }));
    },
    [state.attendanceLogs, state.systemConfig]
  );

  const getStudentCBTSubmission = useCallback(
    (examId: string, studentId: string, studentNisn?: string): CBTSubmission | undefined => {
      const aliases = getUserIdentityAliases(studentId, studentNisn);
      return state.cbtSubmissions.find(
        (s) =>
          s.examId === examId &&
          (s.studentId === studentId ||
            aliases.includes(s.studentId) ||
            (Boolean(studentNisn) && s.studentNisn === studentNisn))
      );
    },
    [state.cbtSubmissions]
  );

  const getChapterReadingStatus = useCallback(
    (
      userId: string,
      chapterId: string,
      fallbackCompleted?: boolean
    ): ReadingProgressStatus => {
      const aliases = getUserIdentityAliases(userId);
      const hasProgressEntry = aliases.some((aid) => aid in state.studentProgress);
      const isCompleted = hasProgressEntry
        ? aliases.some((aid) => Boolean(state.studentProgress[aid]?.[chapterId]))
        : Boolean(fallbackCompleted);
      if (isCompleted) return 'selesai';
      for (const aid of aliases) {
        const readingEntry = state.readingProgress?.[aid]?.[chapterId];
        if (readingEntry?.status === 'selesai') return 'selesai';
        if (readingEntry?.status === 'sedang_dipelajari') return 'sedang_dipelajari';
      }
      return 'belum_dibaca';
    },
    [state.studentProgress, state.readingProgress]
  );

  const markChapterReading = useCallback(
    (
      userId: string,
      courseId: string,
      chapterId: string,
      status: 'sedang_dipelajari' | 'selesai'
    ) => {
      commitStatePatch((prev) => {
        const aliases = getUserIdentityAliases(userId);
        const nowIso = new Date().toISOString();
        const nextReadingEntry: ChapterReadingProgressItem = {
          status,
          lastReadAt: nowIso,
        };
        const nextReadingProgress = { ...(prev.readingProgress || {}) };
        aliases.forEach((aid) => {
          nextReadingProgress[aid] = {
            ...(nextReadingProgress[aid] || {}),
            [chapterId]: nextReadingEntry,
          };
        });

        const isCompleted = status === 'selesai';
        const nextStudentProgress = { ...prev.studentProgress };
        aliases.forEach((aid) => {
          nextStudentProgress[aid] = {
            ...(nextStudentProgress[aid] || {}),
            [chapterId]: isCompleted,
          };
        });

        const nextCourses = userId.includes('guru')
          ? enrichCoursesSequentially(
              prev.courses.map((c) =>
                c.id !== courseId
                  ? c
                  : {
                      ...c,
                      chapters: c.chapters.map((ch) =>
                        ch.id === chapterId ? { ...ch, completed: isCompleted } : ch
                      ),
                    }
              )
            )
          : prev.courses;

        return {
          next: {
            ...prev,
            readingProgress: nextReadingProgress,
            studentProgress: nextStudentProgress,
            courses: nextCourses,
          },
          patch: {
            readingProgress: nextReadingProgress,
            studentProgress: nextStudentProgress,
            ...(userId.includes('guru') ? { courses: nextCourses } : {}),
          },
        };
      });
    },
    [commitStatePatch]
  );

  // =========================================================================
  // STUDENT READING & COMPLETION PROGRESS ACTIONS
  // =========================================================================
  const toggleChapterCompleted = useCallback(
    (studentId: string, courseId: string, chapterId: string, explicitCompleted?: boolean) => {
      commitStatePatch((prev) => {
        const aliases = getUserIdentityAliases(studentId);
        const course = prev.courses.find((c) => c.id === courseId);
        const chapter = course?.chapters.find((ch) => ch.id === chapterId);
        const hasAnyMap = aliases.some((aid) => aid in prev.studentProgress);
        const currentVal = hasAnyMap
          ? aliases.some((aid) => Boolean(prev.studentProgress[aid]?.[chapterId]))
          : Boolean(chapter?.completed);
        const nextVal = explicitCompleted !== undefined ? explicitCompleted : !currentVal;

        const nextStudentProgress = { ...prev.studentProgress };
        const nextReadingProgress = { ...(prev.readingProgress || {}) };
        const nowIso = new Date().toISOString();

        aliases.forEach((aid) => {
          nextStudentProgress[aid] = {
            ...(nextStudentProgress[aid] || {}),
            [chapterId]: nextVal,
          };
          nextReadingProgress[aid] = {
            ...(nextReadingProgress[aid] || {}),
            [chapterId]: {
              status: nextVal ? ('selesai' as const) : ('sedang_dipelajari' as const),
              lastReadAt: nowIso,
            },
          };
        });

        const nextCourses = studentId.includes('guru')
          ? enrichCoursesSequentially(
              prev.courses.map((c) =>
                c.id !== courseId
                  ? c
                  : {
                      ...c,
                      chapters: c.chapters.map((ch) =>
                        ch.id === chapterId ? { ...ch, completed: nextVal } : ch
                      ),
                    }
              )
            )
          : prev.courses;

        return {
          next: {
            ...prev,
            studentProgress: nextStudentProgress,
            readingProgress: nextReadingProgress,
            courses: nextCourses,
          },
          patch: {
            studentProgress: nextStudentProgress,
            readingProgress: nextReadingProgress,
            ...(studentId.includes('guru') ? { courses: nextCourses } : {}),
          },
        };
      });
    },
    [commitStatePatch]
  );

  const submitStudentCBT = useCallback(
    (submission: Omit<CBTSubmission, 'id' | 'submittedAt'>) => {
      commitStatePatch((prev) => {
        const newSub: CBTSubmission = {
          ...submission,
          id: `cbtsub_${Date.now()}`,
          submittedAt: new Date().toLocaleString('id-ID'),
        };

        const hadPrevious = prev.cbtSubmissions.some(
          (s) =>
            s.examId === submission.examId &&
            (s.studentId === submission.studentId ||
              (Boolean(submission.studentNisn) && s.studentNisn === submission.studentNisn))
        );

        const filteredSubs = prev.cbtSubmissions.filter(
          (s) =>
            !(
              s.examId === submission.examId &&
              (s.studentId === submission.studentId ||
                (Boolean(submission.studentNisn) && s.studentNisn === submission.studentNisn))
            )
        );
        const nextCbtSubmissions = [newSub, ...filteredSubs];

        // Update submittedCount on examsByRole (only increment once per student per exam)
        const nextExamsByRole: Record<string, ExamItem[]> = {};
        Object.keys(prev.examsByRole).forEach((roleKey) => {
          nextExamsByRole[roleKey] = (prev.examsByRole[roleKey] || []).map((ex) => {
            if (ex.id === submission.examId || ex.title === submission.examTitle) {
              return {
                ...ex,
                submittedCount: hadPrevious ? ex.submittedCount || 1 : (ex.submittedCount || 0) + 1,
              };
            }
            return ex;
          });
        });

        return {
          next: {
            ...prev,
            cbtSubmissions: nextCbtSubmissions,
            examsByRole: nextExamsByRole,
          },
          patch: {
            cbtSubmissions: nextCbtSubmissions,
            examsByRole: nextExamsByRole,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const submitStudentAssignment = useCallback(
    (
      assignmentId: string,
      user: UserProfile,
      payload: {
        submittedFileName?: string;
        fileSize?: string;
        submittedText?: string;
        studentNotes?: string;
        submittedLink?: string;
      }
    ) => {
      commitStatePatch((prev) => {
        const now = new Date();
        const timeStr = `Hari ini, ${now.getHours().toString().padStart(2, '0')}.${now
          .getMinutes()
          .toString()
          .padStart(2, '0')} WIB`;

        const roleKey = 'siswa_mipa';
        const targetAsg =
          (prev.assignmentsByRole[roleKey] || []).find((a) => a.id === assignmentId) ||
          (prev.assignmentsByRole['guru'] || []).find((a) => a.id === assignmentId);

        const userAliases = getUserIdentityAliases(user.id, user.nisn);

        const record: AssignmentSubmissionRecord = {
          id: `asgsub_${assignmentId}_${user.nisn || user.id}`,
          assignmentId,
          assignmentTitle: targetAsg?.title || 'Tugas Pembelajaran',
          subject: targetAsg?.subject || 'Mata Pelajaran',
          studentId: user.id,
          studentNisn: user.nisn,
          studentName: user.name,
          className: user.className,
          status: 'Diserahkan',
          submittedFileName: payload.submittedFileName,
          fileSize: payload.fileSize,
          submittedText: payload.submittedText,
          studentNotes: payload.studentNotes,
          submittedLink: payload.submittedLink,
          submissionDate: timeStr,
        };

        const otherSubs = prev.assignmentSubmissions.filter(
          (s) =>
            !(
              s.assignmentId === assignmentId &&
              (s.studentId === user.id ||
                userAliases.includes(s.studentId) ||
                (Boolean(user.nisn) && s.studentNisn === user.nisn))
            )
        );
        const nextSubmissions = [record, ...otherSubs];

        // Also update studentRecords assignmentSubmitted if matching student
        const nextStudentRecords = prev.studentRecords.map((sr) =>
          sr.id === user.id ||
          userAliases.includes(sr.id) ||
          (Boolean(user.nisn) && sr.nisn === user.nisn) ||
          sr.name === user.name
            ? { ...sr, assignmentSubmitted: true }
            : sr
        );

        return {
          next: {
            ...prev,
            assignmentSubmissions: nextSubmissions,
            studentRecords: nextStudentRecords,
          },
          patch: {
            assignmentSubmissions: nextSubmissions,
            studentRecords: nextStudentRecords,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const createStudentCustomAssignment = useCallback(
    (user: UserProfile, payload: { subject: string; title: string; description: string }) => {
      commitStatePatch((prev) => {
        const newTask: AssignmentItem = {
          id: `asg_custom_${Date.now()}`,
          title: payload.title,
          subject: payload.subject,
          targetClass: user.className,
          dueDate: 'Tugas Mandiri (Fleksibel)',
          status: 'Belum Dikumpulkan',
          maxScore: 100,
          description:
            payload.description || 'Pengumpulan berkas tugas atau proyek mandiri siswa.',
          createdByStudentId: user.nisn || user.id,
        };

        const nextAssignmentsByRole = {
          ...prev.assignmentsByRole,
          siswa_mipa: [newTask, ...(prev.assignmentsByRole['siswa_mipa'] || [])],
          guru: [newTask, ...(prev.assignmentsByRole['guru'] || [])],
        };

        return {
          next: { ...prev, assignmentsByRole: nextAssignmentsByRole },
          patch: { assignmentsByRole: nextAssignmentsByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const recordUserCheckIn = useCallback(
    (
      user: UserProfile,
      status: 'Hadir' | 'Izin' | 'Sakit',
      timeStr?: string,
      photoUrl?: string,
      notes?: string
    ): { ok: boolean; error?: string } => {
      const evalWin = evaluateAttendanceWindow(state.systemConfig);
      const aliases = getUserIdentityAliases(user.id, user.nisn);
      const currentStatus =
        aliases.map((aid) => state.todayAttendanceByUser[aid]).find(Boolean) ||
        state.todayAttendanceByUser[user.id];
      const alreadyCheckedInToday = Boolean(
        currentStatus?.checkedIn &&
          (!currentStatus.dateKey || currentStatus.dateKey === evalWin.nowWIB.dateKey)
      );

      if (alreadyCheckedInToday) {
        return {
          ok: false,
          error: 'Anda sudah melakukan presensi hari ini. Presensi tidak dapat dilakukan dua kali.',
        };
      }

      if (user.role === 'siswa_mipa' && evalWin.isPastDeadline) {
        return {
          ok: false,
          error: `Waktu presensi masuk telah berakhir (${evalWin.deadlineTimeLabel} WIB). Silakan konfirmasi kepada Guru atau Admin Sekolah.`,
        };
      }

      const recordedTime = timeStr || evalWin.nowWIB.timeStr;
      const resolvedCheckOut =
        status === 'Hadir'
          ? evalWin.isPastCheckout
            ? `${evalWin.checkoutTimeLabel} WIB`
            : 'Menunggu Jam Pulang'
          : '-';

      commitStatePatch((prev) => {
        const latestEval = evaluateAttendanceWindow(prev.systemConfig);
        const checkInInfo: UserCheckInStatus = {
          checkedIn: true,
          timeStr: recordedTime,
          checkOutTime: resolvedCheckOut,
          status,
          photoUrl,
          notes,
          dateStr: latestEval.nowWIB.formattedDate,
          dateKey: latestEval.nowWIB.dateKey,
        };

        const nextToday = { ...prev.todayAttendanceByUser };
        aliases.forEach((aid) => {
          nextToday[aid] = checkInInfo;
        });

        const existingLogs =
          aliases.map((aid) => prev.attendanceLogs[aid]).find((l) => Array.isArray(l) && l.length > 0) ||
          MOCK_ATTENDANCE_HISTORY;

        const newLog: AttendanceRecord = {
          id: `att_live_${Date.now()}`,
          date: `${latestEval.nowWIB.shortDate} (Hari Ini)`,
          dateKey: latestEval.nowWIB.dateKey,
          dayName: latestEval.nowWIB.dayName,
          checkInTime: recordedTime,
          checkOutTime: resolvedCheckOut,
          status,
          location: 'SMAN 25 Jakarta (Geofence Valid 12m)',
          photoUrl,
          notes,
        };

        const filteredLogs = existingLogs.filter(
          (l) => !l.date.includes('Hari Ini') && l.dateKey !== latestEval.nowWIB.dateKey
        );
        const nextAttendanceLogs = { ...prev.attendanceLogs };
        aliases.forEach((aid) => {
          nextAttendanceLogs[aid] = [newLog, ...filteredLogs];
        });

        // Also update teacher's studentRecords if student matches
        const nextStudentRecords = prev.studentRecords.map((sr) =>
          sr.id === user.id ||
          aliases.includes(sr.id) ||
          (Boolean(user.nisn) && sr.nisn === user.nisn) ||
          sr.name === user.name
            ? {
                ...sr,
                attendanceToday: status,
                checkInTime: status === 'Hadir' ? recordedTime : '-',
              }
            : sr
        );

        return {
          next: {
            ...prev,
            todayAttendanceByUser: nextToday,
            attendanceLogs: nextAttendanceLogs,
            studentRecords: nextStudentRecords,
          },
          patch: {
            todayAttendanceByUser: nextToday,
            attendanceLogs: nextAttendanceLogs,
            studentRecords: nextStudentRecords,
          },
        };
      });

      return { ok: true };
    },
    [commitStatePatch, state.systemConfig, state.todayAttendanceByUser]
  );

  // =========================================================================
  // TEACHER ACTIONS (Materials, CBT, Assignments, Meeting Reports, Grades)
  // =========================================================================
  const addTeacherMaterial = useCallback(
    (input: AddTeacherMaterialInput) => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.map((course) => {
          if (course.id !== input.courseId) return course;

          const existingChapters = [...course.chapters].sort(
            (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
          );

          // Determine insertion index based on explicit previousChapterId or requested meetingNumber
          let insertIdx = existingChapters.length;
          if (input.previousChapterId) {
            const afterIdx = existingChapters.findIndex((c) => c.id === input.previousChapterId);
            if (afterIdx !== -1) {
              insertIdx = afterIdx + 1;
            }
          } else if (input.meetingNumber && input.meetingNumber >= 1) {
            insertIdx = Math.min(input.meetingNumber - 1, existingChapters.length);
          }

          const prevCh = insertIdx > 0 ? existingChapters[insertIdx - 1] : undefined;
          const targetMeetingNumber = insertIdx + 1;

          const autoDraft = generateDraftContentFromTitle({
            courseName: course.name,
            title: input.title,
            subTopic: input.subTopic,
            meetingNumber: targetMeetingNumber,
            previousChapterTitle: input.previousChapterTitle || prevCh?.title,
          });

          const newChapter: CourseChapter = {
            id: `ch_guru_${Date.now()}`,
            meetingNumber: targetMeetingNumber,
            title: input.title,
            subTopic: input.subTopic?.trim() || autoDraft.subTopic,
            previousChapterId: prevCh?.id,
            previousChapterTitle: input.previousChapterTitle || prevCh?.title,
            type: input.type,
            duration: input.duration || '15 Halaman',
            completed: false,
            teacherVoiceScript:
              input.teacherVoiceScript?.trim() || autoDraft.teacherVoiceScript,
            learningObjectives:
              input.learningObjectives && input.learningObjectives.length > 0
                ? input.learningObjectives
                : autoDraft.learningObjectives,
            introBridge: autoDraft.introBridge,
            detailedSections: autoDraft.detailedSections,
            formulaSummary: autoDraft.formulaOrConcept,
            importantNote: autoDraft.importantNote,
            keyPoints:
              input.keyPoints && input.keyPoints.length > 0
                ? input.keyPoints
                : autoDraft.keyPoints,
            contentBody: input.contentBody?.trim() || autoDraft.contentBody,
            workedExample: input.workedExample || autoDraft.workedExample,
            workedExamples: autoDraft.workedExamples,
            shortExercise: input.shortExercise || autoDraft.shortExercise,
            practiceQuestions: autoDraft.practiceQuestions,
            targetClass: input.targetClass,
            uploadDate: new Date().toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            }),
            fileSize:
              input.fileSize ||
              (input.type === 'modul_pdf' ? '3.4 MB' : 'Interaktif'),
            readCount: 0,
            totalTarget: input.targetClass.includes('&') ? 72 : 36,
            isVisibleToStudents: input.isVisibleToStudents,
            createdByTeacher: input.teacherName,
          };

          const updatedChapters = [
            ...existingChapters.slice(0, insertIdx),
            newChapter,
            ...existingChapters.slice(insertIdx),
          ].map((ch, idx) => ({ ...ch, meetingNumber: idx + 1 }));

          return {
            ...course,
            chapters: updatedChapters,
            totalModules: updatedChapters.length,
          };
        });

        const enriched = enrichCoursesSequentially(nextCourses);
        return {
          next: { ...prev, courses: enriched },
          patch: { courses: enriched },
        };
      });
    },
    [commitStatePatch]
  );

  const updateTeacherMaterial = useCallback(
    (courseId: string, chapterId: string, updates: Partial<CourseChapter>) => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.map((course) => {
          if (course.id !== courseId) return course;
          const ordered = [...course.chapters].sort(
            (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
          );
          const currentIdx = ordered.findIndex((c) => c.id === chapterId);
          if (currentIdx === -1) return course;

          const baseMerged: CourseChapter = { ...ordered[currentIdx], ...updates };
          const prevCh = currentIdx > 0 ? ordered[currentIdx - 1] : undefined;
          const needsFill =
            !baseMerged.contentBody?.trim() ||
            !baseMerged.teacherVoiceScript?.trim() ||
            !baseMerged.learningObjectives?.length ||
            !baseMerged.workedExample ||
            !baseMerged.shortExercise ||
            !baseMerged.detailedSections?.length ||
            !baseMerged.workedExamples?.length ||
            !baseMerged.practiceQuestions?.length;

          const updatedItem: CourseChapter = needsFill
            ? (() => {
                const draft = generateDraftContentFromTitle({
                  courseName: course.name,
                  title: baseMerged.title,
                  subTopic: baseMerged.subTopic,
                  meetingNumber: baseMerged.meetingNumber || currentIdx + 1,
                  previousChapterTitle: baseMerged.previousChapterTitle || prevCh?.title,
                });
                return {
                  ...baseMerged,
                  subTopic: baseMerged.subTopic?.trim() || draft.subTopic,
                  learningObjectives: baseMerged.learningObjectives?.length
                    ? baseMerged.learningObjectives
                    : draft.learningObjectives,
                  introBridge: baseMerged.introBridge?.trim() || draft.introBridge,
                  detailedSections: baseMerged.detailedSections?.length
                    ? baseMerged.detailedSections
                    : draft.detailedSections,
                  formulaSummary: baseMerged.formulaSummary?.trim() || draft.formulaOrConcept,
                  importantNote: baseMerged.importantNote?.trim() || draft.importantNote,
                  contentBody: baseMerged.contentBody?.trim() || draft.contentBody,
                  keyPoints: baseMerged.keyPoints?.length
                    ? baseMerged.keyPoints
                    : draft.keyPoints,
                  workedExample: baseMerged.workedExample || draft.workedExample,
                  workedExamples: baseMerged.workedExamples?.length
                    ? baseMerged.workedExamples
                    : draft.workedExamples,
                  shortExercise: baseMerged.shortExercise || draft.shortExercise,
                  practiceQuestions: baseMerged.practiceQuestions?.length
                    ? baseMerged.practiceQuestions
                    : draft.practiceQuestions,
                  teacherVoiceScript:
                    baseMerged.teacherVoiceScript?.trim() || draft.teacherVoiceScript,
                };
              })()
            : baseMerged;

          let reordered = [...ordered];

          if (typeof updates.meetingNumber === 'number' && updates.meetingNumber >= 1) {
            reordered.splice(currentIdx, 1);
            const targetIdx = Math.max(0, Math.min(updates.meetingNumber - 1, reordered.length));
            reordered.splice(targetIdx, 0, updatedItem);
          } else {
            reordered[currentIdx] = updatedItem;
          }

          reordered = reordered.map((ch, idx) => ({ ...ch, meetingNumber: idx + 1 }));
          return { ...course, chapters: reordered };
        });

        const enriched = enrichCoursesSequentially(nextCourses);
        return {
          next: { ...prev, courses: enriched },
          patch: { courses: enriched },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteTeacherMaterial = useCallback(
    (courseId: string, chapterId: string) => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.map((course) => {
          if (course.id !== courseId) return course;
          const updatedChapters = course.chapters.filter((ch) => ch.id !== chapterId);
          return {
            ...course,
            chapters: updatedChapters,
            totalModules: updatedChapters.length,
          };
        });
        const enriched = enrichCoursesSequentially(nextCourses);
        const nextDeletedChapterIds = Array.from(
          new Set([...(prev.deletedChapterIds || []), chapterId])
        );
        return {
          next: {
            ...prev,
            courses: enriched,
            deletedChapterIds: nextDeletedChapterIds,
          },
          patch: {
            courses: enriched,
            deletedChapterIds: nextDeletedChapterIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addTeacherCBTExam = useCallback(
    (input: AddTeacherCBTInput) => {
      commitStatePatch((prev) => {
        const fallbackQuestions = input.subject.toLowerCase().includes('bahasa indonesia')
          ? QUESTIONS_PTS_BINDO_11.slice(0, 5)
          : QUESTIONS_PAS_KIMIA_11.slice(0, 5);

        const finalQuestions =
          input.questions && input.questions.length > 0 ? input.questions : fallbackQuestions;

        const resolvedCourseId = getCourseIdBySubjectName(input.subject);
        const chain = getChapterChainContext(
          prev.courses,
          resolvedCourseId,
          input.linkedMeetingNumber,
          input.linkedTopic
        );

        const newExam: ExamItem = {
          id: `exam_guru_${Date.now()}`,
          title: input.title,
          subject: input.subject,
          courseId: resolvedCourseId,
          linkedChapterId: chain?.currentChapter.id,
          type: input.type,
          targetClass: input.targetClass,
          dateStr: input.dateStr,
          timeStr: input.timeStr,
          durationMinutes: input.durationMinutes || 60,
          status: input.status || 'Sedang Berlangsung',
          submittedCount: 0,
          totalStudents: input.targetClass.includes('&') || input.targetClass.includes('Semua') ? 72 : 36,
          isScoreReleased: false,
          createdByTeacher: input.teacherName,
          linkedMeetingNumber: input.linkedMeetingNumber ?? chain?.currentChapter.meetingNumber,
          linkedTopic: input.linkedTopic || chain?.currentChapter.title,
          previousTopic: chain?.prevChapter?.title,
          nextTopic: chain?.nextChapter?.title,
          questions: finalQuestions,
        };

        const nextExamsByRole = {
          ...prev.examsByRole,
          guru: [newExam, ...(prev.examsByRole['guru'] || [])],
          siswa_mipa: [newExam, ...(prev.examsByRole['siswa_mipa'] || [])],
        };

        const cleanedRawDate = newExam.dateStr.replace(/^[A-Za-z]+,\s*/, '').trim();
        const resolvedDateKey = parseAgendaDateKey(cleanedRawDate) || getWIBNow().dateKey;
        const syncedExamAgenda: AgendaItem = {
          id: `ag_exam_${newExam.id}`,
          title: newExam.title,
          category: 'Ujian',
          time: newExam.timeStr,
          date: formatAgendaDateIndonesian(resolvedDateKey),
          dateKey: resolvedDateKey,
          location: 'Ruang CBT SMAN 25 & Online',
          targetClass: newExam.targetClass,
          sourceExamId: newExam.id,
          subject: newExam.subject,
          description: newExam.linkedTopic
            ? `${newExam.type} · Topik: ${newExam.linkedTopic}`
            : `${newExam.type} · Penjadwalan oleh ${input.teacherName}`,
        };

        const prevAgendas = prev.agendasByRole || {};
        const appendIfNoCollision = (list: AgendaItem[], item: AgendaItem) => {
          if (findAgendaCollision(item, list)) return list;
          return normalizeAndSortAgendas([...list, item]);
        };

        const nextAgendasByRole: Record<string, AgendaItem[]> = {
          ...prevAgendas,
          guru: appendIfNoCollision(prevAgendas['guru'] || [], {
            ...syncedExamAgenda,
            title: `Pengawasan ${newExam.title} (${newExam.targetClass})`,
          }),
          siswa_mipa: appendIfNoCollision(prevAgendas['siswa_mipa'] || [], syncedExamAgenda),
        };

        return {
          next: { ...prev, examsByRole: nextExamsByRole, agendasByRole: nextAgendasByRole },
          patch: { examsByRole: nextExamsByRole, agendasByRole: nextAgendasByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const updateTeacherCBTExam = useCallback(
    (examId: string, updates: Partial<AddTeacherCBTInput>) => {
      commitStatePatch((prev) => {
        const nextExamsByRole: Record<string, ExamItem[]> = {};
        Object.keys(prev.examsByRole).forEach((roleKey) => {
          nextExamsByRole[roleKey] = (prev.examsByRole[roleKey] || []).map((ex) => {
            if (ex.id !== examId) return ex;
            const subject = updates.subject ?? ex.subject;
            const resolvedCourseId = getCourseIdBySubjectName(subject);
            const meetingNum = updates.linkedMeetingNumber ?? ex.linkedMeetingNumber;
            const linkedTopicHint = updates.linkedTopic ?? ex.linkedTopic;
            const chain = getChapterChainContext(
              prev.courses,
              resolvedCourseId,
              meetingNum,
              linkedTopicHint
            );
            return {
              ...ex,
              ...(updates.title !== undefined ? { title: updates.title } : {}),
              ...(updates.subject !== undefined ? { subject: updates.subject } : {}),
              ...(updates.type !== undefined ? { type: updates.type } : {}),
              ...(updates.targetClass !== undefined ? { targetClass: updates.targetClass } : {}),
              ...(updates.dateStr !== undefined ? { dateStr: updates.dateStr } : {}),
              ...(updates.timeStr !== undefined ? { timeStr: updates.timeStr } : {}),
              ...(updates.durationMinutes !== undefined
                ? { durationMinutes: updates.durationMinutes }
                : {}),
              ...(updates.status !== undefined ? { status: updates.status } : {}),
              ...(updates.questions !== undefined && updates.questions.length > 0
                ? { questions: updates.questions }
                : {}),
              courseId: resolvedCourseId,
              linkedChapterId: chain?.currentChapter.id || ex.linkedChapterId,
              linkedMeetingNumber: meetingNum ?? chain?.currentChapter.meetingNumber,
              linkedTopic: updates.linkedTopic || chain?.currentChapter.title || ex.linkedTopic,
              previousTopic: chain?.prevChapter?.title,
              nextTopic: chain?.nextChapter?.title,
            };
          });
        });

        const prevAgendas = prev.agendasByRole || {};
        const nextAgendasByRole: Record<string, AgendaItem[]> = {};
        Object.keys(prevAgendas).forEach((rk) => {
          nextAgendasByRole[rk] = normalizeAndSortAgendas(
            (prevAgendas[rk] || []).map((ag) => {
              if (ag.sourceExamId !== examId) return ag;
              return {
                ...ag,
                ...(updates.title !== undefined
                  ? {
                      title:
                        rk === 'guru'
                          ? `Pengawasan ${updates.title} (${updates.targetClass || ag.targetClass || ''})`
                          : updates.title,
                    }
                  : {}),
                ...(updates.timeStr !== undefined ? { time: updates.timeStr } : {}),
                ...(updates.targetClass !== undefined ? { targetClass: updates.targetClass } : {}),
                ...(updates.subject !== undefined ? { subject: updates.subject } : {}),
              };
            })
          );
        });

        return {
          next: { ...prev, examsByRole: nextExamsByRole, agendasByRole: nextAgendasByRole },
          patch: { examsByRole: nextExamsByRole, agendasByRole: nextAgendasByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteTeacherCBTExam = useCallback(
    (examId: string) => {
      commitStatePatch((prev) => {
        const nextExamsByRole: Record<string, ExamItem[]> = {};
        Object.keys(prev.examsByRole).forEach((roleKey) => {
          nextExamsByRole[roleKey] = (prev.examsByRole[roleKey] || []).filter(
            (ex) => ex.id !== examId
          );
        });
        const prevAgendas = prev.agendasByRole || {};
        const nextAgendasByRole: Record<string, AgendaItem[]> = {};
        Object.keys(prevAgendas).forEach((rk) => {
          nextAgendasByRole[rk] = (prevAgendas[rk] || []).filter(
            (ag) => ag.sourceExamId !== examId
          );
        });
        const nextDeletedExamAgendaIds = Array.from(
          new Set([...(prev.deletedExamAgendaIds || []), examId])
        );
        const nextDeletedExamIds = Array.from(
          new Set([...(prev.deletedExamIds || []), examId])
        );
        return {
          next: {
            ...prev,
            examsByRole: nextExamsByRole,
            agendasByRole: nextAgendasByRole,
            deletedExamAgendaIds: nextDeletedExamAgendaIds,
            deletedExamIds: nextDeletedExamIds,
          },
          patch: {
            examsByRole: nextExamsByRole,
            agendasByRole: nextAgendasByRole,
            deletedExamAgendaIds: nextDeletedExamAgendaIds,
            deletedExamIds: nextDeletedExamIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const toggleExamScoreRelease = useCallback(
    (examId: string) => {
      commitStatePatch((prev) => {
        const nextExamsByRole: Record<string, ExamItem[]> = {};
        Object.keys(prev.examsByRole).forEach((roleKey) => {
          nextExamsByRole[roleKey] = (prev.examsByRole[roleKey] || []).map((ex) =>
            ex.id === examId ? { ...ex, isScoreReleased: !ex.isScoreReleased } : ex
          );
        });
        return {
          next: { ...prev, examsByRole: nextExamsByRole },
          patch: { examsByRole: nextExamsByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const updateExamStatus = useCallback(
    (examId: string, status: ExamItem['status']) => {
      commitStatePatch((prev) => {
        const nextExamsByRole: Record<string, ExamItem[]> = {};
        Object.keys(prev.examsByRole).forEach((roleKey) => {
          nextExamsByRole[roleKey] = (prev.examsByRole[roleKey] || []).map((ex) =>
            ex.id === examId ? { ...ex, status } : ex
          );
        });
        return {
          next: { ...prev, examsByRole: nextExamsByRole },
          patch: { examsByRole: nextExamsByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const addTeacherAssignment = useCallback(
    (input: AddTeacherAssignmentInput) => {
      commitStatePatch((prev) => {
        const resolvedCourseId = getCourseIdBySubjectName(input.subject);
        const chain = getChapterChainContext(
          prev.courses,
          resolvedCourseId,
          input.meetingNumber,
          input.linkedTopic
        );

        const newAssignment: AssignmentItem = {
          id: `asg_guru_${Date.now()}`,
          title: input.title,
          subject: input.subject,
          courseId: resolvedCourseId,
          linkedChapterId: chain?.currentChapter.id,
          targetClass: input.targetClass,
          dueDate: input.dueDate || 'Minggu Depan, 23.59 WIB',
          status: 'Belum Dikumpulkan',
          maxScore: input.maxScore || 100,
          description: input.description,
          teacher: input.teacherName,
          meetingNumber: input.meetingNumber ?? chain?.currentChapter.meetingNumber,
          linkedTopic: input.linkedTopic || chain?.currentChapter.title,
          previousTopic: chain?.prevChapter?.title,
          nextTopic: chain?.nextChapter?.title,
          createdByTeacher: input.teacherName,
        };

        const nextAssignmentsByRole = {
          ...prev.assignmentsByRole,
          guru: [newAssignment, ...(prev.assignmentsByRole['guru'] || [])],
          siswa_mipa: [newAssignment, ...(prev.assignmentsByRole['siswa_mipa'] || [])],
        };

        return {
          next: { ...prev, assignmentsByRole: nextAssignmentsByRole },
          patch: { assignmentsByRole: nextAssignmentsByRole },
        };
      });
    },
    [commitStatePatch]
  );

  const updateTeacherAssignment = useCallback(
    (assignmentId: string, updates: Partial<AddTeacherAssignmentInput>) => {
      commitStatePatch((prev) => {
        const nextAssignmentsByRole: Record<string, AssignmentItem[]> = {};
        Object.keys(prev.assignmentsByRole).forEach((roleKey) => {
          nextAssignmentsByRole[roleKey] = (prev.assignmentsByRole[roleKey] || []).map((asg) => {
            if (asg.id !== assignmentId) return asg;
            const subject = updates.subject ?? asg.subject;
            const resolvedCourseId = getCourseIdBySubjectName(subject);
            const meetingNumber = updates.meetingNumber ?? asg.meetingNumber;
            const linkedTopicHint = updates.linkedTopic ?? asg.linkedTopic;
            const chain = getChapterChainContext(
              prev.courses,
              resolvedCourseId,
              meetingNumber,
              linkedTopicHint
            );
            return {
              ...asg,
              ...(updates.title !== undefined ? { title: updates.title } : {}),
              ...(updates.subject !== undefined ? { subject: updates.subject } : {}),
              ...(updates.targetClass !== undefined ? { targetClass: updates.targetClass } : {}),
              ...(updates.dueDate !== undefined ? { dueDate: updates.dueDate } : {}),
              ...(updates.maxScore !== undefined ? { maxScore: updates.maxScore } : {}),
              ...(updates.description !== undefined ? { description: updates.description } : {}),
              courseId: resolvedCourseId,
              linkedChapterId: chain?.currentChapter.id || asg.linkedChapterId,
              meetingNumber: meetingNumber ?? chain?.currentChapter.meetingNumber,
              linkedTopic: updates.linkedTopic || chain?.currentChapter.title || asg.linkedTopic,
              previousTopic: chain?.prevChapter?.title,
              nextTopic: chain?.nextChapter?.title,
            };
          });
        });

        const nextSubmissions = prev.assignmentSubmissions.map((sub) =>
          sub.assignmentId === assignmentId
            ? {
                ...sub,
                ...(updates.title !== undefined ? { assignmentTitle: updates.title } : {}),
                ...(updates.subject !== undefined ? { subject: updates.subject } : {}),
              }
            : sub
        );

        return {
          next: {
            ...prev,
            assignmentsByRole: nextAssignmentsByRole,
            assignmentSubmissions: nextSubmissions,
          },
          patch: {
            assignmentsByRole: nextAssignmentsByRole,
            assignmentSubmissions: nextSubmissions,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteTeacherAssignment = useCallback(
    (assignmentId: string) => {
      commitStatePatch((prev) => {
        const nextAssignmentsByRole: Record<string, AssignmentItem[]> = {};
        Object.keys(prev.assignmentsByRole).forEach((roleKey) => {
          nextAssignmentsByRole[roleKey] = (prev.assignmentsByRole[roleKey] || []).filter(
            (asg) => asg.id !== assignmentId
          );
        });
        const nextSubmissions = prev.assignmentSubmissions.filter(
          (sub) => sub.assignmentId !== assignmentId
        );
        const nextDeletedAssignmentIds = Array.from(
          new Set([...(prev.deletedAssignmentIds || []), assignmentId])
        );
        return {
          next: {
            ...prev,
            assignmentsByRole: nextAssignmentsByRole,
            assignmentSubmissions: nextSubmissions,
            deletedAssignmentIds: nextDeletedAssignmentIds,
          },
          patch: {
            assignmentsByRole: nextAssignmentsByRole,
            assignmentSubmissions: nextSubmissions,
            deletedAssignmentIds: nextDeletedAssignmentIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const gradeAssignmentSubmission = useCallback(
    (assignmentId: string, submissionId: string | null, score: number, feedback: string) => {
      commitStatePatch((prev) => {
        const gradedSubs: AssignmentSubmissionRecord[] = [];
        const nextSubmissions = prev.assignmentSubmissions.map((sub) => {
          if (
            (submissionId && sub.id === submissionId) ||
            (!submissionId && sub.assignmentId === assignmentId)
          ) {
            const updatedSub = {
              ...sub,
              status: 'Dinilai' as const,
              score,
              teacherFeedback: feedback,
            };
            gradedSubs.push(updatedSub);
            return updatedSub;
          }
          return sub;
        });

        const nextAssignmentsByRole: Record<string, AssignmentItem[]> = {};
        Object.keys(prev.assignmentsByRole).forEach((roleKey) => {
          if (roleKey === 'siswa_mipa') {
            nextAssignmentsByRole[roleKey] = prev.assignmentsByRole[roleKey] || [];
            return;
          }
          nextAssignmentsByRole[roleKey] = (prev.assignmentsByRole[roleKey] || []).map((asg) =>
            asg.id === assignmentId
              ? {
                  ...asg,
                  status: 'Dinilai',
                  score,
                  teacherFeedback: feedback,
                }
              : asg
          );
        });

        // Also sync graded score back into studentRecords
        const nextStudentRecords =
          gradedSubs.length > 0
            ? prev.studentRecords.map((sr) => {
                const matchedSub = gradedSubs.find(
                  (gs) =>
                    sr.id === gs.studentId ||
                    (Boolean(gs.studentNisn) && sr.nisn === gs.studentNisn) ||
                    sr.name === gs.studentName
                );
                return matchedSub
                  ? { ...sr, assignmentSubmitted: true, assignmentScore: score }
                  : sr;
              })
            : prev.studentRecords;

        return {
          next: {
            ...prev,
            assignmentSubmissions: nextSubmissions,
            assignmentsByRole: nextAssignmentsByRole,
            studentRecords: nextStudentRecords,
          },
          patch: {
            assignmentSubmissions: nextSubmissions,
            assignmentsByRole: nextAssignmentsByRole,
            studentRecords: nextStudentRecords,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addMeetingReport = useCallback(
    (input: AddMeetingReportInput) => {
      commitStatePatch((prev) => {
        const matchedCourse = prev.courses.find(
          (c) =>
            c.id === input.courseId ||
            c.name.toLowerCase().includes(input.subject.toLowerCase()) ||
            input.subject.toLowerCase().includes(c.name.toLowerCase())
        );

        const targetChapter = matchedCourse?.chapters.find(
          (ch, idx) =>
            (input.linkedChapterId && ch.id === input.linkedChapterId) ||
            (ch.meetingNumber ?? idx + 1) === input.meetingNumber
        );

        const resolvedLinkedChapterId = input.linkedChapterId || targetChapter?.id;

        const newReport: MeetingReport = {
          ...input,
          courseId: matchedCourse?.id || input.courseId,
          linkedChapterId: resolvedLinkedChapterId,
          id: `rep_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const nextReports = [newReport, ...prev.meetingReports];

        // Mark the reported chapter as completed in courses & studentProgress so schedule/material mapping updates live
        let nextCourses = prev.courses;
        let nextStudentProgress = prev.studentProgress;

        if (matchedCourse && resolvedLinkedChapterId) {
          nextCourses = enrichCoursesSequentially(
            prev.courses.map((c) =>
              c.id !== matchedCourse.id
                ? c
                : {
                    ...c,
                    chapters: c.chapters.map((ch) =>
                      ch.id === resolvedLinkedChapterId ? { ...ch, completed: true } : ch
                    ),
                  }
            )
          );

          const updatedProgress: Record<string, Record<string, boolean>> = {
            ...prev.studentProgress,
          };
          const studentIds = new Set([
            ...Object.keys(prev.studentProgress),
            'usr_siswa_01',
            'usr_siswa_02',
          ]);
          studentIds.forEach((sid) => {
            updatedProgress[sid] = {
              ...(updatedProgress[sid] || {}),
              [resolvedLinkedChapterId]: true,
            };
          });
          nextStudentProgress = updatedProgress;
        }

        return {
          next: {
            ...prev,
            meetingReports: nextReports,
            courses: nextCourses,
            studentProgress: nextStudentProgress,
          },
          patch: {
            meetingReports: nextReports,
            courses: nextCourses,
            studentProgress: nextStudentProgress,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const updateMeetingReport = useCallback(
    (id: string, updates: Partial<MeetingReport>) => {
      commitStatePatch((prev) => {
        const nextReports = prev.meetingReports.map((r) =>
          r.id === id ? { ...r, ...updates } : r
        );
        return {
          next: { ...prev, meetingReports: nextReports },
          patch: { meetingReports: nextReports },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteMeetingReport = useCallback(
    (id: string) => {
      commitStatePatch((prev) => {
        const nextReports = prev.meetingReports.filter((r) => r.id !== id);
        return {
          next: { ...prev, meetingReports: nextReports },
          patch: { meetingReports: nextReports },
        };
      });
    },
    [commitStatePatch]
  );

  const updateStudentGrade = useCallback(
    (studentId: string, field: keyof StudentGradeRecord, value: number | string) => {
      commitStatePatch((prev) => {
        const nextRecords = prev.studentRecords.map((s) =>
          s.id === studentId ? { ...s, [field]: value } : s
        );
        return {
          next: { ...prev, studentRecords: nextRecords },
          patch: { studentRecords: nextRecords },
        };
      });
    },
    [commitStatePatch]
  );

  const updateStudentAttendance = useCallback(
    (studentId: string, status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpha', checkInTime: string) => {
      commitStatePatch((prev) => {
        const evalWin = evaluateAttendanceWindow(prev.systemConfig);
        const targetStudent = prev.studentRecords.find((s) => s.id === studentId);
        const effectiveCheckInTime = status === 'Alpha' ? '-' : checkInTime;

        const nextRecords = prev.studentRecords.map((s) =>
          s.id === studentId ? { ...s, attendanceToday: status, checkInTime: effectiveCheckInTime } : s
        );

        // Sync with student portal account if matching NISN/name (e.g. demo student Rafiandra -> user_01)
        const demoStudent = DEMO_ACCOUNTS.siswa_mipa?.user;
        const matchedUserId =
          targetStudent &&
          demoStudent &&
          (targetStudent.nisn === demoStudent.nisn ||
            targetStudent.name.toLowerCase() === demoStudent.name.toLowerCase())
            ? demoStudent.id
            : undefined;

        let nextToday = prev.todayAttendanceByUser;
        let nextAttendanceLogs = prev.attendanceLogs;

        if (matchedUserId) {
          const resolvedOut =
            status === 'Hadir'
              ? evalWin.isPastCheckout
                ? `${evalWin.checkoutTimeLabel} WIB`
                : 'Menunggu Jam Pulang'
              : '-';

          nextToday = { ...prev.todayAttendanceByUser };
          if (status === 'Alpha') {
            delete nextToday[matchedUserId];
          } else {
            const existingToday = prev.todayAttendanceByUser[matchedUserId];
            nextToday[matchedUserId] = {
              checkedIn: true,
              timeStr: effectiveCheckInTime,
              checkOutTime: resolvedOut,
              status,
              photoUrl: existingToday?.photoUrl,
              notes: 'Dikonfirmasi oleh Guru / Wali Kelas',
              dateStr: evalWin.nowWIB.formattedDate,
              dateKey: evalWin.nowWIB.dateKey,
            };
          }

          const existingLogs =
            prev.attendanceLogs[matchedUserId] ||
            prev.attendanceLogs['usr_siswa_01'] ||
            MOCK_ATTENDANCE_HISTORY;
          const filteredLogs = existingLogs.filter(
            (l) => !l.date.includes('Hari Ini') && l.dateKey !== evalWin.nowWIB.dateKey
          );
          const syncedLog: AttendanceRecord = {
            id: `att_teacher_${Date.now()}`,
            date: `${evalWin.nowWIB.shortDate} (Hari Ini)`,
            dateKey: evalWin.nowWIB.dateKey,
            dayName: evalWin.nowWIB.dayName,
            checkInTime: effectiveCheckInTime,
            checkOutTime: resolvedOut,
            status,
            location: 'Konfirmasi Guru / Wali Kelas (SMAN 25 Jakarta)',
            notes: 'Diperbarui melalui Rekap Presensi Guru',
          };
          nextAttendanceLogs = {
            ...prev.attendanceLogs,
            [matchedUserId]: [syncedLog, ...filteredLogs],
          };
        }

        return {
          next: {
            ...prev,
            studentRecords: nextRecords,
            todayAttendanceByUser: nextToday,
            attendanceLogs: nextAttendanceLogs,
          },
          patch: {
            studentRecords: nextRecords,
            todayAttendanceByUser: nextToday,
            attendanceLogs: nextAttendanceLogs,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addAgendaItem = useCallback(
    (input: AddAgendaInput, createdByUser: UserProfile): { ok: boolean; error?: string } => {
      const targetRoles: string[] = (() => {
        if (input.roleScope && input.roleScope !== 'auto') return [input.roleScope];
        if (createdByUser.role === 'guru' || createdByUser.role === 'admin') {
          return ['guru', 'siswa_mipa'];
        }
        return ['siswa_mipa'];
      })();

      const resolvedKey =
        input.dateKey || parseAgendaDateKey(input.date) || getWIBNow().dateKey;
      const formattedDate = formatAgendaDateIndonesian(resolvedKey);

      const candidate: AgendaItem = {
        id: `ag_custom_${Date.now()}`,
        title: input.title.trim(),
        category: input.category,
        date: formattedDate,
        dateKey: resolvedKey,
        time: input.time.trim(),
        location: input.location.trim(),
        targetClass: input.targetClass.trim() || createdByUser.className,
        description: input.description?.trim() || undefined,
        subject: input.subject?.trim() || undefined,
        isCustom: true,
      };

      const currentAgendas = state.agendasByRole || {};
      for (const rk of targetRoles) {
        const existingList = currentAgendas[rk] || MOCK_AGENDAS_BY_ROLE[rk] || [];
        const conflict = findAgendaCollision(candidate, existingList);
        if (conflict) {
          return {
            ok: false,
            error: `Bentrok waktu dengan "${conflict.title}" (${conflict.time}) pada ${conflict.date}. Pilih jam lain agar tidak tumpang tindih.`,
          };
        }
      }

      commitStatePatch((prev) => {
        const prevAgendas = prev.agendasByRole || {};
        const nextAgendasByRole: Record<string, AgendaItem[]> = { ...prevAgendas };
        targetRoles.forEach((rk) => {
          const list = prevAgendas[rk] || MOCK_AGENDAS_BY_ROLE[rk] || [];
          nextAgendasByRole[rk] = normalizeAndSortAgendas([...list, candidate]);
        });
        return {
          next: { ...prev, agendasByRole: nextAgendasByRole },
          patch: { agendasByRole: nextAgendasByRole },
        };
      });

      return { ok: true };
    },
    [state.agendasByRole, commitStatePatch]
  );

  const updateAgendaItem = useCallback(
    (agendaId: string, updates: Partial<AddAgendaInput>): { ok: boolean; error?: string } => {
      const currentAgendas = state.agendasByRole || {};
      const matchingRoles: string[] = [];
      let baseExisting: AgendaItem | undefined;

      Object.keys(currentAgendas).forEach((rk) => {
        const found = (currentAgendas[rk] || []).find((item) => item.id === agendaId);
        if (found) {
          matchingRoles.push(rk);
          if (!baseExisting) baseExisting = found;
        }
      });

      if (!baseExisting) {
        return { ok: false, error: 'Agenda tidak ditemukan.' };
      }

      const nextDateKey =
        updates.dateKey ||
        (updates.date ? parseAgendaDateKey(updates.date) : null) ||
        baseExisting.dateKey ||
        parseAgendaDateKey(baseExisting.date) ||
        getWIBNow().dateKey;
      const nextDateFormatted = formatAgendaDateIndonesian(nextDateKey);

      const mergedCandidate: AgendaItem = {
        ...baseExisting,
        ...(updates.title !== undefined ? { title: updates.title.trim() } : {}),
        ...(updates.category !== undefined ? { category: updates.category } : {}),
        ...(updates.time !== undefined ? { time: updates.time.trim() } : {}),
        ...(updates.location !== undefined ? { location: updates.location.trim() } : {}),
        ...(updates.targetClass !== undefined
          ? { targetClass: updates.targetClass.trim() }
          : {}),
        ...(updates.description !== undefined
          ? { description: updates.description.trim() || undefined }
          : {}),
        ...(updates.subject !== undefined
          ? { subject: updates.subject.trim() || undefined }
          : {}),
        dateKey: nextDateKey,
        date: nextDateFormatted,
      };

      for (const rk of matchingRoles) {
        const existingList = currentAgendas[rk] || [];
        const conflict = findAgendaCollision(mergedCandidate, existingList);
        if (conflict) {
          return {
            ok: false,
            error: `Bentrok waktu dengan "${conflict.title}" (${conflict.time}) pada ${conflict.date}. Pilih jam lain agar tidak tumpang tindih.`,
          };
        }
      }

      commitStatePatch((prev) => {
        const prevAgendas = prev.agendasByRole || {};
        const nextAgendasByRole: Record<string, AgendaItem[]> = { ...prevAgendas };
        Object.keys(prevAgendas).forEach((rk) => {
          const list = prevAgendas[rk] || [];
          const hasItem = list.some((item) => item.id === agendaId);
          if (!hasItem) return;
          const updatedList = list.map((item) =>
            item.id === agendaId ? { ...item, ...mergedCandidate } : item
          );
          nextAgendasByRole[rk] = normalizeAndSortAgendas(updatedList);
        });
        return {
          next: { ...prev, agendasByRole: nextAgendasByRole },
          patch: { agendasByRole: nextAgendasByRole },
        };
      });

      return { ok: true };
    },
    [state.agendasByRole, commitStatePatch]
  );

  const deleteAgendaItem = useCallback(
    (agendaId: string) => {
      commitStatePatch((prev) => {
        const prevAgendas = prev.agendasByRole || {};
        const nextAgendasByRole: Record<string, AgendaItem[]> = {};
        const deletedExamSet = new Set(prev.deletedExamAgendaIds || []);

        Object.keys(prevAgendas).forEach((rk) => {
          const list = prevAgendas[rk] || [];
          nextAgendasByRole[rk] = list.filter((item) => {
            if (item.id === agendaId) {
              if (item.sourceExamId) deletedExamSet.add(item.sourceExamId);
              return false;
            }
            return true;
          });
        });

        const nextDeletedExamAgendaIds = Array.from(deletedExamSet);
        const nextDeletedAgendaIds = Array.from(
          new Set([...(prev.deletedAgendaIds || []), agendaId])
        );
        return {
          next: {
            ...prev,
            agendasByRole: nextAgendasByRole,
            deletedExamAgendaIds: nextDeletedExamAgendaIds,
            deletedAgendaIds: nextDeletedAgendaIds,
          },
          patch: {
            agendasByRole: nextAgendasByRole,
            deletedExamAgendaIds: nextDeletedExamAgendaIds,
            deletedAgendaIds: nextDeletedAgendaIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  // =========================================================================
  // ADMIN & MASTER DATA MUTATIONS
  // =========================================================================
  const addStudentRecord = useCallback(
    (input: Omit<StudentGradeRecord, 'id'>) => {
      commitStatePatch((prev) => {
        const matchedRoom = (prev.classRooms || INITIAL_CLASS_ROOMS).find(
          (r) => r.name === input.className
        );
        const newStudent: StudentGradeRecord = {
          ...input,
          gradeLevel: input.gradeLevel || extractGradeLevel(input.className),
          major: input.major || extractMajorLabel(input.className, matchedRoom?.major),
          id: `std_adm_${Date.now()}`,
        };
        const nextRecords = [newStudent, ...prev.studentRecords];
        return {
          next: { ...prev, studentRecords: nextRecords },
          patch: { studentRecords: nextRecords },
        };
      });
    },
    [commitStatePatch]
  );

  const updateStudentRecord = useCallback(
    (studentId: string, updates: Partial<StudentGradeRecord>) => {
      commitStatePatch((prev) => {
        const rooms = prev.classRooms || INITIAL_CLASS_ROOMS;
        const targetStudent = prev.studentRecords.find((s) => s.id === studentId);
        const nextRecords = prev.studentRecords.map((s) => {
          if (s.id !== studentId) return s;
          const nextClassName = updates.className ?? s.className;
          const matchedRoom = rooms.find((r) => r.name === nextClassName);
          return {
            ...s,
            ...updates,
            className: nextClassName,
            gradeLevel: updates.gradeLevel || extractGradeLevel(nextClassName),
            major:
              updates.major ||
              (updates.className
                ? extractMajorLabel(nextClassName, matchedRoom?.major)
                : s.major || extractMajorLabel(nextClassName, matchedRoom?.major)),
          };
        });

        let nextUserProfiles = prev.userProfiles;
        if (targetStudent && prev.userProfiles && updates.name !== undefined) {
          const keysToSync = [`nisn:${targetStudent.nisn}`, `id:${studentId}`];
          if (targetStudent.nisn === '0072938192') {
            keysToSync.push('id:user_01', 'id:usr_siswa_01');
          }
          const updatedProfiles = { ...prev.userProfiles };
          let changed = false;
          keysToSync.forEach((k) => {
            if (updatedProfiles[k]) {
              updatedProfiles[k] = {
                ...updatedProfiles[k],
                name: updates.name!.trim() || updatedProfiles[k].name,
              };
              changed = true;
            }
          });
          if (changed) nextUserProfiles = updatedProfiles;
        }

        return {
          next: {
            ...prev,
            studentRecords: nextRecords,
            ...(nextUserProfiles ? { userProfiles: nextUserProfiles } : {}),
          },
          patch: {
            studentRecords: nextRecords,
            ...(nextUserProfiles ? { userProfiles: nextUserProfiles } : {}),
          },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteStudentRecord = useCallback(
    (studentId: string) => {
      commitStatePatch((prev) => {
        const nextRecords = prev.studentRecords.filter((s) => s.id !== studentId);
        const nextDeletedStudentIds = Array.from(
          new Set([...(prev.deletedStudentIds || []), studentId])
        );
        return {
          next: {
            ...prev,
            studentRecords: nextRecords,
            deletedStudentIds: nextDeletedStudentIds,
          },
          patch: {
            studentRecords: nextRecords,
            deletedStudentIds: nextDeletedStudentIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addTeacherRecord = useCallback(
    (input: Omit<TeacherDirectoryRecord, 'id'>) => {
      commitStatePatch((prev) => {
        const base = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const baseRooms = prev.classRooms || INITIAL_CLASS_ROOMS;
        const normalizedAssigned =
          input.isHomeroomTeacher &&
          input.homeroomClass &&
          !input.assignedClasses.includes(input.homeroomClass)
            ? [...input.assignedClasses, input.homeroomClass]
            : input.assignedClasses;

        const newTeacher: TeacherDirectoryRecord = {
          ...input,
          assignedClasses: normalizedAssigned,
          id: `tch_${Date.now()}`,
        };

        const adjustedBase =
          newTeacher.isHomeroomTeacher && newTeacher.homeroomClass
            ? base.map((t) =>
                t.homeroomClass === newTeacher.homeroomClass
                  ? { ...t, isHomeroomTeacher: false, homeroomClass: undefined }
                  : t
              )
            : base;

        const nextTeachers = [newTeacher, ...adjustedBase];
        const nextRooms =
          newTeacher.isHomeroomTeacher && newTeacher.homeroomClass
            ? baseRooms.map((r) =>
                r.name === newTeacher.homeroomClass
                  ? { ...r, homeroomTeacher: newTeacher.name }
                  : r
              )
            : baseRooms;

        return {
          next: { ...prev, teacherRecords: nextTeachers, classRooms: nextRooms },
          patch: { teacherRecords: nextTeachers, classRooms: nextRooms },
        };
      });
    },
    [commitStatePatch]
  );

  const updateTeacherRecord = useCallback(
    (teacherId: string, updates: Partial<TeacherDirectoryRecord>) => {
      commitStatePatch((prev) => {
        const base = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const baseRooms = prev.classRooms || INITIAL_CLASS_ROOMS;
        const existingTeacher = base.find((t) => t.id === teacherId);
        if (!existingTeacher) {
          return { next: prev, patch: {} };
        }

        const mergedTeacher: TeacherDirectoryRecord = {
          ...existingTeacher,
          ...updates,
        };
        if (
          mergedTeacher.isHomeroomTeacher &&
          mergedTeacher.homeroomClass &&
          !mergedTeacher.assignedClasses.includes(mergedTeacher.homeroomClass)
        ) {
          mergedTeacher.assignedClasses = [
            ...mergedTeacher.assignedClasses,
            mergedTeacher.homeroomClass,
          ];
        }

        const nextTeachers = base.map((t) => {
          if (t.id === teacherId) return mergedTeacher;
          if (
            mergedTeacher.isHomeroomTeacher &&
            mergedTeacher.homeroomClass &&
            t.homeroomClass === mergedTeacher.homeroomClass
          ) {
            return { ...t, isHomeroomTeacher: false, homeroomClass: undefined };
          }
          return t;
        });

        let nextRooms = baseRooms;
        if (mergedTeacher.isHomeroomTeacher && mergedTeacher.homeroomClass) {
          nextRooms = baseRooms.map((r) =>
            r.name === mergedTeacher.homeroomClass
              ? { ...r, homeroomTeacher: mergedTeacher.name }
              : r.homeroomTeacher === existingTeacher.name &&
                r.name !== mergedTeacher.homeroomClass
              ? { ...r, homeroomTeacher: r.homeroomTeacher }
              : r
          );
        }

        const nameChanged =
          updates.name !== undefined && updates.name.trim() !== existingTeacher.name;
        let nextCourses = prev.courses;
        let nextSchedulesByClass = prev.schedulesByClass;

        if (nameChanged) {
          const oldNameLower = existingTeacher.name.toLowerCase();
          nextCourses = prev.courses.map((c) =>
            c.teacher.toLowerCase() === oldNameLower
              ? { ...c, teacher: mergedTeacher.name }
              : c
          );
          const srcSchedules = prev.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
          nextSchedulesByClass = {};
          Object.keys(srcSchedules).forEach((cls) => {
            nextSchedulesByClass![cls] = (srcSchedules[cls] || []).map((slot) =>
              slot.teacher.toLowerCase() === oldNameLower
                ? { ...slot, teacher: mergedTeacher.name }
                : slot
            );
          });
        }

        let nextUserProfiles = prev.userProfiles;
        if (prev.userProfiles && (updates.name !== undefined || updates.email !== undefined || updates.phone !== undefined)) {
          const keysToSync = [`nisn:${existingTeacher.nip}`, `id:${teacherId}`];
          if (existingTeacher.nip === '198504122010012014') {
            keysToSync.push('id:user_02');
          }
          const updatedProfiles = { ...prev.userProfiles };
          let changed = false;
          keysToSync.forEach((k) => {
            if (updatedProfiles[k]) {
              updatedProfiles[k] = {
                ...updatedProfiles[k],
                ...(updates.name !== undefined ? { name: updates.name.trim() } : {}),
                ...(updates.email !== undefined ? { email: updates.email.trim() } : {}),
                ...(updates.phone !== undefined ? { phone: updates.phone.trim() } : {}),
              };
              changed = true;
            }
          });
          if (changed) nextUserProfiles = updatedProfiles;
        }

        return {
          next: {
            ...prev,
            teacherRecords: nextTeachers,
            classRooms: nextRooms,
            courses: nextCourses,
            schedulesByClass: nextSchedulesByClass,
            ...(nextUserProfiles ? { userProfiles: nextUserProfiles } : {}),
          },
          patch: {
            teacherRecords: nextTeachers,
            classRooms: nextRooms,
            ...(nameChanged
              ? { courses: nextCourses, schedulesByClass: nextSchedulesByClass }
              : {}),
            ...(nextUserProfiles ? { userProfiles: nextUserProfiles } : {}),
          },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteTeacherRecord = useCallback(
    (teacherId: string) => {
      commitStatePatch((prev) => {
        const base = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const nextTeachers = base.filter((t) => t.id !== teacherId);
        const nextDeletedTeacherIds = Array.from(
          new Set([...(prev.deletedTeacherIds || []), teacherId])
        );
        return {
          next: {
            ...prev,
            teacherRecords: nextTeachers,
            deletedTeacherIds: nextDeletedTeacherIds,
          },
          patch: {
            teacherRecords: nextTeachers,
            deletedTeacherIds: nextDeletedTeacherIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addClassRoom = useCallback(
    (input: Omit<ClassRombelRecord, 'id'>) => {
      commitStatePatch((prev) => {
        const baseRooms = prev.classRooms || INITIAL_CLASS_ROOMS;
        const baseTeachers = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const cleanName = input.name.trim();
        const newRoom: ClassRombelRecord = {
          ...input,
          id: `rombel_${Date.now()}`,
          name: cleanName,
          major: extractMajorLabel(cleanName, input.major),
          gradeLevel: input.gradeLevel?.trim() || `Kelas ${extractGradeLevel(cleanName)}`,
          isActiveKbm: input.isActiveKbm !== undefined ? input.isActiveKbm : true,
        };
        const nextRooms = [...baseRooms, newRoom];

        let nextTeachers = baseTeachers;
        if (newRoom.homeroomTeacher) {
          const waliLower = newRoom.homeroomTeacher.trim().toLowerCase();
          nextTeachers = baseTeachers.map((t) => {
            if (t.name.toLowerCase() === waliLower) {
              const nextClasses = t.assignedClasses.includes(newRoom.name)
                ? t.assignedClasses
                : [...t.assignedClasses, newRoom.name];
              return {
                ...t,
                assignedClasses: nextClasses,
                isHomeroomTeacher: true,
                homeroomClass: newRoom.name,
              };
            }
            return t;
          });
        }

        const prevSchedules = prev.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
        const nextSchedulesByClass = prevSchedules[newRoom.name]
          ? prevSchedules
          : { ...prevSchedules, [newRoom.name]: [] };

        return {
          next: {
            ...prev,
            classRooms: nextRooms,
            teacherRecords: nextTeachers,
            schedulesByClass: nextSchedulesByClass,
          },
          patch: {
            classRooms: nextRooms,
            teacherRecords: nextTeachers,
            schedulesByClass: nextSchedulesByClass,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const updateClassRoom = useCallback(
    (classId: string, updates: Partial<ClassRombelRecord>) => {
      commitStatePatch((prev) => {
        const base = prev.classRooms || INITIAL_CLASS_ROOMS;
        const baseTeachers = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const targetRoom = base.find((r) => r.id === classId);
        const nextRooms = base.map((r) => (r.id === classId ? { ...r, ...updates } : r));

        let nextTeachers = baseTeachers;
        if (targetRoom && updates.homeroomTeacher) {
          const newWaliLower = updates.homeroomTeacher.trim().toLowerCase();
          const matchedTeacher = baseTeachers.find(
            (t) => t.name.toLowerCase() === newWaliLower
          );
          if (matchedTeacher) {
            nextTeachers = baseTeachers.map((t) => {
              if (t.id === matchedTeacher.id) {
                const nextClasses = t.assignedClasses.includes(targetRoom.name)
                  ? t.assignedClasses
                  : [...t.assignedClasses, targetRoom.name];
                return {
                  ...t,
                  assignedClasses: nextClasses,
                  isHomeroomTeacher: true,
                  homeroomClass: targetRoom.name,
                };
              }
              if (t.homeroomClass === targetRoom.name) {
                return { ...t, isHomeroomTeacher: false, homeroomClass: undefined };
              }
              return t;
            });
          }
        }

        return {
          next: { ...prev, classRooms: nextRooms, teacherRecords: nextTeachers },
          patch: { classRooms: nextRooms, teacherRecords: nextTeachers },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteClassRoom = useCallback(
    (classId: string) => {
      commitStatePatch((prev) => {
        const base = prev.classRooms || INITIAL_CLASS_ROOMS;
        const target = base.find((r) => r.id === classId);
        const nextRooms = base.filter((r) => r.id !== classId);
        const nextDeletedClassRoomIds = Array.from(
          new Set([...(prev.deletedClassRoomIds || []), classId])
        );
        const baseTeachers = prev.teacherRecords || INITIAL_TEACHER_RECORDS;
        const nextTeachers = target
          ? baseTeachers.map((t) => ({
              ...t,
              assignedClasses: t.assignedClasses.filter((cls) => cls !== target.name),
              ...(t.homeroomClass === target.name
                ? { isHomeroomTeacher: false, homeroomClass: undefined }
                : {}),
            }))
          : baseTeachers;

        return {
          next: {
            ...prev,
            classRooms: nextRooms,
            teacherRecords: nextTeachers,
            deletedClassRoomIds: nextDeletedClassRoomIds,
          },
          patch: {
            classRooms: nextRooms,
            teacherRecords: nextTeachers,
            deletedClassRoomIds: nextDeletedClassRoomIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const addSubjectCourse = useCallback(
    (input: {
      name: string;
      category: SubjectCourse['category'];
      teacher: string;
      grade: string;
      description: string;
      scheduleGroup?: SubjectCourse['scheduleGroup'];
    }) => {
      commitStatePatch((prev) => {
        const newId = `course_adm_${Date.now()}`;
        const newCourse: SubjectCourse = {
          id: newId,
          name: input.name.trim(),
          category: input.category,
          scheduleGroup:
            input.scheduleGroup ||
            (input.category === 'SMA MIPA' || input.category === 'SMA IPS'
              ? 'Peminatan'
              : input.category === 'Pengembangan'
              ? 'Pengembangan'
              : 'Wajib'),
          teacher: input.teacher.trim(),
          grade: input.grade.trim() || 'XI SMA',
          coverImage:
            'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
          description: input.description.trim() || `Materi ${input.name} Kurikulum Merdeka Fase F.`,
          totalModules: 1,
          completedModules: 0,
          interactiveSimType: 'none',
          chapters: [
            {
              id: `ch_${newId}_1`,
              meetingNumber: 1,
              title: `Pengantar & Konsep Dasar ${input.name.trim()}`,
              type: 'modul_pdf',
              duration: '20 Menit',
              completed: false,
              isVisibleToStudents: true,
              targetClass:
                input.category === 'SMA MIPA'
                  ? 'XI MIPA 1 & XI MIPA 2'
                  : input.category === 'SMA IPS'
                  ? 'X, XI & XII IPS'
                  : 'Semua Kelas',
              createdByTeacher: input.teacher.trim(),
            },
          ],
        };
        const enriched = enrichCoursesSequentially([...prev.courses, newCourse]);
        return {
          next: { ...prev, courses: enriched },
          patch: { courses: enriched },
        };
      });
    },
    [commitStatePatch]
  );

  const updateSubjectCourse = useCallback(
    (courseId: string, updates: Partial<SubjectCourse>) => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.map((c) => {
          if (c.id !== courseId) return c;
          const nextCategory = updates.category ?? c.category;
          const derivedScheduleGroup: SubjectCourse['scheduleGroup'] =
            updates.scheduleGroup ??
            (updates.category !== undefined
              ? nextCategory === 'SMA MIPA' || nextCategory === 'SMA IPS'
                ? 'Peminatan'
                : nextCategory === 'Pengembangan'
                ? 'Pengembangan'
                : 'Wajib'
              : c.scheduleGroup);
          return {
            ...c,
            ...updates,
            category: nextCategory,
            scheduleGroup: derivedScheduleGroup,
          };
        });
        const enriched = enrichCoursesSequentially(nextCourses);
        return {
          next: { ...prev, courses: enriched },
          patch: { courses: enriched },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteSubjectCourse = useCallback(
    (courseId: string) => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.filter((c) => c.id !== courseId);
        const nextDeletedCourseIds = Array.from(
          new Set([...(prev.deletedCourseIds || []), courseId])
        );
        return {
          next: {
            ...prev,
            courses: nextCourses,
            deletedCourseIds: nextDeletedCourseIds,
          },
          patch: {
            courses: nextCourses,
            deletedCourseIds: nextDeletedCourseIds,
          },
        };
      });
    },
    [commitStatePatch]
  );

  const reorderCourseChapter = useCallback(
    (courseId: string, chapterId: string, direction: 'up' | 'down') => {
      commitStatePatch((prev) => {
        const nextCourses = prev.courses.map((course) => {
          if (course.id !== courseId) return course;
          const ordered = [...course.chapters].sort(
            (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
          );
          const idx = ordered.findIndex((c) => c.id === chapterId);
          if (idx === -1) return course;
          const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= ordered.length) return course;
          const [moved] = ordered.splice(idx, 1);
          ordered.splice(targetIdx, 0, moved);
          const renumbered = ordered.map((ch, i) => ({ ...ch, meetingNumber: i + 1 }));
          return {
            ...course,
            chapters: renumbered,
            totalModules: renumbered.length,
          };
        });
        const enriched = enrichCoursesSequentially(nextCourses);
        return {
          next: { ...prev, courses: enriched },
          patch: { courses: enriched },
        };
      });
    },
    [commitStatePatch]
  );

  const addScheduleSlot = useCallback(
    (className: string, slot: Omit<ScheduleItem, 'id'>) => {
      commitStatePatch((prev) => {
        const baseMap = prev.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
        const currentList = baseMap[className] || [];
        const newSlot: ScheduleItem = {
          ...slot,
          id: `sch_adm_${Date.now()}`,
          className,
        };
        const nextMap: Record<string, ScheduleItem[]> = {
          ...baseMap,
          [className]: [...currentList, newSlot],
        };
        return {
          next: { ...prev, schedulesByClass: nextMap },
          patch: { schedulesByClass: nextMap },
        };
      });
    },
    [commitStatePatch]
  );

  const updateScheduleSlot = useCallback(
    (className: string, slotId: string, updates: Partial<ScheduleItem>) => {
      commitStatePatch((prev) => {
        const baseMap = prev.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
        const currentList = baseMap[className] || [];
        const nextMap: Record<string, ScheduleItem[]> = {
          ...baseMap,
          [className]: currentList.map((item) =>
            item.id === slotId ? { ...item, ...updates, className } : item
          ),
        };
        return {
          next: { ...prev, schedulesByClass: nextMap },
          patch: { schedulesByClass: nextMap },
        };
      });
    },
    [commitStatePatch]
  );

  const deleteScheduleSlot = useCallback(
    (className: string, slotId: string) => {
      commitStatePatch((prev) => {
        const baseMap = prev.schedulesByClass || INITIAL_SCHEDULES_BY_CLASS;
        const currentList = baseMap[className] || [];
        const nextMap: Record<string, ScheduleItem[]> = {
          ...baseMap,
          [className]: currentList.filter((item) => item.id !== slotId),
        };
        return {
          next: { ...prev, schedulesByClass: nextMap },
          patch: { schedulesByClass: nextMap },
        };
      });
    },
    [commitStatePatch]
  );

  const updateSystemConfig = useCallback(
    (updates: Partial<SchoolSystemConfig>) => {
      commitStatePatch((prev) => {
        const nextConfig: SchoolSystemConfig = {
          ...(prev.systemConfig || INITIAL_SYSTEM_CONFIG),
          ...updates,
        };
        return {
          next: { ...prev, systemConfig: nextConfig },
          patch: { systemConfig: nextConfig },
        };
      });
    },
    [commitStatePatch]
  );

  const updateUserProfile = useCallback(
    (user: UserProfile, updates: Partial<UserProfile>) => {
      commitStatePatch((prev) => {
        const existingProfiles = prev.userProfiles || {};
        const keys = getUserProfileKeys(user);
        const prevEntry = resolvePersistedUserProfile(existingProfiles, user);
        const nextEntry: PersistedUserProfile = {
          ...prevEntry,
          ...(updates.name !== undefined ? { name: updates.name } : {}),
          ...(updates.email !== undefined ? { email: updates.email } : {}),
          ...(updates.phone !== undefined ? { phone: updates.phone } : {}),
          ...(updates.parentPhone !== undefined ? { parentPhone: updates.parentPhone } : {}),
          ...(updates.bio !== undefined ? { bio: updates.bio } : {}),
          ...('avatarUrl' in updates ? { avatarUrl: updates.avatarUrl ?? '' } : {}),
          updatedAt: new Date().toISOString(),
        };

        const nextUserProfiles = { ...existingProfiles };
        keys.forEach((k) => {
          nextUserProfiles[k] = nextEntry;
        });

        // Also synchronize name/phone edits back into master directory records
        let nextStudentRecords = prev.studentRecords;
        let nextTeacherRecords = prev.teacherRecords;
        let studentChanged = false;
        let teacherChanged = false;

        if (user.role === 'siswa_mipa' && updates.name && updates.name.trim()) {
          const cleanName = updates.name.trim();
          nextStudentRecords = prev.studentRecords.map((sr) => {
            if ((user.nisn && sr.nisn === user.nisn) || sr.id === user.id) {
              studentChanged = true;
              return { ...sr, name: cleanName };
            }
            return sr;
          });
        }

        if (user.role === 'guru' && prev.teacherRecords && (updates.name || updates.phone || updates.email)) {
          nextTeacherRecords = prev.teacherRecords.map((tr) => {
            if (
              (user.nisn && tr.nip === user.nisn) ||
              tr.id === user.id ||
              tr.email.toLowerCase() === user.email.toLowerCase()
            ) {
              teacherChanged = true;
              return {
                ...tr,
                ...(updates.name && updates.name.trim() ? { name: updates.name.trim() } : {}),
                ...(updates.phone !== undefined ? { phone: updates.phone } : {}),
                ...(updates.email !== undefined ? { email: updates.email } : {}),
              };
            }
            return tr;
          });
        }

        return {
          next: {
            ...prev,
            userProfiles: nextUserProfiles,
            ...(studentChanged ? { studentRecords: nextStudentRecords } : {}),
            ...(teacherChanged ? { teacherRecords: nextTeacherRecords } : {}),
          },
          patch: {
            userProfiles: nextUserProfiles,
            ...(studentChanged ? { studentRecords: nextStudentRecords } : {}),
            ...(teacherChanged ? { teacherRecords: nextTeacherRecords } : {}),
          },
        };
      });
    },
    [commitStatePatch]
  );

  const updateUIPreferences = useCallback(
    (updates: Partial<PersistedUIPreferences>) => {
      commitStatePatch((prev) => {
        const nextPrefs: PersistedUIPreferences = {
          ...(prev.uiPreferences || {}),
          ...updates,
        };
        return {
          next: { ...prev, uiPreferences: nextPrefs },
          patch: { uiPreferences: nextPrefs },
        };
      });
    },
    [commitStatePatch]
  );

  const getCounselingForUser = useCallback(
    (
      user: UserProfile,
      defaultSessions: CounselingSession[],
      defaultNotes: StudentNote[]
    ): UserCounselingData => {
      const map = state.counselingByUser || {};
      const keys = getUserProfileKeys(user);
      for (const k of keys) {
        if (map[k]) return map[k];
      }
      return {
        sessions: defaultSessions,
        notes: defaultNotes,
      };
    },
    [state.counselingByUser]
  );

  const addCounselingSession = useCallback(
    (
      user: UserProfile,
      session: CounselingSession,
      fallbackData: UserCounselingData
    ) => {
      commitStatePatch((prev) => {
        const existingMap = prev.counselingByUser || {};
        const keys = getUserProfileKeys(user);
        const primaryKey = getCanonicalUserStorageKey(user);
        const existing =
          keys.map((k) => existingMap[k]).find(Boolean) || fallbackData;
        const updatedEntry: UserCounselingData = {
          sessions: [session, ...existing.sessions],
          notes: existing.notes,
        };
        const nextMap = { ...existingMap, [primaryKey]: updatedEntry };
        keys.forEach((k) => {
          nextMap[k] = updatedEntry;
        });
        return {
          next: { ...prev, counselingByUser: nextMap },
          patch: { counselingByUser: nextMap },
        };
      });
    },
    [commitStatePatch]
  );

  const addCounselingNote = useCallback(
    (
      user: UserProfile,
      note: StudentNote,
      fallbackData: UserCounselingData
    ) => {
      commitStatePatch((prev) => {
        const existingMap = prev.counselingByUser || {};
        const keys = getUserProfileKeys(user);
        const primaryKey = getCanonicalUserStorageKey(user);
        const existing =
          keys.map((k) => existingMap[k]).find(Boolean) || fallbackData;
        const updatedEntry: UserCounselingData = {
          sessions: existing.sessions,
          notes: [note, ...existing.notes],
        };
        const nextMap = { ...existingMap, [primaryKey]: updatedEntry };
        keys.forEach((k) => {
          nextMap[k] = updatedEntry;
        });
        return {
          next: { ...prev, counselingByUser: nextMap },
          patch: { counselingByUser: nextMap },
        };
      });
    },
    [commitStatePatch]
  );

  return (
    <LMSContext.Provider
      value={{
        state,
        isSyncing,
        syncFromServer,
        getCoursesForUser,
        getExamsForUser,
        getAssignmentsForUser,
        getAgendasForUser,
        getMeetingReportsForUser,
        getScheduleForClass,
        getTeacherScope,
        getTeacherTeachingSchedule,
        getUserCheckInStatus,
        getUserAttendanceHistory,
        getStudentCBTSubmission,
        getChapterReadingStatus,
        markChapterReading,
        toggleChapterCompleted,
        submitStudentCBT,
        submitStudentAssignment,
        createStudentCustomAssignment,
        recordUserCheckIn,
        addTeacherMaterial,
        updateTeacherMaterial,
        deleteTeacherMaterial,
        addTeacherCBTExam,
        updateTeacherCBTExam,
        deleteTeacherCBTExam,
        toggleExamScoreRelease,
        updateExamStatus,
        addTeacherAssignment,
        updateTeacherAssignment,
        deleteTeacherAssignment,
        gradeAssignmentSubmission,
        addMeetingReport,
        updateMeetingReport,
        deleteMeetingReport,
        addAgendaItem,
        updateAgendaItem,
        deleteAgendaItem,
        updateStudentGrade,
        updateStudentAttendance,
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
        updateSystemConfig,
        updateUserProfile,
        updateUIPreferences,
        getCounselingForUser,
        addCounselingSession,
        addCounselingNote,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
};

export function useLMS(): LMSContextValue {
  const ctx = useContext(LMSContext);
  if (!ctx) {
    throw new Error('useLMS must be used inside <LMSProvider>');
  }
  return ctx;
}
