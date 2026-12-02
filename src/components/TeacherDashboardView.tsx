import React, { useState, useEffect } from 'react';
import {
  Users,
  GraduationCap,
  CheckCircle,
  Clock,
  FileText,
  Sparkles,
  BookOpen,
  Briefcase,
  UserCheck,
  Upload,
  Plus,
  Edit3,
  Download,
  Search,
  CheckCircle2,
  Share2,
  Radio,
  Calendar as CalendarIcon,
  FileUp,
  X,
  ChevronRight,
  Award,
  ArrowLeft,
  ClipboardList,
  Trash2,
  Link2,
  Eye,
  EyeOff,
  Printer,
  PlusCircle,
  ExternalLink,
  AlertCircle,
  FlaskConical,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  AssignmentItem,
  CourseChapter,
  ExamItem,
  ExamQuestion,
  MeetingReport,
  StudentGradeRecord,
  UserProfile,
} from '../types';
import { useLMS } from '../context/LMSContext';
import { getLatestAttendanceStatsForClass } from '../services/lmsPersistence';
import {
  NOVEMBER_2026_SCHOOL_DATES,
  getFormattedToday,
  CURRENT_ACTIVE_MONTH_YEAR,
} from '../utils/dateUtils';
import { resolveModulAjar } from '../data/mockData';
import { generateDraftContentFromTitle } from '../utils/lessonContentGenerator';
import { ModulAjarModal } from './ModulAjarModal';
import { getWIBNow } from '../utils/attendanceRules';

export type TeacherTabId =
  | 'ikhtisar'
  | 'jadwal'
  | 'nilai'
  | 'materi'
  | 'laporan'
  | 'tugas'
  | 'cbt'
  | 'presensi';

interface TeacherDashboardViewProps {
  currentUser: UserProfile;
  currentSchool: string;
  onNavigateTab?: (tab: string) => void;
  initialTeacherTab?: TeacherTabId;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({
  currentUser,
  currentSchool,
  onNavigateTab,
  initialTeacherTab = 'ikhtisar',
}) => {
  const {
    state,
    getExamsForUser,
    getAssignmentsForUser,
    getTeacherScope,
    getTeacherTeachingSchedule,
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
    updateStudentGrade,
    updateStudentAttendance,
  } = useLMS();

  const teacherScope = getTeacherScope(currentUser);
  const teacherSchedule = getTeacherTeachingSchedule(currentUser);
  const assignedClasses = teacherScope.classes.length > 0 ? teacherScope.classes : ['XI MIPA 1', 'XI MIPA 2'];
  const allClassesLabel = assignedClasses.join(' & ');

  const [activeTeacherTab, setActiveTeacherTab] = useState<TeacherTabId>(initialTeacherTab);
  const [selectedClass, setSelectedClass] = useState<string>(assignedClasses[0] || 'XI MIPA 1');
  const [selectedAttendanceDate, setSelectedAttendanceDate] = useState<string>('2026-11-09');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!assignedClasses.includes(selectedClass)) {
      setSelectedClass(assignedClasses[0] || 'XI MIPA 1');
    }
  }, [assignedClasses, selectedClass]);

  // Academic courses scoped to the subjects taught by this teacher
  const allAcademicCourses = state.courses.filter(
    (c) => c.id !== 'course_bk' && c.id !== 'course_p5'
  );
  const scopedCourses = allAcademicCourses.filter((c) =>
    teacherScope.subjects.some(
      (subj) =>
        c.name.toLowerCase().includes(subj.toLowerCase()) ||
        subj.toLowerCase().includes(c.name.toLowerCase())
    )
  );
  const academicCourses = scopedCourses.length > 0 ? scopedCourses : allAcademicCourses;
  const defaultCourseId = academicCourses[0]?.id || 'course_kimia';
  const defaultSubjectName = academicCourses[0]?.name || teacherScope.subjects[0] || 'Kimia Peminatan';

  // Sync internal active tab with external prop when navigation from sidebar occurs
  useEffect(() => {
    if (initialTeacherTab) {
      setActiveTeacherTab(initialTeacherTab);
    }
  }, [initialTeacherTab]);

  // Derived data from persistent LMSContext scoped to teacher's assigned classes & subjects
  const studentRecords = state.studentRecords.filter((s) =>
    assignedClasses.includes(s.className)
  );
  const exams = getExamsForUser(currentUser).filter((ex) =>
    teacherScope.subjects.some(
      (subj) =>
        ex.subject.toLowerCase().includes(subj.toLowerCase()) ||
        subj.toLowerCase().includes(ex.subject.toLowerCase())
    )
  );
  const assignments = getAssignmentsForUser(currentUser).filter((asg) =>
    teacherScope.subjects.some(
      (subj) =>
        asg.subject.toLowerCase().includes(subj.toLowerCase()) ||
        subj.toLowerCase().includes(asg.subject.toLowerCase())
    )
  );
  const meetingReports = [...state.meetingReports]
    .filter((rep) =>
      teacherScope.subjects.some(
        (subj) =>
          rep.subject.toLowerCase().includes(subj.toLowerCase()) ||
          subj.toLowerCase().includes(rep.subject.toLowerCase())
      )
    )
    .sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return b.meetingNumber - a.meetingNumber;
    });

  // =========================================================================
  // STATE: GRADE EDITING
  // =========================================================================
  const [editingGradeStudentId, setEditingGradeStudentId] = useState<string | null>(null);

  // =========================================================================
  // STATE: KELOLA MATERI PEMBELAJARAN (SEQUENTIAL + PERSISTENT)
  // =========================================================================
  const [materialCourseFilter, setMaterialCourseFilter] = useState<string>('ALL');
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
  const [editingMaterialTarget, setEditingMaterialTarget] = useState<{
    courseId: string;
    chapterId: string;
  } | null>(null);
  const [previewMaterialState, setPreviewMaterialState] = useState<{
    subjectName: string;
    chapterId: string;
  } | null>(null);

  const [matCourseId, setMatCourseId] = useState<string>(defaultCourseId);
  const [matTargetClass, setMatTargetClass] = useState<string>(allClassesLabel);
  const [matTitle, setMatTitle] = useState('');
  const [matSubTopic, setMatSubTopic] = useState('');
  const [matType, setMatType] = useState<'modul_pdf' | 'lab_sim' | 'kuis'>('modul_pdf');
  const [matMeetingNumber, setMatMeetingNumber] = useState<number>(1);
  const [matPreviousChapterId, setMatPreviousChapterId] = useState<string>('');
  const [matDuration, setMatDuration] = useState('25 Menit');
  const [matObjectivesText, setMatObjectivesText] = useState('');
  const [matContentBody, setMatContentBody] = useState('');
  const [matKeyPointsText, setMatKeyPointsText] = useState('');
  const [matExampleQuestion, setMatExampleQuestion] = useState('');
  const [matExampleSolution, setMatExampleSolution] = useState('');
  const [matExercisePrompt, setMatExercisePrompt] = useState('');
  const [matExerciseAnswer, setMatExerciseAnswer] = useState('');
  const [matVoiceScript, setMatVoiceScript] = useState('');
  const [matVisible, setMatVisible] = useState(true);

  const selectedCourseForMat = state.courses.find((c) => c.id === matCourseId);
  const availableChaptersForPrev = (selectedCourseForMat?.chapters || []).filter(
    (ch) => !editingMaterialTarget || ch.id !== editingMaterialTarget.chapterId
  );

  const openAddMaterialModal = (preselectCourseId = defaultCourseId) => {
    const course = state.courses.find((c) => c.id === preselectCourseId) || academicCourses[0];
    const chapters = course?.chapters || [];
    const lastChapter = chapters[chapters.length - 1];
    setEditingMaterialTarget(null);
    setMatCourseId(course?.id || defaultCourseId);
    setMatTargetClass(allClassesLabel);
    setMatTitle('');
    setMatSubTopic('');
    setMatType('modul_pdf');
    setMatMeetingNumber(chapters.length + 1);
    setMatPreviousChapterId(lastChapter?.id || '');
    setMatDuration('25 Menit');
    setMatObjectivesText('');
    setMatContentBody('');
    setMatKeyPointsText('');
    setMatExampleQuestion('');
    setMatExampleSolution('');
    setMatExercisePrompt('');
    setMatExerciseAnswer('');
    setMatVoiceScript('');
    setMatVisible(true);
    setIsMaterialModalOpen(true);
  };

  const openEditMaterialModal = (courseId: string, chapter: CourseChapter) => {
    setEditingMaterialTarget({ courseId, chapterId: chapter.id });
    setMatCourseId(courseId);
    setMatTargetClass(chapter.targetClass || 'XI MIPA 1 & XI MIPA 2');
    setMatTitle(chapter.title);
    setMatSubTopic(chapter.subTopic || '');
    setMatType(chapter.type === 'lab_sim' || chapter.type === 'kuis' ? chapter.type : 'modul_pdf');
    setMatMeetingNumber(chapter.meetingNumber || 1);
    setMatPreviousChapterId(chapter.previousChapterId || '');
    setMatDuration(chapter.duration || '25 Menit');
    setMatObjectivesText((chapter.learningObjectives || []).join('\n'));
    setMatContentBody(chapter.contentBody || '');
    setMatKeyPointsText((chapter.keyPoints || []).join('\n'));
    setMatExampleQuestion(chapter.workedExample?.question || '');
    setMatExampleSolution(chapter.workedExample?.solution || '');
    setMatExercisePrompt(chapter.shortExercise?.prompt || '');
    setMatExerciseAnswer(chapter.shortExercise?.answerKey || '');
    setMatVoiceScript(chapter.teacherVoiceScript || '');
    setMatVisible(chapter.isVisibleToStudents !== false);
    setIsMaterialModalOpen(true);
  };

  const handleMaterialCourseChange = (newCourseId: string) => {
    setMatCourseId(newCourseId);
    if (!editingMaterialTarget) {
      const course = state.courses.find((c) => c.id === newCourseId);
      const chapters = course?.chapters || [];
      const lastChapter = chapters[chapters.length - 1];
      setMatMeetingNumber(chapters.length + 1);
      setMatPreviousChapterId(lastChapter?.id || '');
    }
  };

  // =========================================================================
  // STATE: BANK SOAL & CBT (CREATE + QUESTION BUILDER + VIEW SUBMISSIONS)
  // =========================================================================
  const [isCreateExamModalOpen, setIsCreateExamModalOpen] = useState(false);
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [viewingExamSubsId, setViewingExamSubsId] = useState<string | null>(null);

  const [newExamSubject, setNewExamSubject] = useState(defaultSubjectName);
  const [newExamType, setNewExamType] = useState<'Kuis Harian' | 'PTS' | 'PAS' | 'UKK'>('Kuis Harian');
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamClass, setNewExamClass] = useState(allClassesLabel);
  const [newExamDate, setNewExamDate] = useState('Kamis, 12 November 2026');
  const [newExamTime, setNewExamTime] = useState('08:00 - 09:00 WIB');
  const [newExamDuration, setNewExamDuration] = useState('45');
  const [newExamStatus, setNewExamStatus] = useState<ExamItem['status']>('Sedang Berlangsung');
  const [newExamMeetingNum, setNewExamMeetingNum] = useState<number>(4);
  const defaultExamQuestions: ExamQuestion[] = [
    {
      id: 1,
      text: 'Pada titrasi 25 mL larutan HCl 0,1 M dengan larutan NaOH 0,1 M, berapakah volume NaOH yang dibutuhkan untuk mencapai titik ekuivalen?',
      options: [
        { key: 'A', text: '12,5 mL' },
        { key: 'B', text: '25,0 mL' },
        { key: 'C', text: '50,0 mL' },
        { key: 'D', text: '75,0 mL' },
      ],
      correctKey: 'B',
      explanation: 'n HCl = n NaOH -> 25 x 0,1 = V x 0,1 -> V NaOH = 25 mL.',
    },
  ];
  const [newExamQuestions, setNewExamQuestions] = useState<ExamQuestion[]>(defaultExamQuestions);

  const openAddExamModal = () => {
    setEditingExamId(null);
    setNewExamSubject(defaultSubjectName);
    setNewExamType('Kuis Harian');
    setNewExamTitle('');
    setNewExamClass(allClassesLabel);
    setNewExamDate('Kamis, 12 November 2026');
    setNewExamTime('08:00 - 09:00 WIB');
    setNewExamDuration('45');
    setNewExamStatus('Sedang Berlangsung');
    setNewExamMeetingNum(4);
    setNewExamQuestions(defaultExamQuestions);
    setIsCreateExamModalOpen(true);
  };

  const openEditExamModal = (exam: ExamItem) => {
    setEditingExamId(exam.id);
    setNewExamSubject(exam.subject);
    setNewExamType(exam.type);
    setNewExamTitle(exam.title);
    setNewExamClass(exam.targetClass || allClassesLabel);
    setNewExamDate(exam.dateStr);
    setNewExamTime(exam.timeStr);
    setNewExamDuration(String(exam.durationMinutes || 45));
    setNewExamStatus(exam.status === 'Selesai' ? 'Sedang Berlangsung' : exam.status);
    setNewExamMeetingNum(exam.linkedMeetingNumber || 1);
    setNewExamQuestions(
      exam.questions && exam.questions.length > 0
        ? exam.questions.map((q, idx) => ({
            ...q,
            id: idx + 1,
            options: q.options.map((o) => ({ ...o })),
          }))
        : defaultExamQuestions
    );
    setIsCreateExamModalOpen(true);
  };

  const handleAddQuestionRow = () => {
    setNewExamQuestions((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        text: '',
        options: [
          { key: 'A', text: '' },
          { key: 'B', text: '' },
          { key: 'C', text: '' },
          { key: 'D', text: '' },
        ],
        correctKey: 'A',
        explanation: 'Pembahasan soal sesuai konsep Kurikulum Merdeka Fase F.',
      },
    ]);
  };

  const handleUpdateQuestionField = (
    idx: number,
    updater: (q: ExamQuestion) => ExamQuestion
  ) => {
    setNewExamQuestions((prev) => prev.map((q, i) => (i === idx ? updater(q) : q)));
  };

  const handleRemoveQuestionRow = (idx: number) => {
    if (newExamQuestions.length <= 1) return;
    setNewExamQuestions((prev) =>
      prev
        .filter((_, i) => i !== idx)
        .map((q, i) => ({ ...q, id: i + 1 }))
    );
  };

  // =========================================================================
  // STATE: KELOLA TUGAS & PR (CREATE + GRADE STUDENT SUBMISSIONS)
  // =========================================================================
  const [tugasSubTab, setTugasSubTab] = useState<'daftar' | 'jawaban'>('jawaban');
  const [isCreateAssignmentModalOpen, setIsCreateAssignmentModalOpen] = useState(false);
  const [editingAssignmentId, setEditingAssignmentId] = useState<string | null>(null);
  const [asgSubject, setAsgSubject] = useState(defaultSubjectName);
  const [asgTitle, setAsgTitle] = useState('');
  const [asgClass, setAsgClass] = useState(allClassesLabel);
  const [asgDueDate, setAsgDueDate] = useState('Jumat, 13 November 2026 · 23.59 WIB');
  const [asgMaxScore, setAsgMaxScore] = useState(100);
  const [asgMeetingNum, setAsgMeetingNum] = useState<number>(4);
  const [asgLinkedTopic, setAsgLinkedTopic] = useState('');
  const [asgDesc, setAsgDesc] = useState('');

  const openAddAssignmentModal = () => {
    setEditingAssignmentId(null);
    setAsgSubject(defaultSubjectName);
    setAsgTitle('');
    setAsgClass(allClassesLabel);
    setAsgDueDate('Jumat, 13 November 2026 · 23.59 WIB');
    setAsgMaxScore(100);
    setAsgMeetingNum(4);
    setAsgLinkedTopic('');
    setAsgDesc('');
    setIsCreateAssignmentModalOpen(true);
  };

  const openEditAssignmentModal = (asg: AssignmentItem) => {
    setEditingAssignmentId(asg.id);
    setAsgSubject(asg.subject);
    setAsgTitle(asg.title);
    setAsgClass(asg.targetClass || allClassesLabel);
    setAsgDueDate(asg.dueDate);
    setAsgMaxScore(asg.maxScore || 100);
    setAsgMeetingNum(asg.meetingNumber || 1);
    setAsgLinkedTopic(asg.linkedTopic || '');
    setAsgDesc(asg.description || '');
    setIsCreateAssignmentModalOpen(true);
  };

  const [gradingSubmissionId, setGradingSubmissionId] = useState<string | null>(null);
  const [gradeScoreInput, setGradeScoreInput] = useState<number>(90);
  const [gradeFeedbackInput, setGradeFeedbackInput] = useState<string>('');

  // =========================================================================
  // STATE: LAPORAN PERTEMUAN KBM
  // =========================================================================
  const [reportClassFilter, setReportClassFilter] = useState<string>('ALL');
  const [reportSubjectFilter, setReportSubjectFilter] = useState<string>('ALL');
  const [reportSearchQuery, setReportSearchQuery] = useState<string>('');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [editingReportId, setEditingReportId] = useState<string | null>(null);

  const [repCourseId, setRepCourseId] = useState<string>(defaultCourseId);
  const [repTargetClass, setRepTargetClass] = useState<string>(assignedClasses[0] || 'XI MIPA 1');
  const [repMeetingNumber, setRepMeetingNumber] = useState<number>(3);
  const [repDate, setRepDate] = useState<string>('2026-11-09');
  const [repTimeRange, setRepTimeRange] = useState<string>('07.15 - 08.45 WIB');
  const [repTopicTitle, setRepTopicTitle] = useState<string>('');
  const [repPreviousTopic, setRepPreviousTopic] = useState<string>('');
  const [repSummary, setRepSummary] = useState<string>('');
  const [repActivityNotes, setRepActivityNotes] = useState<string>('');
  const [repFollowUp, setRepFollowUp] = useState<string>('');
  const [repHadir, setRepHadir] = useState<number>(34);
  const [repIzin, setRepIzin] = useState<number>(1);
  const [repSakit, setRepSakit] = useState<number>(1);
  const [repAlpha, setRepAlpha] = useState<number>(0);

  useEffect(() => {
    setMatCourseId(defaultCourseId);
    setMatTargetClass(allClassesLabel);
    setNewExamSubject(defaultSubjectName);
    setNewExamClass(allClassesLabel);
    setAsgSubject(defaultSubjectName);
    setAsgClass(allClassesLabel);
    setRepCourseId(defaultCourseId);
    setRepTargetClass(assignedClasses[0] || 'XI MIPA 1');
    setReportClassFilter('ALL');
    setReportSubjectFilter('ALL');
    setMaterialCourseFilter('ALL');
  }, [currentUser.id, defaultCourseId, defaultSubjectName, allClassesLabel]);

  const syncAttendanceIntoReport = (targetCls: string) => {
    const stats = getLatestAttendanceStatsForClass(studentRecords, targetCls);
    setRepHadir(stats.hadir);
    setRepIzin(stats.izin);
    setRepSakit(stats.sakit);
    setRepAlpha(stats.alpha);
  };

  const suggestPreviousTopicForReport = (courseId: string, targetCls: string) => {
    const existingReps = meetingReports
      .filter((r) => r.courseId === courseId && (r.targetClass === targetCls || targetCls.includes('&')))
      .sort((a, b) => b.meetingNumber - a.meetingNumber);
    if (existingReps.length > 0) {
      setRepMeetingNumber(existingReps[0].meetingNumber + 1);
      setRepPreviousTopic(existingReps[0].topicTitle);
      return;
    }
    const course = state.courses.find((c) => c.id === courseId);
    const chapters = course?.chapters || [];
    if (chapters.length > 0) {
      setRepMeetingNumber(chapters.length + 1);
      setRepPreviousTopic(chapters[chapters.length - 1].title);
    } else {
      setRepMeetingNumber(1);
      setRepPreviousTopic('');
    }
  };

  const openCreateReportModal = () => {
    setEditingReportId(null);
    setRepCourseId(defaultCourseId);
    setRepTargetClass(selectedClass);
    setRepDate('2026-11-09');
    setRepTimeRange('07.15 - 08.45 WIB');
    setRepTopicTitle('');
    setRepSummary('');
    setRepActivityNotes('');
    setRepFollowUp('');
    suggestPreviousTopicForReport(defaultCourseId, selectedClass);
    syncAttendanceIntoReport(selectedClass);
    setIsReportModalOpen(true);
  };

  const openEditReportModal = (rep: MeetingReport) => {
    setEditingReportId(rep.id);
    setRepCourseId(rep.courseId);
    setRepTargetClass(rep.targetClass);
    setRepMeetingNumber(rep.meetingNumber);
    setRepDate(rep.date);
    setRepTimeRange(rep.timeRange);
    setRepTopicTitle(rep.topicTitle);
    setRepPreviousTopic(rep.previousTopic || '');
    setRepSummary(rep.learningSummary);
    setRepActivityNotes(rep.studentActivityNotes);
    setRepFollowUp(rep.followUpPlan);
    setRepHadir(rep.hadirCount);
    setRepIzin(rep.izinCount);
    setRepSakit(rep.sakitCount);
    setRepAlpha(rep.alphaCount);
    setIsReportModalOpen(true);
  };

  // =========================================================================
  // HELPERS & TOAST
  // =========================================================================
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    try {
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore confetti error
    }
    setTimeout(() => setToastMessage(''), 3200);
  };

  const handleTabSwitch = (tab: TeacherTabId) => {
    setActiveTeacherTab(tab);
    if (onNavigateTab) {
      if (tab === 'ikhtisar') onNavigateTab('beranda');
      else if (tab === 'jadwal') onNavigateTab('jadwal_guru');
      else if (tab === 'nilai') onNavigateTab('manajemen_kelas');
      else if (tab === 'cbt') onNavigateTab('bank_soal');
      else if (tab === 'materi') onNavigateTab('kelola_materi');
      else if (tab === 'laporan') onNavigateTab('laporan_pertemuan');
      else if (tab === 'tugas') onNavigateTab('kelola_tugas');
      else if (tab === 'presensi') onNavigateTab('presensi_guru');
    }
  };

  // =========================================================================
  // HANDLERS (PERSISTENT VIA LMSContext)
  // =========================================================================
  const handleSaveStudentGrade = (
    studentId: string,
    field: keyof StudentGradeRecord,
    value: number | string
  ) => {
    if (typeof value === 'number') {
      const safeVal = Math.max(0, Math.min(100, isNaN(value) ? 0 : value));
      updateStudentGrade(studentId, field, safeVal);
    } else {
      updateStudentGrade(studentId, field, value);
    }
    triggerToast('Data nilai siswa berhasil disimpan secara permanen!');
  };

  const handleAutoGenerateMaterialFromTitle = () => {
    if (!matTitle.trim()) return;
    const prevCh = availableChaptersForPrev.find((c) => c.id === matPreviousChapterId);
    const draft = generateDraftContentFromTitle({
      courseName: selectedCourseForMat?.name || 'Mata Pelajaran MIPA',
      title: matTitle.trim(),
      subTopic: matSubTopic.trim() || undefined,
      meetingNumber: Number(matMeetingNumber) || 1,
      previousChapterTitle: prevCh?.title,
    });
    setMatSubTopic(draft.subTopic);
    setMatObjectivesText(draft.learningObjectives.join('\n'));
    setMatContentBody(draft.contentBody);
    setMatKeyPointsText(draft.keyPoints.join('\n'));
    setMatExampleQuestion(draft.workedExample.question);
    setMatExampleSolution(draft.workedExample.solution);
    setMatExercisePrompt(draft.shortExercise.prompt);
    setMatExerciseAnswer(draft.shortExercise.answerKey);
    setMatVoiceScript(draft.teacherVoiceScript);
    triggerToast('Draf isi materi otomatis dibuat khusus sesuai judul topik!');
  };

  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim()) return;

    const prevCh = availableChaptersForPrev.find((c) => c.id === matPreviousChapterId);
    const parsedObjectives = matObjectivesText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsedKeyPoints = matKeyPointsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const workedExample =
      matExampleQuestion.trim() && matExampleSolution.trim()
        ? { question: matExampleQuestion.trim(), solution: matExampleSolution.trim() }
        : undefined;
    const shortExercise =
      matExercisePrompt.trim() && matExerciseAnswer.trim()
        ? { prompt: matExercisePrompt.trim(), answerKey: matExerciseAnswer.trim() }
        : undefined;

    if (editingMaterialTarget) {
      updateTeacherMaterial(editingMaterialTarget.courseId, editingMaterialTarget.chapterId, {
        title: matTitle.trim(),
        subTopic: matSubTopic.trim() || undefined,
        type: matType,
        duration: matDuration.trim() || '25 Menit',
        targetClass: matTargetClass,
        meetingNumber: Number(matMeetingNumber) || 1,
        previousChapterId: prevCh?.id || undefined,
        previousChapterTitle: prevCh?.title || undefined,
        learningObjectives: parsedObjectives.length > 0 ? parsedObjectives : undefined,
        contentBody: matContentBody.trim() || undefined,
        keyPoints: parsedKeyPoints.length > 0 ? parsedKeyPoints : undefined,
        workedExample,
        shortExercise,
        teacherVoiceScript: matVoiceScript.trim() || undefined,
        isVisibleToStudents: matVisible,
      });
      triggerToast('Perubahan materi pembelajaran disimpan & disinkronkan ke siswa!');
    } else {
      addTeacherMaterial({
        courseId: matCourseId,
        title: matTitle.trim(),
        subTopic: matSubTopic.trim() || undefined,
        type: matType,
        duration: matDuration.trim() || '25 Menit',
        targetClass: matTargetClass,
        meetingNumber: Number(matMeetingNumber) || 1,
        previousChapterId: prevCh?.id || undefined,
        previousChapterTitle: prevCh?.title || undefined,
        learningObjectives: parsedObjectives.length > 0 ? parsedObjectives : undefined,
        contentBody: matContentBody.trim() || undefined,
        keyPoints: parsedKeyPoints.length > 0 ? parsedKeyPoints : undefined,
        workedExample,
        shortExercise,
        teacherVoiceScript: matVoiceScript.trim() || undefined,
        isVisibleToStudents: matVisible,
        teacherName: currentUser.name,
      });
      triggerToast('Materi baru berhasil diterbitkan & langsung tampil di akun siswa!');
    }
    setIsMaterialModalOpen(false);
  };

  const handleSaveCBT = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamTitle.trim()) return;

    const validQuestions = newExamQuestions.filter((q) => q.text.trim().length > 0);
    if (editingExamId) {
      updateTeacherCBTExam(editingExamId, {
        title: newExamTitle.trim(),
        subject: newExamSubject,
        type: newExamType,
        targetClass: newExamClass,
        dateStr: newExamDate,
        timeStr: newExamTime,
        durationMinutes: Number(newExamDuration) || 45,
        status: newExamStatus,
        linkedMeetingNumber: Number(newExamMeetingNum) || undefined,
        questions: validQuestions,
      });
      triggerToast('Perubahan paket ujian CBT berhasil disimpan & disinkronkan ke Siswa!');
    } else {
      addTeacherCBTExam({
        title: newExamTitle.trim(),
        subject: newExamSubject,
        type: newExamType,
        targetClass: newExamClass,
        dateStr: newExamDate,
        timeStr: newExamTime,
        durationMinutes: Number(newExamDuration) || 45,
        status: newExamStatus,
        linkedMeetingNumber: Number(newExamMeetingNum) || undefined,
        questions: validQuestions,
        teacherName: currentUser.name,
      });
      triggerToast('Paket ujian CBT berhasil diterbitkan & muncul otomatis di halaman Ujian Siswa!');
    }

    setIsCreateExamModalOpen(false);
    setEditingExamId(null);
    setNewExamTitle('');
  };

  const handleDeleteExam = (exam: ExamItem) => {
    deleteTeacherCBTExam(exam.id);
    triggerToast(`Paket CBT "${exam.title}" dihapus dari sistem.`);
  };

  const handleToggleScoreRelease = (exam: ExamItem) => {
    const nextState = !exam.isScoreReleased;
    toggleExamScoreRelease(exam.id);
    triggerToast(
      nextState
        ? `Nilai ${exam.title} resmi dirilis ke siswa!`
        : `Rilis nilai ${exam.title} dikembalikan ke draft guru.`
    );
  };

  const handleSaveAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgTitle.trim()) return;

    const payload = {
      title: asgTitle.trim(),
      subject: asgSubject,
      targetClass: asgClass,
      dueDate: asgDueDate.trim() || 'Minggu Depan, 23.59 WIB',
      maxScore: Number(asgMaxScore) || 100,
      description:
        asgDesc.trim() ||
        'Kerjakan tugas secara sistematis dan unggah file PDF/foto/tautan hasil kerja Anda.',
      meetingNumber: Number(asgMeetingNum) || undefined,
      linkedTopic: asgLinkedTopic.trim() || undefined,
      teacherName: currentUser.name,
    };

    if (editingAssignmentId) {
      updateTeacherAssignment(editingAssignmentId, payload);
      triggerToast('Perubahan tugas / PR berhasil disimpan & disinkronkan ke Siswa!');
    } else {
      addTeacherAssignment(payload);
      triggerToast('Tugas / PR baru berhasil diterbitkan ke halaman Tugas Siswa!');
    }

    setIsCreateAssignmentModalOpen(false);
    setEditingAssignmentId(null);
    setAsgTitle('');
    setAsgDesc('');
    setAsgLinkedTopic('');
  };

  const handleDeleteAssignment = (asg: AssignmentItem) => {
    deleteTeacherAssignment(asg.id);
    triggerToast(`Tugas "${asg.title}" dihapus dari daftar.`);
  };

  const handleSaveSubmissionGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingSubmissionId) return;
    const sub = state.assignmentSubmissions.find((s) => s.id === gradingSubmissionId);
    if (!sub) return;

    gradeAssignmentSubmission(
      sub.assignmentId,
      sub.id,
      Math.max(0, Math.min(100, Number(gradeScoreInput) || 0)),
      gradeFeedbackInput.trim() || 'Pekerjaan baik, pertahankan ketelitian.'
    );
    setGradingSubmissionId(null);
    triggerToast(`Nilai untuk ${sub.studentName} berhasil disimpan ke akun siswa!`);
  };

  const handleSaveMeetingReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repTopicTitle.trim() || !repSummary.trim()) return;

    const selectedCourse = state.courses.find((c) => c.id === repCourseId);
    const subjectName = selectedCourse?.name || 'Kimia Peminatan';

    if (editingReportId) {
      updateMeetingReport(editingReportId, {
        subject: subjectName,
        courseId: repCourseId,
        targetClass: repTargetClass,
        meetingNumber: Number(repMeetingNumber) || 1,
        date: repDate,
        timeRange: repTimeRange,
        topicTitle: repTopicTitle.trim(),
        previousTopic: repPreviousTopic.trim() || undefined,
        learningSummary: repSummary.trim(),
        studentActivityNotes: repActivityNotes.trim(),
        followUpPlan: repFollowUp.trim(),
        hadirCount: Number(repHadir) || 0,
        izinCount: Number(repIzin) || 0,
        sakitCount: Number(repSakit) || 0,
        alphaCount: Number(repAlpha) || 0,
      });
      triggerToast('Laporan Pertemuan KBM berhasil diperbarui!');
    } else {
      addMeetingReport({
        subject: subjectName,
        courseId: repCourseId,
        targetClass: repTargetClass,
        meetingNumber: Number(repMeetingNumber) || 1,
        date: repDate,
        timeRange: repTimeRange,
        topicTitle: repTopicTitle.trim(),
        previousTopic: repPreviousTopic.trim() || undefined,
        learningSummary: repSummary.trim(),
        studentActivityNotes: repActivityNotes.trim(),
        followUpPlan: repFollowUp.trim(),
        hadirCount: Number(repHadir) || 0,
        izinCount: Number(repIzin) || 0,
        sakitCount: Number(repSakit) || 0,
        alphaCount: Number(repAlpha) || 0,
        teacherName: currentUser.name,
      });
      triggerToast('Laporan Pertemuan KBM baru berhasil dicatat & disinkronkan!');
    }
    setIsReportModalOpen(false);
  };

  const handleExportMeetingReportsCSV = () => {
    const headers = [
      'Pertemuan Ke',
      'Tanggal',
      'Waktu',
      'Mata Pelajaran',
      'Kelas',
      'Topik Pembahasan',
      'Melanjutkan Dari',
      'Ringkasan Pembelajaran',
      'Keaktifan & Kendala',
      'Tindak Lanjut',
      'Hadir',
      'Izin',
      'Sakit',
      'Alpha',
      'Guru Pengampu',
    ];
    const escape = (val: string | number | undefined) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredMeetingReports.map((r) =>
      [
        r.meetingNumber,
        r.date,
        r.timeRange,
        r.subject,
        r.targetClass,
        r.topicTitle,
        r.previousTopic || '-',
        r.learningSummary,
        r.studentActivityNotes,
        r.followUpPlan,
        r.hadirCount,
        r.izinCount,
        r.sakitCount,
        r.alphaCount,
        r.teacherName,
      ]
        .map(escape)
        .join(',')
    );
    const csvContent = '\uFEFF' + [headers.map(escape).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Laporan_Pertemuan_KBM_SMAN25_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast('Rekap Laporan Pertemuan KBM berhasil diunduh (CSV)!');
  };

  // =========================================================================
  // COMPUTED FILTERS
  // =========================================================================
  const filteredStudents = studentRecords.filter((s) => {
    const matchClass = s.className === selectedClass;
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery);
    return matchClass && matchSearch;
  });

  const currentClassStudents = studentRecords.filter((s) => s.className === selectedClass);
  const hadirCount = currentClassStudents.filter((s) => s.attendanceToday === 'Hadir').length;
  const izinCount = currentClassStudents.filter((s) => s.attendanceToday === 'Izin').length;
  const sakitCount = currentClassStudents.filter((s) => s.attendanceToday === 'Sakit').length;
  const alphaCount = currentClassStudents.filter((s) => s.attendanceToday === 'Alpha').length;

  // Flatten chapters across courses for Kelola Materi
  const flattenedMaterials = academicCourses
    .filter((c) => materialCourseFilter === 'ALL' || c.id === materialCourseFilter)
    .flatMap((course) =>
      course.chapters.map((ch) => ({
        courseId: course.id,
        courseName: course.name,
        chapter: ch,
      }))
    );

  // Filtered meeting reports
  const filteredMeetingReports = meetingReports.filter((rep) => {
    if (reportClassFilter !== 'ALL' && !rep.targetClass.includes(reportClassFilter)) return false;
    if (reportSubjectFilter !== 'ALL' && rep.courseId !== reportSubjectFilter) return false;
    if (reportSearchQuery.trim()) {
      const q = reportSearchQuery.toLowerCase();
      return (
        rep.topicTitle.toLowerCase().includes(q) ||
        rep.subject.toLowerCase().includes(q) ||
        rep.learningSummary.toLowerCase().includes(q) ||
        (rep.previousTopic || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const teacherAssignmentSubmissions = state.assignmentSubmissions.filter((sub) => {
    const matchSubject =
      assignments.some((a) => a.id === sub.assignmentId) ||
      teacherScope.subjects.some(
        (subj) =>
          sub.subject.toLowerCase().includes(subj.toLowerCase()) ||
          subj.toLowerCase().includes(sub.subject.toLowerCase())
      );
    const matchClass = !sub.className || assignedClasses.includes(sub.className);
    return matchSubject && matchClass;
  });
  const pendingAssignmentSubmissions = teacherAssignmentSubmissions.filter(
    (s) => s.status === 'Diserahkan'
  );
  const teacherCbtSubmissions = state.cbtSubmissions.filter((sub) =>
    exams.some((ex) => ex.id === sub.examId)
  );
  const activeCBTCount = exams.filter((e) => e.status === 'Sedang Berlangsung').length;
  const avgKktpScore = (
    studentRecords.reduce(
      (acc, s) => acc + Math.round((s.formatif1 + s.formatif2 + s.uhSumatif + s.ptsExam) / 4),
      0
    ) / Math.max(1, studentRecords.length)
  ).toFixed(1);

  return (
    <div className="p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-5 sm:space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {activeTeacherTab === 'ikhtisar' ? (
        <>
          {/* Banner Utama (HANYA tampil di Beranda Dashboard Guru) */}
          <div className="bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-sky-700 text-white rounded-3xl p-5 sm:p-7 shadow-lg relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute right-12 top-6 w-32 h-32 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/30 shadow-md shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-400 text-slate-950 font-black flex items-center justify-center text-2xl shadow-md ring-4 ring-white/30 shrink-0">
                    {currentUser.name.charAt(0)}
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider rounded-md shadow-xs">
                      Pendidik / Guru Pengampu
                    </span>
                    <span className="text-xs text-sky-100 font-mono">NIP: {currentUser.nisn}</span>
                    <span className="text-sky-200 text-xs hidden sm:inline">·</span>
                    <span className="text-xs text-sky-100 font-medium hidden sm:inline">
                      {currentSchool}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
                    Selamat Bertugas, {currentUser.name}
                  </h2>

                  <p className="text-xs sm:text-sm text-sky-100 mt-1 flex flex-wrap items-center gap-2 font-medium">
                    <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded-lg">
                      Pengampu {teacherScope.subjects.join(', ')} ({assignedClasses.join(' & ')})
                    </span>
                    <span className="tabular-nums">
                      · {studentRecords.length} Siswa · {teacherSchedule.length} Sesi/Minggu · {meetingReports.length} Laporan KBM
                    </span>
                  </p>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0">
                <button
                  onClick={() => {
                    handleTabSwitch('laporan');
                    openCreateReportModal();
                  }}
                  className="px-3.5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Laporan Pertemuan</span>
                </button>

                <button
                  onClick={() => {
                    handleTabSwitch('cbt');
                    setIsCreateExamModalOpen(true);
                  }}
                  className="px-3.5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Buat Soal CBT</span>
                </button>

                <button
                  onClick={() => {
                    handleTabSwitch('materi');
                    openAddMaterialModal();
                  }}
                  className="px-3.5 py-2.5 bg-white/20 hover:bg-white/30 text-white font-bold text-xs rounded-xl transition-all backdrop-blur-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Upload className="w-4 h-4" />
                  <span>Unggah Materi</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4 Kotak Ringkasan Statistik */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Total Siswa Diampu
                </span>
                <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950 text-[#0284c7] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {studentRecords.length}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                  Siswa Aktif
                </span>
              </div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <span>{assignedClasses.join(' & ')}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Tugas & Jawaban Masuk
                </span>
                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                  {pendingAssignmentSubmissions.length > 0
                    ? pendingAssignmentSubmissions.length
                    : assignments.length}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                  {pendingAssignmentSubmissions.length > 0 ? 'Perlu Dinilai' : 'Tugas Aktif'}
                </span>
              </div>
              <button
                onClick={() => handleTabSwitch('tugas')}
                className="text-[11px] text-[#0284c7] hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <span>Kelola Tugas & Penilaian</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Ujian CBT & Kuis
                </span>
                <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {exams.length}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                  Paket ({activeCBTCount} Live)
                </span>
              </div>
              <button
                onClick={() => handleTabSwitch('cbt')}
                className="text-[11px] text-emerald-600 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <span>{teacherCbtSubmissions.length} Hasil CBT Siswa</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Laporan & Rerata KKTP
                </span>
                <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400">
                  {avgKktpScore}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                  / 100 · {meetingReports.length} KBM
                </span>
              </div>
              <button
                onClick={() => handleTabSwitch('laporan')}
                className="text-[11px] text-purple-600 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <span>Buka Laporan Pertemuan</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Konten Beranda Dashboard Guru */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 space-y-4">
              {/* Jadwal Mengajar & KBM Berurutan Hari Ini */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#0284c7]" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      Jadwal Mengajar & Alur Pertemuan Hari Ini
                    </h3>
                  </div>
                  <span className="text-xs text-[#0284c7] dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950 px-2.5 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                    {getFormattedToday()}
                  </span>
                </div>

                <div className="space-y-3">
                  {(() => {
                    const todayDay = getWIBNow().dayName;
                    const activeSlot =
                      teacherSchedule.find((s) => s.day === todayDay) || teacherSchedule[0];
                    const matchedCourse = activeSlot
                      ? academicCourses.find(
                          (c) =>
                            c.name.toLowerCase().includes(activeSlot.subject.toLowerCase()) ||
                            activeSlot.subject.toLowerCase().includes(c.name.toLowerCase())
                        ) || academicCourses[0]
                      : academicCourses[0];
                    const nextChapter =
                      matchedCourse?.chapters.find((ch) => !ch.completed) ||
                      matchedCourse?.chapters[0];

                    return activeSlot ? (
                      <div className="p-4 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-md">
                              {activeSlot.day === todayDay ? 'Hari Ini' : activeSlot.day}
                            </span>
                            {nextChapter && (
                              <span className="px-2 py-0.5 bg-sky-100 dark:bg-sky-900 text-[#0284c7] dark:text-sky-300 text-[10px] font-bold rounded-md">
                                Pertemuan Ke-{nextChapter.meetingNumber || 1}
                              </span>
                            )}
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                              Kelas {activeSlot.className || assignedClasses[0]} ·{' '}
                              {activeSlot.subject}
                              {nextChapter ? ` — ${nextChapter.title}` : ''}
                            </h4>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300">
                            {nextChapter?.previousChapterTitle ? (
                              <>
                                Melanjutkan dari:{' '}
                                <span className="font-semibold">
                                  {nextChapter.previousChapterTitle}
                                </span>{' '}
                                ·{' '}
                              </>
                            ) : null}
                            {activeSlot.room} · {activeSlot.periodRange || `${activeSlot.jp || 2} JP`}
                          </p>
                        </div>
                        <div className="text-left sm:text-right shrink-0">
                          <span className="text-xs font-bold text-[#0284c7] block tabular-nums">
                            {activeSlot.time} WIB
                          </span>
                          <button
                            onClick={() => {
                              setEditingReportId(null);
                              setRepCourseId(matchedCourse?.id || 'course_kimia');
                              setRepTargetClass(activeSlot.className || assignedClasses[0]);
                              setRepTimeRange(`${activeSlot.time} WIB`);
                              setRepMeetingNumber(nextChapter?.meetingNumber || 1);
                              setRepTopicTitle(nextChapter?.title || activeSlot.subject);
                              setRepPreviousTopic(nextChapter?.previousChapterTitle || '');
                              syncAttendanceIntoReport(activeSlot.className || assignedClasses[0]);
                              handleTabSwitch('laporan');
                              setIsReportModalOpen(true);
                            }}
                            className="mt-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                          >
                            + Catat Laporan Pertemuan →
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between gap-3">
                        <span className="text-xs text-slate-600 dark:text-slate-300">
                          Belum ada sesi jadwal mengajar terjadwal untuk {teacherScope.subjects.join(', ')}.
                        </span>
                        <button
                          onClick={() => {
                            handleTabSwitch('laporan');
                            openCreateReportModal();
                          }}
                          className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer shrink-0"
                        >
                          + Catat Laporan Pertemuan →
                        </button>
                      </div>
                    );
                  })()}

                  {/* Latest Recorded Meeting Report Preview */}
                  {meetingReports[0] && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ClipboardList className="w-4 h-4 text-emerald-600" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            Laporan KBM Terakhir: {meetingReports[0].subject} · Pertemuan Ke-{meetingReports[0].meetingNumber}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">
                          {meetingReports[0].targetClass} ({meetingReports[0].date})
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        <strong>Topik:</strong> {meetingReports[0].topicTitle} — {meetingReports[0].learningSummary}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                          Hadir: {meetingReports[0].hadirCount} · Izin: {meetingReports[0].izinCount} · Sakit: {meetingReports[0].sakitCount}
                        </span>
                        <button
                          onClick={() => handleTabSwitch('laporan')}
                          className="text-[11px] font-bold text-[#0284c7] hover:underline cursor-pointer"
                        >
                          Lihat Semua Riwayat KBM →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Box Status Pengumpulan Tugas / Nilai Siswa */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      Aktivitas Nilai & Pengumpulan Tugas Siswa Terbaru
                    </h3>
                  </div>
                  <button
                    onClick={() => handleTabSwitch('nilai')}
                    className="text-xs text-[#0284c7] hover:underline font-bold cursor-pointer"
                  >
                    Buka Manajemen Nilai →
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {studentRecords.slice(0, 6).map((student) => (
                    <div key={student.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950 text-[#0284c7] font-bold flex items-center justify-center text-xs">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">
                            {student.name}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            NISN: {student.nisn} ·{' '}
                            <span className="font-semibold text-slate-600 dark:text-slate-300">
                              {student.className}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {student.assignmentSubmitted ? (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                            ✓ Tugas Masuk ({student.assignmentScore || 90}/100)
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full">
                            Belum Mengumpulkan
                          </span>
                        )}

                        <button
                          onClick={() => {
                            setSelectedClass(student.className);
                            handleTabSwitch('nilai');
                            setEditingGradeStudentId(student.id);
                          }}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 text-slate-700 dark:text-slate-300 text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Nilai
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Shortcut CBT & Alat Pendidik */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-emerald-500" />
                    <span>Monitor CBT & Kuis Live</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    {exams.length} Paket
                  </span>
                </div>

                {exams[0] && (
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl space-y-2 border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-2">
                      {exams[0].title}
                    </h4>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                      <div className="flex justify-between">
                        <span>Siswa Selesai:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {exams[0].submittedCount || 0} / {exams[0].totalStudents || studentRecords.length || 72} Siswa
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-1.5 rounded-full"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                ((exams[0].submittedCount || 0) /
                                  Math.max(1, exams[0].totalStudents || studentRecords.length || 72)) *
                                  100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleTabSwitch('cbt')}
                        className="w-full py-1.5 bg-[#0284c7] hover:bg-sky-700 text-white rounded-lg font-bold text-xs transition-colors cursor-pointer text-center"
                      >
                        Buka Kontrol CBT & Rilis Nilai
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-5 shadow-sm space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Alat Pendidik Kurikulum Merdeka</span>
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Seluruh materi, tugas, CBT, dan laporan pertemuan langsung tersimpan permanen dan sinkron ke akun siswa.
                </p>
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => handleTabSwitch('materi')}
                    className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-sky-400" />
                      <span>Kelola Materi Berurutan</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleTabSwitch('laporan')}
                    className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-emerald-400" />
                      <span>Laporan Pertemuan KBM ({meetingReports.length})</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleTabSwitch('tugas')}
                    className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-amber-400" />
                      <span>Kelola Tugas & PR ({assignments.length})</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    onClick={() => handleTabSwitch('presensi')}
                    className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-sky-300" />
                      <span>Rekap Presensi Siswa ({studentRecords.length})</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {/* Clean Header with Breadcrumb */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <button
                  onClick={() => handleTabSwitch('ikhtisar')}
                  className="hover:text-[#0284c7] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Dashboard Guru</span>
                </button>
                <span>/</span>
                <span className="font-bold text-[#0284c7] dark:text-sky-400">
                  {activeTeacherTab === 'jadwal' && 'Jadwal Mengajar (Senin–Jumat)'}
                  {activeTeacherTab === 'nilai' && 'Manajemen Kelas & Nilai Siswa'}
                  {activeTeacherTab === 'cbt' && 'Bank Soal & Jadwal CBT'}
                  {activeTeacherTab === 'materi' && 'Kelola Materi Pembelajaran Berurutan'}
                  {activeTeacherTab === 'laporan' && 'Laporan Pertemuan KBM'}
                  {activeTeacherTab === 'tugas' && 'Kelola Tugas, PR & Penilaian'}
                  {activeTeacherTab === 'presensi' && 'Rekap Presensi Kehadiran Siswa'}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                {activeTeacherTab === 'jadwal' && <CalendarIcon className="w-5 h-5 text-[#0284c7]" />}
                {activeTeacherTab === 'nilai' && <GraduationCap className="w-5 h-5 text-[#0284c7]" />}
                {activeTeacherTab === 'cbt' && <FileText className="w-5 h-5 text-[#0284c7]" />}
                {activeTeacherTab === 'materi' && <BookOpen className="w-5 h-5 text-[#0284c7]" />}
                {activeTeacherTab === 'laporan' && <ClipboardList className="w-5 h-5 text-emerald-600" />}
                {activeTeacherTab === 'tugas' && <Briefcase className="w-5 h-5 text-amber-600" />}
                {activeTeacherTab === 'presensi' && <UserCheck className="w-5 h-5 text-[#0284c7]" />}

                <span>
                  {activeTeacherTab === 'jadwal' && 'Jadwal Mengajar Senin–Jumat & Alur Materi'}
                  {activeTeacherTab === 'nilai' && 'Manajemen Kelas & Penilaian'}
                  {activeTeacherTab === 'cbt' && 'Bank Soal & Jadwal Ujian CBT'}
                  {activeTeacherTab === 'materi' && 'Kelola Bahan Ajar & Modul Berurutan'}
                  {activeTeacherTab === 'laporan' && 'Laporan Pertemuan KBM & Jurnal Mengajar'}
                  {activeTeacherTab === 'tugas' && 'Manajemen Tugas, PR & Koreksi Siswa'}
                  {activeTeacherTab === 'presensi' && 'Rekap Kehadiran Siswa'}
                </span>
              </h2>
            </div>

            <button
              onClick={() => handleTabSwitch('ikhtisar')}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda Dashboard</span>
            </button>
          </div>

          {/* ================================================================= */}
          {/* TAB: JADWAL MENGAJAR (SENIN - JUMAT) & MATERI BERURUTAN           */}
          {/* ================================================================= */}
          {activeTeacherTab === 'jadwal' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Jadwal Mengajar Resmi (Senin–Jumat) · {teacherScope.subjects.join(', ')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Sinkron dengan pengaturan jadwal Admin. Setiap slot otomatis terhubung ke materi pertemuan berurutan dan form laporan KBM.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#0284c7] tabular-nums">
                  {teacherSchedule.length} Sesi / Minggu
                </span>
              </div>

              {teacherSchedule.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Belum ada jadwal mengajar yang ditetapkan pada kelas diampu Anda.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {teacherSchedule.map((slot, idx) => {
                    const matchedCourse = academicCourses.find(
                      (c) =>
                        c.name.toLowerCase().includes(slot.subject.toLowerCase()) ||
                        slot.subject.toLowerCase().includes(c.name.toLowerCase())
                    );
                    const sortedChapters = [...(matchedCourse?.chapters || [])].sort(
                      (a, b) => (a.meetingNumber ?? 999) - (b.meetingNumber ?? 999)
                    );
                    const slotMeetingIdx = teacherSchedule
                      .slice(0, idx + 1)
                      .filter(
                        (s) =>
                          s.className === slot.className &&
                          s.subject.toLowerCase() === slot.subject.toLowerCase()
                      ).length;
                    const linkedChapter =
                      sortedChapters[slotMeetingIdx - 1] || sortedChapters[0];

                    return (
                      <div
                        key={slot.id}
                        className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-bold text-[#0284c7]">{slot.day}</span>
                            <span className="text-slate-300">·</span>
                            <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                              {slot.periodRange || `${slot.jp || 2} JP`} ({slot.time} WIB)
                            </span>
                            <span className="text-slate-300">·</span>
                            <span className="font-bold text-slate-900 dark:text-white">
                              {slot.className}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {slot.subject}{' '}
                            <span className="text-xs font-normal text-slate-500">
                              · {slot.room}
                            </span>
                          </div>
                          {linkedChapter && (
                            <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-[#0284c7]">
                                Pertemuan Ke-{linkedChapter.meetingNumber || slotMeetingIdx}:{' '}
                                {linkedChapter.title}
                              </span>
                              {linkedChapter.previousChapterTitle && (
                                <span className="text-[11px] text-slate-500">
                                  (Melanjutkan dari: {linkedChapter.previousChapterTitle})
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingReportId(null);
                              setRepCourseId(matchedCourse?.id || 'course_kimia');
                              setRepTargetClass(slot.className || assignedClasses[0]);
                              setRepTimeRange(`${slot.time} WIB`);
                              setRepMeetingNumber(linkedChapter?.meetingNumber || slotMeetingIdx);
                              setRepTopicTitle(linkedChapter?.title || slot.subject);
                              setRepPreviousTopic(linkedChapter?.previousChapterTitle || '');
                              syncAttendanceIntoReport(slot.className || assignedClasses[0]);
                              setIsReportModalOpen(true);
                              handleTabSwitch('laporan');
                            }}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                          >
                            + Isi Laporan KBM
                          </button>
                          {matchedCourse && (
                            <button
                              type="button"
                              onClick={() => {
                                setMaterialCourseFilter(matchedCourse.id);
                                handleTabSwitch('materi');
                              }}
                              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
                            >
                              Kelola Materi
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 2: MANAJEMEN KELAS & NILAI                                     */}
          {/* ================================================================= */}
          {activeTeacherTab === 'nilai' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Daftar Siswa &amp; Input Nilai {teacherScope.subjects[0] || 'Kimia Peminatan'} (Tersimpan Permanen ke e-Rapor Siswa)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Pilih kelas untuk mengelola nilai formatif, sumatif, dan PTS ({currentClassStudents.length} Siswa pada {selectedClass}).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700">
                    {assignedClasses.map((cls) => (
                      <button
                        key={cls}
                        onClick={() => setSelectedClass(cls)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          selectedClass === cls
                            ? 'bg-[#0284c7] text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>Kelas {cls}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono tabular-nums ${
                            selectedClass === cls
                              ? 'bg-white/25 text-white'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        >
                          {studentRecords.filter((s) => s.className === cls).length} Siswa
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      triggerToast(
                        `Leger nilai ${selectedClass} (${currentClassStudents.length} Siswa) berhasil diekspor!`
                      )
                    }
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ekspor Nilai ({selectedClass})</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative max-w-sm w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Cari dari ${currentClassStudents.length} siswa di ${selectedClass}...`}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0284c7] text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500">Menampilkan:</span>
                  <span className="font-bold text-[#0284c7] bg-sky-50 dark:bg-sky-950 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800">
                    {selectedClass} ({filteredStudents.length} dari {currentClassStudents.length} Siswa)
                  </span>
                  <span className="text-slate-400 hidden sm:inline">· KKTP: 75</span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                      <th className="p-3 w-10 text-center">No</th>
                      <th className="p-3">Nama Lengkap Siswa</th>
                      <th className="p-3 text-center">Kelas</th>
                      <th className="p-3 text-center">Presensi Hari Ini</th>
                      <th className="p-3 text-center">Tugas</th>
                      <th className="p-3 text-center">Formatif 1</th>
                      <th className="p-3 text-center">Formatif 2</th>
                      <th className="p-3 text-center">UH Sumatif</th>
                      <th className="p-3 text-center">PTS Ujian</th>
                      <th className="p-3">Capaian Pembelajaran (CP)</th>
                      <th className="p-3 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={11} className="p-6 text-center text-slate-400">
                          Tidak ada siswa yang cocok dengan pencarian di {selectedClass}.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((student, idx) => {
                        const isEditing = editingGradeStudentId === student.id;
                        return (
                          <tr
                            key={student.id}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          >
                            <td className="p-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                            <td className="p-3">
                              <span className="font-bold text-slate-900 dark:text-white block">
                                {student.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                NISN: {student.nisn}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 bg-sky-50 dark:bg-sky-950 text-[#0284c7] dark:text-sky-300 font-bold text-[10px] rounded-md">
                                {student.className}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  student.attendanceToday === 'Hadir'
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                    : student.attendanceToday === 'Izin'
                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                    : student.attendanceToday === 'Sakit'
                                    ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {student.attendanceToday}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              {student.assignmentSubmitted ? (
                                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  <span>{student.assignmentScore || 90}</span>
                                </span>
                              ) : (
                                <span className="text-[10px] text-rose-500 font-bold">
                                  Belum Ada
                                </span>
                              )}
                            </td>
                            {(['formatif1', 'formatif2', 'uhSumatif', 'ptsExam'] as const).map(
                              (field) => (
                                <td key={field} className="p-3 text-center font-mono">
                                  {isEditing ? (
                                    <input
                                      type="number"
                                      min={0}
                                      max={100}
                                      defaultValue={student[field]}
                                      className="w-16 px-1.5 py-1 text-center bg-white dark:bg-slate-700 border border-sky-400 rounded font-bold"
                                      onBlur={(e) =>
                                        handleSaveStudentGrade(
                                          student.id,
                                          field,
                                          Number(e.target.value)
                                        )
                                      }
                                    />
                                  ) : (
                                    <span
                                      className={`font-bold ${
                                        field === 'ptsExam'
                                          ? 'text-[#0284c7]'
                                          : student[field] >= 75
                                          ? 'text-slate-800 dark:text-slate-200'
                                          : 'text-rose-600'
                                      }`}
                                    >
                                      {student[field]}
                                    </span>
                                  )}
                                </td>
                              )
                            )}
                            <td className="p-3 min-w-[180px]">
                              {isEditing ? (
                                <input
                                  type="text"
                                  defaultValue={student.capaianPembelajaran || student.notes || ''}
                                  placeholder="Tulis catatan capaian pembelajaran..."
                                  className="w-full px-2 py-1 text-[11px] bg-white dark:bg-slate-700 border border-sky-400 rounded"
                                  onBlur={(e) =>
                                    handleSaveStudentGrade(
                                      student.id,
                                      'capaianPembelajaran',
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                <span className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                                  {student.capaianPembelajaran || student.notes || '—'}
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-center">
                              {isEditing ? (
                                <button
                                  onClick={() => setEditingGradeStudentId(null)}
                                  className="px-2.5 py-1 bg-emerald-600 text-white rounded font-bold text-[10px] cursor-pointer"
                                >
                                  Simpan
                                </button>
                              ) : (
                                <button
                                  onClick={() => setEditingGradeStudentId(student.id)}
                                  className="p-1.5 text-slate-500 hover:text-[#0284c7] hover:bg-sky-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                                  title="Edit Nilai & CP"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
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

          {/* ================================================================= */}
          {/* TAB 3: BANK SOAL & CBT (PERSISTENT + CUSTOM QUESTIONS)            */}
          {/* ================================================================= */}
          {activeTeacherTab === 'cbt' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Bank Soal Mandiri & Jadwal CBT
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Ujian atau kuis yang Anda terbitkan di sini otomatis muncul di menu Ujian CBT Siswa dan hasilnya langsung terekam.
                  </p>
                </div>

                <button
                  onClick={openAddExamModal}
                  className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Buat Paket Soal / Kuis CBT</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exams.map((exam) => {
                  const examSubs = state.cbtSubmissions.filter((s) => s.examId === exam.id);
                  return (
                    <div
                      key={exam.id}
                      className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col justify-between space-y-4 hover:border-sky-300 transition-all"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={exam.status}
                            onChange={(e) => {
                              updateExamStatus(exam.id, e.target.value as ExamItem['status']);
                              triggerToast(`Status ${exam.title} diubah ke ${e.target.value}`);
                            }}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer border-0 focus:outline-none ${
                              exam.status === 'Sedang Berlangsung'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : exam.status === 'Segera Berlangsung'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <option value="Sedang Berlangsung">Sedang Berlangsung</option>
                            <option value="Segera Berlangsung">Segera Berlangsung</option>
                            <option value="Selesai">Selesai</option>
                          </select>

                          <span className="text-[10px] font-mono text-slate-400">
                            {exam.durationMinutes}m · {exam.questions.length} Soal
                          </span>
                        </div>

                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                          {exam.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {exam.targetClass} · {exam.subject}
                          {exam.linkedMeetingNumber ? ` · Pertemuan Ke-${exam.linkedMeetingNumber}` : ''}
                        </p>

                        <div className="text-[11px] text-slate-500 font-mono space-y-0.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                            <span>{exam.dateStr}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{exam.timeStr}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-500">Pengumpulan:</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {exam.submittedCount || 0} / {exam.totalStudents || studentRecords.length || 72} Siswa
                          </span>
                        </div>

                        {examSubs.length > 0 && (
                          <button
                            onClick={() => setViewingExamSubsId(exam.id)}
                            className="w-full py-1.5 px-3 rounded-xl text-xs font-bold bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300 border border-sky-200 dark:border-sky-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Lihat {examSubs.length} Hasil Siswa Live</span>
                          </button>
                        )}

                        <button
                          onClick={() => handleToggleScoreRelease(exam)}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            exam.isScoreReleased
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                          }`}
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>
                            {exam.isScoreReleased
                              ? '✓ Nilai Sudah Dirilis ke Siswa'
                              : 'Rilis Nilai Sekarang'}
                          </span>
                        </button>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => openEditExamModal(exam)}
                            className="flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Edit CBT</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExam(exam)}
                            className="py-1.5 px-2.5 rounded-lg text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 flex items-center justify-center gap-1 cursor-pointer"
                            title="Hapus Paket CBT"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 4: KELOLA MATERI BERURUTAN (SYNC KE SISWA)                    */}
          {/* ================================================================= */}
          {activeTeacherTab === 'materi' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Daftar Materi Pembelajaran Berurutan (Sinkron ke Akun Siswa)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Tambahkan modul bacaan, praktikum virtual, atau kuis dengan urutan pertemuan dan keterkaitan materi sebelumnya.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={materialCourseFilter}
                    onChange={(e) => setMaterialCourseFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    <option value="ALL">Semua Mata Pelajaran ({academicCourses.length})</option>
                    {academicCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.chapters.length})
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() =>
                      openAddMaterialModal(
                        materialCourseFilter === 'ALL' ? defaultCourseId : materialCourseFilter
                      )
                    }
                    className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Materi Baru</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {flattenedMaterials.map(({ courseId, courseName, chapter }) => {
                  const isVisible = chapter.isVisibleToStudents !== false;
                  return (
                    <div
                      key={`${courseId}_${chapter.id}`}
                      className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            chapter.type === 'lab_sim'
                              ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400'
                              : chapter.type === 'kuis'
                              ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                              : 'bg-sky-100 text-[#0284c7] dark:bg-sky-950 dark:text-sky-400'
                          }`}
                        >
                          {chapter.type === 'lab_sim' ? (
                            <FlaskConical className="w-5 h-5" />
                          ) : chapter.type === 'kuis' ? (
                            <HelpCircle className="w-5 h-5" />
                          ) : (
                            <FileText className="w-5 h-5" />
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2 py-0.5 bg-sky-100 dark:bg-sky-950 text-[#0284c7] dark:text-sky-300 text-[10px] font-extrabold rounded-md">
                              Pertemuan Ke-{chapter.meetingNumber || 1}
                            </span>
                            <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold rounded-md">
                              {courseName}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                                isVisible
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                              }`}
                            >
                              {isVisible ? 'Tampil di Siswa' : 'Draft Guru'}
                            </span>
                            {chapter.createdByTeacher && (
                              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-md">
                                Ditambahkan Guru
                              </span>
                            )}
                          </div>

                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {chapter.title}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium">
                              <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>
                                Melanjutkan dari:{' '}
                                <strong className="text-slate-800 dark:text-slate-100">
                                  {chapter.previousChapterTitle || 'Awal Bab / Pertemuan 1'}
                                </strong>
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-[#0284c7] dark:text-sky-400 font-semibold">
                              <ChevronRight className="w-3 h-3 shrink-0" />
                              <span>
                                Kelanjutan berikutnya:{' '}
                                <strong>
                                  {chapter.nextChapterTitle || 'Akhir Bab / Evaluasi Akhir'}
                                </strong>
                              </span>
                            </div>
                          </div>

                          {chapter.contentBody && (
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 max-w-2xl">
                              {chapter.contentBody}
                            </p>
                          )}

                          <div className="text-[10px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono">
                            <span>Kelas: {chapter.targetClass || 'XI MIPA 1 & XI MIPA 2'}</span>
                            <span>·</span>
                            <span>Estimasi belajar: {chapter.duration}</span>
                            <span>·</span>
                            <span>Diunggah: {chapter.uploadDate || 'Nov 2026'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 self-start lg:self-center">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewMaterialState({
                              subjectName: courseName,
                              chapterId: chapter.id,
                            })
                          }
                          className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                          title="Pratinjau tampilan penuh Isi Materi"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Pratinjau</span>
                        </button>

                        <button
                          onClick={() => openEditMaterialModal(courseId, chapter)}
                          className="px-2.5 py-1.5 bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => {
                            updateTeacherMaterial(courseId, chapter.id, {
                              isVisibleToStudents: !isVisible,
                            });
                            triggerToast(
                              !isVisible
                                ? 'Materi kini tampil di halaman siswa!'
                                : 'Materi disembunyikan ke Draft Guru.'
                            );
                          }}
                          className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          {isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isVisible ? 'Sembunyikan' : 'Tampilkan'}</span>
                        </button>

                        <button
                          onClick={() => {
                            deleteTeacherMaterial(courseId, chapter.id);
                            triggerToast(`Materi "${chapter.title}" dihapus.`);
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                          title="Hapus Materi"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 5: LAPORAN PERTEMUAN KBM                                      */}
          {/* ================================================================= */}
          {activeTeacherTab === 'laporan' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Riwayat & Input Laporan Pertemuan KBM
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Catat pelaksanaan belajar mengajar per pertemuan beserta kesinambungan materi, kendala siswa, dan tindak lanjut.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 print:hidden">
                  <button
                    onClick={handleExportMeetingReportsCSV}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh CSV</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak Rekap</span>
                  </button>

                  <button
                    onClick={openCreateReportModal}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Isi Laporan Pertemuan Baru</span>
                  </button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 print:hidden">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={reportSearchQuery}
                    onChange={(e) => setReportSearchQuery(e.target.value)}
                    placeholder="Cari topik, ringkasan, atau mapel..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <select
                  value={reportSubjectFilter}
                  onChange={(e) => setReportSubjectFilter(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                >
                  <option value="ALL">Semua Mata Pelajaran</option>
                  {academicCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <select
                  value={reportClassFilter}
                  onChange={(e) => setReportClassFilter(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                >
                  <option value="ALL">Semua Kelas ({allClassesLabel})</option>
                  {assignedClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      Kelas {cls}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reports List */}
              {filteredMeetingReports.length === 0 ? (
                <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
                  Belum ada laporan pertemuan yang cocok dengan filter saat ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMeetingReports.map((rep) => (
                    <div
                      key={rep.id}
                      className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-[10px] font-black rounded-md">
                              Pertemuan Ke-{rep.meetingNumber}
                            </span>
                            <span className="px-2 py-0.5 bg-sky-100 dark:bg-sky-950 text-[#0284c7] dark:text-sky-300 text-[10px] font-bold rounded-md">
                              {rep.subject}
                            </span>
                            <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold rounded-md">
                              {rep.targetClass}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">
                              {rep.date} · {rep.timeRange}
                            </span>
                          </div>

                          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                            {rep.topicTitle}
                          </h4>

                          {rep.previousTopic && (
                            <p className="text-[11px] font-semibold text-[#0284c7] dark:text-sky-400 flex items-center gap-1">
                              <Link2 className="w-3.5 h-3.5 shrink-0" />
                              <span>Melanjutkan dari pertemuan sebelumnya: {rep.previousTopic}</span>
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 print:hidden shrink-0">
                          <button
                            onClick={() => openEditReportModal(rep)}
                            className="px-2.5 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-700 dark:text-slate-200 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => {
                              deleteMeetingReport(rep.id);
                              triggerToast('Laporan pertemuan dihapus.');
                            }}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                            title="Hapus Laporan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2 border-t border-slate-200/80 dark:border-slate-700/80">
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                            Ringkasan Pembelajaran
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {rep.learningSummary}
                          </p>
                        </div>

                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 block">
                            Keaktifan & Kendala Siswa
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {rep.studentActivityNotes || '-'}
                          </p>
                        </div>

                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 block">
                            Rencana / Tindak Lanjut Berikutnya
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {rep.followUpPlan || '-'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                        <div className="flex flex-wrap items-center gap-3 font-semibold">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            Hadir: {rep.hadirCount}
                          </span>
                          <span className="text-amber-600">Izin: {rep.izinCount}</span>
                          <span className="text-sky-600">Sakit: {rep.sakitCount}</span>
                          <span className="text-rose-600">Alpha: {rep.alphaCount}</span>
                        </div>
                        <span>Dicatat oleh: {rep.teacherName}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 6: KELOLA TUGAS & PR (CREATE + GRADE STUDENT SUBMISSIONS)     */}
          {/* ================================================================= */}
          {activeTeacherTab === 'tugas' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Manajemen Tugas, PR & Koreksi Jawaban Siswa
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Buat tugas baru agar langsung muncul di akun siswa, dan berikan nilai/umpan balik pada tugas yang telah dikirimkan siswa.
                  </p>
                </div>

                <button
                  onClick={openAddAssignmentModal}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Buat Tugas / PR Baru</span>
                </button>
              </div>

              <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
                <button
                  onClick={() => setTugasSubTab('jawaban')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    tugasSubTab === 'jawaban'
                      ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Jawaban Masuk Siswa ({teacherAssignmentSubmissions.length})
                </button>
                <button
                  onClick={() => setTugasSubTab('daftar')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    tugasSubTab === 'daftar'
                      ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Daftar Tugas Diterbitkan ({assignments.length})
                </button>
              </div>

              {tugasSubTab === 'jawaban' ? (
                teacherAssignmentSubmissions.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
                    <Briefcase className="w-8 h-8 text-slate-400 mx-auto" />
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Belum ada jawaban tugas baru yang diunggah siswa.
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Saat siswa mengumpulkan tugas dari halaman Tugas & PR, berkas dan tautannya akan langsung muncul di sini untuk Anda nilai.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {teacherAssignmentSubmissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                sub.status === 'Dinilai'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-sky-100 text-[#0284c7]'
                              }`}
                            >
                              {sub.status}
                              {sub.score !== undefined ? ` · Nilai: ${sub.score}` : ''}
                            </span>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              {sub.studentName} ({sub.className})
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {sub.submissionDate}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#0284c7] dark:text-sky-400">
                            {sub.subject} — {sub.assignmentTitle}
                          </p>
                          <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5">
                            {sub.submittedFileName && (
                              <p>
                                Berkas: <strong>{sub.submittedFileName}</strong> ({sub.fileSize || 'PDF'})
                              </p>
                            )}
                            {sub.submittedLink && (
                              <p className="flex items-center gap-1">
                                <ExternalLink className="w-3 h-3" />
                                <span>Tautan: {sub.submittedLink}</span>
                              </p>
                            )}
                            {sub.submittedText && <p>Jawaban Esai: &quot;{sub.submittedText}&quot;</p>}
                            {sub.studentNotes && <p>Catatan Siswa: &quot;{sub.studentNotes}&quot;</p>}
                            {sub.teacherFeedback && (
                              <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                Umpan Balik Guru: {sub.teacherFeedback}
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setGradingSubmissionId(sub.id);
                            setGradeScoreInput(sub.score ?? 90);
                            setGradeFeedbackInput(sub.teacherFeedback || '');
                          }}
                          className="px-3.5 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                        >
                          {sub.status === 'Dinilai' ? 'Ubah Nilai' : 'Beri Nilai & Feedback'}
                        </button>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {assignments.map((asg) => (
                    <div
                      key={asg.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 bg-sky-100 dark:bg-sky-950 text-[#0284c7] dark:text-sky-300 text-[10px] font-bold rounded-md">
                          {asg.subject}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          {asg.targetClass || 'XI MIPA 1 & 2'}
                          {asg.meetingNumber ? ` · Pertemuan Ke-${asg.meetingNumber}` : ''}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{asg.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {asg.description}
                      </p>
                      <div className="text-[11px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                        <span>Tenggat: {asg.dueDate}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">Maks: {asg.maxScore}</span>
                          <button
                            type="button"
                            onClick={() => openEditAssignmentModal(asg)}
                            className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 text-[#0284c7] rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            title="Edit Tugas"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteAssignment(asg)}
                            className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                            title="Hapus Tugas"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 7: REKAP PRESENSI SISWA                                       */}
          {/* ================================================================= */}
          {activeTeacherTab === 'presensi' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950 text-[#0284c7] dark:text-sky-400 px-2.5 py-0.5 rounded-md">
                      Bulan Aktif: {CURRENT_ACTIVE_MONTH_YEAR}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Kalender Akademik TP {state.systemConfig?.academicYear || '2026/2027'}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1">
                    Rekap Presensi &amp; Kehadiran Siswa (Sinkron Real-Time)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Perubahan status atau presensi selfie siswa langsung tersimpan permanen.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700">
                    {assignedClasses.map((cls) => (
                      <button
                        key={cls}
                        onClick={() => setSelectedClass(cls)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          selectedClass === cls
                            ? 'bg-[#0284c7] text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>Kelas {cls}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono tabular-nums ${
                            selectedClass === cls
                              ? 'bg-white/25 text-white'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        >
                          {studentRecords.filter((s) => s.className === cls).length} Siswa
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const activeDate =
                        NOVEMBER_2026_SCHOOL_DATES.find((d) => d.value === selectedAttendanceDate)
                          ?.shortLabel || '09 Nov 2026';
                      triggerToast(
                        `Laporan presensi ${selectedClass} (${activeDate} - ${currentClassStudents.length} Siswa) berhasil diekspor!`
                      );
                    }}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ekspor Presensi ({selectedClass})</span>
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#0284c7] shrink-0" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pilih Tanggal Presensi:
                  </span>
                  <select
                    value={selectedAttendanceDate}
                    onChange={(e) => {
                      setSelectedAttendanceDate(e.target.value);
                      const found = NOVEMBER_2026_SCHOOL_DATES.find(
                        (d) => d.value === e.target.value
                      );
                      triggerToast(`Menampilkan presensi tanggal: ${found?.label || e.target.value}`);
                    }}
                    className="py-1.5 px-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0284c7] cursor-pointer"
                  >
                    {NOVEMBER_2026_SCHOOL_DATES.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>
                    Menampilkan data aktif:{' '}
                    <strong>
                      {NOVEMBER_2026_SCHOOL_DATES.find((d) => d.value === selectedAttendanceDate)?.label}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                    Hadir ({selectedClass})
                  </span>
                  <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                    {hadirCount} / {currentClassStudents.length} Siswa
                  </p>
                  <span className="text-[10px] text-emerald-600 block">Tervalidasi Kamera Selfie</span>
                </div>

                <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase">
                    Izin Resmi
                  </span>
                  <p className="text-2xl font-black text-amber-700 dark:text-amber-400">
                    {izinCount} Siswa
                  </p>
                  <span className="text-[10px] text-amber-600 block">Surat Terverifikasi</span>
                </div>

                <div className="p-3.5 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-sky-800 dark:text-sky-300 uppercase">
                    Sakit (Dokter)
                  </span>
                  <p className="text-2xl font-black text-sky-700 dark:text-sky-400">
                    {sakitCount} Siswa
                  </p>
                  <span className="text-[10px] text-sky-600 block">Keterangan Dokter</span>
                </div>

                <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-rose-800 dark:text-rose-300 uppercase">
                    Tanpa Keterangan
                  </span>
                  <p className="text-2xl font-black text-rose-700 dark:text-rose-400">
                    {alphaCount} Siswa
                  </p>
                  <span className="text-[10px] text-rose-600 block">Tidak Hadir (Alpha)</span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="p-3 pl-4">No</th>
                      <th className="p-3">Nama Siswa & NISN</th>
                      <th className="p-3">Kelas</th>
                      <th className="p-3">Tanggal Presensi</th>
                      <th className="p-3">Waktu Masuk & Lokasi</th>
                      <th className="p-3">Status Kehadiran</th>
                      <th className="p-3 pr-4 text-center">Ubah Status (Guru)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {currentClassStudents.map((s, idx) => {
                      const activeShortDate =
                        NOVEMBER_2026_SCHOOL_DATES.find((d) => d.value === selectedAttendanceDate)
                          ?.shortLabel || '09 Nov 2026';
                      return (
                        <tr
                          key={s.id}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <td className="p-3 pl-4 text-slate-400 font-mono text-[11px]">{idx + 1}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center text-xs shrink-0">
                                {s.name.charAt(0)}
                              </div>
                              <div>
                                <span className="font-bold text-slate-900 dark:text-white block">
                                  {s.name}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  NISN: {s.nisn}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3">
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold">
                              {s.className}
                            </span>
                          </td>
                          <td className="p-3 font-semibold text-slate-700 dark:text-slate-300 font-mono">
                            {activeShortDate}
                          </td>
                          <td className="p-3 text-[11px]">
                            <div className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                              {s.checkInTime !== '-' ? s.checkInTime : 'Belum Check-In'}
                            </div>
                            <span className="text-[10px] text-slate-400">
                              SMAN 25 (Radius 10-15m)
                            </span>
                          </td>
                          <td className="p-3">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                s.attendanceToday === 'Hadir'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : s.attendanceToday === 'Izin'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                  : s.attendanceToday === 'Sakit'
                                  ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                              }`}
                            >
                              {s.attendanceToday}
                            </span>
                          </td>
                          <td className="p-3 pr-4">
                            <div className="flex items-center justify-center gap-1">
                              {(
                                [
                                  { code: 'H', label: 'Hadir', activeCls: 'bg-emerald-600 text-white' },
                                  { code: 'I', label: 'Izin', activeCls: 'bg-amber-500 text-white' },
                                  { code: 'S', label: 'Sakit', activeCls: 'bg-sky-600 text-white' },
                                  { code: 'A', label: 'Alpha', activeCls: 'bg-rose-600 text-white' },
                                ] as const
                              ).map((btn) => (
                                <button
                                  key={btn.code}
                                  onClick={() => {
                                    const timeForStatus =
                                      btn.label === 'Hadir' ? getWIBNow().timeStr : '-';
                                    updateStudentAttendance(s.id, btn.label, timeForStatus);
                                    triggerToast(`${s.name} ditandai: ${btn.label.toUpperCase()}`);
                                  }}
                                  title={`Setel ${btn.label}`}
                                  className={`w-6 h-6 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                                    s.attendanceToday === btn.label
                                      ? btn.activeCls
                                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {btn.code}
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 1: BUAT PAKET SOAL CBT BARU + QUESTION BUILDER                  */}
      {/* ===================================================================== */}
      {isCreateExamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0284c7]" />
                <span>
                  {editingExamId
                    ? 'Edit Paket Soal / Kuis CBT (Sinkron ke Siswa)'
                    : 'Buat Paket Soal / Kuis CBT Baru (Sinkron ke Siswa)'}
                </span>
              </h4>
              <button
                onClick={() => {
                  setIsCreateExamModalOpen(false);
                  setEditingExamId(null);
                }}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCBT} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mata Pelajaran
                  </label>
                  <select
                    value={newExamSubject}
                    onChange={(e) => setNewExamSubject(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {academicCourses.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Jenis Evaluasi
                  </label>
                  <select
                    value={newExamType}
                    onChange={(e) => setNewExamType(e.target.value as typeof newExamType)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    <option value="Kuis Harian">Kuis Harian</option>
                    <option value="PTS">PTS</option>
                    <option value="PAS">PAS</option>
                    <option value="UKK">UKK</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Judul Ujian / Kuis
                </label>
                <input
                  type="text"
                  required
                  value={newExamTitle}
                  onChange={(e) => setNewExamTitle(e.target.value)}
                  placeholder="Contoh: Kuis Harian: Hidrolisis Garam & Larutan Penyangga"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kelas Sasaran
                  </label>
                  <select
                    value={newExamClass}
                    onChange={(e) => setNewExamClass(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {assignedClasses.length > 1 && (
                      <option value={allClassesLabel}>Semua Kelas Diampu ({allClassesLabel})</option>
                    )}
                    {assignedClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Durasi (Menit)
                  </label>
                  <input
                    type="number"
                    min={5}
                    value={newExamDuration}
                    onChange={(e) => setNewExamDuration(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pertemuan Ke-
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newExamMeetingNum}
                    onChange={(e) => setNewExamMeetingNum(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Status Awal
                  </label>
                  <select
                    value={newExamStatus}
                    onChange={(e) => setNewExamStatus(e.target.value as ExamItem['status'])}
                    className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    <option value="Sedang Berlangsung">Langsung Live</option>
                    <option value="Segera Berlangsung">Terjadwal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tanggal Pelaksanaan
                  </label>
                  <input
                    type="text"
                    value={newExamDate}
                    onChange={(e) => setNewExamDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Waktu / Jam
                  </label>
                  <input
                    type="text"
                    value={newExamTime}
                    onChange={(e) => setNewExamTime(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              {/* Interactive Question Builder */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    Daftar Butir Soal Pilihan Ganda ({newExamQuestions.length} Soal)
                  </span>
                  <button
                    type="button"
                    onClick={handleAddQuestionRow}
                    className="px-2.5 py-1 bg-sky-50 hover:bg-sky-100 text-[#0284c7] rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Tambah Soal</span>
                  </button>
                </div>

                {newExamQuestions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black text-[#0284c7]">
                        Soal #{qIdx + 1}
                      </span>
                      {newExamQuestions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveQuestionRow(qIdx)}
                          className="text-[11px] text-rose-500 hover:underline font-bold cursor-pointer"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={q.text}
                      onChange={(e) =>
                        handleUpdateQuestionField(qIdx, (prev) => ({
                          ...prev,
                          text: e.target.value,
                        }))
                      }
                      placeholder="Tulis pertanyaan soal pilihan ganda..."
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => (
                        <div key={opt.key} className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold w-5">{opt.key}.</span>
                          <input
                            type="text"
                            required
                            value={opt.text}
                            onChange={(e) =>
                              handleUpdateQuestionField(qIdx, (prev) => ({
                                ...prev,
                                options: prev.options.map((o, i) =>
                                  i === optIdx ? { ...o, text: e.target.value } : o
                                ),
                              }))
                            }
                            placeholder={`Opsi ${opt.key}`}
                            className="flex-1 px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <label className="font-bold text-slate-600 dark:text-slate-300">
                        Kunci Jawaban:
                      </label>
                      <select
                        value={q.correctKey}
                        onChange={(e) =>
                          handleUpdateQuestionField(qIdx, (prev) => ({
                            ...prev,
                            correctKey: e.target.value,
                          }))
                        }
                        className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                      >
                        {['A', 'B', 'C', 'D'].map((k) => (
                          <option key={k} value={k}>
                            Opsi {k}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateExamModalOpen(false);
                    setEditingExamId(null);
                  }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  {editingExamId ? 'Simpan Perubahan CBT' : 'Simpan & Terbitkan CBT ke Siswa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 1B: HASIL CBT SISWA LIVE                                        */}
      {/* ===================================================================== */}
      {viewingExamSubsId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                Hasil Pengerjaan CBT Siswa
              </h4>
              <button
                onClick={() => setViewingExamSubsId(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
              {state.cbtSubmissions
                .filter((s) => s.examId === viewingExamSubsId)
                .map((sub) => (
                  <div key={sub.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        {sub.studentName} ({sub.className})
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Benar: {sub.correctCount} / {sub.totalQuestions} · {sub.submittedAt}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-xl font-black text-sm font-mono">
                      {sub.score}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: TAMBAH / EDIT MATERI BERURUTAN                               */}
      {/* ===================================================================== */}
      {isMaterialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-[#0284c7]" />
                <span>
                  {editingMaterialTarget
                    ? 'Edit Materi Pembelajaran'
                    : 'Tambah Materi Pembelajaran Berurutan Baru'}
                </span>
              </h4>
              <button
                onClick={() => setIsMaterialModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMaterial} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mata Pelajaran
                  </label>
                  <select
                    value={matCourseId}
                    disabled={Boolean(editingMaterialTarget)}
                    onChange={(e) => handleMaterialCourseChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold disabled:opacity-60"
                  >
                    {academicCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kelas Sasaran
                  </label>
                  <select
                    value={matTargetClass}
                    onChange={(e) => setMatTargetClass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {assignedClasses.length > 1 && (
                      <option value={allClassesLabel}>{allClassesLabel}</option>
                    )}
                    {assignedClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Judul Materi / Topik Pembelajaran
                  </label>
                  <button
                    type="button"
                    disabled={!matTitle.trim()}
                    onClick={handleAutoGenerateMaterialFromTitle}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-50 hover:bg-sky-100 text-[#0284c7] border border-sky-200 disabled:opacity-40 flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    title="Buat isi materi, tujuan, poin kunci, contoh kasus, dan kuis khusus berdasarkan judul di bawah"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Buat Isi Otomatis dari Judul</span>
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="Contoh: Hidrolisis Garam & Perhitungan pH Campuran Buffer"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Sub-Topik Bahasan (Opsional)
                </label>
                <input
                  type="text"
                  value={matSubTopic}
                  onChange={(e) => setMatSubTopic(e.target.value)}
                  placeholder="Contoh: Analisis pH Garam Asam, Basa & Tetapan Hidrolisis Kh"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pertemuan Ke-
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={matMeetingNumber}
                    onChange={(e) => setMatMeetingNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tipe Materi
                  </label>
                  <select
                    value={matType}
                    onChange={(e) => setMatType(e.target.value as typeof matType)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    <option value="modul_pdf">Modul Bacaan / PDF</option>
                    <option value="lab_sim">Praktikum Virtual</option>
                    <option value="kuis">Latihan / Kuis Pemahaman</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Estimasi Waktu Belajar
                  </label>
                  <input
                    type="text"
                    value={matDuration}
                    onChange={(e) => setMatDuration(e.target.value)}
                    placeholder="25 Menit"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Link2 className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>Melanjutkan Dari Materi Sebelumnya</span>
                </label>
                <select
                  value={matPreviousChapterId}
                  onChange={(e) => setMatPreviousChapterId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                >
                  <option value="">(Materi Awal / Tidak Ada Prasyarat)</option>
                  {availableChaptersForPrev.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Pertemuan Ke-{ch.meetingNumber || 1}: {ch.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Tujuan Pembelajaran Pertemuan (1 baris = 1 tujuan)
                </label>
                <textarea
                  rows={2}
                  value={matObjectivesText}
                  onChange={(e) => setMatObjectivesText(e.target.value)}
                  placeholder={'Mengidentifikasi komponen gaya pada diagram benda bebas\nMenghitung percepatan benda pada bidang miring kasar'}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Isi Ringkasan Materi / Penjelasan Guru
                </label>
                <textarea
                  rows={3}
                  value={matContentBody}
                  onChange={(e) => setMatContentBody(e.target.value)}
                  placeholder="Tuliskan penjelasan lengkap materi agar siswa dapat langsung membacanya di menu Kelas & Materi MIPA..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Poin Kunci Pembelajaran (1 baris = 1 poin)
                </label>
                <textarea
                  rows={2}
                  value={matKeyPointsText}
                  onChange={(e) => setMatKeyPointsText(e.target.value)}
                  placeholder={'Memahami konsep hidrolisis kation dan anion\nMenghitung pH garam terhidrolisis dengan tetapan Kw/Ka'}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 rounded-xl">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Contoh Soal / Studi Kasus
                  </label>
                  <textarea
                    rows={2}
                    value={matExampleQuestion}
                    onChange={(e) => setMatExampleQuestion(e.target.value)}
                    placeholder="Pertanyaan contoh kasus pertemuan..."
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pembahasan Langkah demi Langkah
                  </label>
                  <textarea
                    rows={2}
                    value={matExampleSolution}
                    onChange={(e) => setMatExampleSolution(e.target.value)}
                    placeholder="Langkah penyelesaian dan kesimpulan..."
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/80 dark:border-sky-800/50 rounded-xl">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Latihan Singkat Siswa
                  </label>
                  <textarea
                    rows={2}
                    value={matExercisePrompt}
                    onChange={(e) => setMatExercisePrompt(e.target.value)}
                    placeholder="Soal latihan singkat mandiri..."
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kunci Jawaban Latihan Singkat
                  </label>
                  <textarea
                    rows={2}
                    value={matExerciseAnswer}
                    onChange={(e) => setMatExerciseAnswer(e.target.value)}
                    placeholder="Kunci jawaban dan penjelasan ringkas..."
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Naskah Ringkasan Audio Bacaan (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={matVoiceScript}
                  onChange={(e) => setMatVoiceScript(e.target.value)}
                  placeholder="Opsional — dibacakan saat siswa mengklik tombol Bacakan pada halaman baca materi."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={matVisible}
                  onChange={(e) => setMatVisible(e.target.checked)}
                  className="rounded border-slate-300 text-[#0284c7]"
                />
                <span>Langsung tampilkan materi ini di halaman siswa</span>
              </label>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsMaterialModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0284c7] hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  {editingMaterialTarget ? 'Simpan Perubahan' : 'Publikasikan ke Siswa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 3: BUAT TUGAS / PR BARU                                         */}
      {/* ===================================================================== */}
      {isCreateAssignmentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-amber-500" />
                <span>
                  {editingAssignmentId
                    ? 'Edit Tugas / PR (Sinkron ke Siswa)'
                    : 'Terbitkan Tugas / PR Baru ke Siswa'}
                </span>
              </h4>
              <button
                onClick={() => {
                  setIsCreateAssignmentModalOpen(false);
                  setEditingAssignmentId(null);
                }}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAssignment} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mata Pelajaran
                  </label>
                  <select
                    value={asgSubject}
                    onChange={(e) => setAsgSubject(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {academicCourses.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kelas Sasaran
                  </label>
                  <select
                    value={asgClass}
                    onChange={(e) => setAsgClass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {assignedClasses.length > 1 && (
                      <option value={allClassesLabel}>{allClassesLabel}</option>
                    )}
                    {assignedClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Judul Tugas / PR
                </label>
                <input
                  type="text"
                  required
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  placeholder="Contoh: Analisis Kurva Titrasi Asam Lemah-Basa Kuat"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Batas Waktu (Deadline)
                  </label>
                  <input
                    type="text"
                    value={asgDueDate}
                    onChange={(e) => setAsgDueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pertemuan Ke-
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={asgMeetingNum}
                    onChange={(e) => setAsgMeetingNum(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Skor Maksimal
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    value={asgMaxScore}
                    onChange={(e) => setAsgMaxScore(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Terkait Topik (Opsional)
                  </label>
                  <input
                    type="text"
                    value={asgLinkedTopic}
                    onChange={(e) => setAsgLinkedTopic(e.target.value)}
                    placeholder="Titrasi Asam Basa"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Instruksi Pengerjaan
                </label>
                <textarea
                  rows={3}
                  required
                  value={asgDesc}
                  onChange={(e) => setAsgDesc(e.target.value)}
                  placeholder="Jelaskan instruksi, format file pengumpulan, dan rubrik penilaian..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateAssignmentModalOpen(false);
                    setEditingAssignmentId(null);
                  }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold shadow-sm cursor-pointer"
                >
                  {editingAssignmentId ? 'Simpan Perubahan Tugas' : 'Terbitkan Tugas ke Siswa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 3B: NILAI JAWABAN TUGAS SISWA                                   */}
      {/* ===================================================================== */}
      {gradingSubmissionId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                Penilaian Tugas Siswa
              </h4>
              <button
                onClick={() => setGradingSubmissionId(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSubmissionGrade} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nilai (0 - 100)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={gradeScoreInput}
                  onChange={(e) => setGradeScoreInput(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-black"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Catatan / Umpan Balik Guru
                </label>
                <textarea
                  rows={3}
                  value={gradeFeedbackInput}
                  onChange={(e) => setGradeFeedbackInput(e.target.value)}
                  placeholder="Berikan apresiasi atau catatan perbaikan untuk siswa..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setGradingSubmissionId(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Simpan Nilai Tugas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 4: BUAT / EDIT LAPORAN PERTEMUAN KBM                            */}
      {/* ===================================================================== */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-emerald-600" />
                <span>
                  {editingReportId
                    ? 'Edit Laporan Pertemuan KBM'
                    : 'Form Laporan Pertemuan KBM Baru'}
                </span>
              </h4>
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMeetingReport} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mata Pelajaran
                  </label>
                  <select
                    value={repCourseId}
                    onChange={(e) => {
                      setRepCourseId(e.target.value);
                      if (!editingReportId) suggestPreviousTopicForReport(e.target.value, repTargetClass);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {academicCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kelas
                  </label>
                  <select
                    value={repTargetClass}
                    onChange={(e) => {
                      setRepTargetClass(e.target.value);
                      if (!editingReportId) {
                        suggestPreviousTopicForReport(repCourseId, e.target.value);
                        syncAttendanceIntoReport(e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    {assignedClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                    {assignedClasses.length > 1 && (
                      <option value={allClassesLabel}>{allClassesLabel}</option>
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Pertemuan Ke-
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={repMeetingNumber}
                    onChange={(e) => setRepMeetingNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tanggal Pertemuan
                  </label>
                  <input
                    type="date"
                    required
                    value={repDate}
                    onChange={(e) => setRepDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Waktu / Jam Pelajaran
                  </label>
                  <input
                    type="text"
                    required
                    value={repTimeRange}
                    onChange={(e) => setRepTimeRange(e.target.value)}
                    placeholder="07.15 - 08.45 WIB"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Judul / Topik Materi yang Dibahas
                </label>
                <input
                  type="text"
                  required
                  value={repTopicTitle}
                  onChange={(e) => setRepTopicTitle(e.target.value)}
                  placeholder="Contoh: Praktikum Virtual Titrasi Asam Kuat - Basa Kuat & Kurva Ekuivalen"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Link2 className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>Melanjutkan dari Topik Pertemuan Sebelumnya</span>
                </label>
                <input
                  type="text"
                  value={repPreviousTopic}
                  onChange={(e) => setRepPreviousTopic(e.target.value)}
                  placeholder="Otomatis terisi dari materi/pertemuan sebelumnya..."
                  className="w-full px-3 py-2 bg-sky-50/50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Ringkasan Jalannya Pembelajaran
                </label>
                <textarea
                  rows={3}
                  required
                  value={repSummary}
                  onChange={(e) => setRepSummary(e.target.value)}
                  placeholder="Uraikan metode KBM, konsep utama yang disampaikan, serta capaian kelas..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Catatan Keaktifan & Kendala Siswa
                  </label>
                  <textarea
                    rows={2}
                    value={repActivityNotes}
                    onChange={(e) => setRepActivityNotes(e.target.value)}
                    placeholder="Partisipasi diskusi, siswa yang butuh pendampingan..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Rencana / Tindak Lanjut Pertemuan Berikutnya
                  </label>
                  <textarea
                    rows={2}
                    value={repFollowUp}
                    onChange={(e) => setRepFollowUp(e.target.value)}
                    placeholder="Materi lanjutan, tugas rumah, atau evaluasi kuis berikutnya..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
              </div>

              {/* Kehadiran Kelas */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Rekap Kehadiran Siswa Pertemuan Ini
                  </span>
                  <button
                    type="button"
                    onClick={() => syncAttendanceIntoReport(repTargetClass)}
                    className="text-[11px] font-bold text-[#0284c7] hover:underline cursor-pointer"
                  >
                    Ambil dari Presensi Kelas
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-emerald-700 block mb-0.5">Hadir</label>
                    <input
                      type="number"
                      min={0}
                      value={repHadir}
                      onChange={(e) => setRepHadir(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-amber-600 block mb-0.5">Izin</label>
                    <input
                      type="number"
                      min={0}
                      value={repIzin}
                      onChange={(e) => setRepIzin(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-sky-600 block mb-0.5">Sakit</label>
                    <input
                      type="number"
                      min={0}
                      value={repSakit}
                      onChange={(e) => setRepSakit(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-rose-600 block mb-0.5">Alpha</label>
                    <input
                      type="number"
                      min={0}
                      value={repAlpha}
                      onChange={(e) => setRepAlpha(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm cursor-pointer"
                >
                  {editingReportId ? 'Simpan Perubahan Laporan' : 'Simpan Laporan Pertemuan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {previewMaterialState && (
        <ModulAjarModal
          modul={resolveModulAjar(previewMaterialState.subjectName)}
          initialChapterId={previewMaterialState.chapterId}
          currentUser={currentUser}
          onClose={() => setPreviewMaterialState(null)}
        />
      )}
    </div>
  );
};
