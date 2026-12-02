export type Role = 'admin' | 'guru' | 'siswa_mipa';

export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  school: string;
  className: string;
  major: 'MIPA' | 'IPS';
  nisn: string;
  avatarUrl?: string;
  email: string;
  phone?: string;
  parentPhone?: string;
  bio?: string;
  semester: string;
  academicYear: string;
  assignedSubject?: string;
  assignedClasses?: string[];
  jobTitle?: string;
}

export interface OnlineClassSession {
  id: string;
  subject: string;
  title: string;
  teacher: string;
  timeRange: string;
  status: 'live' | 'upcoming' | 'completed';
  roomCode: string;
  targetClass: string;
  topicSummary: string;
  activeParticipantsCount: number;
}

export interface ModulAjarData {
  id: string;
  subject: string;
  title: string;
  grade: string;
  phase: string; // e.g. "Fase F (Kelas XI SMA MIPA)"
  author: string;
  duration: string;
  capaianPembelajaran?: string;
  tujuanPembelajaran: string[];
  materiPokok: string;
  materiLengkap?: string;
  subBabMateri?: {
    judul: string;
    isi: string;
    poinPenting?: string[];
    contohAplikasi?: string;
  }[];
  rangkumanMateri?: string[];
  contohKasus?: {
    pertanyaan: string;
    pembahasan: string;
  };
  tipsBelajar?: string;
  formulaOrDiagram?: string;
  glosarium?: { istilah: string; arti: string }[];
  lkpd?: {
    judulAktivitas: string;
    alatBahan: string[];
    langkahKerja: string[];
    pertanyaanDiskusi: string[];
  };
  konsepKunci: { title: string; desc: string }[];
  quizCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  simType?: 'titrasi_kimia' | 'fisika_newton';
}

export interface ExamItem {
  id: string;
  title: string;
  subject: string;
  type: 'PTS' | 'PAS' | 'UKK' | 'Kuis Harian';
  targetClass: string;
  dateStr: string;
  timeStr: string;
  durationMinutes: number;
  status: 'Sedang Berlangsung' | 'Segera Berlangsung' | 'Selesai';
  submittedCount?: number;
  totalStudents?: number;
  isScoreReleased?: boolean;
  averageScore?: number;
  createdByTeacher?: string;
  courseId?: string;
  linkedChapterId?: string;
  linkedMeetingNumber?: number;
  linkedTopic?: string;
  previousTopic?: string;
  nextTopic?: string;
  questions: ExamQuestion[];
}

export interface ExamQuestion {
  id: number;
  text: string;
  codeSnippet?: string;
  options: { key: string; text: string }[];
  correctKey: string;
  explanation: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  category: 'Ujian' | 'Hari Nasional' | 'Praktikum' | 'Rapat' | 'Kegiatan';
  time: string;
  date: string;
  dateKey?: string;
  location: string;
  targetClass?: string;
  description?: string;
  sourceExamId?: string;
  subject?: string;
  isCustom?: boolean;
}

export interface LessonSubSection {
  heading: string;
  body: string;
  formulaOrNote?: string;
  bulletPoints?: string[];
}

export interface WorkedExampleItem {
  level: 'Tingkat Dasar' | 'Tingkat Analisis / HOTS';
  title?: string;
  question: string;
  known?: string;
  asked?: string;
  solution: string;
}

export interface PracticeQuestionItem {
  id: string;
  type: 'pilihan_ganda' | 'refleksi';
  prompt: string;
  options?: string[];
  correctIndex?: number;
  answerKey: string;
}

export interface CourseChapter {
  id: string;
  meetingNumber?: number;
  title: string;
  subTopic?: string;
  previousChapterId?: string;
  previousChapterTitle?: string;
  nextChapterId?: string;
  nextChapterTitle?: string;
  type: 'modul_pdf' | 'lab_sim' | 'kuis';
  duration: string;
  completed: boolean;
  teacherVoiceScript?: string;
  learningObjectives?: string[];
  introBridge?: string;
  detailedSections?: LessonSubSection[];
  formulaSummary?: string;
  importantNote?: string;
  keyPoints?: string[];
  contentBody?: string;
  workedExample?: {
    question: string;
    solution: string;
  };
  workedExamples?: WorkedExampleItem[];
  shortExercise?: {
    prompt: string;
    options?: string[];
    correctIndex?: number;
    answerKey: string;
  };
  practiceQuestions?: PracticeQuestionItem[];
  targetClass?: string;
  uploadDate?: string;
  fileSize?: string;
  readCount?: number;
  totalTarget?: number;
  isVisibleToStudents?: boolean;
  createdByTeacher?: string;
}

export interface SubjectCourse {
  id: string;
  name: string;
  topic?: string;
  category: 'SMA MIPA' | 'SMA IPS' | 'Umum' | 'Pengembangan';
  scheduleGroup?: 'Peminatan' | 'Wajib' | 'Pengembangan';
  teacher: string;
  grade: string;
  coverImage: string;
  description: string;
  totalModules: number;
  completedModules: number;
  interactiveSimType?: 'titrasi_kimia' | 'fisika_newton' | 'none';
  chapters: CourseChapter[];
}

export interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  targetClass?: string;
  dueDate: string;
  status: 'Belum Dikumpulkan' | 'Diserahkan' | 'Dinilai';
  score?: number;
  maxScore: number;
  description: string;
  teacherFeedback?: string;
  teacher?: string;
  submissionDate?: string;
  submittedFileName?: string;
  submittedLink?: string;
  submittedText?: string;
  studentNotes?: string;
  fileSize?: string;
  courseId?: string;
  linkedChapterId?: string;
  meetingNumber?: number;
  linkedTopic?: string;
  previousTopic?: string;
  nextTopic?: string;
  createdByTeacher?: string;
  createdByStudentId?: string;
}

export interface ScheduleItem {
  id: string;
  className?: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  time: string;
  subject: string;
  teacher: string;
  room: string;
  status: 'Selesai' | 'Berlangsung' | 'Akan Datang';
  jp?: number;
  periodRange?: string;
  category?: 'Peminatan MIPA' | 'Peminatan IPS' | 'Mata Pelajaran Wajib' | 'Pengembangan & P5' | 'Pembiasaan & Istirahat' | 'Bimbingan Konseling (BK)' | 'Projek Penguatan P5';
  isBreak?: boolean;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  dateKey?: string;
  dayName: string;
  checkInTime: string;
  checkOutTime?: string;
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';
  location: string;
  photoUrl?: string;
  notes?: string;
}

export interface StudentGradeRecord {
  id: string;
  name: string;
  nisn: string;
  gender?: 'L' | 'P';
  status?: 'Aktif' | 'Nonaktif';
  className: string;
  gradeLevel?: 'X' | 'XI' | 'XII';
  major?: 'MIPA' | 'IPS';
  attendanceToday: 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';
  checkInTime: string;
  assignmentSubmitted: boolean;
  assignmentScore?: number;
  formatif1: number;
  formatif2: number;
  uhSumatif: number;
  ptsExam: number;
  notes: string;
  capaianPembelajaran?: string;
}

export interface TeacherDirectoryRecord {
  id: string;
  name: string;
  nip: string;
  email: string;
  phone?: string;
  subjects: string[];
  assignedClasses: string[];
  isHomeroomTeacher?: boolean;
  homeroomClass?: string;
  status: 'Aktif' | 'Cuti' | 'Nonaktif';
}

export interface ClassRombelRecord {
  id: string;
  name: string;
  major: 'MIPA' | 'IPS';
  gradeLevel: string;
  homeroomTeacher: string;
  room: string;
  capacity: number;
  isActiveKbm?: boolean;
}

export interface SchoolSystemConfig {
  schoolName: string;
  npsn: string;
  academicYear: string;
  activeSemester: string;
  curriculumName: string;
  attendanceStartTime: string;
  attendanceLateThreshold: string;
  attendanceEndTime?: string;
  gpsRadiusMeters: number;
  cbtStrictMode: boolean;
}

export interface DemoAccount {
  id: string;
  user: UserProfile;
  password: string;
  label: string;
  roleBadge: string;
}

export interface MeetingReport {
  id: string;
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
  createdAt: string;
}

export interface CBTSubmission {
  id: string;
  examId: string;
  examTitle: string;
  subject: string;
  studentId: string;
  studentNisn?: string;
  studentName: string;
  className: string;
  answers: Record<number, string>;
  correctCount: number;
  totalQuestions: number;
  score: number;
  submittedAt: string;
}

export interface AssignmentSubmissionRecord {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  subject: string;
  studentId: string;
  studentNisn?: string;
  studentName: string;
  className: string;
  status: 'Diserahkan' | 'Dinilai';
  submittedFileName?: string;
  fileSize?: string;
  submittedText?: string;
  studentNotes?: string;
  submittedLink?: string;
  submissionDate: string;
  score?: number;
  teacherFeedback?: string;
}

export interface PersistedUserProfile {
  name?: string;
  email?: string;
  phone?: string;
  parentPhone?: string;
  bio?: string;
  avatarUrl?: string;
  updatedAt: string;
}

export interface PersistedUIPreferences {
  isDarkMode?: boolean;
  themeMode?: 'light' | 'dark' | 'system';
  language?: 'id' | 'en';
  fontSize?: 'normal' | 'large' | 'extra';
  layoutDensity?: 'comfortable' | 'compact';
  showLearningTips?: boolean;
  autoOpenModul?: boolean;
  notifySchedule?: boolean;
  notifyAssignments?: boolean;
  notifyExams?: boolean;
  notifyGrades?: boolean;
  soundChime?: boolean;
  voiceEnabled?: boolean;
  voiceRate?: number;
}

export interface CounselingSession {
  id: string;
  topic: string;
  counselor: string;
  dateStr: string;
  timeStr: string;
  location: string;
  format: 'Tatap Muka di Ruang BK' | 'Virtual Google Meet' | 'Konseling Tertutup';
  status: 'Menunggu Konfirmasi' | 'Terjadwal' | 'Selesai';
  notes?: string;
  category: 'Akademik & Nilai' | 'Karier & PTN' | 'Pribadi & Sosial' | 'Manajemen Belajar';
}

export interface StudentNote {
  id: string;
  date: string;
  counselor: string;
  title: string;
  content: string;
  recommendations: string[];
  category: string;
}

export interface UserCounselingData {
  sessions: CounselingSession[];
  notes: StudentNote[];
}

export interface UserCheckInStatus {
  checkedIn: boolean;
  timeStr: string;
  checkOutTime?: string;
  status: 'Hadir' | 'Izin' | 'Sakit';
  photoUrl?: string;
  notes?: string;
  dateStr: string;
  dateKey?: string;
}

export type ReadingProgressStatus = 'belum_dibaca' | 'sedang_dipelajari' | 'selesai';

export interface ChapterReadingProgressItem {
  status: 'sedang_dipelajari' | 'selesai';
  lastReadAt: string;
}

export interface PersistedLMSState {
  version: number;
  updatedAt: string;
  courses: SubjectCourse[];
  examsByRole: Record<string, ExamItem[]>;
  assignmentsByRole: Record<string, AssignmentItem[]>;
  agendasByRole?: Record<string, AgendaItem[]>;
  deletedExamAgendaIds?: string[];
  deletedCourseIds?: string[];
  deletedChapterIds?: string[];
  deletedStudentIds?: string[];
  deletedTeacherIds?: string[];
  deletedClassRoomIds?: string[];
  deletedAgendaIds?: string[];
  deletedAssignmentIds?: string[];
  deletedExamIds?: string[];
  meetingReports: MeetingReport[];
  studentRecords: StudentGradeRecord[];
  teacherRecords?: TeacherDirectoryRecord[];
  classRooms?: ClassRombelRecord[];
  schedulesByClass?: Record<string, ScheduleItem[]>;
  systemConfig?: SchoolSystemConfig;
  userProfiles?: Record<string, PersistedUserProfile>;
  uiPreferences?: PersistedUIPreferences;
  counselingByUser?: Record<string, UserCounselingData>;
  studentProgress: Record<string, Record<string, boolean>>;
  readingProgress?: Record<string, Record<string, ChapterReadingProgressItem>>;
  cbtSubmissions: CBTSubmission[];
  assignmentSubmissions: AssignmentSubmissionRecord[];
  attendanceLogs: Record<string, AttendanceRecord[]>;
  todayAttendanceByUser: Record<string, UserCheckInStatus>;
}


