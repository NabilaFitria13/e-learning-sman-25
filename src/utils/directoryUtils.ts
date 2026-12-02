import { ClassRombelRecord, ScheduleItem } from '../types';

export type GradeLevelCode = 'X' | 'XI' | 'XII';
export type DirectoryMajor = 'MIPA' | 'IPS';

export function extractGradeLevel(classOrGrade: string): GradeLevelCode {
  const upper = (classOrGrade || '').toUpperCase().trim();
  if (
    upper.startsWith('XII') ||
    upper.includes(' XII') ||
    upper.includes('KELAS 12') ||
    upper.includes('FASE F LANJUT')
  ) {
    return 'XII';
  }
  if (
    upper.startsWith('XI') ||
    upper.includes(' XI') ||
    upper.includes('KELAS 11') ||
    upper.includes('FASE F')
  ) {
    return 'XI';
  }
  return 'X';
}

export function extractMajorLabel(
  className: string,
  explicitMajor?: string
): DirectoryMajor {
  const exp = (explicitMajor || '').toUpperCase().trim();
  if (exp === 'IPS') return 'IPS';
  if (exp === 'MIPA') return 'MIPA';

  const upper = (className || '').toUpperCase();
  if (upper.includes('IPS') || upper.includes('SOSIAL')) return 'IPS';
  return 'MIPA';
}

export function isActiveKbmRoom(
  room: ClassRombelRecord,
  schedulesByClass?: Record<string, ScheduleItem[]>
): boolean {
  if (typeof room.isActiveKbm === 'boolean') {
    return room.isActiveKbm;
  }
  const major = extractMajorLabel(room.name, room.major);
  if (major === 'MIPA' || major === 'IPS') {
    return true;
  }
  return Boolean(schedulesByClass?.[room.name]?.length);
}

export type PhaseLabel = 'Fase E' | 'Fase F' | 'Fase F Lanjut';

export interface StudentAcademicContext {
  rombel: string;
  gradeRoman: GradeLevelCode;
  gradeNumber: '10' | '11' | '12';
  phaseLabel: PhaseLabel;
  major: DirectoryMajor;
  majorShortDesc: string;
  majorProgramTitle: string;
}

export function getPhaseLabelForGrade(grade: GradeLevelCode): PhaseLabel {
  if (grade === 'X') return 'Fase E';
  if (grade === 'XII') return 'Fase F Lanjut';
  return 'Fase F';
}

export function getGradeNumberForRoman(grade: GradeLevelCode): '10' | '11' | '12' {
  if (grade === 'X') return '10';
  if (grade === 'XII') return '12';
  return '11';
}

export function resolveRombelFromClassName(className?: string, explicitMajor?: string): string {
  const raw = (className || '').trim();
  const match = raw.match(/\b(XII|XI|X)\s+(MIPA|IPS)\s+(\d+)\b/i);
  if (match) {
    return `${match[1].toUpperCase()} ${match[2].toUpperCase()} ${match[3]}`;
  }
  const major = extractMajorLabel(raw, explicitMajor);
  const grade = extractGradeLevel(raw);
  if (raw.toUpperCase().includes('2') && grade === 'XI') {
    return `XI ${major} 2`;
  }
  return `${grade} ${major} 1`;
}

export function getStudentAcademicContext(
  userOrClass: { className?: string; major?: string } | string
): StudentAcademicContext {
  const className = typeof userOrClass === 'string' ? userOrClass : userOrClass.className || '';
  const explicitMajor = typeof userOrClass === 'string' ? undefined : userOrClass.major;
  const rombel = resolveRombelFromClassName(className, explicitMajor);
  const gradeRoman = extractGradeLevel(rombel);
  const gradeNumber = getGradeNumberForRoman(gradeRoman);
  const phaseLabel = getPhaseLabelForGrade(gradeRoman);
  const major = extractMajorLabel(rombel, explicitMajor);
  const majorShortDesc =
    major === 'IPS' ? 'Ilmu Pengetahuan Sosial' : 'Sains & Matematika';
  const majorProgramTitle =
    major === 'IPS'
      ? 'Program Peminatan Ilmu Sosial & Humaniora'
      : 'Program Peminatan Sains & Teknologi';

  return {
    rombel,
    gradeRoman,
    gradeNumber,
    phaseLabel,
    major,
    majorShortDesc,
    majorProgramTitle,
  };
}

export function resolveSemesterLabelWithPhase(
  className: string,
  baseSemester?: string
): string {
  const grade = extractGradeLevel(className);
  const phase = getPhaseLabelForGrade(grade);
  const base = (baseSemester || 'Semester Ganjil 2026/2027').trim();
  if (/\(Fase\s+[^)]+\)/i.test(base)) {
    return base.replace(/\(Fase\s+[^)]+\)/i, `(${phase})`);
  }
  return `${base} (${phase})`;
}

export interface TeacherSubjectGroupFlags {
  hasMipa: boolean;
  hasIps: boolean;
  hasUmum: boolean;
  hasPendamping: boolean;
}

export function classifyTeacherSubject(subject: string): keyof TeacherSubjectGroupFlags {
  const s = (subject || '').toLowerCase();
  if (
    s.includes('bimbingan konseling') ||
    s.includes('(bk)') ||
    s.includes('p5') ||
    s.includes('profil pelajar pancasila')
  ) {
    return 'hasPendamping';
  }
  if (
    s.includes('kimia') ||
    s.includes('fisika') ||
    s.includes('biologi') ||
    s.includes('ipa terpadu') ||
    s.includes('matematika peminatan') ||
    s.includes('tingkat lanjut') ||
    s.includes('statistika lanjut') ||
    s.includes('informatika')
  ) {
    return 'hasMipa';
  }
  if (
    s.includes('sosiologi') ||
    s.includes('ekonomi') ||
    s.includes('akuntansi') ||
    s.includes('geografi') ||
    s.includes('antropologi') ||
    s.includes('sejarah peminatan') ||
    s.includes('riset sosial')
  ) {
    return 'hasIps';
  }
  return 'hasUmum';
}

export function getTeacherSubjectGroupFlags(subjects: string[]): TeacherSubjectGroupFlags {
  const flags: TeacherSubjectGroupFlags = {
    hasMipa: false,
    hasIps: false,
    hasUmum: false,
    hasPendamping: false,
  };
  subjects.forEach((subj) => {
    flags[classifyTeacherSubject(subj)] = true;
  });
  return flags;
}
