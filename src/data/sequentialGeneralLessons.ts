import { CourseChapter } from '../types';
import { BAHASA_INDO_LESSONS, BAHASA_INGGRIS_LESSONS } from './lessons/bahasaLessons';
import { SEJARAH_LESSONS, PPKN_LESSONS } from './lessons/sosialHumanioraLessons';
import { AGAMA_LESSONS, PJOK_LESSONS, SENI_LESSONS } from './lessons/agamaPjokSeniLessons';
import { BK_LESSONS, P5_LESSONS } from './lessons/bkP5Lessons';

export const SEQUENTIAL_GENERAL_CHAPTERS: Record<string, CourseChapter[]> = {
  course_bindo: BAHASA_INDO_LESSONS,
  course_bing: BAHASA_INGGRIS_LESSONS,
  course_sejarah: SEJARAH_LESSONS,
  course_ppkn: PPKN_LESSONS,
  course_agama: AGAMA_LESSONS,
  course_pjok: PJOK_LESSONS,
  course_seni: SENI_LESSONS,
  course_bk: BK_LESSONS,
  course_p5: P5_LESSONS,
};
