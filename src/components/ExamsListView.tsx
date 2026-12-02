import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  Calendar, 
  Play, 
  Lock, 
  UserCheck,
  CheckCircle2,
  X,
  Search,
  Link2,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { ExamItem, UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import { getChapterChainContext } from '../services/lmsPersistence';
import { getStudentAcademicContext } from '../utils/directoryUtils';

interface ExamsListViewProps {
  currentUser: UserProfile;
  onStartExam: (exam: ExamItem) => void;
  onNavigateToCourse?: (courseId: string, subjectName?: string, chapterId?: string) => void;
}

export const ExamsListView: React.FC<ExamsListViewProps> = ({
  currentUser,
  onStartExam,
  onNavigateToCourse,
}) => {
  const { state, getExamsForUser, getStudentCBTSubmission } = useLMS();
  const [filterType, setFilterType] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [monitoringExam, setMonitoringExam] = useState<ExamItem | null>(null);

  const isTeacher = currentUser.role === 'guru';
  const studentCtx = getStudentAcademicContext(currentUser);

  const userRoleExams = getExamsForUser(currentUser);

  const filteredExams = userRoleExams.filter((exam) => {
    const matchesFilter = filterType === 'Semua' || exam.status === filterType;
    const matchesSearch = exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          exam.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Title & Filter Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-[#0284c7] uppercase tracking-wider">
            Computer Based Test (CBT) · {studentCtx.rombel}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
            Ujian &amp; Asesmen CBT Siswa Kelas {studentCtx.gradeNumber} {studentCtx.major}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari mapel atau ujian..."
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          {/* Filter Buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl text-xs font-semibold overflow-x-auto">
            {['Semua', 'Sedang Berlangsung', isTeacher ? 'Selesai' : 'Segera Berlangsung'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterType(status)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                  filterType === status
                    ? 'bg-white text-[#0284c7] font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CBT Anti-Cheat Notice Card */}
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sky-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0284c7] text-white flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">
              Integritas & Tata Tertib CBT Online SMAN 25
            </h4>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              Sistem menyimpan hasil pengerjaan ujian secara otomatis ke server sekolah serta mendeteksi perpindahan tab browser.
            </p>
          </div>
        </div>

        <span className="text-[11px] font-bold bg-white text-[#0284c7] border border-sky-200 px-3 py-1.5 rounded-lg shrink-0">
          Proctoring SMAN 25 Aktif
        </span>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => {
          const isOngoing = exam.status === 'Sedang Berlangsung';
          const isFinished = exam.status === 'Selesai';
          const studentSub = !isTeacher
            ? getStudentCBTSubmission(exam.id, currentUser.id, currentUser.nisn)
            : undefined;

          return (
            <div
              key={exam.id}
              className={`bg-white rounded-2xl border shadow-2xs transition-all p-5 flex flex-col justify-between space-y-4 ${
                studentSub ? 'border-emerald-300 bg-emerald-50/10' : 'border-slate-200/80 hover:border-sky-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      studentSub
                        ? 'bg-emerald-100 text-emerald-800'
                        : isOngoing
                        ? 'bg-sky-100 text-[#0284c7]'
                        : isFinished
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {studentSub ? `Selesai Dikerjakan · Nilai ${studentSub.score}` : exam.status}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-slate-400">
                    {exam.type}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0284c7] block">
                      {exam.subject}
                    </span>
                    {exam.linkedMeetingNumber && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                        Pertemuan Ke-{exam.linkedMeetingNumber}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug mt-0.5">
                    {exam.title}
                  </h3>
                  <span className="text-[11px] text-slate-400 block mt-1">
                    Sasaran: {exam.targetClass}
                    {exam.createdByTeacher ? ` · Pengampu: ${exam.createdByTeacher}` : ''}
                  </span>
                </div>

                {/* Sequential Topic Chain Block */}
                {(() => {
                  const chain = getChapterChainContext(
                    state.courses,
                    exam.courseId || exam.subject,
                    exam.linkedChapterId || exam.linkedMeetingNumber,
                    exam.linkedTopic
                  );
                  if (!chain) return null;
                  return (
                    <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-200/80 space-y-1 text-[10px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0284c7] truncate">
                          Pertemuan Ke-{chain.currentChapter.meetingNumber || 1}: {chain.currentChapter.title}
                        </span>
                        {!isTeacher && onNavigateToCourse && (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateToCourse(chain.course.id, chain.course.name, chain.currentChapter.id)
                            }
                            className="font-bold text-[#0284c7] hover:underline flex items-center gap-0.5 shrink-0 cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Materi</span>
                          </button>
                        )}
                      </div>
                      <p className="text-slate-600 flex items-center gap-1 truncate">
                        <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">
                          Melanjutkan dari:{' '}
                          <strong className="text-slate-800">
                            {exam.previousTopic || chain.prevChapter?.title || 'Awal Bab / Pertemuan 1'}
                          </strong>
                        </span>
                      </p>
                      <p className="text-sky-900 flex items-center gap-1 truncate">
                        <ArrowRight className="w-3 h-3 text-[#0284c7] shrink-0" />
                        <span className="truncate">
                          Kelanjutan berikutnya:{' '}
                          <strong className="text-[#0284c7]">
                            {exam.nextTopic || chain.nextChapter?.title || 'Akhir Bab / Evaluasi Akhir'}
                          </strong>
                        </span>
                      </p>
                    </div>
                  );
                })()}

                {/* Info Pills */}
                <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 text-xs text-slate-600 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Tanggal:
                    </span>
                    <span className="font-medium text-slate-800">{exam.dateStr}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      Waktu & Durasi:
                    </span>
                    <span className="font-medium text-slate-800">{exam.timeStr} ({exam.durationMinutes} Menit)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      {isTeacher ? 'Status Jawaban:' : 'Jumlah Soal:'}
                    </span>
                    <span className="font-bold text-[#0284c7] tabular-nums">
                      {isTeacher
                        ? `${exam.submittedCount}/${exam.totalStudents} Siswa Selesai`
                        : `${exam.questions.length} Butir Soal`}
                    </span>
                  </div>
                  {studentSub && (
                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
                      <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Hasil Tersimpan:
                      </span>
                      <span className="font-extrabold text-emerald-700 tabular-nums">
                        {studentSub.score} / 100 ({studentSub.correctCount}/{studentSub.totalQuestions} Benar)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Start Button */}
              <div className="pt-2">
                {isTeacher ? (
                  <button
                    onClick={() => setMonitoringExam(exam)}
                    className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#0284c7] hover:bg-sky-700 text-white flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Periksa Jawaban Siswa</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onStartExam(exam)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer ${
                      studentSub
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : isOngoing
                        ? 'bg-[#0284c7] hover:bg-sky-700 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {studentSub ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Lihat Pembahasan & Nilai ({studentSub.score})</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{isOngoing ? 'Lanjutkan Masuk CBT' : 'Mulai Pengerjaan Ujian'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Monitoring Modal for Teacher */}
      {monitoringExam && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0284c7] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-sky-200">Monitoring CBT Langsung</span>
                <h3 className="text-base font-bold">{monitoringExam.title}</h3>
              </div>
              <button
                onClick={() => setMonitoringExam(null)}
                className="p-1.5 hover:bg-white/20 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 max-h-[65vh] overflow-y-auto space-y-3">
              {state.cbtSubmissions.filter((s) => s.examId === monitoringExam.id).length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  Belum ada pengumpulan CBT baru pada sesi ini ({monitoringExam.submittedCount} rekap terdahulu tercatat).
                </div>
              ) : (
                state.cbtSubmissions
                  .filter((s) => s.examId === monitoringExam.id)
                  .map((sub) => (
                    <div
                      key={sub.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900 block">{sub.studentName}</span>
                        <span className="text-[11px] text-slate-500">
                          {sub.className} · Dikirim {sub.submittedAt}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-black text-emerald-600 tabular-nums">{sub.score}</span>
                        <span className="block text-[10px] text-slate-500">
                          {sub.correctCount}/{sub.totalQuestions} benar
                        </span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
