import { CourseChapter, ModulAjarData, SubjectCourse } from '../types';
import { FISIKA_LESSONS } from './lessons/fisikaLessons';
import { KIMIA_LESSONS } from './lessons/kimiaLessons';
import { BIOLOGI_LESSONS } from './lessons/biologiLessons';
import { MATEMATIKA_PEM_LESSONS } from './lessons/matematikaPemLessons';
import { MATEMATIKA_WAJIB_LESSONS } from './lessons/matematikaWajibLessons';
import { INFORMATIKA_LESSONS } from './lessons/informatikaLessons';

export const SEQUENTIAL_MIPA_CHAPTERS: Record<string, CourseChapter[]> = {
  course_fisika: FISIKA_LESSONS,
  course_kimia: KIMIA_LESSONS,
  course_bio: BIOLOGI_LESSONS,
  course_mat_pem: MATEMATIKA_PEM_LESSONS,
  course_mat_wajib: MATEMATIKA_WAJIB_LESSONS,
  course_informatika: INFORMATIKA_LESSONS,
};

export const INFORMATIKA_COURSE: SubjectCourse = {
  id: 'course_informatika',
  name: 'Informatika',
  topic: 'Berpikir Komputasional, Struktur Data & Analisis Data',
  category: 'Umum',
  scheduleGroup: 'Wajib',
  teacher: 'Bapak Rizky Pratama, S.Kom, M.T.I',
  grade: 'Kelas 11 SMA',
  coverImage: '/images/hero_school_digital_1793805015402.jpg',
  description:
    'Penguasaan 4 pilar berpikir komputasional, struktur data Stack/Queue/Graph, pembersihan & visualisasi dataset sains, serta keamanan siber dan etika AI.',
  totalModules: 4,
  completedModules: 1,
  interactiveSimType: 'none',
  chapters: SEQUENTIAL_MIPA_CHAPTERS.course_informatika,
};

export const INFORMATIKA_MODUL_AJAR: ModulAjarData = {
  id: 'modul_informatika',
  subject: 'Informatika',
  title: 'Berpikir Komputasional, Struktur Data, Analisis Data & Keamanan Siber',
  grade: 'Kelas XI SMA MIPA (Fase F)',
  phase: 'Fase F (Kurikulum Merdeka SMA)',
  author: 'Bapak Rizky Pratama, S.Kom, M.T.I',
  duration: '2 JP × 45 Menit',
  capaianPembelajaran:
    'Peserta didik mampu menerapkan berpikir komputasional untuk memecahkan persoalan kompleks menggunakan strategi algoritmik dan struktur data (Stack, Queue, Graph), mengolah serta memvisualisasikan dataset ilmiah, dan memahami keamanan siber serta dampak etis teknologi informasi.',
  tujuanPembelajaran: [
    'Menerapkan dekomposisi, pengenalan pola, abstraksi, dan desain algoritma untuk menyelesaikan masalah nyata.',
    'Memilih struktur data Stack, Queue, atau Graph sesuai karakteristik kasus.',
    'Membersihkan dan memvisualisasikan dataset percobaan sains dengan grafik yang tepat.',
    'Menerapkan prinsip keamanan siber, enkripsi dasar, dan etika penggunaan teknologi digital.',
  ],
  materiPokok:
    'Informatika di kelas XI MIPA membekali peserta didik dengan kemampuan problem solving berbasis algoritmik dan analitik data yang terintegrasi dengan riset sains.',
  materiLengkap:
    'Pembelajaran disusun berjenjang mulai dari fondasi Berpikir Komputasional (Pertemuan 1), Struktur Data Linear & Non-Linear (Pertemuan 2), Siklus Pengolahan & Visualisasi Dataset (Pertemuan 3), hingga Keamanan Siber & Etika AI (Pertemuan 4).',
  konsepKunci: [
    { title: '4 Pilar CT', desc: 'Dekomposisi, Pengenalan Pola, Abstraksi, dan Desain Algoritma.' },
    { title: 'LIFO vs FIFO', desc: 'Pemilihan Stack dan Queue untuk manajemen antrean serta tumpukan instruksi.' },
    { title: 'Triad CIA', desc: 'Menjaga kerahasiaan, integritas, dan ketersediaan informasi digital.' },
  ],
  quizCheck: {
    question:
      'Struktur data yang memproses data pertama yang masuk sebagai data pertama yang keluar (FIFO) adalah...',
    options: ['Stack', 'Queue', 'Tree', 'Graph'],
    correctIndex: 1,
    explanation: 'Queue (Antrean) menerapkan prinsip First-In, First-Out (FIFO).',
  },
};
