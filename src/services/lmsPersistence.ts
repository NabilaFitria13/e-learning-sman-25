import {
  AgendaItem,
  AssignmentItem,
  AssignmentSubmissionRecord,
  AttendanceRecord,
  CBTSubmission,
  CourseChapter,
  ExamItem,
  MeetingReport,
  PersistedLMSState,
  PersistedUserProfile,
  ScheduleItem,
  StudentGradeRecord,
  SubjectCourse,
  UserCheckInStatus,
  UserProfile,
} from '../types';
import {
  CURRENT_STUDENT_XI_IPA,
  getCourseIdBySubjectName,
  INITIAL_CLASS_ROOMS,
  INITIAL_DIRECTORY_STUDENTS,
  INITIAL_SCHEDULES_BY_CLASS,
  INITIAL_SYSTEM_CONFIG,
  INITIAL_TEACHER_RECORDS,
  MOCK_AGENDAS_BY_ROLE,
  MOCK_ASSIGNMENTS_BY_ROLE,
  MOCK_ATTENDANCE_HISTORY,
  MOCK_COURSES,
  MOCK_EXAMS_BY_ROLE,
} from '../data/mockData';
import { extractGradeLevel, extractMajorLabel } from '../utils/directoryUtils';
import { generateDraftContentFromTitle } from '../utils/lessonContentGenerator';
import {
  evaluateAttendanceWindow,
  resolveRecordCheckOutTime,
} from '../utils/attendanceRules';
import {
  formatAgendaDateIndonesian,
  parseAgendaDateKey,
  shiftSeedAgendasToCurrentWeek,
} from '../utils/agendaUtils';

export const LMS_STORAGE_KEY = 'sman25_lms_state_v1';
const CURRENT_SCHEMA_VERSION = 21;
const ALL_SEED_COURSES = MOCK_COURSES;

export function getUserIdentityAliases(userId?: string, userNisn?: string): string[] {
  const aliases: string[] = [];
  const add = (val?: string) => {
    const clean = (val || '').trim();
    if (clean && !aliases.includes(clean)) aliases.push(clean);
  };
  add(userId);
  if (
    userId === 'user_01' ||
    userId === 'usr_siswa_01' ||
    userId === 'std_mipa1_01' ||
    userNisn === CURRENT_STUDENT_XI_IPA.nisn
  ) {
    add('user_01');
    add('usr_siswa_01');
    add('std_mipa1_01');
  }
  if (userId === 'user_02' || userId === 'tch_kim_01' || userNisn === '198504122010012014') {
    add('user_02');
    add('tch_kim_01');
  }
  if (userId === 'user_00' || userNisn === '197808172005011002') {
    add('user_00');
  }
  return aliases;
}

export function getCanonicalUserStorageKey(user: { id?: string; nisn?: string }): string {
  const cleanNisn = (user.nisn || '').trim();
  if (cleanNisn) return `nisn:${cleanNisn}`;
  const cleanId = (user.id || '').trim();
  return `id:${cleanId || 'unknown'}`;
}

export function getUserProfileKeys(user: { id?: string; nisn?: string }): string[] {
  const keys: string[] = [];
  const cleanNisn = (user.nisn || '').trim();
  const cleanId = (user.id || '').trim();
  if (cleanNisn) keys.push(`nisn:${cleanNisn}`);
  if (cleanId) keys.push(`id:${cleanId}`);
  getUserIdentityAliases(cleanId, cleanNisn).forEach((alias) => {
    const k = `id:${alias}`;
    if (!keys.includes(k)) keys.push(k);
  });
  if (cleanNisn === CURRENT_STUDENT_XI_IPA.nisn || cleanId === 'user_01' || cleanId === 'usr_siswa_01') {
    if (!keys.includes(`nisn:${CURRENT_STUDENT_XI_IPA.nisn}`)) {
      keys.push(`nisn:${CURRENT_STUDENT_XI_IPA.nisn}`);
    }
  }
  return keys;
}

export function resolvePersistedUserProfile(
  userProfiles: Record<string, PersistedUserProfile> | undefined,
  user: { id?: string; nisn?: string }
): PersistedUserProfile | undefined {
  if (!userProfiles) return undefined;
  const keys = getUserProfileKeys(user);
  for (const key of keys) {
    if (userProfiles[key]) return userProfiles[key];
  }
  return undefined;
}

export const INITIAL_MEETING_REPORTS: MeetingReport[] = [
  {
    id: 'rep_kim_1',
    subject: 'Kimia Peminatan',
    courseId: 'course_kimia',
    targetClass: 'XI MIPA 1',
    meetingNumber: 1,
    date: '2026-11-03',
    timeRange: '07.15 - 09.30 WIB',
    topicTitle: 'Konsep Asam Basa Arrhenius & Bronsted-Lowry',
    previousTopic: 'Pengantar Kesetimbangan Ion dalam Larutan',
    linkedChapterId: 'ch_k1',
    learningSummary:
      'Membahas definisi asam basa menurut Arrhenius (donor ion H+/OH-) dan Bronsted-Lowry (donor-akseptor proton beserta pasangan asam-basa konjugasi) melalui demonstrasi uji kertas lakmus dan indikator alami.',
    studentActivityNotes:
      'Sebagian besar siswa XI MIPA 1 aktif menjawab kuis identifikasi pasangan asam-basa konjugasi. 3 siswa masih perlu bimbingan membedakan spesi amfiprotik (HCO3- dan H2PO4-).',
    followUpPlan:
      'Pertemuan ke-2 akan melanjutkan perhitungan derajat ionisasi (alpha) dan pH asam kuat vs asam lemah serta latihan soal stoikiometri larutan.',
    hadirCount: 35,
    izinCount: 1,
    sakitCount: 0,
    alphaCount: 0,
    teacherName: 'Dra. Hj. Sri Wahyuni, M.Pd',
    createdAt: '2026-11-03T09:35:00.000Z',
  },
  {
    id: 'rep_kim_2',
    subject: 'Kimia Peminatan',
    courseId: 'course_kimia',
    targetClass: 'XI MIPA 1',
    meetingNumber: 2,
    date: '2026-11-05',
    timeRange: '09.50 - 11.20 WIB',
    topicTitle: 'Perhitungan pH Asam Kuat dan Asam Lemah',
    previousTopic: 'Konsep Asam Basa Arrhenius & Bronsted-Lowry',
    linkedChapterId: 'ch_k2',
    learningSummary:
      'Melatih perhitungan logaritma konsentrasi [H+] menggunakan tetapan Ka dan derajat disosiasi. Siswa mengerjakan 5 studi kasus perhitungan pH larutan penyangga awal dan campuran asam kuat-lemah.',
    studentActivityNotes:
      'Keaktifan kelompok diskusi sangat baik; Rafiandra dan Nabila mempresentasikan langkah konversi logaritma pH dengan tepat. Kendala: 4 siswa perlu penguatan sifat logaritma negatif.',
    followUpPlan:
      'Pertemuan ke-3 melaksanakan praktikum virtual Titrasi Asam Basa (NaOH 0.1M terhadap HCl 25mL) dan analisis kurva titik ekuivalen.',
    hadirCount: 34,
    izinCount: 1,
    sakitCount: 1,
    alphaCount: 0,
    teacherName: 'Dra. Hj. Sri Wahyuni, M.Pd',
    createdAt: '2026-11-05T11:25:00.000Z',
  },
  {
    id: 'rep_kim_3',
    subject: 'Kimia Peminatan',
    courseId: 'course_kimia',
    targetClass: 'XI MIPA 2',
    meetingNumber: 1,
    date: '2026-11-04',
    timeRange: '07.15 - 09.30 WIB',
    topicTitle: 'Konsep Asam Basa Arrhenius & Bronsted-Lowry',
    previousTopic: 'Pengantar Kesetimbangan Ion dalam Larutan',
    linkedChapterId: 'ch_k1',
    learningSummary:
      'Penyampaian teori dasar asam-basa, demonstrasi larutan elektrolit asam cuka dan amonia, serta diskusi penentuan asam-basa konjugasi.',
    studentActivityNotes:
      'Kelas XI MIPA 2 sangat antusias saat sesi tanya jawab konjugasi. Beberapa siswa membutuhkan penekanan ulang pada konsep teori asam-basa Lewis.',
    followUpPlan:
      'Melanjutkan ke Pertemuan 2 tentang perhitungan pH asam kuat dan asam lemah menggunakan nilai Ka.',
    hadirCount: 35,
    izinCount: 0,
    sakitCount: 1,
    alphaCount: 0,
    teacherName: 'Dra. Hj. Sri Wahyuni, M.Pd',
    createdAt: '2026-11-04T09:40:00.000Z',
  },
  {
    id: 'rep_fis_1',
    subject: 'Fisika Peminatan',
    courseId: 'course_fisika',
    targetClass: 'XI MIPA 1',
    meetingNumber: 1,
    date: '2026-11-02',
    timeRange: '07.30 - 09.00 WIB',
    topicTitle: 'Diagram Benda Bebas (Free Body Diagram)',
    previousTopic: 'Kinematika Gerak Parabola & Gerak Melingkar',
    linkedChapterId: 'ch_f1',
    learningSummary:
      'Siswa mempraktikkan penguraian vektor gaya berat (mg sin θ dan mg cos θ), gaya normal, dan gaya tegang tali pada sistem bidang miring licin maupun katrol.',
    studentActivityNotes:
      'Mayoritas siswa sudah terampil menggambar vektor gaya. Sebagian kecil masih tertukar antara komponen sinus dan kosinus sudut kemiringan.',
    followUpPlan:
      'Melanjutkan ke Hukum II Newton pada Bidang Miring Kasar dan koefisien gesek kinetis.',
    hadirCount: 36,
    izinCount: 0,
    sakitCount: 0,
    alphaCount: 0,
    teacherName: 'Ir. Ahmad Zulkarnain, S.Pd',
    createdAt: '2026-11-02T09:10:00.000Z',
  },
  {
    id: 'rep_bindo_1',
    subject: 'Bahasa Indonesia',
    courseId: 'course_bindo',
    targetClass: 'XI MIPA 1 & XI MIPA 2',
    meetingNumber: 1,
    date: '2026-11-02',
    timeRange: '09.00 - 10.30 WIB',
    topicTitle: 'Struktur Teks Argumentasi: Tesis dan Evidensi Faktual',
    previousTopic: 'Analisis Teks Prosedur Kompleks',
    linkedChapterId: 'ch_b1',
    learningSummary:
      'Membahas struktur teks argumentasi ilmiah, teknik merumuskan tesis yang tajam, serta memvalidasi argumen dengan data statistik kredibel (BPS/Kemenkes).',
    studentActivityNotes:
      'Siswa aktif menyusun kerangka esai bertema ketahanan pangan dan eco-school. Perlu pendampingan dalam menghindari kesalahan kohesi antarparagraf.',
    followUpPlan:
      'Pertemuan berikutnya masuk ke Kaidah Kalimat Efektif & Konjungsi Kausalitas serta review draf esai siswa.',
    hadirCount: 70,
    izinCount: 1,
    sakitCount: 1,
    alphaCount: 0,
    teacherName: 'Ibu Dra. Sri Wahyuni, M.Pd',
    createdAt: '2026-11-02T10:35:00.000Z',
  },
];

export interface ChapterChainContext {
  course: SubjectCourse;
  currentChapter: CourseChapter;
  prevChapter?: CourseChapter;
  nextChapter?: CourseChapter;
  index: number;
  total: number;
}

export function getChapterChainContext(
  courses: SubjectCourse[],
  subjectOrCourseId: string,
  preferredChapterIdOrMeeting?: string | number,
  topicHint?: string
): ChapterChainContext | null {
  if (!courses || courses.length === 0 || !subjectOrCourseId) return null;

  const directCourse = courses.find((c) => c.id === subjectOrCourseId);
  const mappedId = getCourseIdBySubjectName(subjectOrCourseId);
  const course =
    directCourse ||
    courses.find((c) => getSubjectMatches(c.name, subjectOrCourseId)) ||
    courses.find((c) => c.id === mappedId);

  if (!course || !course.chapters || course.chapters.length === 0) return null;

  const chapters = [...course.chapters].sort(
    (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
  );

  let idx = -1;
  if (typeof preferredChapterIdOrMeeting === 'string' && preferredChapterIdOrMeeting) {
    idx = chapters.findIndex((c) => c.id === preferredChapterIdOrMeeting);
  } else if (typeof preferredChapterIdOrMeeting === 'number' && !Number.isNaN(preferredChapterIdOrMeeting)) {
    idx = chapters.findIndex((c) => c.meetingNumber === preferredChapterIdOrMeeting);
    if (idx === -1 && preferredChapterIdOrMeeting >= 1) {
      idx = Math.min(preferredChapterIdOrMeeting - 1, chapters.length - 1);
    }
  }

  if (idx === -1 && topicHint) {
    const hint = topicHint.toLowerCase().trim();
    idx = chapters.findIndex(
      (c) =>
        c.title.toLowerCase().includes(hint) ||
        hint.includes(c.title.toLowerCase())
    );
  }

  if (idx === -1) {
    const nextUncompleted = chapters.findIndex((c) => !c.completed);
    idx = nextUncompleted !== -1 ? nextUncompleted : chapters.length - 1;
  }

  const safeIdx = Math.max(0, Math.min(idx, chapters.length - 1));
  const currentChapter = chapters[safeIdx];
  const prevChapter = safeIdx > 0 ? chapters[safeIdx - 1] : undefined;
  const nextChapter = safeIdx < chapters.length - 1 ? chapters[safeIdx + 1] : undefined;

  return {
    course,
    currentChapter,
    prevChapter,
    nextChapter,
    index: safeIdx,
    total: chapters.length,
  };
}

export function enrichCoursesSequentially(courses: SubjectCourse[]): SubjectCourse[] {
  return courses.map((course) => {
    const sortedChapters = [...(course.chapters || [])].sort(
      (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
    );

    const chapters: CourseChapter[] = sortedChapters.map((ch, idx, arr) => {
      const prev = idx > 0 ? arr[idx - 1] : undefined;
      const next = idx < arr.length - 1 ? arr[idx + 1] : undefined;
      const { videoUrl: _omitVideo, ...restCh } = ch as CourseChapter & { videoUrl?: string };
      return {
        ...restCh,
        type: (restCh.type as string) === 'video' ? 'modul_pdf' : restCh.type,
        meetingNumber: idx + 1,
        previousChapterId: prev?.id,
        previousChapterTitle: prev?.title,
        nextChapterId: next?.id,
        nextChapterTitle: next?.title,
        isVisibleToStudents: ch.isVisibleToStudents !== undefined ? ch.isVisibleToStudents : true,
        targetClass:
          ch.targetClass && ch.targetClass !== 'XI MIPA 1 & XI MIPA 2'
            ? ch.targetClass
            : course.category === 'SMA IPS'
            ? 'X, XI & XII IPS'
            : course.category === 'SMA MIPA'
            ? 'X, XI & XII MIPA'
            : 'Semua Kelas',
        uploadDate: ch.uploadDate || `0${Math.min(9, idx + 2)} Nov 2026`,
      };
    });

    const completedCount = chapters.filter((c) => c.completed).length;
    return {
      ...course,
      chapters,
      totalModules: chapters.length,
      completedModules: completedCount,
    };
  });
}

function hydrateMissingChapterFields(
  courseName: string,
  chapters: CourseChapter[]
): CourseChapter[] {
  return chapters.map((ch, idx) => {
    const needsHydration =
      !ch.contentBody ||
      ch.contentBody.trim().length < 20 ||
      !ch.learningObjectives ||
      ch.learningObjectives.length === 0 ||
      !ch.workedExample ||
      !ch.shortExercise ||
      !ch.teacherVoiceScript ||
      !ch.detailedSections?.length ||
      !ch.workedExamples?.length ||
      !ch.practiceQuestions?.length;

    if (!needsHydration) return ch;

    const prevTitle = idx > 0 ? chapters[idx - 1]?.title : ch.previousChapterTitle;
    const draft = generateDraftContentFromTitle({
      courseName,
      title: ch.title,
      subTopic: ch.subTopic,
      meetingNumber: ch.meetingNumber || idx + 1,
      previousChapterTitle: prevTitle,
    });

    return {
      ...ch,
      subTopic: ch.subTopic?.trim() || draft.subTopic,
      learningObjectives:
        ch.learningObjectives && ch.learningObjectives.length > 0
          ? ch.learningObjectives
          : draft.learningObjectives,
      introBridge: ch.introBridge?.trim() || draft.introBridge,
      detailedSections:
        ch.detailedSections && ch.detailedSections.length > 0
          ? ch.detailedSections
          : draft.detailedSections,
      formulaSummary: ch.formulaSummary?.trim() || draft.formulaOrConcept,
      importantNote: ch.importantNote?.trim() || draft.importantNote,
      contentBody:
        ch.contentBody && ch.contentBody.trim().length >= 20
          ? ch.contentBody
          : draft.contentBody,
      keyPoints:
        ch.keyPoints && ch.keyPoints.length > 0 ? ch.keyPoints : draft.keyPoints,
      workedExample: ch.workedExample || draft.workedExample,
      workedExamples:
        ch.workedExamples && ch.workedExamples.length > 0
          ? ch.workedExamples
          : draft.workedExamples,
      shortExercise: ch.shortExercise || draft.shortExercise,
      practiceQuestions:
        ch.practiceQuestions && ch.practiceQuestions.length > 0
          ? ch.practiceQuestions
          : draft.practiceQuestions,
      teacherVoiceScript:
        ch.teacherVoiceScript && ch.teacherVoiceScript.trim().length >= 20
          ? ch.teacherVoiceScript
          : draft.teacherVoiceScript,
    };
  });
}

export function mergeSeededCoursesIntoSaved(
  savedCourses: SubjectCourse[],
  seededCourses: SubjectCourse[] = MOCK_COURSES,
  savedVersion = 1,
  deletedCourseIds: string[] = [],
  deletedChapterIds: string[] = []
): SubjectCourse[] {
  const shouldUpgradeSeedContent = savedVersion < 17;
  const deletedCourseSet = new Set(deletedCourseIds);
  const deletedChapterSet = new Set(deletedChapterIds);

  const merged = savedCourses
    .filter((saved) => !deletedCourseSet.has(saved.id))
    .map((saved) => {
      const seed = seededCourses.find((s) => s.id === saved.id);
      if (!seed) {
        return {
          ...saved,
          chapters: hydrateMissingChapterFields(
            saved.name,
            (saved.chapters || []).filter((c) => !deletedChapterSet.has(c.id))
          ),
        };
      }

      const existingChapters = (saved.chapters || []).filter(
        (c) => !deletedChapterSet.has(c.id)
      );
      const existingIds = new Set(existingChapters.map((c) => c.id));
      const seedChaptersActive = (seed.chapters || []).filter(
        (c) => !deletedChapterSet.has(c.id)
      );
      const seedIds = new Set(seedChaptersActive.map((c) => c.id));

      const combinedChapters = shouldUpgradeSeedContent
        ? [
            ...seedChaptersActive.map((sc) => {
              const old = existingChapters.find((oc) => oc.id === sc.id);
              return old ? { ...sc, completed: old.completed } : sc;
            }),
            ...existingChapters.filter((oc) => !seedIds.has(oc.id)),
          ]
        : [
            ...existingChapters,
            ...seedChaptersActive.filter((c) => !existingIds.has(c.id)),
          ];

      return {
        ...saved,
        description: shouldUpgradeSeedContent ? seed.description : saved.description,
        topic: shouldUpgradeSeedContent ? seed.topic : saved.topic,
        chapters: hydrateMissingChapterFields(seed.name, combinedChapters),
      };
    });

  const existingCourseIds = new Set(merged.map((c) => c.id));
  const missingCourses = seededCourses
    .filter((s) => !existingCourseIds.has(s.id) && !deletedCourseSet.has(s.id))
    .map((s) => ({
      ...s,
      chapters: (s.chapters || []).filter((ch) => !deletedChapterSet.has(ch.id)),
    }));
  return enrichCoursesSequentially([...merged, ...missingCourses]);
}

export function reconcileSeededState(saved: PersistedLMSState): PersistedLMSState {
  const initial = buildInitialLMSState();
  const savedVersion = saved.version || 1;
  const shouldUpgradeDirectory = savedVersion < 18;
  const shouldUpgradeLegacyCurriculum = savedVersion < 17;
  const deletedCourseIds = saved.deletedCourseIds || [];
  const deletedChapterIds = saved.deletedChapterIds || [];
  const deletedStudentIds = saved.deletedStudentIds || [];
  const deletedTeacherIds = saved.deletedTeacherIds || [];
  const deletedClassRoomIds = saved.deletedClassRoomIds || [];
  const deletedAgendaIds = saved.deletedAgendaIds || [];
  const deletedAssignmentIds = saved.deletedAssignmentIds || [];
  const deletedExamIds = saved.deletedExamIds || [];

  const deletedStudentSet = new Set(deletedStudentIds);
  const deletedTeacherSet = new Set(deletedTeacherIds);
  const deletedClassRoomSet = new Set(deletedClassRoomIds);
  const deletedAgendaSet = new Set(deletedAgendaIds);
  const deletedAssignmentSet = new Set(deletedAssignmentIds);
  const deletedExamSet = new Set(deletedExamIds);
  const deletedExamAgendaSet = new Set(saved.deletedExamAgendaIds || []);

  const isLegacyNonMipaIpsClass = (name?: string) => {
    const n = (name || '').toLowerCase();
    return n.includes('merdeka') || n.includes('sains & teknologi') || n.includes('bahasa');
  };
  const mergedCourses = mergeSeededCoursesIntoSaved(
    saved.courses || initial.courses,
    ALL_SEED_COURSES,
    savedVersion,
    deletedCourseIds,
    deletedChapterIds
  );

  const enrichExamList = (list: ExamItem[], roleKey: string): ExamItem[] => {
    const seedList = initial.examsByRole[roleKey] || [];
    return (list || [])
      .filter((ex) => !deletedExamSet.has(ex.id))
      .map((ex) => {
        const seed = seedList.find((s) => s.id === ex.id);
        const courseId = ex.courseId || seed?.courseId || getCourseIdBySubjectName(ex.subject);
        const linkedChapterId = ex.linkedChapterId || seed?.linkedChapterId;
        const linkedMeetingNumber = ex.linkedMeetingNumber ?? seed?.linkedMeetingNumber;
        const linkedTopic = ex.linkedTopic || seed?.linkedTopic;
        const chain = getChapterChainContext(
          mergedCourses,
          courseId,
          linkedChapterId || linkedMeetingNumber,
          linkedTopic
        );
        return {
          ...ex,
          courseId,
          linkedChapterId: linkedChapterId || chain?.currentChapter.id,
          linkedMeetingNumber: linkedMeetingNumber ?? chain?.currentChapter.meetingNumber,
          linkedTopic: linkedTopic || chain?.currentChapter.title,
          previousTopic: chain?.prevChapter?.title,
          nextTopic: chain?.nextChapter?.title,
        };
      });
  };

  const enrichAssignmentList = (list: AssignmentItem[], roleKey: string): AssignmentItem[] => {
    const seedList = initial.assignmentsByRole[roleKey] || [];
    return (list || [])
      .filter((asg) => !deletedAssignmentSet.has(asg.id))
      .map((asg) => {
        const seed = seedList.find((s) => s.id === asg.id);
        const courseId = asg.courseId || seed?.courseId || getCourseIdBySubjectName(asg.subject);
        const linkedChapterId = asg.linkedChapterId || seed?.linkedChapterId;
        const meetingNumber = asg.meetingNumber ?? seed?.meetingNumber;
        const linkedTopic = asg.linkedTopic || seed?.linkedTopic;
        const chain = getChapterChainContext(
          mergedCourses,
          courseId,
          linkedChapterId || meetingNumber,
          linkedTopic
        );
        return {
          ...asg,
          courseId,
          linkedChapterId: linkedChapterId || chain?.currentChapter.id,
          meetingNumber: meetingNumber ?? chain?.currentChapter.meetingNumber,
          linkedTopic: linkedTopic || chain?.currentChapter.title,
          previousTopic: chain?.prevChapter?.title,
          nextTopic: chain?.nextChapter?.title,
        };
      });
  };

  const activeRoles = ['guru', 'siswa_mipa'] as const;
  const examsByRole: Record<string, ExamItem[]> = {};
  activeRoles.forEach((roleKey) => {
    examsByRole[roleKey] = enrichExamList(
      saved.examsByRole?.[roleKey] || initial.examsByRole[roleKey] || [],
      roleKey
    );
  });

  const assignmentsByRole: Record<string, AssignmentItem[]> = {};
  activeRoles.forEach((roleKey) => {
    assignmentsByRole[roleKey] = enrichAssignmentList(
      saved.assignmentsByRole?.[roleKey] || initial.assignmentsByRole[roleKey] || [],
      roleKey
    );
  });

  const agendasByRole: Record<string, AgendaItem[]> = {};
  const shouldUpgradeAgendas = (saved.version || 1) < 14 || !saved.agendasByRole;
  const filterAgendaDeletes = (items: AgendaItem[]) =>
    items.filter(
      (ag) =>
        !deletedAgendaSet.has(ag.id) &&
        !(ag.sourceExamId && (deletedExamSet.has(ag.sourceExamId) || deletedExamAgendaSet.has(ag.sourceExamId)))
    );
  activeRoles.forEach((roleKey) => {
    const seedItems = initial.agendasByRole?.[roleKey] || [];
    const savedItems = saved.agendasByRole?.[roleKey] || [];
    if (shouldUpgradeAgendas) {
      const customSaved = savedItems.filter((item) => item.isCustom);
      agendasByRole[roleKey] = normalizeAndSortAgendas(
        filterAgendaDeletes([...seedItems, ...customSaved])
      );
    } else {
      agendasByRole[roleKey] = normalizeAndSortAgendas(filterAgendaDeletes(savedItems));
    }
  });

  const seedStudentMap = new Map(
    initial.studentRecords.map((seed) => [seed.id, seed] as const)
  );
  const hasSavedStudentsArray = Array.isArray(saved.studentRecords);
  const rawSavedStudents = hasSavedStudentsArray ? saved.studentRecords : initial.studentRecords;
  const baseSavedStudents = (
    shouldUpgradeDirectory
      ? rawSavedStudents.filter(
          (s) =>
            !s.id.startsWith('std_x_m1_') &&
            !s.id.startsWith('std_x_m2_') &&
            !s.id.startsWith('std_x_st_') &&
            !s.id.startsWith('std_xi_bhs_') &&
            !s.id.startsWith('std_xii_bhs_') &&
            !isLegacyNonMipaIpsClass(s.className)
        )
      : rawSavedStudents
  )
    .filter((s) => !deletedStudentSet.has(s.id))
    .map((s) => {
      const seed = seedStudentMap.get(s.id);
      return {
        ...s,
        gender: s.gender || seed?.gender,
        status: s.status || seed?.status || ('Aktif' as const),
        gradeLevel: s.gradeLevel || extractGradeLevel(s.className),
        major: extractMajorLabel(s.className, s.major),
      };
    });
  const existingStudentNisns = new Set(baseSavedStudents.map((s) => s.nisn.trim()));
  const existingStudentIds = new Set(baseSavedStudents.map((s) => s.id));
  const missingInitialStudents = shouldUpgradeDirectory
    ? initial.studentRecords.filter(
        (s) =>
          !deletedStudentSet.has(s.id) &&
          !existingStudentNisns.has(s.nisn.trim()) &&
          !existingStudentIds.has(s.id)
      )
    : [];
  const studentRecords = hasSavedStudentsArray
    ? [...baseSavedStudents, ...missingInitialStudents]
    : initial.studentRecords.filter((s) => !deletedStudentSet.has(s.id));

  const hasSavedTeachersArray = Array.isArray(saved.teacherRecords);
  const rawBaseTeachers = hasSavedTeachersArray
    ? saved.teacherRecords!
    : (initial.teacherRecords ?? []);

  const seedTeacherMap = new Map(
    (initial.teacherRecords ?? []).map((seed) => [seed.id, seed] as const)
  );
  const baseTeacherRecords = (
    shouldUpgradeLegacyCurriculum
      ? rawBaseTeachers.map((t) => {
          const seed = seedTeacherMap.get(t.id);
          const cleanedSavedClasses = t.assignedClasses.filter(
            (cls) => !isLegacyNonMipaIpsClass(cls)
          );
          const cleanedHomeroom =
            t.homeroomClass && !isLegacyNonMipaIpsClass(t.homeroomClass)
              ? t.homeroomClass
              : undefined;
          if (!seed) {
            return {
              ...t,
              assignedClasses: cleanedSavedClasses,
              homeroomClass: cleanedHomeroom,
              isHomeroomTeacher: Boolean(cleanedHomeroom && t.isHomeroomTeacher),
            };
          }
          const hasLegacyLanguageSubject = t.subjects.some((subj) => {
            const low = subj.toLowerCase();
            return (
              low.includes('sastra indonesia') ||
              low.includes('bahasa jepang') ||
              low.includes('lintas minat bahasa')
            );
          });
          const mergedSubjects = hasLegacyLanguageSubject ? [...seed.subjects] : [...t.subjects];
          seed.subjects.forEach((subj) => {
            if (!mergedSubjects.some((s) => s.toLowerCase() === subj.toLowerCase())) {
              mergedSubjects.push(subj);
            }
          });
          const mergedClasses = [...cleanedSavedClasses];
          seed.assignedClasses.forEach((cls) => {
            if (!mergedClasses.some((c) => c.toLowerCase() === cls.toLowerCase())) {
              mergedClasses.push(cls);
            }
          });
          return {
            ...t,
            phone: t.phone || seed.phone,
            subjects: mergedSubjects,
            assignedClasses: mergedClasses,
            isHomeroomTeacher: Boolean(seed.isHomeroomTeacher || cleanedHomeroom),
            homeroomClass: cleanedHomeroom || seed.homeroomClass,
          };
        })
      : rawBaseTeachers
  ).filter((t) => !deletedTeacherSet.has(t.id));

  const existingTeacherIds = new Set(baseTeacherRecords.map((t) => t.id));
  const existingTeacherNips = new Set(baseTeacherRecords.map((t) => t.nip.trim()));
  const missingInitialTeachers = shouldUpgradeLegacyCurriculum
    ? (initial.teacherRecords ?? []).filter(
        (t) =>
          !deletedTeacherSet.has(t.id) &&
          !existingTeacherIds.has(t.id) &&
          !existingTeacherNips.has(t.nip.trim())
      )
    : [];
  const teacherRecords = [...baseTeacherRecords, ...missingInitialTeachers];

  const legacyRoomIds = new Set([
    'rombel_x_merdeka_1',
    'rombel_x_merdeka_2',
    'rombel_x_sains_1',
    'rombel_xi_bahasa_1',
    'rombel_xii_bahasa_1',
  ]);
  const hasSavedRoomsArray = Array.isArray(saved.classRooms);
  const rawBaseRooms = hasSavedRoomsArray ? saved.classRooms! : initial.classRooms || [];
  const baseRooms = (
    shouldUpgradeLegacyCurriculum
      ? rawBaseRooms.filter((r) => !legacyRoomIds.has(r.id) && !isLegacyNonMipaIpsClass(r.name))
      : rawBaseRooms
  )
    .filter((r) => !deletedClassRoomSet.has(r.id))
    .map((r) => ({
      ...r,
      major: extractMajorLabel(r.name, r.major),
      isActiveKbm: shouldUpgradeLegacyCurriculum
        ? true
        : typeof r.isActiveKbm === 'boolean'
        ? r.isActiveKbm
        : true,
    }));
  const existingRoomIds = new Set(baseRooms.map((r) => r.id));
  const existingRoomNames = new Set(baseRooms.map((r) => r.name.toLowerCase()));
  const missingInitialRooms = shouldUpgradeLegacyCurriculum
    ? (initial.classRooms || []).filter(
        (r) =>
          !deletedClassRoomSet.has(r.id) &&
          !existingRoomIds.has(r.id) &&
          !existingRoomNames.has(r.name.toLowerCase())
      )
    : [];
  const classRooms = [...baseRooms, ...missingInitialRooms];

  const schedulesByClass: Record<string, ScheduleItem[]> = {};
  const mergedScheduleSource = {
    ...(initial.schedulesByClass || {}),
    ...(saved.schedulesByClass || {}),
  };
  Object.keys(mergedScheduleSource).forEach((cls) => {
    if (shouldUpgradeLegacyCurriculum && isLegacyNonMipaIpsClass(cls)) return;
    const currentSlots = mergedScheduleSource[cls] || [];
    const initialSlots = initial.schedulesByClass?.[cls];
    if (shouldUpgradeLegacyCurriculum && initialSlots && initialSlots.length > 0) {
      const customSlots = currentSlots.filter(
        (s) =>
          s.id.startsWith('sch_custom_') ||
          s.id.startsWith('sch_admin_') ||
          s.id.startsWith('sch_adm_')
      );
      schedulesByClass[cls] = [...initialSlots, ...customSlots];
    } else {
      schedulesByClass[cls] = currentSlots;
    }
  });

  const systemConfig = {
    ...(initial.systemConfig || INITIAL_SYSTEM_CONFIG),
    ...(saved.systemConfig || {}),
  };

  const evalWin = evaluateAttendanceWindow(systemConfig);
  const rawAttendanceLogs = saved.attendanceLogs || initial.attendanceLogs || {};
  const normalizedAttendanceLogs: Record<string, AttendanceRecord[]> = {};
  Object.keys(rawAttendanceLogs).forEach((uid) => {
    const logs = rawAttendanceLogs[uid] || [];
    normalizedAttendanceLogs[uid] = logs.map((rec) => {
      const isDifferentDay = rec.dateKey && rec.dateKey !== evalWin.nowWIB.dateKey;
      const cleanDate = isDifferentDay ? rec.date.replace(/\s*\(Hari Ini\)/gi, '') : rec.date;
      const normalizedRec: AttendanceRecord = {
        ...rec,
        date: cleanDate,
      };
      return {
        ...normalizedRec,
        checkOutTime: resolveRecordCheckOutTime(normalizedRec, systemConfig),
      };
    });
  });

  if (!normalizedAttendanceLogs['user_01']) {
    normalizedAttendanceLogs['user_01'] = normalizedAttendanceLogs['usr_siswa_01']
      ? [...normalizedAttendanceLogs['usr_siswa_01']]
      : MOCK_ATTENDANCE_HISTORY.map((rec) => ({
          ...rec,
          checkOutTime: resolveRecordCheckOutTime(rec, systemConfig),
        }));
  }

  const rawTodayAttendance = saved.todayAttendanceByUser || {};
  const normalizedTodayAttendance: Record<string, UserCheckInStatus> = {};
  Object.keys(rawTodayAttendance).forEach((uid) => {
    const entry = rawTodayAttendance[uid];
    if (!entry || !entry.checkedIn) return;
    if (entry.dateKey && entry.dateKey !== evalWin.nowWIB.dateKey) {
      return;
    }
    normalizedTodayAttendance[uid] = {
      ...entry,
      dateKey: entry.dateKey || evalWin.nowWIB.dateKey,
      dateStr: entry.dateStr || evalWin.nowWIB.formattedDate,
      checkOutTime:
        entry.status === 'Hadir'
          ? evalWin.isPastCheckout
            ? `${evalWin.checkoutTimeLabel} WIB`
            : 'Menunggu Jam Pulang'
          : '-',
    };
  });

  const studentNisnById = new Map<string, string>();
  studentRecords.forEach((sr) => {
    studentNisnById.set(sr.id, sr.nisn);
  });
  studentNisnById.set('user_01', CURRENT_STUDENT_XI_IPA.nisn);
  studentNisnById.set('usr_siswa_01', CURRENT_STUDENT_XI_IPA.nisn);

  const normalizedAssignmentSubmissions: AssignmentSubmissionRecord[] = [
    ...(saved.assignmentSubmissions || []),
  ].map((sub) => ({
    ...sub,
    studentNisn: sub.studentNisn || studentNisnById.get(sub.studentId),
  }));

  if (savedVersion < 20) {
    const rawStudentAssignments = saved.assignmentsByRole?.['siswa_mipa'] || [];
    rawStudentAssignments.forEach((asg) => {
      if (asg.status === 'Belum Dikumpulkan') return;
      const alreadyHasDefaultSub = normalizedAssignmentSubmissions.some(
        (sub) =>
          sub.assignmentId === asg.id &&
          (sub.studentId === CURRENT_STUDENT_XI_IPA.id ||
            sub.studentNisn === CURRENT_STUDENT_XI_IPA.nisn)
      );
      if (!alreadyHasDefaultSub) {
        normalizedAssignmentSubmissions.push({
          id: `asgsub_${asg.id}_${CURRENT_STUDENT_XI_IPA.id}`,
          assignmentId: asg.id,
          assignmentTitle: asg.title,
          subject: asg.subject,
          studentId: CURRENT_STUDENT_XI_IPA.id,
          studentNisn: CURRENT_STUDENT_XI_IPA.nisn,
          studentName: CURRENT_STUDENT_XI_IPA.name,
          className: 'XI MIPA 1',
          status: asg.status === 'Dinilai' ? 'Dinilai' : 'Diserahkan',
          submittedFileName: asg.submittedFileName,
          fileSize: asg.fileSize,
          submittedText: asg.submittedText,
          submittedLink: asg.submittedLink,
          submissionDate: asg.submissionDate || 'Hari ini, 08.40 WIB',
          score: asg.score,
          teacherFeedback: asg.teacherFeedback,
        });
      }
    });

    if (assignmentsByRole['siswa_mipa']) {
      assignmentsByRole['siswa_mipa'] = assignmentsByRole['siswa_mipa'].map((asg) => ({
        ...asg,
        status: 'Belum Dikumpulkan',
        score: undefined,
        teacherFeedback: undefined,
        submissionDate: undefined,
        submittedFileName: undefined,
        submittedText: undefined,
        submittedLink: undefined,
        fileSize: undefined,
      }));
    }
  }

  const normalizedCbtSubmissions: CBTSubmission[] = (saved.cbtSubmissions || []).map((sub) => ({
    ...sub,
    studentNisn: sub.studentNisn || studentNisnById.get(sub.studentId),
  }));

  return {
    ...initial,
    ...saved,
    version: CURRENT_SCHEMA_VERSION,
    courses: mergedCourses,
    examsByRole,
    assignmentsByRole,
    agendasByRole,
    studentRecords,
    teacherRecords,
    classRooms,
    schedulesByClass,
    systemConfig,
    userProfiles: saved.userProfiles || {},
    uiPreferences: saved.uiPreferences || {},
    counselingByUser: saved.counselingByUser || {},
    assignmentSubmissions: normalizedAssignmentSubmissions,
    cbtSubmissions: normalizedCbtSubmissions,
    readingProgress: saved.readingProgress || initial.readingProgress || {},
    deletedExamAgendaIds: saved.deletedExamAgendaIds || [],
    deletedCourseIds,
    deletedChapterIds,
    deletedStudentIds,
    deletedTeacherIds,
    deletedClassRoomIds,
    deletedAgendaIds,
    deletedAssignmentIds,
    deletedExamIds,
    attendanceLogs: normalizedAttendanceLogs,
    todayAttendanceByUser: normalizedTodayAttendance,
  };
}

export function buildInitialLMSState(): PersistedLMSState {
  const hydratedCourses = ALL_SEED_COURSES.map((course) => ({
    ...course,
    chapters: hydrateMissingChapterFields(course.name, course.chapters || []),
  }));
  const enrichedCourses = enrichCoursesSequentially(hydratedCourses);

  // Build initial student progress map for default student from enriched courses
  const defaultStudentProgress: Record<string, boolean> = {};
  enrichedCourses.forEach((course) => {
    course.chapters.forEach((ch) => {
      if (ch.completed) {
        defaultStudentProgress[ch.id] = true;
      }
    });
  });

  const activeRoleKeys = ['guru', 'siswa_mipa'] as const;

  // Normalize examsByRole with explicit isScoreReleased defaults + chain context
  const examsByRole: Record<string, ExamItem[]> = {};
  activeRoleKeys.forEach((roleKey) => {
    examsByRole[roleKey] = (MOCK_EXAMS_BY_ROLE[roleKey] || []).map((exam) => {
      const courseId = exam.courseId || getCourseIdBySubjectName(exam.subject);
      const chain = getChapterChainContext(
        enrichedCourses,
        courseId,
        exam.linkedChapterId || exam.linkedMeetingNumber,
        exam.linkedTopic
      );
      return {
        ...exam,
        courseId,
        linkedChapterId: exam.linkedChapterId || chain?.currentChapter.id,
        linkedMeetingNumber: exam.linkedMeetingNumber ?? chain?.currentChapter.meetingNumber,
        linkedTopic: exam.linkedTopic || chain?.currentChapter.title,
        previousTopic: chain?.prevChapter?.title,
        nextTopic: chain?.nextChapter?.title,
        isScoreReleased: exam.isScoreReleased ?? exam.status === 'Selesai',
        averageScore: exam.averageScore ?? (exam.status === 'Selesai' ? 88.4 : undefined),
      };
    });
  });

  // Normalize assignmentsByRole with targetClass + chain context (keep student template clean & seed Rafiandra's initial submissions per-student)
  const initialStudentSubmissions: AssignmentSubmissionRecord[] = [];
  const assignmentsByRole: Record<string, AssignmentItem[]> = {};
  activeRoleKeys.forEach((roleKey) => {
    assignmentsByRole[roleKey] = (MOCK_ASSIGNMENTS_BY_ROLE[roleKey] || []).map((asg, idx) => {
      const courseId = asg.courseId || getCourseIdBySubjectName(asg.subject);
      const chain = getChapterChainContext(
        enrichedCourses,
        courseId,
        asg.linkedChapterId || asg.meetingNumber || idx + 1,
        asg.linkedTopic
      );
      if (roleKey === 'siswa_mipa' && asg.status !== 'Belum Dikumpulkan') {
        initialStudentSubmissions.push({
          id: `asgsub_${asg.id}_${CURRENT_STUDENT_XI_IPA.id}`,
          assignmentId: asg.id,
          assignmentTitle: asg.title,
          subject: asg.subject,
          studentId: CURRENT_STUDENT_XI_IPA.id,
          studentNisn: CURRENT_STUDENT_XI_IPA.nisn,
          studentName: CURRENT_STUDENT_XI_IPA.name,
          className: 'XI MIPA 1',
          status: asg.status === 'Dinilai' ? 'Dinilai' : 'Diserahkan',
          submittedFileName: asg.submittedFileName,
          fileSize: asg.fileSize,
          submittedText: asg.submittedText,
          submittedLink: asg.submittedLink,
          submissionDate: asg.submissionDate || 'Hari ini, 08.40 WIB',
          score: asg.score,
          teacherFeedback: asg.teacherFeedback,
        });
      }
      const cleanForStudent = roleKey === 'siswa_mipa';
      return {
        ...asg,
        courseId,
        linkedChapterId: asg.linkedChapterId || chain?.currentChapter.id,
        targetClass: asg.targetClass || 'XI MIPA 1 & XI MIPA 2',
        meetingNumber: asg.meetingNumber ?? chain?.currentChapter.meetingNumber ?? idx + 1,
        linkedTopic: asg.linkedTopic || chain?.currentChapter.title,
        previousTopic: chain?.prevChapter?.title,
        nextTopic: chain?.nextChapter?.title,
        ...(cleanForStudent
          ? {
              status: 'Belum Dikumpulkan' as const,
              score: undefined,
              teacherFeedback: undefined,
              submissionDate: undefined,
              submittedFileName: undefined,
              submittedText: undefined,
              submittedLink: undefined,
              fileSize: undefined,
            }
          : {}),
      };
    });
  });

  const agendasByRole: Record<string, AgendaItem[]> = {};
  activeRoleKeys.forEach((roleKey) => {
    const shifted = shiftSeedAgendasToCurrentWeek(MOCK_AGENDAS_BY_ROLE[roleKey] || []);
    agendasByRole[roleKey] = normalizeAndSortAgendas(shifted);
  });

  return {
    version: CURRENT_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    courses: enrichedCourses,
    examsByRole,
    assignmentsByRole,
    agendasByRole,
    deletedExamAgendaIds: [],
    deletedCourseIds: [],
    deletedChapterIds: [],
    deletedStudentIds: [],
    deletedTeacherIds: [],
    deletedClassRoomIds: [],
    deletedAgendaIds: [],
    deletedAssignmentIds: [],
    deletedExamIds: [],
    meetingReports: INITIAL_MEETING_REPORTS,
    studentRecords: INITIAL_DIRECTORY_STUDENTS,
    teacherRecords: INITIAL_TEACHER_RECORDS,
    classRooms: INITIAL_CLASS_ROOMS,
    schedulesByClass: INITIAL_SCHEDULES_BY_CLASS,
    systemConfig: INITIAL_SYSTEM_CONFIG,
    userProfiles: {},
    uiPreferences: {},
    counselingByUser: {},
    studentProgress: {
      user_01: { ...defaultStudentProgress },
      usr_siswa_01: { ...defaultStudentProgress },
    },
    readingProgress: {
      user_01: Object.fromEntries(
        Object.keys(defaultStudentProgress).map((chId) => [
          chId,
          { status: 'selesai' as const, lastReadAt: new Date().toISOString() },
        ])
      ),
      usr_siswa_01: Object.fromEntries(
        Object.keys(defaultStudentProgress).map((chId) => [
          chId,
          { status: 'selesai' as const, lastReadAt: new Date().toISOString() },
        ])
      ),
    },
    cbtSubmissions: [],
    assignmentSubmissions: initialStudentSubmissions,
    attendanceLogs: {
      user_01: [...MOCK_ATTENDANCE_HISTORY],
      usr_siswa_01: [...MOCK_ATTENDANCE_HISTORY],
    },
    todayAttendanceByUser: {},
  };
}

export function loadLMSStateFromLocal(): PersistedLMSState | null {
  try {
    const raw = localStorage.getItem(LMS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedLMSState;
    if (!parsed || !Array.isArray(parsed.courses)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveLMSStateToLocal(state: PersistedLMSState): void {
  try {
    localStorage.setItem(LMS_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('[LMS Persistence] Gagal menyimpan ke localStorage:', err);
  }
}

export async function fetchLMSStateFromServer(): Promise<{
  initialized: boolean;
  state: PersistedLMSState | null;
}> {
  try {
    const res = await fetch('/api/lms/state', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return { initialized: false, state: null };
    const data = await res.json();
    if (data && data.success && data.initialized && data.state) {
      return { initialized: true, state: data.state as PersistedLMSState };
    }
    return { initialized: false, state: null };
  } catch {
    return { initialized: false, state: null };
  }
}

export async function pushLMSStatePatchToServer(
  patch: Partial<PersistedLMSState>,
  clientId?: string
): Promise<boolean> {
  try {
    const res = await fetch('/api/lms/state', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(clientId ? { 'X-LMS-Client-Id': clientId } : {}),
      },
      body: JSON.stringify(patch),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.success);
  } catch {
    return false;
  }
}

/**
 * Class / Rombel matching helper so teacher-created materials, CBTs, and assignments
 * automatically appear ONLY for matching classes (e.g., XI MIPA 1, XI MIPA 2, or both).
 */
export function matchesTargetClass(
  targetClass: string | undefined,
  user: UserProfile
): boolean {
  if (user.role === 'guru' || user.role === 'admin') return true;
  if (!targetClass) return true;

  const tc = targetClass.toLowerCase().trim();
  if (tc === 'semua' || tc === 'semua kelas' || tc === 'all') {
    return true;
  }

  const normTc = tc
    .replace(/\b10\b/g, 'x')
    .replace(/\b11\b/g, 'xi')
    .replace(/\b12\b/g, 'xii');

  const normUserCls = (user.className || '')
    .toLowerCase()
    .replace(/\b10\b/g, 'x')
    .replace(/\b11\b/g, 'xi')
    .replace(/\b12\b/g, 'xii');

  const userRombelMatch = normUserCls.match(/\b(xii|xi|x)\s+(mipa|ips)\s+(\d+)\b/i);
  const userRombel = userRombelMatch ? userRombelMatch[0].toLowerCase() : '';
  const userGrade = userRombelMatch ? userRombelMatch[1].toLowerCase() : '';
  const userMajor = (
    user.major || (normUserCls.includes('ips') ? 'IPS' : 'MIPA')
  ).toLowerCase();

  if (normTc.includes('ips') && !normTc.includes('mipa') && userMajor !== 'ips') {
    return false;
  }
  if (normTc.includes('mipa') && !normTc.includes('ips') && userMajor !== 'mipa') {
    return false;
  }

  const shorthandMatches = [
    ...normTc.matchAll(/\b(xii|xi|x)\s+(mipa|ips)\s+(\d+)\s*&\s*(\d+)\b/g),
  ];
  const explicitRombels = new Set<string>();
  for (const m of shorthandMatches) {
    explicitRombels.add(`${m[1]} ${m[2]} ${m[3]}`);
    explicitRombels.add(`${m[1]} ${m[2]} ${m[4]}`);
  }
  for (const m of normTc.matchAll(/\b(xii|xi|x)\s+(mipa|ips)\s+(\d+)\b/g)) {
    explicitRombels.add(m[0]);
  }

  if (explicitRombels.size > 0 && userRombel) {
    return explicitRombels.has(userRombel);
  }

  const mentionedGrades = new Set<string>();
  for (const gm of normTc.matchAll(/\b(xii|xi|x)\b/g)) {
    mentionedGrades.add(gm[1]);
  }
  if (mentionedGrades.size > 0 && userGrade) {
    return mentionedGrades.has(userGrade);
  }

  return true;
}

export function getEffectiveStudentProgress(
  state: PersistedLMSState,
  user: UserProfile,
  course: SubjectCourse
): CourseChapter[] {
  const aliases = getUserIdentityAliases(user.id, user.nisn);
  const hasAnyProgressEntry = aliases.some((aid) => aid in state.studentProgress);
  const userProgressMap: Record<string, boolean> = {};
  [...aliases].reverse().forEach((aid) => {
    const map = state.studentProgress[aid];
    if (map) {
      Object.assign(userProgressMap, map);
    }
  });

  const visibleChapters = course.chapters.filter((ch) => {
    if (user.role !== 'guru' && ch.isVisibleToStudents === false) return false;
    if (user.role !== 'guru' && !matchesTargetClass(ch.targetClass, user)) return false;
    return true;
  });

  // Sort sequentially by meetingNumber if present
  const sorted = [...visibleChapters].sort(
    (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
  );

  // Recompute sequential doubly-linked chain over visible chapters so continuity is always intact
  return sorted.map((ch, idx) => {
    const prev = idx > 0 ? sorted[idx - 1] : undefined;
    const next = idx < sorted.length - 1 ? sorted[idx + 1] : undefined;
    const isCompleted = hasAnyProgressEntry
      ? Boolean(userProgressMap[ch.id])
      : Boolean(ch.completed);

    return {
      ...ch,
      meetingNumber: ch.meetingNumber ?? idx + 1,
      previousChapterId: prev?.id,
      previousChapterTitle: prev?.title,
      nextChapterId: next?.id,
      nextChapterTitle: next?.title,
      completed: isCompleted,
    };
  });
}

export function mergeStudentProgressIntoCourse(
  state: PersistedLMSState,
  user: UserProfile,
  course: SubjectCourse
): SubjectCourse {
  const chapters = getEffectiveStudentProgress(state, user, course);
  const completedCount = chapters.filter((c) => c.completed).length;
  return {
    ...course,
    chapters,
    totalModules: chapters.length,
    completedModules: completedCount,
  };
}

export function getSubjectMatches(a: string, b: string): boolean {
  const s1 = a.toLowerCase().trim();
  const s2 = b.toLowerCase().trim();
  if (s1 === s2) return true;
  if (s1.includes(s2) || s2.includes(s1)) return true;
  return false;
}

export function getLatestAttendanceStatsForClass(
  records: StudentGradeRecord[],
  targetClass: string
): { hadir: number; izin: number; sakit: number; alpha: number } {
  const filtered = records.filter((r) => {
    if (r.status === 'Nonaktif') return false;
    if (targetClass.includes('MIPA 1') && targetClass.includes('MIPA 2')) return true;
    return r.className === targetClass;
  });
  return {
    hadir: filtered.filter((r) => r.attendanceToday === 'Hadir').length,
    izin: filtered.filter((r) => r.attendanceToday === 'Izin').length,
    sakit: filtered.filter((r) => r.attendanceToday === 'Sakit').length,
    alpha: filtered.filter((r) => r.attendanceToday === 'Alpha').length,
  };
}

export const DAY_CHRONO_ORDER: Record<string, number> = {
  Senin: 1,
  Selasa: 2,
  Rabu: 3,
  Kamis: 4,
  Jumat: 5,
  Sabtu: 6,
  Minggu: 7,
};

export function parseScheduleStartMinutes(timeStr: string | undefined): number {
  if (!timeStr) return 0;
  const match = timeStr.match(/(\d{1,2})[.:](\d{2})/);
  if (!match) return 0;
  const hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  if (Number.isNaN(hours) || Number.isNaN(mins)) return 0;
  return hours * 60 + mins;
}

export function isAcademicScheduleSlot(item: {
  subject: string;
  category?: string;
  isBreak?: boolean;
  periodRange?: string;
}): boolean {
  if (item.isBreak) return false;

  const cat = (item.category || '').toLowerCase();
  if (
    cat.includes('pembiasaan') ||
    cat.includes('istirahat') ||
    cat.includes('non-akademik') ||
    cat.includes('kegiatan') ||
    cat.includes('bk') ||
    cat.includes('konseling') ||
    cat.includes('p5') ||
    cat.includes('projek')
  ) {
    return false;
  }

  const range = (item.periodRange || '').toLowerCase();
  if (range.includes('pembiasaan') || range.includes('istirahat')) {
    return false;
  }

  const subj = (item.subject || '').toLowerCase();
  const nonAcademicKeywords = [
    'upacara',
    'pembiasaan',
    'istirahat',
    'ishoma',
    'senam',
    'morning habit',
    'literasi sains & numerasi',
    'literasi pagi',
    'literasi mandiri',
    'refleksi pembelajaran',
    'tadarus',
    'renungan',
    'apel bendera',
    'apel pagi',
    'rapat dewan',
    'koordinasi mgmp',
    'pemeriksaan & penilaian',
    'verifikasi presensi',
    'penyusunan modul',
    'pengawasan ujian',
    'konsultasi belajar',
    'input nilai',
    'bimbingan konseling',
    'layanan bimbingan konseling',
    '(bk)',
    'projek penguatan profil pelajar pancasila',
    'projek penguatan p5',
    'p5',
  ];

  if (nonAcademicKeywords.some((kw) => subj.includes(kw))) {
    return false;
  }

  return true;
}

export interface WeeklySlotChainEntry {
  slot: ScheduleItem;
  course: SubjectCourse;
  sessionIndex: number;
  totalWeeklyOccurrences: number;
  pertemuanKe: number;
  chapterIndex: number;
  chapter: CourseChapter;
  prevChapter?: CourseChapter;
  nextChapter?: CourseChapter;
  isReportedInKBM: boolean;
  isCompletedOrReported: boolean;
}

/**
 * Chronological Weekly Schedule-to-Chapter Mapping:
 * 1. Sorts ALL schedule slots in a week chronologically by day (Senin..Sabtu) and start time (jam pelajaran).
 * 2. Assigns sequential sessionIndex (1, 2, 3, ...) per subject from early week to end of week (and subsequent weeks).
 * 3. Maps pertemuanKe = (weekNumber - 1) * sessionsPerWeek + sessionIndex directly to chapters[pertemuanKe - 1],
 *    guaranteeing Monday (session 1 -> materi[0]) and Wednesday/later days (session 2 -> materi[1]) NEVER repeat the same material.
 */
export function buildWeeklyScheduleChainMap(
  schedule: ScheduleItem[],
  courses: SubjectCourse[],
  meetingReports: MeetingReport[] = [],
  weekNumber = 1,
  slotChapterOffset?: Record<string, number>
): Record<string, WeeklySlotChainEntry> {
  const result: Record<string, WeeklySlotChainEntry> = {};
  if (!schedule || schedule.length === 0 || !courses || courses.length === 0) return result;

  const orderedAcademicSlots = [...schedule]
    .filter((s) => isAcademicScheduleSlot(s))
    .sort((a, b) => {
      const dayDiff = (DAY_CHRONO_ORDER[a.day] ?? 99) - (DAY_CHRONO_ORDER[b.day] ?? 99);
      if (dayDiff !== 0) return dayDiff;
      return parseScheduleStartMinutes(a.time) - parseScheduleStartMinutes(b.time);
    });

  const slotsByCourseId: Record<string, { course: SubjectCourse; slots: ScheduleItem[] }> = {};

  orderedAcademicSlots.forEach((slot) => {
    const mappedId = getCourseIdBySubjectName(slot.subject);
    const matchedCourse =
      courses.find((c) => c.id === mappedId) ||
      courses.find((c) => getSubjectMatches(c.name, slot.subject));

    if (!matchedCourse || !matchedCourse.chapters || matchedCourse.chapters.length === 0) return;

    if (!slotsByCourseId[matchedCourse.id]) {
      slotsByCourseId[matchedCourse.id] = { course: matchedCourse, slots: [] };
    }
    slotsByCourseId[matchedCourse.id].slots.push(slot);
  });

  const safeWeek = Math.max(1, weekNumber);

  Object.values(slotsByCourseId).forEach(({ course, slots: courseSlots }) => {
    const chapters = [...course.chapters].sort(
      (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
    );
    if (chapters.length === 0) return;

    const courseReports = meetingReports.filter(
      (r) => r.courseId === course.id || getSubjectMatches(r.subject, course.name)
    );

    courseSlots.forEach((slot, occIdx) => {
      const sessionIndex = occIdx + 1;
      const pertemuanKe = (safeWeek - 1) * courseSlots.length + sessionIndex;
      const defaultIdx = pertemuanKe - 1;
      const offset = slotChapterOffset?.[slot.id] || 0;
      const finalIdx = Math.max(0, Math.min(defaultIdx + offset, chapters.length - 1));

      const chapter = chapters[finalIdx];
      const prevChapter = finalIdx > 0 ? chapters[finalIdx - 1] : undefined;
      const nextChapter = finalIdx < chapters.length - 1 ? chapters[finalIdx + 1] : undefined;

      const effectiveMeetingNum = chapter.meetingNumber || finalIdx + 1;
      const isReportedInKBM = courseReports.some(
        (rep) => rep.linkedChapterId === chapter.id || rep.meetingNumber === effectiveMeetingNum
      );

      result[slot.id] = {
        slot,
        course,
        sessionIndex,
        totalWeeklyOccurrences: courseSlots.length,
        pertemuanKe,
        chapterIndex: finalIdx,
        chapter,
        prevChapter,
        nextChapter,
        isReportedInKBM,
        isCompletedOrReported: Boolean(chapter.completed) || isReportedInKBM,
      };
    });
  });

  return result;
}

export function parseDurationLabelToSeconds(durationLabel?: string): number {
  if (!durationLabel) return 900;
  const colonMatch = durationLabel.match(/(\d{1,2}):(\d{2})/);
  if (colonMatch) {
    return parseInt(colonMatch[1], 10) * 60 + parseInt(colonMatch[2], 10);
  }
  const minMatch = durationLabel.match(/(\d+)/);
  if (minMatch) {
    const mins = parseInt(minMatch[1], 10);
    if (!Number.isNaN(mins) && mins > 0) return mins * 60;
  }
  return 900;
}

export function parseAgendaDateNumber(dateStr: string): number {
  const match = (dateStr || '').match(/(\d{1,2})/);
  if (!match) return 999;
  const num = parseInt(match[1], 10);
  return Number.isNaN(num) ? 999 : num;
}

export function parseAgendaTimeRange(timeStr: string): { start: number; end: number } {
  const cleaned = (timeStr || '').replace(/WIB/gi, '').trim();
  const matches = cleaned.match(/(\d{1,2})[.:](\d{2})/g);
  if (!matches || matches.length === 0) {
    return { start: 420, end: 480 };
  }
  const toMinutes = (token: string) => {
    const [h, m] = token.split(/[.:]/).map((n) => parseInt(n, 10));
    return (Number.isNaN(h) ? 7 : h) * 60 + (Number.isNaN(m) ? 0 : m);
  };
  const start = toMinutes(matches[0]);
  const end = matches.length > 1 ? toMinutes(matches[1]) : start + 60;
  return { start, end: end > start ? end : start + 45 };
}

function targetClassesOverlap(a?: string, b?: string): boolean {
  const norm = (val?: string) => (val || 'semua kelas').toLowerCase().replace(/\b11\b/g, 'xi').trim();
  const ta = norm(a);
  const tb = norm(b);
  if (ta.includes('semua') || tb.includes('semua')) return true;
  if (ta === tb) return true;
  const rooms = ['mipa 1', 'mipa 2', 'ips 1', 'ips 2'];
  const matchesA = rooms.filter((r) => ta.includes(r));
  const matchesB = rooms.filter((r) => tb.includes(r));
  if (matchesA.length === 0 || matchesB.length === 0) return true;
  return matchesA.some((r) => matchesB.includes(r));
}

export function findAgendaCollision(
  candidate: AgendaItem,
  existingList: AgendaItem[]
): AgendaItem | undefined {
  const candKey = candidate.dateKey || parseAgendaDateKey(candidate.date);
  const candDay = parseAgendaDateNumber(candidate.date);
  const candRange = parseAgendaTimeRange(candidate.time);
  return existingList.find((item) => {
    if (item.id === candidate.id) return false;
    const itemKey = item.dateKey || parseAgendaDateKey(item.date);
    if (candKey && itemKey) {
      if (candKey !== itemKey) return false;
    } else if (parseAgendaDateNumber(item.date) !== candDay) {
      return false;
    }
    if (!targetClassesOverlap(item.targetClass, candidate.targetClass)) return false;
    const itemRange = parseAgendaTimeRange(item.time);
    return candRange.start < itemRange.end && itemRange.start < candRange.end;
  });
}

export function normalizeAndSortAgendas(list: AgendaItem[]): AgendaItem[] {
  const seenKeys = new Set<string>();
  const deduped: AgendaItem[] = [];

  for (const item of list || []) {
    const resolvedKey = item.dateKey || parseAgendaDateKey(item.date) || undefined;
    const examKey = item.sourceExamId ? `exam:${item.sourceExamId}` : '';
    const titleKey = `title:${resolvedKey || parseAgendaDateNumber(item.date)}:${item.title
      .toLowerCase()
      .trim()}`;
    if ((examKey && seenKeys.has(examKey)) || seenKeys.has(titleKey)) {
      continue;
    }
    if (examKey) seenKeys.add(examKey);
    seenKeys.add(titleKey);
    deduped.push({
      ...item,
      dateKey: resolvedKey,
      date: resolvedKey ? formatAgendaDateIndonesian(resolvedKey) : item.date,
    });
  }

  return deduped.sort((a, b) => {
    const keyA = a.dateKey || parseAgendaDateKey(a.date) || '9999-99-99';
    const keyB = b.dateKey || parseAgendaDateKey(b.date) || '9999-99-99';
    if (keyA !== keyB) return keyA.localeCompare(keyB);
    return parseAgendaTimeRange(a.time).start - parseAgendaTimeRange(b.time).start;
  });
}



