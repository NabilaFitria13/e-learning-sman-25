import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const MATEMATIKA_PEM_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_mp1',
    meetingNumber: 1,
    title: 'Limit Fungsi Trigonometri: Identitas Dasar & Penyelesaian Bentuk Tak Tentu',
    subTopic: 'Sifat Limit sin(ax)/(bx) & tan(ax)/(bx), Manipulasi 1 - cos(ax) = 2·sin²(½ax) & Substitusi Nol Tak Tentu',
    type: 'video',
    duration: '24 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menjelaskan syarat pemakaian identitas dasar limit trigonometri (variabel x menuju 0 dan sudut dalam satuan radian).',
      'Menghitung limit fungsi trigonometri menggunakan rasio koefisien sin(ax)/(bx) = a/b dan tan(ax)/(bx) = a/b.',
      'Mengubah bentuk tak tentu 0/0 yang memuat fungsi cosinus menggunakan identitas 1 - cos(kx) = 2·sin²(½kx) atau rumus selisih cosinus.',
      'Menyelesaikan limit fungsi trigonometri untuk x → c (c ≠ 0) dengan teknik substitusi pemisalan y = x - c.',
    ],
    introBridge:
      'Pada pertemuan ke-1 Matematika Tingkat Lanjut Kelas XI MIPA ini, kita memulai fondasi Analisis Kalkulus: Limit Fungsi Trigonometri. Keterampilan mengurai bentuk tak tentu 0/0 pada fungsi sinus, kosinus, dan tangen ini menjadi kunci utama untuk menurunkan rumus turunan fungsi trigonometri pada Pertemuan ke-2. Dalam sains dan teknik, limit trigonometri digunakan pada analisis gelombang harmonik sederhana di fisika, pengolahan sinyal audio digital, dan aproksimasi sudut kecil pada ayunan bandul serta optika lensa.',
    detailedSections: [
      {
        heading: '1. Teorema Dasar Limit Trigonometri Menuju Nol (Sudut Radian)',
        body:
          'Langkah pertama mengevaluasi limit apa pun selalu substitusi langsung nilai x. Apabila hasilnya bilangan riil terdefinisi (bukan 0/0, ∞/∞, atau ∞ - ∞), angka tersebut langsung menjadi jawabannya! Namun apabila substitusi langsung menghasilkan bentuk tak tentu 0/0, faktor pembuat nol wajib dieliminasi menggunakan teorema dasar limit trigonometri pada sudut kecil dalam satuan RADIAN:\nlim(x→0) (sin x / x) = 1 dan lim(x→0) (x / sin x) = 1, yang dibuktikan secara geometris melalui Teorema Apit (Squeeze Theorem) luas juring dan segitiga pada lingkaran satuan.\n\nDari teorema induk ini lahir rumus perluasan cepat:\n• lim(x→0) sin(ax) / (bx) = a / b  dan  lim(x→0) tan(ax) / (bx) = a / b.\n• lim(x→0) sin(ax) / sin(bx) = a / b  dan  lim(x→0) tan(ax) / tan(bx) = a / b  dan  lim(x→0) sin(ax) / tan(bx) = a / b.\nIngat bahwa sifat pencoretan koefisien a/b HANYA berlaku untuk pasangan suku perkalian-pembagian sin, tan, dan aljabar linear menuju nol; JANGAN pernah menyederhanakan fungsi cos(ax) dengan cara yang sama karena cos(0) = 1 ≠ 0!',
        formulaOrNote: 'lim(x→0) sin(ax)/(bx) = a/b | lim(x→0) tan(ax)/(bx) = a/b | lim(x→0) cos(0) = 1 (Bukan 0!)',
      },
      {
        heading: '2. Strategi Eliminasi Bentuk Kosinus 1 - cos(ax) & Rumus Jumlah-Selisih',
        body:
          'Ketika pembilang atau penyebut mengandung bentuk (1 - cos(ax)) atau (cos(ax) - cos(bx)), substitusi x = 0 menghasilkan 1 - 1 = 0 sehingga menjadi penyebab bentuk tak tentu 0/0. Karena kosinus tidak memiliki rumus perbandingan langsung sin(x)/x, ubahlah bentuk kosinus menjadi sinus memakai identitas sudut rangkap:\n• cos(2θ) = 1 - 2·sin²(θ) ➔ 1 - cos(kx) = 2·sin²(½kx) = 2·sin(½kx)·sin(½kx).\n• cos(kx) - 1 = -2·sin²(½kx).\n• cos(A) - cos(B) = -2·sin(½(A + B))·sin(½(A - B)).\nPerhatikan bahwa faktor (1 - cos(kx)) setara dengan pangkat DUA faktor sinus, sehingga memerlukan penyebut berderajat dua (x²) untuk menyeimbangkannya!',
        formulaOrNote: '1 - cos(kx) = 2·sin²(½kx) | cos A - cos B = -2·sin((A+B)/2)·sin((A-B)/2)',
        bulletPoints: [
          'Cek keseimbangan derajat nol: 1 faktor sin/tan/x di pembilang membutuhkan 1 faktor sin/tan/x di penyebut; (1 - cos x) dihitung 2 faktor!',
          'Jika terdapat penjumlahan sin/tan dalam pembilang, faktorkan atau pecah pecahan terlebih dahulu sebelum menerapkan sifat limit.',
        ],
      },
      {
        heading: '3. Penyelesaian Limit Trigonometri untuk x → c (c ≠ 0)',
        body:
          'Bagaimana bila soal meminta limit saat x → π/4, x → 2, atau x → π/2 yang masih menghasilkan 0/0? Prinsipnya adalah menggeser titik limit kembali menuju 0 melalui substitusi variabel baru u = x - c, sehingga ketika x → c maka u → 0. Ganti seluruh x menjadi (u + c), terapkan identitas sudut berelasi atau selisih dua sudut (sin(A±B), cos(A±B)), lalu faktorkan hingga muncul bentuk sin(ku)/u yang siap dievaluasi.',
      },
    ],
    formulaSummary:
      'lim(x→0) sin(ax)/(bx) = a/b | tan(ax)/(bx) = a/b | 1 - cos(ax) = 2·sin²(½ax) | cos A - cos B = -2·sin(½(A+B))·sin(½(A-B))',
    importantNote:
      'Kesalahan paling sering: Menganggap lim(x→0) (1 - cos 4x) / (2x) sama dengan suatu bilangan bukan nol! Karena (1 - cos 4x) = 2·sin²(2x) berderajat dua sedangkan penyebut 2x hanya berderajat satu, hasil limitnya adalah 0. Penyebutnya harus berderajat x² agar menghasilkan nilai konstan tak nol.',
    keyPoints: [
      'Selalu uji substitusi langsung terlebih dahulu; sifat limit khusus hanya dipakai jika muncul bentuk tak tentu 0/0.',
      'Teorema sin(ax)/(bx) = a/b dan tan(ax)/(bx) = a/b hanya sah jika x → 0 dalam ukuran radian.',
      'Ubah ekspresi (1 - cos kx) menjadi 2·sin²(½kx) agar pangkat dan faktor pembuat nolnya terlihat jelas.',
      'Untuk x → c (c ≠ 0), lakukan pemisalan u = x - c agar limit bergeser ke u → 0.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Limit Tak Tentu Memuat Bentuk 1 - cos(4x)',
        known: 'Fungsi f(x) = (1 - cos 4x) / (x · tan 2x) dengan x mendekati 0.',
        asked: 'Nilai lim(x→0) [(1 - cos 4x) / (x · tan 2x)].',
        question:
          'Hitunglah nilai dari lim(x→0) (1 - cos 4x) / (x · tan 2x) beserta langkah manipulasi identitas trigonometrinya!',
        solution:
          '1. Cek substitusi x = 0: (1 - cos 0) / (0 · tan 0) = (1 - 1) / 0 = 0/0 (bentuk tak tentu).\n' +
          '2. Ubah pembilang memakai identitas 1 - cos(4x) = 2·sin²(2x) = 2·sin(2x)·sin(2x).\n' +
          '3. Tulis ulang dan pasangkan faktornya satu per satu:\n' +
          '   lim(x→0) [2 · (sin 2x / x) · (sin 2x / tan 2x)].\n' +
          '4. Evaluasi masing-masing suku: 2 × (2/1) × (2/2) = 2 × 2 × 1 = 4.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Limit Pergeseran Variabel x → 2 Memuat Faktorisasi Aljabar dan Identitas Kosinus',
        known: 'Fungsi f(x) = [(x² - 5x + 6) · tan(2x - 4)] / [(x + 2) · (1 - cos(2x - 4))] untuk x → 2.',
        asked: 'Nilai eksak limit tersebut dengan metode substitusi u = x - 2.',
        question:
          'Tentukan nilai eksak dari lim(x→2) [(x² - 5x + 6) · tan(2x - 4)] / [(x + 2) · (1 - cos(2x - 4))] menggunakan teknik pergeseran variabel!',
        solution:
          '1. Cek substitusi x = 2: pembilang = (4 - 10 + 6)·tan(0) = 0; penyebut = 4·(1 - cos 0) = 0 (bentuk tak tentu 0/0).\n' +
          '2. Faktorkan pembilang x² - 5x + 6 = (x - 2)(x - 3) dan ubah 1 - cos(2(x - 2)) = 2·sin²(x - 2).\n' +
          '3. Misalkan u = x - 2 (ketika x → 2, maka u → 0 dan x - 3 = u - 1, x + 2 = u + 4):\n' +
          '   lim(u→0) [u · (u - 1) · tan(2u)] / [(u + 4) · 2 · sin²(u)].\n' +
          '4. Pisahkan faktor non-nol terhadap faktor pembuat nol:\n' +
          '   = lim(u→0) [(u - 1) / (2·(u + 4))] · [u / sin(u)] · [tan(2u) / sin(u)].\n' +
          '5. Evaluasi tiap faktor saat u → 0: (-1 / (2·4)) × (1/1) × (2/1) = (-1/8) × 1 × 2 = -1/4.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp1_1',
        type: 'pilihan_ganda',
        prompt:
          'Nilai dari lim(x→0) [sin 6x + tan 2x] / [4x - sin 2x] adalah...',
        options: ['2', '3', '4', '6'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (4). Bagi pembilang dan penyebut dengan x: [(sin 6x / x) + (tan 2x / x)] / [4 - (sin 2x / x)] = (6 + 2) / (4 - 2) = 8 / 2 = 4.',
      },
      {
        id: 'pq_mp1_2',
        type: 'refleksi',
        prompt:
          'Mengapa kita TIDAK boleh langsung memakai rasio koefisien a/b pada soal lim(x→0) [cos 4x / (2x)]?',
        answerKey:
          'Pembahasan: Karena saat x = 0 nilai cos(0) = 1 (bukan 0). Pembilang menuju 1 sedangkan penyebut menuju 0, sehingga nilainya divergen (tak hingga), bukan bentuk tak tentu 0/0.',
      },
      {
        id: 'pq_mp1_3',
        type: 'refleksi',
        prompt:
          'Bagaimana langkah pertama mengubah lim(x→0) [cos 5x - cos x] / x² sebelum menghitung koefisiennya?',
        answerKey:
          'Pembahasan: Gunakan rumus selisih kosinus cos A - cos B = -2·sin(½(A+B))·sin(½(A-B)) menjadi -2·sin(3x)·sin(2x), lalu bagi x² menghasilkan -2 × 3 × 2 = -12.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Matematika Tingkat Lanjut kelas 11 MIPA. Hari ini kita membahas Limit Fungsi Trigonometri, mulai dari sifat perbandingan sinus dan tangen menuju nol, hingga trik mengubah satu minus kosinus menjadi dua sinus kuadrat setengah sudut.',
  }),

  defineRichChapter({
    id: 'ch_mp2',
    meetingNumber: 2,
    title: 'Turunan Fungsi Trigonometri & Aturan Rantai Fungsi Majemuk',
    subTopic: 'Penurunan Turunan sin/cos/tan dari Limit, Aturan Perkalian-Pembagian & Chain Rule Berantai',
    type: 'modul_pdf',
    duration: '26 Menit',
    completed: true,
    learningObjectives: [
      'Menjelaskan penurunan rumus turunan dasar f(x) = sin x dan f(x) = cos x dari definisi limit selisih pada Pertemuan ke-1.',
      'Menghafal dan membuktikan enam rumus turunan dasar trigonometri (sin, cos, tan, cot, sec, csc).',
      'Menerapkan aturan hasil kali (u·v)\' dan hasil bagi (u/v)\' pada kombinasi fungsi aljabar dan trigonometri.',
      'Menyelesaikan turunan fungsi trigonometri berpangkat maupun bersudut majemuk menggunakan Aturan Rantai (Chain Rule) secara runtut.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Limit Fungsi Trigonometri: Identitas Dasar & Penyelesaian Bentuk Tak Tentu", pada pertemuan ke-2 ini kita menggunakan limit trigonometri untuk mendefinisikan Turunan Fungsi Trigonometri sebagai laju perubahan sesaat. Penguasaan aturan rantai trigonometri ini menjadi prasyarat mutlak untuk menentukan gradien garis singgung, titik balik maksimum-minimum gelombang, serta laju perubahan sudut pada Pertemuan ke-3. Dalam teknologi, turunan trigonometri dipakai untuk menghitung kecepatan piston mesin kendaraan dan laju perubahan tegangan arus bolak-balik (AC).',
    detailedSections: [
      {
        heading: '1. Dari Definisi Limit ke Enam Turunan Dasar Trigonometri',
        body:
          'Menurut definisi kalkulus, turunan pertama f\'(x) = lim(h→0) [f(x + h) - f(x)] / h. Untuk f(x) = sin x, dengan identitas sin(x + h) = sin x·cos h + cos x·sin h, kita peroleh:\nf\'(x) = lim(h→0) [sin x·(cos h - 1)/h + cos x·(sin h / h)]. Dari Pertemuan 1 kita ketahui bahwa lim(h→0) (cos h - 1)/h = 0 dan lim(h→0) sin h / h = 1, sehingga terbukti d/dx(sin x) = cos x!\n\nMelalui proses limit dan aturan pembagian (tan x = sin x / cos x), diperoleh enam rumus turunan dasar trigonometri (satuan x dalam radian):\n• d/dx(sin x) = cos x\n• d/dx(cos x) = -sin x\n• d/dx(tan x) = sec² x\n• d/dx(cot x) = -csc² x\n• d/dx(sec x) = sec x · tan x\n• d/dx(csc x) = -csc x · cot x\nTrik menghafal cepat: setiap fungsi yang berawalan huruf "c" (cos, cot, csc) hasil turunannya selalu bertanda NEGATIF!',
        formulaOrNote: '(sin x)\'=cos x | (cos x)\'=-sin x | (tan x)\'=sec² x | (cot x)\'=-csc² x | (sec x)\'=sec x·tan x | (csc x)\'=-csc x·cot x',
      },
      {
        heading: '2. Aturan Perkalian, Pembagian & Aturan Rantai (Chain Rule)',
        body:
          'Bila sebuah fungsi merupakan hasil kali dua fungsi u(x)·v(x), turunannya adalah u\'·v + u·v\'; bila hasil bagi u(x)/v(x), turunannya adalah (u\'·v - u·v\') / v². Sementara untuk fungsi komposisi seperti y = sin³(4x² - 1), bayangkan tiga lapisan "kulit bawang" dari LUAR ke DALAM:\n1. Lapisan Pangkat Terluar: turunkan pangkatnya [uⁿ]\' = n·uⁿ⁻¹.\n2. Lapisan Fungsi Trigonometri: turunkan fungsi trigonometrinya (misal sin w ➔ cos w).\n3. Lapisan Sudut Terdalam: kalikan dengan turunan sudutnya w\'.\nSecara ringkas dirumuskan: d/dx[sinⁿ(u)] = n · sinⁿ⁻¹(u) · cos(u) · u\'. Lakukan langkah dari luar ke dalam satu demi satu agar tidak ada faktor turunan sudut yang terlewat!',
        formulaOrNote: 'd/dx[sinⁿ(u)] = n·sinⁿ⁻¹(u)·cos(u)·u\' | d/dx[cosⁿ(u)] = -n·cosⁿ⁻¹(u)·sin(u)·u\'',
      },
      {
        heading: '3. Penyederhanaan Hasil Turunan Menggunakan Identitas Sudut Rangkap',
        body:
          'Dalam soal pilihan ganda atau pembuktian fisika, hasil turunan sering disajikan dalam bentuk paling ringkas memakai identitas trigonometri, terutama 2·sin θ·cos θ = sin(2θ) dan cos² θ - sin² θ = cos(2θ), serta 1 + tan² θ = sec² θ. Contohnya, turunan y = sin²(3x) menghasilkan 2·sin(3x)·cos(3x)·3 = 3·sin(6x). Kemampuan menyederhanakan ekspresi akhir ini mencegah kebingungan saat mencocokkan jawaban.',
      },
    ],
    formulaSummary:
      '(sin u)\' = cos(u)·u\' | (cos u)\' = -sin(u)·u\' | (tan u)\' = sec²(u)·u\' | (u·v)\' = u\'v + uv\' | (u/v)\' = (u\'v - uv\')/v²',
    importantNote:
      'Kesalahan paling umum saat mengerjakan Aturan Rantai: Lupa mengalikan dengan turunan sudut terdalam u\', atau menurunkan pangkat dan fungsi trigonometri sekaligus tanpa menahan isi di dalam kurung tetap utuh pada langkah pertama!',
    keyPoints: [
      'Fungsi trigonometri berawalan huruf "c" (cos, cot, csc) selalu menghasilkan turunan negatif.',
      'Aturan Rantai menurunkan fungsi berlapis secara berurutan dari pangkat terluar ➔ trigonometri ➔ sudut terdalam.',
      'Untuk bentuk hasil kali u(x)·v(x), gunakan rumus u\'·v + u·v\' sebelum menyederhanakan.',
      'Identitas sin(2θ) = 2·sin θ·cos θ sering digunakan untuk meringkas turunan sin²(u) atau cos²(u).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Turunan Pertama Fungsi Trigonometri Berpangkat Memakai Aturan Rantai',
        known: 'Fungsi f(x) = cos³(4x - π).',
        asked: 'Turunan pertama f\'(x) dalam bentuk sudut rangkap yang ringkas.',
        question:
          'Tentukan turunan pertama dari fungsi f(x) = cos³(4x - π), lalu sederhanakan hasilnya menggunakan identitas sudut rangkap!',
        solution:
          '1. Identifikasi tiga lapisan fungsi: Pangkat 3 ➔ cos(u) ➔ sudut u = 4x - π (dengan u\' = 4).\n' +
          '2. Terapkan Aturan Rantai dari luar ke dalam:\n' +
          '   • Turunkan pangkat: 3 · cos²(4x - π).\n' +
          '   • Kalikan turunan cos: · [-sin(4x - π)].\n' +
          '   • Kalikan turunan sudut u\': · 4.\n' +
          '3. Gabungkan: f\'(x) = -12 · cos²(4x - π) · sin(4x - π).\n' +
          '4. Sederhanakan memakai 2·sin θ·cos θ = sin(2θ): f\'(x) = -6 · cos(4x - π) · sin(8x - 2π).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Gabungan Aturan Hasil Kali, Aturan Rantai & Evaluasi Nilai Titik Tertentu',
        known: 'f(x) = (x² + 1) · sin(2x) + tan(3x - 3π/4).',
        asked: 'Nilai f\'(π/4).',
        question:
          'Diketahui fungsi gabungan f(x) = (x² + 1) · sin(2x) + tan(3x - 3π/4). Hitunglah nilai eksak dari turunan pertamanya saat x = π/4, yaitu f\'(π/4)!',
        solution:
          '1. Turunkan suku pertama memakai aturan hasil kali (u = x² + 1 ➔ u\' = 2x; v = sin 2x ➔ v\' = 2 cos 2x):\n' +
          '   • d/dx[(x² + 1)·sin(2x)] = 2x·sin(2x) + (x² + 1)·2·cos(2x).\n' +
          '2. Turunkan suku kedua memakai aturan rantai tangen:\n' +
          '   • d/dx[tan(3x - 3π/4)] = 3 · sec²(3x - 3π/4).\n' +
          '3. Gabungkan f\'(x) = 2x·sin(2x) + 2(x² + 1)·cos(2x) + 3·sec²(3x - 3π/4).\n' +
          '4. Substitusi x = π/4:\n' +
          '   • 2x = π/2 ➔ sin(π/2) = 1 dan cos(π/2) = 0.\n' +
          '   • 3x - 3π/4 = 3π/4 - 3π/4 = 0 ➔ sec(0) = 1 / cos(0) = 1 ➔ sec²(0) = 1.\n' +
          '5. Hitung nilai akhir: f\'(π/4) = 2(π/4)·(1) + 2(π²/16 + 1)·(0) + 3·(1) = π/2 + 3.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp2_1',
        type: 'pilihan_ganda',
        prompt:
          'Jika f(x) = sin⁴(2x), maka turunan pertamanya f\'(x) dapat dinyatakan sebagai...',
        options: [
          '4·cos³(2x)',
          '8·sin³(2x)·cos(2x)',
          '4·sin³(2x)·cos(2x)',
          '8·sin²(2x)·cos(2x)',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. f\'(x) = 4·sin³(2x) · cos(2x) · 2 = 8·sin³(2x)·cos(2x) = 4·sin²(2x)·sin(4x).',
      },
      {
        id: 'pq_mp2_2',
        type: 'refleksi',
        prompt:
          'Mengapa turunan dari y = sin(30°) bernilai 0, bukan cos(30°)?',
        answerKey:
          'Pembahasan: Karena sin(30°) = 0,5 merupakan konstanta numerik tanpa variabel x, dan turunan dari setiap konstanta terhadap x selalu nol.',
      },
      {
        id: 'pq_mp2_3',
        type: 'refleksi',
        prompt:
          'Buktikan secara aljabar menggunakan aturan pembagian (u/v)\' bahwa d/dx(tan x) = sec² x!',
        answerKey:
          'Pembahasan: tan x = sin x / cos x. Maka turunannya = [(cos x)(cos x) - (sin x)(-sin x)] / cos² x = (cos² x + sin² x) / cos² x = 1 / cos² x = sec² x.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua Matematika Tingkat Lanjut, kita menurunkan enam rumus turunan trigonometri dan menguasai Aturan Rantai untuk fungsi berpangkat serta sudut majemuk dari lapisan terluar hingga sudut terdalam.',
  }),

  defineRichChapter({
    id: 'ch_mp3',
    meetingNumber: 3,
    title: 'Aplikasi Turunan Trigonometri: Garis Singgung Kurva & Nilai Stasioner',
    subTopic: 'Gradien Garis Singgung & Normal, Interval Naik-Turun, Titik Stasioner & Uji Turunan Kedua',
    type: 'video',
    duration: '24 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menentukan gradien dan persamaan garis singgung maupun garis normal kurva trigonometri di suatu absis tertentu.',
      'Menentukan interval fungsi naik (f\'(x) > 0) dan fungsi turun (f\'(x) < 0) pada domain sudut trigonometri tertutup.',
      'Menemukan titik-titik stasioner dengan menyelesaikan persamaan trigonometri f\'(x) = 0.',
      'Mengklasifikasikan jenis ekstrem (maksimum lokal, minimum lokal, atau titik belok) menggunakan uji garis bilangan f\'(x) atau uji turunan kedua f\'\'(x).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Turunan Fungsi Trigonometri & Aturan Rantai Fungsi Majemuk", pada pertemuan ke-3 ini kita menerjemahkan arti geometris dan optimasi dari turunan pertama serta kedua. Kemampuan mencari sudut kemiringan maksimum, talang air berkapasitas terbesar, serta garis singgung kurva periodik merupakan aplikasi nyata kalkulus dalam desain jembatan lengkung, arsitektur atap gelombang, dan optimasi daya panel surya sepanjang hari.',
    detailedSections: [
      {
        heading: '1. Gradien Garis Singgung (m_s) & Garis Normal (m_n)',
        body:
          'Secara geometris, nilai turunan pertama di absis x₁, yaitu f\'(x₁), menyatakan GRADIEN garis singgung kurva y = f(x) tepat di titik singgung (x₁, y₁). Apabila garis singgung berpotongan dengan kurva di (x₁, y₁) dan membentuk sudut tegak lurus, garis tersebut dinamakan Garis Normal dengan syarat perkalian gradien m_s · m_n = -1 (sehingga m_n = -1 / m_s, selama m_s ≠ 0).\n\nSetelah memperoleh pasangan titik singgung (x₁, y₁ = f(x₁)) dan gradien m, persamaan garis lurus disusun dengan rumus: y - y₁ = m(x - x₁). Apabila dua garis sejajar, gradiennya sama (m₁ = m₂); bila tegak lurus, m₁ · m₂ = -1.',
        formulaOrNote: 'm_singgung = f\'(x₁) | Garis Singgung: y - y₁ = m(x - x₁) | Garis Normal: m_n = -1/m_s',
      },
      {
        heading: '2. Fungsi Naik, Fungsi Turun & Penentuan Titik Stasioner',
        body:
          'Pada suatu selang interval: (a) Kurva disebut NAIK jika f\'(x) > 0; (b) Kurva disebut TURUN jika f\'(x) < 0; dan (c) Kurva mencapai keadaan STASIONER (mendatar sesaat, gradien = 0) ketika f\'(x) = 0.\n\nLangkah menentukan interval naik/turun pada domain 0 ≤ x ≤ 2π: (1) Hitung f\'(x) dan selesaikan persamaan trigonometri f\'(x) = 0 untuk mendapatkan seluruh nilai x stasioner dalam domain; (2) Plot akar-akar stasioner ke dalam garis bilangan yang dibatasi ujung domain (0 dan 2π); (3) Uji satu titik sudut istimewa di setiap sub-interval untuk menentukan tanda (+) atau (-) dari f\'(x). Ingat saat menyelesaikan persamaan trigonometri seperti sin θ = sin α atau cos θ = cos α, seluruh kuadran yang memenuhi dalam domain wajib diikutsertakan!',
        formulaOrNote: 'Naik: f\'(x) > 0 | Turun: f\'(x) < 0 | Stasioner: f\'(x) = 0 (selesaikan di seluruh kuadran domain)',
      },
      {
        heading: '3. Uji Turunan Kedua & Kecekungan Kurva',
        body:
          'Selain memeriksa perubahan tanda f\'(x) di sekitar titik stasioner x_s (dari + ke - berarti maksimum lokal; dari - ke + berarti minimum lokal), kita dapat memakai Uji Turunan Kedua yang sering kali lebih cepat: hitung f\'\'(x_s).\n• Jika f\'\'(x_s) < 0 (kurva cekung ke bawah), maka titik (x_s, f(x_s)) adalah TITIK BALIK MAKSIMUM LOKAL.\n• Jika f\'\'(x_s) > 0 (kurva cekung ke atas), maka titik (x_s, f(x_s)) adalah TITIK BALIK MINIMUM LOKAL.\n• Jika f\'\'(x_s) = 0, pengujian harus kembali memakai uji perubahan tanda turunan pertama di kiri-kanan x_s untuk memastikan apakah titik tersebut maksimum, minimum, atau titik belok horizontal (jika f\'\'(x) = 0 dan terjadi perubahan kecekungan). Untuk mencari nilai maksimum/minimum GLOBAL pada interval tertutup [a, b], wajib bandingkan f(x_s) dengan nilai ujung interval f(a) dan f(b)!',
        formulaOrNote: 'Stasioner f\'(x_s)=0: f\'\'(x_s) < 0 ➔ Maksimum | f\'\'(x_s) > 0 ➔ Minimum | Global [a,b]: Cek titik stasioner + titik ujung a & b',
      },
    ],
    formulaSummary:
      'm = f\'(x₁) | y - y₁ = m(x - x₁) | Naik: f\'(x) > 0 | Stasioner: f\'(x) = 0 | Uji 2: f\'\'(x_s) < 0 (Maks), f\'\'(x_s) > 0 (Min)',
    importantNote:
      'Saat mencari persamaan garis singgung kurva trigonometri, nilai x₁ pada persamaan y - y₁ = m(x - x₁) wajib berada dalam satuan RADIAN (misal π/3, bukan 60)! Menghitung 60 dalam persamaan aljabar tanpa mengonversi ke π/3 akan membuat koordinat garis meleset jauh.',
    keyPoints: [
      'Turunan pertama f\'(x₁) memberi gradien garis singgung di x = x₁; garis normal memiliki gradien -1/f\'(x₁).',
      'Persamaan stasioner f\'(x) = 0 menghasilkan titik-titik batas antara interval kurva naik dan turun.',
      'Uji turunan kedua: f\'\'(x_s) < 0 menandakan titik puncak maksimum lokal; f\'\'(x_s) > 0 menandakan lembah minimum lokal.',
      'Pada interval tertutup [a, b], selalu bandingkan nilai fungsi pada titik stasioner dengan titik batas ujung f(a) dan f(b).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Persamaan Garis Singgung Kurva Trigonometri di Titik x = π/6',
        known: 'Kurva f(x) = 2·sin(x) + cos(2x); absis titik singgung x₁ = π/6.',
        asked: 'Koordinat titik singgung, gradien garis singgung, serta persamaan garis singgungnya.',
        question:
          'Tentukan persamaan garis singgung pada kurva f(x) = 2·sin(x) + cos(2x) di titik yang berabsis x = π/6!',
        solution:
          '1. Cari ordinat y₁ di x₁ = π/6:\n' +
          '   • y₁ = 2·sin(π/6) + cos(π/3) = 2(½) + ½ = 1 + ½ = 3/2.\n' +
          '   • Titik singgung adalah (π/6, 3/2).\n' +
          '2. Cari turunan pertama f\'(x) = 2·cos(x) - 2·sin(2x).\n' +
          '3. Hitung gradien m di x₁ = π/6:\n' +
          '   • m = 2·cos(π/6) - 2·sin(π/3) = 2(½√3) - 2(½√3) = √3 - √3 = 0.\n' +
          '4. Persamaan garis singgung: y - y₁ = m(x - x₁) ➔ y - 3/2 = 0(x - π/6) ➔ y = 3/2 (garis mendatar horizontal).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Optimasi Luas Penampang Talang Hujan & Uji Nilai Stasioner Fungsi Trigonometri',
        known: 'Kurva f(x) = sin x + √3 cos x pada interval tertutup 0 ≤ x ≤ 2π.',
        asked: 'Seluruh titik stasioner beserta jenisnya (maksimum/minimum) dan nilai maksimum serta minimum global.',
        question:
          'Tentukan interval fungsi naik-turun serta koordinat titik balik maksimum dan minimum dari kurva f(x) = sin x + √3·cos x pada domain 0 ≤ x ≤ 2π!',
        solution:
          '1. Cari turunan pertama dan kedua: f\'(x) = cos x - √3·sin x; f\'\'(x) = -sin x - √3·cos x.\n' +
          '2. Syarat stasioner f\'(x) = 0:\n' +
          '   • cos x = √3·sin x ➔ tan x = 1/√3 = tan(π/6).\n' +
          '   • Dalam 0 ≤ x ≤ 2π, nilai x yang memenuhi berada di Kuadran I dan III: x₁ = π/6 dan x₂ = 7π/6.\n' +
          '3. Uji jenis stasioner memakai turunan kedua:\n' +
          '   • Di x₁ = π/6: f(π/6) = sin(π/6) + √3·cos(π/6) = ½ + √3(½√3) = 2. Nilai f\'\'(π/6) = -½ - 3/2 = -2 < 0 ➔ MAKSIMUM LOKAL di (π/6, 2).\n' +
          '   • Di x₂ = 7π/6: f(7π/6) = -½ - 3/2 = -2. Nilai f\'\'(7π/6) = +½ + 3/2 = +2 > 0 ➔ MINIMUM LOKAL di (7π/6, -2).\n' +
          '4. Uji interval naik/turun (cek f\'(0) = 1 > 0): Naik pada (0, π/6) ∪ (7π/6, 2π), Turun pada (π/6, 7π/6).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp3_1',
        type: 'pilihan_ganda',
        prompt:
          'Pada interval 0 < x < π, fungsi f(x) = cos(2x) akan selalu turun pada selang...',
        options: ['0 < x < π/4', '0 < x < π/2', 'π/2 < x < π', 'π/4 < x < 3π/4'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (0 < x < π/2). Syarat turun adalah f\'(x) = -2·sin(2x) < 0 ➔ sin(2x) > 0, yang dipenuhi bila 0 < 2x < π ➔ 0 < x < π/2.',
      },
      {
        id: 'pq_mp3_2',
        type: 'refleksi',
        prompt:
          'Jika sebuah garis singgung kurva f(x) sejajar dengan garis 4x - 2y + 7 = 0, berapakah nilai f\'(x₁) yang harus dicari?',
        answerKey:
          'Pembahasan: Ubah garis ke bentuk y = 2x + 7/2 sehingga gradien garis adalah 2. Karena sejajar, gradien garis singgung f\'(x₁) wajib sama dengan 2.',
      },
      {
        id: 'pq_mp3_3',
        type: 'refleksi',
        prompt:
          'Mengapa nilai f\'\'(x_s) < 0 menunjukkan titik maksimum lokal dan bukan minimum lokal?',
        answerKey:
          'Pembahasan: f\'\'(x_s) < 0 berarti laju perubahan gradiennya negatif: di sebelah kiri x_s gradien kurva positif (naik), mencapai nol di x_s, lalu berubah menjadi negatif (turun) di sebelah kanan x_s, sehingga terbentuk puncak maksimum.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Matematika Tingkat Lanjut, kita menerapkan turunan trigonometri untuk menyusun persamaan garis singgung dan garis normal, memetakan selang naik atau turun kurva, serta menguji titik maksimum maupun minimum menggunakan turunan kedua.',
  }),

  defineRichChapter({
    id: 'ch_mp4',
    meetingNumber: 4,
    title: 'Suku Banyak (Polinomial): Skema Horner, Teorema Sisa & Teorema Faktor',
    subTopic: 'Algoritma Pembagian Polinomial, Metode Horner Pembagi Linear & Kuadrat, Teorema Sisa, Teorema Faktor & Rumus Vieta',
    type: 'video',
    duration: '26 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Melakukan pembagian suku banyak P(x) oleh pembagi linear maupun kuadrat menggunakan pembagian bersusun dan Skema Horner.',
      'Menentukan sisa pembagian tanpa membagi penuh dengan menerapkan Teorema Sisa: P(x) dibagi (x - k) bersisa S = P(k).',
      'Menentukan faktor-faktor linear polinomial berderajat tinggi menggunakan Teorema Faktor (P(k) = 0) dan uji akar rasional.',
      'Menghitung operasi jumlah dan hasil kali akar-akar polinomial berderajat 3 menggunakan Teorema Vieta.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Aplikasi Turunan Trigonometri: Garis Singgung Kurva & Nilai Stasioner", pada pertemuan ke-4 ini kita memperluas perangkat aljabar analitik melalui Suku Banyak (Polinomial). Polinomial berderajat tinggi muncul pada persamaan karakteristik sistem kendali teknik, interpolasi kurva animasi 3D (kurva Bézier), serta penentuan akar-akar persamaan dinamika getaran yang tidak cukup difaktorkan lewat metode kuadrat biasa.',
    detailedSections: [
      {
        heading: '1. Algoritma Pembagian Polinomial & Skema Horner',
        body:
          'Polinomial berderajat n berbentuk P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀ dengan n bilangan cacah dan koefisien utama aₙ ≠ 0. Saat P(x) dibagi oleh pembagi Q(x) berderajat m (m ≤ n), berlaku identitas aljabar mutlak:\nP(x) = Q(x) · H(x) + S(x), di mana H(x) adalah hasil bagi berderajat (n - m) dan S(x) adalah sisa pembagian berderajat maksimal (m - 1). Artinya, pembagi linear menghasilkan sisa konstanta, sedangkan pembagi kuadrat menghasilkan sisa berbentuk linear (ax + b).\n\nUntuk pembagi linear berbentuk (x - k) atau (ax - b), Skema Horner jauh lebih cepat dibanding pembagian bersusun: tuliskan seluruh koefisien P(x) secara terurut dari pangkat tertinggi hingga konstanta (WAJIB sisipkan angka 0 untuk suku berpangkat yang kosong!). Turunkan koefisien terdepan, kalikan dengan k = b/a, lalu jumlahkan berulang hingga kolom konstanta yang menjadi nilai sisa S.',
        formulaOrNote: 'P(x) = Q(x)·H(x) + S(x) | Pembagi (ax - b): S = P(b/a), dan hasil bagi sejati di Horner wajib dibagi a!',
      },
      {
        heading: '2. Teorema Sisa, Pembagi Kuadrat & Teorema Faktor',
        body:
          'Teorema Sisa menyatakan dua fakta amat berguna: (1) Jika P(x) dibagi (x - k), sisanya S = P(k); (2) Jika P(x) dibagi oleh pembagi kuadrat yang dapat difaktorkan menjadi (x - x₁)(x - x₂), jangan membagi dua kali—cukup misalkan sisanya S(x) = mx + c, lalu substitusi dua syarat batas P(x₁) = m·x₁ + c dan P(x₂) = m·x₂ + c sebagai sistem dua persamaan linear untuk menemukan m dan c!\n\nTeorema Faktor adalah kasus khusus ketika sisa bernilai nol: (x - k) merupakan faktor dari P(x) jika dan hanya jika P(k) = 0. Untuk mencari faktor linear dari polinomial berkoefisien bulat, uji calon akar rasional ±(faktor konstanta a₀ / faktor koefisien utama aₙ) menggunakan Skema Horner hingga sisa terakhir 0.',
        formulaOrNote: 'Teorema Faktor: (x - k) faktor P(x) ⇔ P(k) = 0 | Pembagi (x - x₁)(x - x₂) ➔ S(x) = mx + c dengan P(x₁)=mx₁+c, P(x₂)=mx₂+c',
        bulletPoints: [
          'Bila memakai Skema Horner dengan pembagi (ax - b) memakai pengali k = b/a, ingat bahwa deretan angka hasil bagi di baris bawah MASIH kelipatan a sehingga wajib dibagi a!',
          'Jika (x - k) adalah faktor, maka k adalah salah satu akar persamaan P(x) = 0.',
        ],
      },
      {
        heading: '3. Teorema Vieta untuk Polinomial Berderajat Tiga',
        body:
          'Untuk persamaan kubik ax³ + bx² + cx + d = 0 yang memiliki tiga akar x₁, x₂, x₃, kita dapat menghitung kombinasi simetris akar-akar tanpa perlu mencari nilai masing-masing akarnya menggunakan Rumus Vieta:\n• Jumlah satu-satu: x₁ + x₂ + x₃ = -b / a.\n• Jumlah perkalian berpasangan: x₁x₂ + x₁x₃ + x₂x₃ = +c / a.\n• Hasil kali ketiga akar: x₁ · x₂ · x₃ = -d / a.\nRumus identitas aljabar seperti x₁² + x₂² + x₃² = (x₁ + x₂ + x₃)² - 2(x₁x₂ + x₁x₃ + x₂x₃) sering diujikan bersama Teorema Vieta.',
        formulaOrNote: 'ax³+bx²+cx+d=0: Σxᵢ = -b/a | Σxᵢxⱼ = c/a | x₁x₂x₃ = -d/a',
      },
    ],
    formulaSummary:
      'P(x) = Q(x)·H(x) + S(x) | Sisa dibagi (x-k) = P(k) | Faktor ⇔ P(k) = 0 | Vieta Kubik: Σxᵢ = -b/a, Σxᵢxⱼ = c/a, x₁x₂x₃ = -d/a',
    importantNote:
      'Dua jebakan tersering pada Horner: (1) Lupa menuliskan koefisien 0 pada pangkat x yang tidak muncul (misal 2x³ - 5x + 1 wajib ditulis koefisiennya 2, 0, -5, 1); (2) Lupa membagi hasil bagi Horner dengan a ketika pembaginya berbentuk (ax - b) dengan a ≠ 1!',
    keyPoints: [
      'Derajat sisa pembagian maksimal selalu satu tingkat lebih rendah dari derajat pembaginya.',
      'Skema Horner menyingkat evaluasi P(k) sekaligus menghasilkan koefisien hasil bagi secara serentak.',
      'Untuk pembagi kuadrat (x - a)(x - b), misalkan sisa S(x) = px + q lalu eliminasi menggunakan nilai P(a) dan P(b).',
      'Teorema Vieta memungkinkan perhitungan kuadrat atau kebalikan akar kubik secara langsung dari koefisien a, b, c, d.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menentukan Nilai Koefisien Tak Diketahui & Hasil Bagi Melalui Teorema Faktor',
        known: 'P(x) = 2x³ + ax² - 11x + 6 habis dibagi oleh (x - 2).',
        asked: 'Nilai konstanta a dan seluruh faktor linear lainnya dari P(x).',
        question:
          'Diketahui suku banyak P(x) = 2x³ + ax² - 11x + 6 memiliki salah satu faktor (x - 2). Tentukan nilai konstanta a serta carilah seluruh faktor linear lainnya dari P(x)!',
        solution:
          '1. Karena (x - 2) faktor P(x), menurut Teorema Faktor P(2) = 0:\n' +
          '   • 2(2)³ + a(2)² - 11(2) + 6 = 0 ➔ 16 + 4a - 22 + 6 = 0 ➔ 4a = 0 ➔ a = 0.\n' +
          '2. Maka P(x) = 2x³ + 0x² - 11x + 6. Jalankan Skema Horner dengan k = 2 pada koefisien [2, 0, -11, 6]:\n' +
          '   • Baris hasil bawah: 2; (2·2 + 0)=4; (4·2 - 11)=-3; (-3·2 + 6)=0 (sisa 0 terbukti!).\n' +
          '3. Hasil bagi kuadrat adalah H(x) = 2x² + 4x - 3? Tunggu: cek akar rasional dari 2x³ - 11x + 6: untuk x = 2, 2(8) - 22 + 6 = 0 memang valid! H(x) = 2x² + 4x - 3 (tidak bisa difaktorkan ke bilangan bulat; diskriminan D = 16 + 24 = 40).\n' +
          '4. Maka faktor lainnya secara eksak adalah faktor kuadrat (2x² + 4x - 3) atau faktor irasionalnya (x + 1 - ½√10)(x + 1 + ½√10) · 2.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Teorema Sisa Gabungan Dua Pembagi Kuadrat Beririsan',
        known: 'P(x) dibagi (x² - x - 2) bersisa (5x - 1); jika P(x) dibagi (x² - 9) bersisa (2x + 7).',
        asked: 'Sisa pembagian P(x) apabila dibagi oleh (x² - 5x + 6).',
        question:
          'Suatu suku banyak P(x) jika dibagi (x² - x - 2) bersisa (5x - 1), sedangkan jika dibagi (x² - 9) bersisa (2x + 7). Tentukanlah sisa pembagian P(x) apabila dibagi oleh (x² - 5x + 6)!',
        solution:
          '1. Faktorkan seluruh pembagi:\n' +
          '   • Pembagi 1: x² - x - 2 = (x - 2)(x + 1) ➔ Sisa = 5x - 1 ➔ P(2) = 5(2) - 1 = 9.\n' +
          '   • Pembagi 2: x² - 9 = (x - 3)(x + 3) ➔ Sisa = 2x + 7 ➔ P(3) = 2(3) + 7 = 13.\n' +
          '   • Pembagi ditanya: x² - 5x + 6 = (x - 2)(x - 3).\n' +
          '2. Karena pembagi ditanya berderajat 2, misalkan sisanya S(x) = mx + c.\n' +
          '3. Substitusi akar pembagi 2 dan 3 ke S(x):\n' +
          '   • P(2) = 2m + c = 9\n' +
          '   • P(3) = 3m + c = 13\n' +
          '4. Eliminasi kedua persamaan: (3m + c) - (2m + c) = 13 - 9 ➔ m = 4.\n' +
          '   • Substitusi balik: 2(4) + c = 9 ➔ c = 1.\n' +
          '5. Jadi sisa pembagian P(x) oleh (x² - 5x + 6) adalah S(x) = 4x + 1.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp4_1',
        type: 'pilihan_ganda',
        prompt:
          'Diketahui persamaan kubik 2x³ - 6x² + 5x + 8 = 0 memiliki akar-akar x₁, x₂, dan x₃. Nilai dari x₁² + x₂² + x₃² adalah...',
        options: ['2', '4', '5', '9'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (4). Menurut Vieta: Σxᵢ = -(-6)/2 = 3; Σxᵢxⱼ = 5/2. Maka x₁² + x₂² + x₃² = (Σxᵢ)² - 2(Σxᵢxⱼ) = 3² - 2(5/2) = 9 - 5 = 4.',
      },
      {
        id: 'pq_mp4_2',
        type: 'refleksi',
        prompt:
          'Jika seorang siswa membagi P(x) = 4x³ + 2x² - 8x + 3 dengan (2x - 1) memakai pengali Horner k = ½ lalu langsung menulis baris bawah sebagai koefisien hasil bagi, kesalahan apakah yang terjadi?',
        answerKey:
          'Pembahasan: Koefisien hasil bagi pada baris bawah Skema Horner dengan pengali k = ½ sebenarnya adalah hasil bagi terhadap (x - ½), sehingga masih bernilai 2× lebih besar dari hasil bagi sejati terhadap (2x - 1). Baris koefisien hasil bagi tersebut wajib dibagi 2 terlebih dahulu (sedangkan sisanya tetap tidak perlu dibagi 2).',
      },
      {
        id: 'pq_mp4_3',
        type: 'refleksi',
        prompt:
          'Jelaskan bagaimana cara mengetahui dengan cepat bahwa P(x) = 3x⁴ - 5x³ + 4x - 2 habis dibagi oleh (x - 1) tanpa melakukan Skema Horner lengkap!',
        answerKey:
          'Pembahasan: Cukup substitusi x = 1 atau jumlahkan seluruh koefisiennya: P(1) = 3 - 5 + 4 - 2 = 0. Karena P(1) = 0, (x - 1) pasti faktor dari P(x).',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Matematika Tingkat Lanjut, kita menguasai Suku Banyak atau Polinomial melalui Skema Horner, Teorema Sisa, Teorema Faktor, serta penghitungan simetris akar kubik menggunakan Teorema Vieta.',
  }),

  defineRichChapter({
    id: 'ch_mp5',
    meetingNumber: 5,
    title: 'Persamaan Garis Singgung Lingkaran Analitik',
    subTopic: 'Persamaan Baku & Umum Lingkaran, Kedudukan Titik, Rumus Bagi Adil & Garis Singgung Bergradien m',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Mengubah bentuk umum persamaan lingkaran x² + y² + Ax + By + C = 0 menjadi bentuk baku (x - a)² + (y - b)² = r² untuk menentukan pusat dan jari-jari.',
      'Menguji posisi suatu titik (di dalam, tepat pada, atau di luar lingkaran) melalui substitusi kuasa titik.',
      'Menentukan persamaan garis singgung tepat di titik pada lingkaran menggunakan prinsip Bagi Adil.',
      'Menyusun persamaan garis singgung lingkaran yang diketahui gradiennya (m) atau ditarik dari titik di luar lingkaran (garis polar).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-4: "Suku Banyak (Polinomial): Skema Horner, Teorema Sisa & Teorema Faktor", pada pertemuan ke-5 ini kita mengkaji Geometri Analitik Bidang melalui Lingkaran dan Garis Singgungnya. Perhatikan bagaimana posisi garis singgung dihitung menggunakan konsep jarak titik ke garis dan aljabar kuadrat (diskriminan). Aplikasi nyata topik ini mencakup perhitungan lintasan melingkar satelit orbit rendah, lintasan gaya sentripetal saat benda terlepas menyinggung kurva, hingga desain roda gigi mesin presisi.',
    detailedSections: [
      {
        heading: '1. Persamaan Lingkaran & Penentuan Posisi Titik',
        body:
          'Lingkaran adalah tempat kedudukan titik-titik yang berjarak sama (jari-jari r) terhadap suatu titik pusat P(a, b). Dari teorema jarak Pythagoras diperoleh Bentuk Baku Persamaan Lingkaran: (x - a)² + (y - b)² = r². Menjabarkan bentuk ini menghasilkan Bentuk Umum Lingkaran: x² + y² + Ax + By + C = 0, dengan koordinat pusat P(-½A, -½B) dan jari-jari r = √(¼A² + ¼B² - C) = √(a² + b² - C).\n\nUntuk mengecek posisi titik T(x₁, y₁) terhadap lingkaran L = 0, substitusikan langsung koordinat titik T ke ruas kiri persamaan lingkaran (nilai kuasa titik K):\n• Jika K < 0 (atau < r²): Titik berada DI DALAM lingkaran (tidak ada garis singgung riil).\n• Jika K = 0 (atau = r²): Titik berada TEPAT PADA lingkaran (hanya ada 1 garis singgung).\n• Jika K > 0 (atau > r²): Titik berada DI LUAR lingkaran (dapat ditarik 2 garis singgung melalui garis kutub/polar).',
        formulaOrNote: 'Pusat P(-½A, -½B) | r = √(a² + b² - C) | Titik pada lingkaran: K = 0; Di luar: K > 0',
      },
      {
        heading: '2. Prinsip Bagi Adil untuk Titik Singgung pada Lingkaran',
        body:
          'Apabila titik T(x₁, y₁) terbukti terletak TEPAT PADA lingkaran, persamaan garis singgung di titik tersebut diperoleh instan tanpa menghitung gradien terlebih dahulu memakai aturan "Bagi Adil" (mengubah suku kuadrat menjadi perkalian dua faktor lalu mengganti satu faktor dengan koordinat titik singgung, serta suku linear menjadi rata-ratanya):\n• Lingkaran pusat (0, 0): x₁·x + y₁·y = r².\n• Lingkaran pusat (a, b): (x₁ - a)(x - a) + (y₁ - b)(y - b) = r².\n• Lingkaran bentuk umum: x₁·x + y₁·y + ½A(x + x₁) + ½B(y + y₁) + C = 0.\nSecara geometris, rumus ini lahir karena garis singgung selalu tegak lurus terhadap vektor jari-jari yang menghubungkan pusat (a, b) ke titik singgung (x₁, y₁)!',
        formulaOrNote: 'Bagi Adil: (x₁-a)(x-a) + (y₁-b)(y-b) = r² | Bentuk Umum: x₁x + y₁y + ½A(x+x₁) + ½B(y+y₁) + C = 0',
      },
      {
        heading: '3. Garis Singgung Bergradien Tertentu (m) & Jarak Pusat ke Garis',
        body:
          'Sering kali soal tidak memberi titik singgung, melainkan memberi gradien garis singgung m (misal sejajar atau tegak lurus garis tertentu). Ada dua persamaan garis singgung bergradien m yang mengapit lingkaran di kedua sisi simetris:\n• Pusat (0, 0): y = m·x ± r·√(m² + 1).\n• Pusat (a, b): y - b = m·(x - a) ± r·√(m² + 1).\nAtau menggunakan syarat jarak geometris paling universal: sebuah garis Ax + By + C = 0 menyinggung lingkaran berpusat P(a, b) berjari-jari r apabila jarak tegak lurus dari pusat ke garis tepat sama dengan jari-jari: |A·a + B·b + C| / √(A² + B²) = r.',
        formulaOrNote: 'PGS Gradien m: y - b = m(x - a) ± r√(m² + 1) | Syarat singgung jarak: |Aa + Bb + C| / √(A² + B²) = r',
      },
    ],
    formulaSummary:
      '(x-a)²+(y-b)²=r² | Bagi Adil: (x₁-a)(x-a)+(y₁-b)(y-b)=r² | Gradien m: y-b = m(x-a) ± r√(m²+1) | Jarak Pusat = r',
    importantNote:
      'Jangan langsung memakai rumus Bagi Adil sebelum mengecek apakah titik (x₁, y₁) benar-benar berada PADA lingkaran! Jika titik berada DI LUAR lingkaran, hasil rumus Bagi Adil bukan persamaan garis singgung, melainkan persamaan GARIS POLAR (tali busur yang menghubungkan dua titik singgung), yang harus disubstitusi kembali ke persamaan lingkaran!',
    keyPoints: [
      'Dari bentuk umum x² + y² + Ax + By + C = 0, pusat lingkaran adalah (-½A, -½B) dan r = √(a² + b² - C).',
      'Rumus Bagi Adil menghasilkan tepat 1 garis singgung khusus jika titik terletak pada keliling lingkaran.',
      'Untuk gradien diketahui m, selalu muncul dua garis singgung sejajar melalui tanda ± r√(m² + 1).',
      'Syarat garis menyinggung lingkaran juga dapat diuji lewat jarak pusat ke garis sama dengan r (atau D = 0 setelah substitusi).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Garis Singgung Melalui Titik pada Lingkaran & Gradien Tegak Lurus Garis Lain',
        known: 'Lingkaran L: x² + y² - 4x + 6y - 12 = 0; titik T(5, 1).',
        asked: 'Verifikasi posisi T(5, 1) dan persamaan garis singgung lingkaran L di titik T.',
        question:
          'Buktikan bahwa titik T(5, 1) terletak tepat pada lingkaran L: x² + y² - 4x + 6y - 12 = 0, lalu tentukanlah persamaan garis singgung lingkaran L yang melalui titik T tersebut!',
        solution:
          '1. Substitusi T(5, 1) ke ruas kiri L untuk cek posisi:\n' +
          '   • K = 5² + 1² - 4(5) + 6(1) - 12 = 25 + 1 - 20 + 6 - 12 = 0.\n' +
          '   • Karena K = 0, terbukti T(5, 1) berada TEPAT PADA keliling lingkaran L.\n' +
          '2. Terapkan rumus Bagi Adil bentuk umum (A = -4, B = 6, C = -12, x₁ = 5, y₁ = 1):\n' +
          '   • 5x + 1y + ½(-4)(x + 5) + ½(6)(y + 1) - 12 = 0.\n' +
          '   • 5x + y - 2(x + 5) + 3(y + 1) - 12 = 0.\n' +
          '   • 5x + y - 2x - 10 + 3y + 3 - 12 = 0 ➔ 3x + 4y - 19 = 0.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menarik Dua Garis Singgung dari Titik di Luar Lingkaran (Metode Garis Polar)',
        known: 'Lingkaran L: x² + y² = 25 (pusat (0,0), r = 5); titik sumber di luar lingkaran A(7, 1).',
        asked: 'Persamaan kedua garis singgung lingkaran L yang ditarik melalui titik A(7, 1).',
        question:
          'Tentukan persamaan kedua garis singgung pada lingkaran x² + y² = 25 yang ditarik dari titik A(7, 1) di luar lingkaran!',
        solution:
          '1. Uji posisi A(7, 1): 7² + 1² = 50 > 25 ➔ Titik A berada DI LUAR lingkaran.\n' +
          '2. Susun garis polar memakai rumus Bagi Adil di A(7, 1): 7x + 1y = 25 ➔ y = 25 - 7x.\n' +
          '3. Cari kedua titik singgung dengan mensubstitusikan y = 25 - 7x ke lingkaran x² + y² = 25:\n' +
          '   • x² + (25 - 7x)² = 25 ➔ x² + 625 - 350x + 49x² - 25 = 0.\n' +
          '   • 50x² - 350x + 600 = 0 (bagi semua suku dengan 50) ➔ x² - 7x + 12 = 0 ➔ (x - 3)(x - 4) = 0.\n' +
          '4. Diperoleh dua titik singgung pada lingkaran:\n' +
          '   • Jika x₁ = 3 ➔ y₁ = 25 - 21 = 4 ➔ Titik T₁(3, 4) ➔ PGS₁: 3x + 4y = 25.\n' +
          '   • Jika x₂ = 4 ➔ y₂ = 25 - 28 = -3 ➔ Titik T₂(4, -3) ➔ PGS₂: 4x - 3y = 25.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp5_1',
        type: 'pilihan_ganda',
        prompt:
          'Persamaan garis singgung pada lingkaran (x - 2)² + (y + 1)² = 20 yang sejajar dengan garis 2x - y + 5 = 0 adalah...',
        options: [
          'y = 2x - 5 ± 10',
          'y = 2x - 5 ± 20',
          'y = 2x + 3 ± 10',
          'y = -½x - 5 ± 10',
        ],
        correctIndex: 0,
        answerKey:
          'Jawaban: A. Pusat (2, -1), r = √20, dan gradien sejajar m = 2. Maka y - (-1) = 2(x - 2) ± √20 · √(2² + 1) ➔ y + 1 = 2x - 4 ± √100 ➔ y = 2x - 5 ± 10 (yaitu 2x - y + 5 = 0 dan 2x - y - 15 = 0).',
      },
      {
        id: 'pq_mp5_2',
        type: 'refleksi',
        prompt:
          'Mengapa persamaan lingkaran x² + y² - 6x + 8y + 30 = 0 TIDAK menggambarkan sebuah lingkaran nyata di bidang Kartesius?',
        answerKey:
          'Pembahasan: Pusatnya adalah (3, -4), namun nilai kuadrat jari-jarinya r² = 3² + (-4)² - 30 = 9 + 16 - 30 = -5 < 0 (imajiner), sehingga tidak ada himpunan titik nyata yang memenuhinya.',
      },
      {
        id: 'pq_mp5_3',
        type: 'refleksi',
        prompt:
          'Jelaskan metode alternatif selain garis polar untuk mencari persamaan garis singgung dari titik di luar lingkaran A(x₀, y₀)!',
        answerKey:
          'Pembahasan: Susun berkas garis bergradien m melalui A: y - y₀ = m(x - x₀) atau mx - y + (y₀ - mx₀) = 0, lalu terapkan syarat jarak pusat P(a, b) ke garis tepat sama dengan jari-jari r untuk memperoleh dua nilai m.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kelima Matematika Tingkat Lanjut, kita membedah Geometri Analitik Lingkaran: menentukan posisi titik, menyusun persamaan garis singgung dengan prinsip Bagi Adil, rumus bergradien m, hingga menarik dua garis singgung dari titik luar melalui garis polar.',
  }),

  defineRichChapter({
    id: 'ch_mp6',
    meetingNumber: 6,
    title: 'Asesmen Sumatif Kalkulus Lanjut & Polinomial',
    subTopic: 'Sintesis Limit Trigonometri, Aturan Rantai, Titik Stasioner, Faktorisasi Horner & Garis Singgung Lingkaran',
    type: 'kuis',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Menghubungkan konsep Limit Trigonometri, Turunan Berantai, dan Nilai Stasioner dalam persoalan optimasi terpadu.',
      'Mengombinasikan faktorisasi Skema Horner serta Teorema Vieta untuk memecahkan persamaan polinomial bermakna geometris.',
      'Mengintegrasikan syarat garis singgung lingkaran dengan gradien yang diturunkan dari kalkulus.',
      'Mengaudit ketelitian aljabar dan kesalahan umum sebelum menghadapi Ujian Akhir Semester / CBT Peminatan.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-5: "Persamaan Garis Singgung Lingkaran Analitik", pertemuan ke-6 ini merangkum seluruh topik Matematika Tingkat Lanjut Kelas XI (Pertemuan 1–5) ke dalam satu peta konsep terpadu. Dalam soal asesmen tingkat tinggi (HOTS maupun seleksi perguruan tinggi), masalah kalkulus trigonometri, suku banyak, dan geometri analitik lingkaran kerap dipadukan dalam satu soal berjenjang.',
    detailedSections: [
      {
        heading: '1. Peta Alur Keterkaitan Materi Kalkulus & Aljabar Analitik',
        body:
          'Melihat keseluruhan kurikulum semester ini secara utuh memudahkan kita memilih perkakas matematis tercepat:\n1. Saat menghadapi Limit 0/0 berbentuk trigonometri ➔ periksa terlebih dahulu apakah perlu mengubah 1 - cos(ax) = 2·sin²(½ax), lalu pasangkan faktor sin/tan dengan aljabar berderajat sama.\n2. Saat diminta laju perubahan, gradien garis singgung, atau optimasi nilai ekstrem ➔ turunkan fungsi menggunakan Aturan Rantai (dari pangkat luar ➔ trigonometri ➔ sudut), lalu evaluasi di titik singgung atau cari akar stasioner f\'(x) = 0.\n3. Saat mencari akar fungsi berderajat ≥ 3 atau nilai sisa pembagian ➔ jangan mengekspansi hasil bagi secara manual; langsung terapkan Teorema Sisa P(k) = S, Skema Horner, atau Teorema Vieta.\n4. Saat berhadapan dengan persamaan lingkaran ➔ uji dulu posisi titik terhadap lingkaran sebelum menentukan apakah cukup memakai Bagi Adil atau perlu syarat jarak/garis polar.',
        formulaOrNote: 'Limit (0/0) ➔ Turunan Rantai f\'(x) ➔ Stasioner f\'(x)=0 ➔ Horner P(k)=0 ➔ PGS Lingkaran Jarak Pusat = r',
      },
      {
        heading: '2. Teknik Penghubung Lintas Topik (Turunan + Polinomial + Lingkaran)',
        body:
          'Banyak permasalahan HOTS menggabungkan dua bab sekaligus, misalnya: (a) Menentukan gradien garis singgung suatu kurva trigonometri, lalu meminta garis yang sejajar atau tegak lurus garis tersebut menyinggung sebuah lingkaran; atau (b) Menggunakan Teorema Faktor untuk menurunkan derajat polinomial kubik menjadi kuadrat sebelum menentukan interval fungsi naik/turun atau nilai maksimumnya! Kunci suksesnya adalah memecah soal menjadi tahap A (mencari parameter penghubung seperti m atau akar k) dan tahap B (memasukkan parameter ke bab kedua).',
        bulletPoints: [
          'Turunan pertama fungsi kuadrat atau polinomial kubik P\'(x) menurunkan derajat suku banyak sebesar satu tingkat.',
          'Jika titik singgung diketahui berada pada kurva lingkaran sekaligus kurva fungsi, gradien garis singgung di titik tersebut harus identik (m₁ = m₂).',
        ],
      },
      {
        heading: '3. Audit Kesalahan Umum Sebelum Asesmen CBT',
        body:
          'Periksa empat sumber galat paling sering saat ujian: (1) Tertukar derajat dan radian ketika mensubstitusi x₁ ke persamaan garis lurus y - y₁ = m(x - x₁); (2) Lupa mengalikan turunan sudut u\' pada sinⁿ(u); (3) Lupa menyisipkan angka 0 di Skema Horner untuk pangkat variabel yang hilang; dan (4) Lupa mengecek kuadran lain pada domain 0 ≤ x ≤ 2π saat menyelesaikan persamaan trigonometri f\'(x) = 0.',
      },
    ],
    formulaSummary:
      '1-cos(ax) = 2sin²(½ax) | (sinⁿu)\'=n·sinⁿ⁻¹u·cos u·u\' | f\'(x_s)=0 | P(x)=(x-k)H(x)+P(k) | Jarak Pusat ke PGS = r',
    importantNote:
      'Dalam soal ujian CBT bertingkat, tuliskan langkah pemecahan per tahap di kertas buram: (1) Variabel diketahui & domain syarat batas, (2) Identitas/rumus penghubung antar-bab, dan (3) Pemeriksaan ulang satuan radian serta tanda positif-negatif.',
    keyPoints: [
      'Limit trigonometri x → 0 adalah dasar dari rumus turunan pertama fungsi sinus dan kosinus.',
      'Turunan pertama menjadi jembatan antara aljabar/trigonometri dengan gradien garis singgung maupun optimasi.',
      'Skema Horner dan Teorema Sisa mempercepat analisis polinomial tanpa pembagian panjang.',
      'Penguasaan lintas topik memungkinkan pemecahan masalah gabungan kalkulus, polinomial, dan lingkaran analitik.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Evaluasi Limit & Turunan Trigonometri di Titik Terdefinisi',
        known: 'f(x) = cos²(3x) dan L = lim(x→0) [sin(6x) · tan(2x)] / [1 - cos(4x)].',
        asked: 'Nilai f\'(π/12) dan nilai limit L.',
        question:
          'Diberikan f(x) = cos²(3x) dan L = lim(x→0) [sin(6x) · tan(2x)] / [1 - cos(4x)]. Hitunglah selisih nilai L - f\'(π/12)!',
        solution:
          '1. Hitung nilai limit L:\n' +
          '   • Ubah 1 - cos(4x) = 2·sin²(2x) = 2·sin(2x)·sin(2x).\n' +
          '   • L = lim(x→0) [sin(6x) · tan(2x)] / [2 · sin(2x) · sin(2x)] = ½ · (6/2) · (2/2) = ½ · 3 · 1 = 3/2.\n' +
          '2. Hitung f\'(x) = 2·cos(3x)·[-sin(3x)]·3 = -3·sin(6x).\n' +
          '   • Di x = π/12: f\'(π/12) = -3·sin(6·π/12) = -3·sin(π/2) = -3(1) = -3.\n' +
          '3. Jadi L - f\'(π/12) = 3/2 - (-3) = 4,5 = 9/2.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Masalah Lintas Topik: Gradien Kurva Trigonometri Menjadi Garis Singgung Lingkaran',
        known: 'Kurva y = √3·sin(x) + 2 pada absis x = π/6; garis singgung kurva tersebut di titik x = π/6 juga menyinggung lingkaran berpusat P(π/6, 7 + ½√3).',
        asked: 'Persamaan garis singgung g dan persamaan baku lingkaran yang berpusat di P.',
        question:
          'Sebuah garis lurus g menyinggung kurva trigonometri y = √3·sin(x) + 2 di titik yang berabsis x = π/6. Apabila garis g juga menyinggung sebuah lingkaran berpusat di titik P(π/6, 7 + ½√3), tentukanlah persamaan garis g dan persamaan baku lingkaran tersebut!',
        solution:
          '1. Cari titik singgung kurva di x₁ = π/6:\n' +
          '   • y₁ = √3·sin(π/6) + 2 = ½√3 + 2 ➔ Titik singgung Q(π/6, 2 + ½√3).\n' +
          '2. Cari gradien garis g lewat turunan kurva: y\' = √3·cos(x).\n' +
          '   • m = y\'(π/6) = √3·cos(π/6) = √3 · (½√3) = 3/2.\n' +
          '3. Susun persamaan garis g: y - (2 + ½√3) = (3/2)(x - π/6) ➔ 3(x - π/6) - 2(y - 2 - ½√3) = 0.\n' +
          '4. Hitung jari-jari lingkaran r = jarak pusat P(π/6, 7 + ½√3) ke garis g:\n' +
          '   • r = |3(π/6 - π/6) - 2((7 + ½√3) - (2 + ½√3))| / √(3² + (-2)²) = |0 - 2(5)| / √13 = 10 / √13.\n' +
          '5. Persamaan baku lingkaran (r² = 100/13): (x - π/6)² + (y - 7 - ½√3)² = 100/13.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mp6_1',
        type: 'pilihan_ganda',
        prompt:
          'Diketahui suku banyak P(x) jika dibagi (x - 1) bersisa 4 dan jika dibagi (x + 2) bersisa -5. Sisa pembagian P(x) oleh (x² + x - 2) adalah...',
        options: ['3x + 1', '3x - 1', '-3x + 7', '2x + 2'],
        correctIndex: 0,
        answerKey:
          'Jawaban: A (3x + 1). Pembagi (x - 1)(x + 2) memberi sisa mx + c. P(1) = m + c = 4 dan P(-2) = -2m + c = -5. Kurangkan keduanya: 3m = 9 ➔ m = 3 ➔ c = 1 ➔ S(x) = 3x + 1.',
      },
      {
        id: 'pq_mp6_2',
        type: 'refleksi',
        prompt:
          'Mengapa turunan pertama fungsi polinomial f(x) selalu dapat diuji dengan Skema Horner untuk mencari titik stasionernya?',
        answerKey:
          'Pembahasan: Karena turunan pertama dari sebuah polinomial berderajat n tetap berupa polinomial berderajat (n - 1), sehingga persamaan f\'(x) = 0 dapat difaktorkan menggunakan Skema Horner apabila berderajat ≥ 3.',
      },
      {
        id: 'pq_mp6_3',
        type: 'refleksi',
        prompt:
          'Sebutkan tiga langkah verifikasi cepat sebelum menetapkan nilai akhir pada soal limit trigonometri berbentuk pecahan!',
        answerKey:
          'Pembahasan: (1) Pastikan substitusi langsung benar-benar 0/0; (2) Ubah seluruh ekspresi (1 - cos ax) menjadi 2·sin²(½ax); dan (3) Pastikan derajat faktor pembuat nol pembilang dan penyebut seimbang sebelum mencoret rasio koefisien.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keenam Matematika Tingkat Lanjut, kita mengintegrasikan limit trigonometri, aturan rantai turunan, titik stasioner, metode Horner polinomial, serta garis singgung lingkaran ke dalam pemecahan masalah terpadu.',
  }),
];
