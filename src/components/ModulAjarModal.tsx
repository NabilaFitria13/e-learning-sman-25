import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ModulAjarData, UserProfile } from '../types';
import { P5ProjectModal } from './P5ProjectModal';
import { useLMS } from '../context/LMSContext';
import { getChapterChainContext } from '../services/lmsPersistence';
import { resolveChapterLessonBundle } from '../utils/lessonContentGenerator';

interface ModulAjarModalProps {
  modul: ModulAjarData;
  initialChapterId?: string | null;
  currentUser?: UserProfile;
  onClose: () => void;
  onOpenSimulation?: (simType: 'titrasi_kimia' | 'fisika_newton') => void;
}

const FALLBACK_READER_USER: UserProfile = {
  id: 'usr_siswa_01',
  name: 'Siswa MIPA',
  role: 'siswa_mipa',
  school: 'SMAN 25 Jakarta Barat',
  className: 'XI MIPA 1',
  major: 'MIPA',
  nisn: '0072938192',
  email: 'siswa@sman25jkt.sch.id',
  semester: 'Ganjil 2025/2026',
  academicYear: '2025/2026',
};

export const ModulAjarModal: React.FC<ModulAjarModalProps> = ({
  modul,
  initialChapterId,
  currentUser,
  onClose,
  onOpenSimulation,
}) => {
  const {
    state,
    getCoursesForUser,
    getChapterReadingStatus,
    markChapterReading,
  } = useLMS();

  const readerUser = currentUser || FALLBACK_READER_USER;

  const [selectedChainChapterId, setSelectedChainChapterId] = useState<string | null>(
    initialChapterId || null
  );
  const [selectedMcOptions, setSelectedMcOptions] = useState<Record<string, number>>({});
  const [checkedMc, setCheckedMc] = useState<Record<string, boolean>>({});
  const [revealedReflections, setRevealedReflections] = useState<Record<string, boolean>>({});
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Sinkronkan chapter awal saat modal dibuka dengan topik atau pertemuan berbeda
  useEffect(() => {
    setSelectedChainChapterId(initialChapterId || null);
  }, [modul.id, modul.subject, initialChapterId]);

  // Reset interaksi latihan & audio saat berpindah materi pertemuan
  useEffect(() => {
    setSelectedMcOptions({});
    setCheckedMc({});
    setRevealedReflections({});
    setCopiedFormula(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [selectedChainChapterId, modul.id]);

  // Hentikan audio saat modal ditutup
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Arahkan panduan umum P5 (tanpa chapterId spesifik) ke P5ProjectModal
  const isP5 =
    modul.id === 'modul_p5' ||
    modul.subject?.toLowerCase().includes('p5') ||
    modul.subject?.toLowerCase().includes('pelajar pancasila') ||
    modul.title?.toLowerCase().includes('eco-school') ||
    modul.title?.toLowerCase().includes('jejak karbon');

  const openP5GuideOnly = isP5 && !initialChapterId && !selectedChainChapterId;

  const scopedCourses = getCoursesForUser(readerUser);
  const chapterChain = getChapterChainContext(
    scopedCourses.length > 0 ? scopedCourses : state.courses,
    modul.subject,
    selectedChainChapterId || undefined,
    modul.title
  );

  const activeCourseId = chapterChain?.course.id || modul.id;
  const activeChapter = chapterChain?.currentChapter;
  const activeChapterId = activeChapter?.id || modul.id;

  const readingStatus = getChapterReadingStatus(
    readerUser.id,
    activeChapterId,
    activeChapter?.completed
  );

  // Catat status "Sedang Dipelajari" secara persisten begitu siswa membuka materi yang belum dibaca
  useEffect(() => {
    if (
      openP5GuideOnly ||
      readerUser.role === 'admin' ||
      !activeCourseId ||
      !activeChapterId ||
      readingStatus !== 'belum_dibaca'
    ) {
      return;
    }
    markChapterReading(readerUser.id, activeCourseId, activeChapterId, 'sedang_dipelajari');
  }, [
    openP5GuideOnly,
    readerUser.id,
    readerUser.role,
    activeCourseId,
    activeChapterId,
    readingStatus,
    markChapterReading,
  ]);

  if (openP5GuideOnly) {
    return <P5ProjectModal modul={modul} onClose={onClose} />;
  }

  const chapterBundle = resolveChapterLessonBundle({
    courseName: chapterChain?.course.name || modul.subject,
    author: chapterChain?.course.teacher || modul.author,
    chapter: activeChapter || {
      id: modul.id,
      title: modul.title,
      type: 'modul_pdf',
      duration: modul.duration || '20 Menit',
      completed: false,
      meetingNumber: 1,
    },
    prevChapter: chapterChain?.prevChapter,
    nextChapter: chapterChain?.nextChapter,
    baseModul: modul,
  });

  const totalMeetings = chapterChain?.total || 1;
  const prevChapter = chapterChain?.prevChapter;
  const nextChapter = chapterChain?.nextChapter;
  const isCompleted = readingStatus === 'selesai';

  const bodyTextClass =
    fontScale === 'xlarge'
      ? 'text-[17px] sm:text-lg leading-[1.85]'
      : fontScale === 'large'
        ? 'text-base sm:text-[17px] leading-[1.8]'
        : 'text-[15px] leading-[1.75]';

  const fallbackParagraphs = chapterBundle.contentBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const workedExamplesList =
    chapterBundle.workedExamples && chapterBundle.workedExamples.length > 0
      ? chapterBundle.workedExamples
      : [
          {
            level: 'Tingkat Dasar' as const,
            question: chapterBundle.workedExample.question,
            solution: chapterBundle.workedExample.solution,
          },
        ];

  const practiceQuestionsList =
    chapterBundle.practiceQuestions && chapterBundle.practiceQuestions.length > 0
      ? chapterBundle.practiceQuestions
      : [
          {
            id: `fallback_${activeChapterId}`,
            type: 'pilihan_ganda' as const,
            prompt: chapterBundle.shortExercise.prompt,
            options: chapterBundle.shortExercise.options,
            correctIndex: chapterBundle.shortExercise.correctIndex,
            answerKey: chapterBundle.shortExercise.answerKey,
          },
        ];

  const handleToggleCompleted = () => {
    if (isCompleted) {
      markChapterReading(readerUser.id, activeCourseId, activeChapterId, 'sedang_dipelajari');
    } else {
      markChapterReading(readerUser.id, activeCourseId, activeChapterId, 'selesai');
    }
  };

  const handleNavigateChapter = (targetId?: string) => {
    if (!targetId) return;
    setSelectedChainChapterId(targetId);
    const scrollContainer = document.getElementById('reader-scroll-container');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const sectionsSpoken =
      chapterBundle.detailedSections && chapterBundle.detailedSections.length > 0
        ? chapterBundle.detailedSections
            .map((sec) => {
              const bullets = sec.bulletPoints?.length ? sec.bulletPoints.join('. ') : '';
              return `${sec.heading}. ${sec.body} ${bullets}`;
            })
            .join(' ')
        : chapterBundle.contentBody;

    const spokenText = [
      `${chapterBundle.courseName}. Pertemuan ke-${chapterBundle.meetingNumber}. ${chapterBundle.title}.`,
      `Tujuan Pembelajaran: ${chapterBundle.learningObjectives.join('. ')}.`,
      sectionsSpoken,
      chapterBundle.importantNote ? `Catatan penting: ${chapterBundle.importantNote}.` : '',
      `Rangkuman poin kunci: ${chapterBundle.summaryTakeaways.join('. ')}.`,
    ]
      .filter(Boolean)
      .join(' ');

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = chapterBundle.courseName.toLowerCase().includes('inggris')
      ? 'en-US'
      : 'id-ID';
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(chapterBundle.formulaOrConcept);
      setCopiedFormula(true);
      setTimeout(() => setCopiedFormula(false), 1800);
    } catch {
      setCopiedFormula(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-50 dark:bg-slate-950 flex flex-col animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-lesson-title"
    >
      {/* Top Distraction-Free Reader Bar */}
      <header className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Kembali ke Daftar Materi</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 min-w-0 truncate">
              <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                {chapterBundle.courseName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums shrink-0">
                Pertemuan {chapterBundle.meetingNumber} dari {totalMeetings}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Font Scale Controls */}
            <div
              className="hidden md:inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
              aria-label="Ukuran huruf bacaan"
            >
              {(['normal', 'large', 'xlarge'] as const).map((size, idx) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setFontScale(size)}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                    fontScale === size
                      ? 'bg-white dark:bg-slate-700 text-[#0284c7] dark:text-sky-300 shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {idx === 0 ? 'A' : idx === 1 ? 'A+' : 'A++'}
                </button>
              ))}
            </div>

            {/* Compact Voice Narration Toggle */}
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSpeaking
                  ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-700 text-[#0284c7] dark:text-sky-300'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              title={isSpeaking ? 'Hentikan pembacaan suara' : 'Dengarkan materi'}
            >
              {isSpeaking ? (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="hidden sm:inline">{isSpeaking ? 'Hentikan' : 'Bacakan'}</span>
            </button>

            {/* Primary Completion CTA */}
            <button
              type="button"
              onClick={handleToggleCompleted}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#0284c7] hover:bg-sky-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai Dipelajari'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Focused Reading Canvas */}
      <main
        id="reader-scroll-container"
        className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-10"
      >
        <article className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-2xs p-6 sm:p-10 space-y-9">
          {/* Lesson Identity & Clean Unboxed Metadata */}
          <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5 font-semibold text-[#0284c7] dark:text-sky-400">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{chapterBundle.courseName}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="tabular-nums">
                  Pertemuan ke-{chapterBundle.meetingNumber} dari {totalMeetings}
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isCompleted
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{isCompleted ? 'Selesai Dipelajari' : 'Sedang Dipelajari'}</span>
              </span>
            </div>

            <h1
              id="reader-lesson-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug text-balance"
            >
              {chapterBundle.title}
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {chapterBundle.subTopic}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span>Pengampu: {chapterBundle.author}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Estimasi baca {chapterBundle.duration}</span>
            </div>
          </header>

          {/* A. Tujuan & Indikator Pembelajaran */}
          <section className="space-y-3" aria-labelledby="section-tujuan">
            <h2
              id="section-tujuan"
              className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2"
            >
              <Target className="w-4 h-4 text-[#0284c7] shrink-0" />
              <span>A. Tujuan &amp; Indikator Pembelajaran</span>
            </h2>
            <ol className="space-y-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-4 sm:p-5">
              {chapterBundle.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-md bg-sky-100 dark:bg-sky-900/60 text-[#0284c7] dark:text-sky-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* B. Uraian Materi Lengkap & Mendalam */}
          <section className="space-y-6" aria-labelledby="section-materi">
            <h2
              id="section-materi"
              className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#0284c7] shrink-0" />
              <span>B. Uraian Materi Lengkap &amp; Mendalam</span>
            </h2>

            {chapterBundle.detailedSections && chapterBundle.detailedSections.length > 0 ? (
              <div className="space-y-7">
                {chapterBundle.detailedSections.map((sec, sIdx) => {
                  const secParagraphs = sec.body
                    .split(/\n+/)
                    .map((p) => p.trim())
                    .filter(Boolean);

                  return (
                    <div
                      key={sIdx}
                      className="space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 last:pb-0"
                    >
                      <h3 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-white leading-snug">
                        {sec.heading}
                      </h3>

                      <div className={`space-y-3 text-slate-800 dark:text-slate-200 ${bodyTextClass}`}>
                        {secParagraphs.map((para, pIdx) => (
                          <p key={pIdx} className="whitespace-pre-line">
                            {para}
                          </p>
                        ))}
                      </div>

                      {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                        <ul className="space-y-2 pl-1 pt-1">
                          {sec.bulletPoints.map((bp, bIdx) => (
                            <li
                              key={bIdx}
                              className={`flex items-start gap-2.5 text-slate-700 dark:text-slate-300 ${bodyTextClass}`}
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-[#0284c7] dark:bg-sky-400 shrink-0 mt-2.5"
                              />
                              <span>{bp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.formulaOrNote && (
                        <div className="mt-2 rounded-lg border-l-4 border-[#0284c7] bg-slate-50 dark:bg-slate-800/70 px-4 py-3">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0284c7] dark:text-sky-400 mb-1">
                            Rumus / Kaidah Sub-Bab
                          </span>
                          <p className="font-mono text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 leading-relaxed break-words">
                            {sec.formulaOrNote}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`space-y-4 text-slate-800 dark:text-slate-200 ${bodyTextClass}`}>
                {fallbackParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Highlighted Formula / Core Rule Block */}
            <div className="rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 p-4 sm:p-5 text-slate-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Rumus &amp; Kaidah Utama Pertemuan ke-{chapterBundle.meetingNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyFormula}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  {copiedFormula ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-xs sm:text-sm text-amber-300 leading-relaxed break-words">
                {chapterBundle.formulaOrConcept}
              </p>
            </div>

            {/* Important Note / Misconception Warning Callout */}
            {chapterBundle.importantNote && (
              <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 p-4 sm:p-5 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Catatan Penting &amp; Antisipasi Miskonsepsi
                  </span>
                  <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                    {chapterBundle.importantNote}
                  </p>
                </div>
              </div>
            )}

            {/* Optional Virtual Lab Shortcut only when relevant */}
            {modul.simType && onOpenSimulation && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70">
                <div className="flex items-start gap-2.5">
                  <FlaskConical className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-200 space-y-0.5">
                    <p className="font-bold text-slate-900 dark:text-white">
                      Praktikum Virtual Tersedia untuk Topik Ini
                    </p>
                    <p>
                      Uji langsung variabel dan grafik pengamatan melalui Laboratorium Sains Virtual.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const simTarget = modul.simType!;
                    onClose();
                    onOpenSimulation(simTarget);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Buka Lab Virtual
                </button>
              </div>
            )}
          </section>

          {/* C. Contoh Soal & Pembahasan Langkah demi Langkah */}
          <section className="space-y-4" aria-labelledby="section-contoh">
            <h2
              id="section-contoh"
              className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2"
            >
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
              <span>C. Contoh Soal &amp; Pembahasan Langkah demi Langkah</span>
            </h2>

            <div className="space-y-5">
              {workedExamplesList.map((ex, idx) => {
                const isHots = ex.level.toLowerCase().includes('hots') || ex.level.toLowerCase().includes('analisis');
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 py-3 bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                          Contoh {idx + 1}
                        </span>
                        {ex.title && (
                          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                            · {ex.title}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          isHots
                            ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                            : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {ex.level}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 bg-amber-50/40 dark:bg-amber-950/15 border-b border-slate-200 dark:border-slate-700 space-y-3">
                      {ex.known && (
                        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <span className="font-bold text-slate-900 dark:text-white">Diketahui: </span>
                          <span className="whitespace-pre-line">{ex.known}</span>
                        </div>
                      )}
                      {ex.asked && (
                        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <span className="font-bold text-slate-900 dark:text-white">Ditanya: </span>
                          <span className="whitespace-pre-line">{ex.asked}</span>
                        </div>
                      )}
                      <div className="space-y-1 pt-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                          Permasalahan / Kasus
                        </span>
                        <p className={`text-slate-900 dark:text-white font-medium whitespace-pre-line ${bodyTextClass}`}>
                          {ex.question}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        Langkah Penyelesaian
                      </span>
                      <p
                        className={`text-slate-700 dark:text-slate-200 whitespace-pre-line ${bodyTextClass}`}
                      >
                        {ex.solution}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* D. Rangkuman Poin Kunci & Latihan Pemahaman Mandiri */}
          <section className="space-y-6 pt-1" aria-labelledby="section-rangkuman-latihan">
            <h2
              id="section-rangkuman-latihan"
              className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>D. Rangkuman Poin Kunci &amp; Latihan Pemahaman Mandiri</span>
            </h2>

            {/* Rangkuman Poin Kunci */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Rangkuman Poin Kunci
              </h3>
              <ul className="space-y-2 rounded-xl bg-sky-50/60 dark:bg-sky-950/25 border border-sky-200/80 dark:border-sky-800/70 p-4 sm:p-5">
                {chapterBundle.summaryTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#0284c7] dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Latihan Pemahaman Mandiri (2-3 Pertanyaan Interaktif) */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
                <span>Latihan Pemahaman Mandiri ({practiceQuestionsList.length} Soal)</span>
              </h3>

              {practiceQuestionsList.map((q, qIdx) => {
                if (q.type === 'pilihan_ganda' && q.options && q.options.length > 0) {
                  const pickedIdx = selectedMcOptions[q.id] ?? null;
                  const isChecked = Boolean(checkedMc[q.id]);
                  const correctIdx = q.correctIndex ?? 0;
                  const isRight = pickedIdx !== null && pickedIdx === correctIdx;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 space-y-4 bg-slate-50/70 dark:bg-slate-800/40"
                    >
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7] dark:text-sky-400 tabular-nums">
                          Latihan {qIdx + 1} · Pilihan Ganda Pemahaman
                        </span>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                          {q.prompt}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = pickedIdx === oIdx;
                          const isCorrectOpt = oIdx === correctIdx;

                          let optionStyle =
                            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-300 dark:hover:border-sky-700';

                          if (isChecked) {
                            if (isCorrectOpt) {
                              optionStyle =
                                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                            } else if (isPicked) {
                              optionStyle =
                                'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                            }
                          } else if (isPicked) {
                            optionStyle =
                              'border-[#0284c7] bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 font-semibold';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => {
                                setSelectedMcOptions((prev) => ({ ...prev, [q.id]: oIdx }));
                                setCheckedMc((prev) => ({ ...prev, [q.id]: false }));
                              }}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${optionStyle}`}
                            >
                              <span className="font-bold shrink-0 tabular-nums">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              <span className="leading-snug">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          disabled={pickedIdx === null}
                          onClick={() => setCheckedMc((prev) => ({ ...prev, [q.id]: true }))}
                          className="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-sky-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          Periksa Jawaban
                        </button>

                        {isChecked && (
                          <span
                            className={`text-xs font-bold ${
                              isRight
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {isRight ? 'Jawaban Tepat' : 'Perlu Tinjau Ulang'}
                          </span>
                        )}
                      </div>

                      {isChecked && (
                        <div
                          className={`p-3.5 rounded-xl border text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                            isRight
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                              : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-200'
                          }`}
                        >
                          {q.answerKey}
                        </div>
                      )}
                    </div>
                  );
                }

                const isRevealed = Boolean(revealedReflections[q.id]);

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 space-y-3 bg-white dark:bg-slate-900"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 tabular-nums">
                        Latihan {qIdx + 1} · Refleksi &amp; Uji Pemahaman
                      </span>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                        {q.prompt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedReflections((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                    >
                      {isRevealed ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                          <span>Sembunyikan Pembahasan</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                          <span>Lihat Pembahasan / Kunci Jawaban</span>
                        </>
                      )}
                    </button>

                    {isRevealed && (
                      <div className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                        {q.answerKey}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sequential Footer Navigation: Materi Sebelumnya · Tandai Selesai · Materi Selanjutnya */}
          <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevChapter}
              onClick={() => handleNavigateChapter(prevChapter?.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-left transition-colors cursor-pointer sm:max-w-[34%]"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500 dark:text-slate-300 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Materi Sebelumnya
                </span>
                <span className="block text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  {prevChapter ? prevChapter.title : 'Awal Bab'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={handleToggleCompleted}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#0284c7] hover:bg-sky-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai Dipelajari'}</span>
            </button>

            <button
              type="button"
              disabled={!nextChapter}
              onClick={() => handleNavigateChapter(nextChapter?.id)}
              className="flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-right transition-colors cursor-pointer sm:max-w-[34%]"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Materi Selanjutnya
                </span>
                <span className="block text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  {nextChapter ? nextChapter.title : 'Akhir Bab'}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0284c7] dark:text-sky-400 shrink-0" />
            </button>
          </footer>
        </article>
      </main>
    </div>
  );
};
