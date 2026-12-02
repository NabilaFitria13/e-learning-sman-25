import { SubjectCourse } from '../types';

export interface CourseClassificationSummary {
  academicCourses: SubjectCourse[];
  peminatanCourses: SubjectCourse[];
  peminatanMipaCourses: SubjectCourse[];
  peminatanIpsCourses: SubjectCourse[];
  umumCourses: SubjectCourse[];
  companionCourses: SubjectCourse[];
  academicCount: number;
  peminatanCount: number;
  peminatanMipaCount: number;
  peminatanIpsCount: number;
  umumCount: number;
  companionCount: number;
  totalDisplayedCount: number;
  companionLabel: string;
}

export function isCompanionCourse(course: SubjectCourse): boolean {
  if (course.id === 'course_bk' || course.id === 'course_p5' || course.id === 'course_riset') {
    return true;
  }
  if (course.category === 'Pengembangan') return true;
  if (
    course.category !== 'SMA MIPA' &&
    course.category !== 'Umum' &&
    course.scheduleGroup === 'Pengembangan'
  ) {
    return true;
  }
  return false;
}

export function isPeminatanMipaCourse(course: SubjectCourse): boolean {
  if (isCompanionCourse(course)) return false;
  if (course.category === 'SMA MIPA') return true;
  if (course.category === 'SMA IPS' || course.category === 'Umum') return false;
  return course.scheduleGroup === 'Peminatan';
}

export function isPeminatanIpsCourse(course: SubjectCourse): boolean {
  if (isCompanionCourse(course)) return false;
  return course.category === 'SMA IPS';
}

export function formatCompanionCourseLabel(companionCourses: SubjectCourse[]): string {
  if (!companionCourses || companionCourses.length === 0) return 'Pendamping';
  const tags: string[] = [];
  companionCourses.forEach((c) => {
    const lower = c.name.toLowerCase();
    if (c.id === 'course_bk' || lower.includes('bimbingan konseling') || lower.includes('(bk)')) {
      if (!tags.includes('BK')) tags.push('BK');
    } else if (c.id === 'course_p5' || lower.includes('p5') || lower.includes('pelajar pancasila')) {
      if (!tags.includes('P5')) tags.push('P5');
    } else if (c.id === 'course_riset' || lower.includes('riset sosial')) {
      if (!tags.includes('Riset Sosial')) tags.push('Riset Sosial');
    } else {
      tags.push(c.name);
    }
  });
  if (tags.length === 0) return 'Pendamping';
  if (tags.length === 1) return tags[0];
  if (tags.length === 2) return `${tags[0]} & ${tags[1]}`;
  return `${tags.slice(0, -1).join(', ')} & ${tags[tags.length - 1]}`;
}

export function getAcademicAndCompanionCourseSummary(
  courses: SubjectCourse[],
  options?: { includeIps?: boolean }
): CourseClassificationSummary {
  const includeIps = options?.includeIps ?? false;
  const activePool = includeIps
    ? [...(courses || [])]
    : (courses || []).filter((c) => c.category !== 'SMA IPS');

  const companionCourses = activePool.filter(isCompanionCourse);
  const academicCourses = activePool.filter((c) => !isCompanionCourse(c));
  const peminatanMipaCourses = academicCourses.filter(isPeminatanMipaCourse);
  const peminatanIpsCourses = academicCourses.filter(isPeminatanIpsCourse);
  const peminatanCourses = [...peminatanMipaCourses, ...peminatanIpsCourses];
  const umumCourses = academicCourses.filter(
    (c) => !isPeminatanMipaCourse(c) && !isPeminatanIpsCourse(c)
  );

  return {
    academicCourses,
    peminatanCourses,
    peminatanMipaCourses,
    peminatanIpsCourses,
    umumCourses,
    companionCourses,
    academicCount: academicCourses.length,
    peminatanCount: peminatanCourses.length,
    peminatanMipaCount: peminatanMipaCourses.length,
    peminatanIpsCount: peminatanIpsCourses.length,
    umumCount: umumCourses.length,
    companionCount: companionCourses.length,
    totalDisplayedCount: activePool.length,
    companionLabel: formatCompanionCourseLabel(companionCourses),
  };
}
