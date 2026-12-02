import {
  CourseChapter,
  LessonSubSection,
  PracticeQuestionItem,
  WorkedExampleItem,
} from '../../types';

export interface RichChapterInput {
  id: string;
  meetingNumber: number;
  title: string;
  subTopic: string;
  type: CourseChapter['type'] | 'video';
  duration: string;
  completed: boolean;
  videoUrl?: string;
  learningObjectives: string[];
  introBridge: string;
  detailedSections: LessonSubSection[];
  formulaSummary: string;
  importantNote: string;
  keyPoints: string[];
  workedExamples: WorkedExampleItem[];
  practiceQuestions: PracticeQuestionItem[];
  teacherVoiceScript: string;
}

export function defineRichChapter(input: RichChapterInput): CourseChapter {
  const sectionText = input.detailedSections
    .map((sec) => {
      const bullets =
        sec.bulletPoints && sec.bulletPoints.length > 0
          ? '\n' + sec.bulletPoints.map((b) => `• ${b}`).join('\n')
          : '';
      const formula = sec.formulaOrNote ? `\nKaidah/Rumus: ${sec.formulaOrNote}` : '';
      return `${sec.heading}\n${sec.body}${bullets}${formula}`;
    })
    .join('\n\n');

  const contentBody = sectionText;

  const primaryExample = input.workedExamples[0];
  const exampleHeader = [
    primaryExample.known ? `Diketahui: ${primaryExample.known}` : '',
    primaryExample.asked ? `Ditanya: ${primaryExample.asked}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const workedExample = {
    question: primaryExample.question,
    solution: exampleHeader
      ? `${exampleHeader}\nLangkah Penyelesaian:\n${primaryExample.solution}`
      : primaryExample.solution,
  };

  const primaryMc =
    input.practiceQuestions.find((q) => q.type === 'pilihan_ganda' && q.options?.length) ||
    input.practiceQuestions[0];

  const shortExercise = {
    prompt: primaryMc.prompt,
    options: primaryMc.options || [],
    correctIndex: primaryMc.correctIndex ?? 0,
    answerKey: primaryMc.answerKey,
  };

  return {
    id: input.id,
    meetingNumber: input.meetingNumber,
    title: input.title,
    subTopic: input.subTopic,
    type: input.type === 'video' ? 'modul_pdf' : input.type,
    duration: input.duration,
    completed: input.completed,
    learningObjectives: input.learningObjectives,
    introBridge: input.introBridge,
    detailedSections: input.detailedSections,
    formulaSummary: input.formulaSummary,
    importantNote: input.importantNote,
    keyPoints: input.keyPoints,
    contentBody,
    workedExample,
    workedExamples: input.workedExamples,
    shortExercise,
    practiceQuestions: input.practiceQuestions,
    teacherVoiceScript: input.teacherVoiceScript,
  };
}
