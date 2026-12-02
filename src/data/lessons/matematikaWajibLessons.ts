import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const MATEMATIKA_WAJIB_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_mw1',
    meetingNumber: 1,
    title: 'Transformasi Geometri: Translasi dan Refleksi Matriks Ordo 2×2',
    subTopic: 'Vektor Translasi T(a,b), Pencerminan Sumbu/Garis y=x, y=-x, x=h, y=k & Representasi Matriks 2×2',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menentukan bayangan titik, garis, dan kurva di bawah operasi pergeseran vektor Translasi T(a, b).',
      'Menerapkan aturan pencerminan (Refleksi) terhadap sumbu-X, sumbu-Y, titik asal O(0,0), garis y = x, dan garis y = -x menggunakan matriks 2×2.',
      'Menghitung bayangan refleksi terhadap garis sejajar sumbu koordinat (x = h dan y = k) secara tepat.',
      'Menentukan persamaan bayangan suatu kurva atau garis lurus menggunakan metode substitusi invers transformasi (mengubah x, y dalam bentuk x\', y\').',
    ],
    introBridge:
      'Pada pertemuan ke-1 Matematika Wajib Kelas XI MIPA ini, kita memasuki bab Transformasi Geometri dengan dua operasi dasar yang mempertahankan bentuk maupun ukuran bangun (transformasi isometri): Translasi (Pergeseran) dan Refleksi (Pencerminan). Konsep ini menjadi landasan sebelum mempelajari Rotasi, Dilatasi, serta Komposisi Matriks Transformasi pada Pertemuan ke-2. Dalam industri kreatif dan teknologi modern, matriks transformasi menjadi mesin penggerak pemindahan objek dalam grafika komputer 2D/3D, antarmuka game digital, dan pemrosesan citra kamera.',
    detailedSections: [
      {
        heading: '1. Konsep Vektor Translasi & Teknik Substitusi Bayangan Kurva',
        body:
          'Translasi adalah transformasi geometri yang menggeser setiap titik suatu objek dengan arah dan jarak yang sama tanpa memutar ataupun mengubah ukurannya. Jika titik asal P(x, y) digeser oleh vektor translasi T = (a, b)ᵀ — artinya bergerak sejauh a satuan mendatar (kanan jika +, kiri jika -) dan b satuan vertikal (atas jika +, bawah jika -) — koordinat bayangannya adalah P\'(x\', y\') dengan:\nx\' = x + a  dan  y\' = y + b.\n\nUntuk mencari persamaan bayangan sebuah GARIS atau KURVA y = f(x), jangan hanya memindahkan satu titiknya! Nyatakan variabel lama (x, y) dalam bentuk variabel bayangan (x\', y\'): x = x\' - a dan y = y\' - b, lalu substitusikan langsung ke persamaan kurva awal. Setelah disederhanakan, hilangkan tanda aksen agar diperoleh persamaan kurva bayangan yang sah.',
        formulaOrNote: 'Translasi T(a,b): (x\', y\') = (x + a, y + b) ➔ Invers untuk kurva: x = x\' - a, y = y\' - b',
      },
      {
        heading: '2. Matriks Pencerminan (Refleksi) Baku Ordo 2×2',
        body:
          'Refleksi memetakan setiap titik pada bangun datar melintasi sebuah garis cermin sehingga jarak objek ke cermin tepat sama dengan jarak bayangan ke cermin dan ruas garis penghubungnya tegak lurus cermin. Operasi pencerminan terhadap garis yang melewati titik asal O(0, 0) dapat dituliskan rapi sebagai perkalian matriks ordo 2×2 terhadap vektor kolom titik (x, y)ᵀ:\n• Terhadap sumbu-X (y = 0): matriks [[1, 0], [0, -1]] ➔ bayangan (x, -y).\n• Terhadap sumbu-Y (x = 0): matriks [[-1, 0], [0, 1]] ➔ bayangan (-x, y).\n• Terhadap titik asal O(0, 0): matriks [[-1, 0], [0, -1]] ➔ bayangan (-x, -y).\n• Terhadap garis y = x: matriks [[0, 1], [1, 0]] ➔ bayangan (y, x) (tukar posisi!).\n• Terhadap garis y = -x: matriks [[0, -1], [-1, 0]] ➔ bayangan (-y, -x) (tukar dan balik tanda!).',
        formulaOrNote: 'Sumbu-X: (x,-y) | Sumbu-Y: (-x,y) | Garis y=x: (y,x) | Garis y=-x: (-y,-x)',
      },
      {
        heading: '3. Pencerminan terhadap Garis x = h & y = k serta Komposisi Sederhana',
        body:
          'Apabila garis cermin bergeser sejajar sumbu koordinat menjadi garis vertikal x = h atau garis horizontal y = k, bayangan dihitung dengan aturan titik tengah: ½(x + x\') = h ➔ x\' = 2h - x, sedangkan koordinat y tetap. Secara simetris, pencerminan terhadap garis y = k mempertahankan nilai x dan mengubah y\' = 2k - y.\nPerhatikan bahwa apabila titik dicerminkan berturut-turut terhadap dua garis sejajar (misal x = h₁ lalu x = h₂), hasil akhirnya setara dengan sebuah Translasi sejajar sumbu-X sebesar 2(h₂ - h₁)!',
        formulaOrNote: 'Cermin x = h: (2h - x, y) | Cermin y = k: (x, 2k - y) | Invers kurva x = 2h - x\'',
      },
    ],
    formulaSummary:
      'T(a,b): (x+a, y+b) | M_x: (x,-y) | M_y: (-x,y) | M_{y=x}: (y,x) | M_{y=-x}: (-y,-x) | M_{x=h}: (2h-x, y) | M_{y=k}: (x, 2k-y)',
    importantNote:
      'Kesalahan paling sering saat mencari bayangan KURVA pada Translasi T(a, b): Siswa langsung mengganti x dengan (x + a) dan y dengan (y + b) di dalam persamaan kurva! Padahal yang benar adalah kebalikannya (inversnya): x diganti (x\' - a) dan y diganti (y\' - b)!',
    keyPoints: [
      'Translasi dan Refleksi merupakan transformasi isometri yang tidak mengubah panjang sisi maupun luas bangun.',
      'Setiap transformasi linear terhadap titik asal dapat diwakili oleh matriks transformasi ordo 2×2.',
      'Untuk memperoleh persamaan bayangan garis/parabola, selalu nyatakan x dan y dalam x\' dan y\' terlebih dahulu.',
      'Pencerminan terhadap garis x = h mengubah x menjadi (2h - x) sambil mempertahankan koordinat y.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Bayangan Titik oleh Refleksi Berurutan & Bayangan Garis oleh Translasi',
        known: 'Garis g: 3x - 2y + 6 = 0 ditranslasikan oleh T = (-2, 5)ᵀ.',
        asked: 'Persamaan garis bayangan g\'.',
        question:
          'Tentukan persamaan bayangan dari garis lurus 3x - 2y + 6 = 0 apabila digeser oleh vektor translasi T = (-2, 5)!',
        solution:
          '1. Tuliskan hubungan koordinat translasi T(-2, 5):\n' +
          '   • x\' = x - 2 ➔ x = x\' + 2.\n' +
          '   • y\' = y + 5 ➔ y = y\' - 5.\n' +
          '2. Substitusikan x dan y ke persamaan garis asal 3x - 2y + 6 = 0:\n' +
          '   • 3(x\' + 2) - 2(y\' - 5) + 6 = 0.\n' +
          '   • 3x\' + 6 - 2y\' + 10 + 6 = 0.\n' +
          '   • 3x\' - 2y\' + 22 = 0.\n' +
          '3. Hilangkan tanda aksen: persamaan bayangan garis adalah 3x - 2y + 22 = 0.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Bayangan Kurva Parabola oleh Gabungan Refleksi Garis x = h & Garis y = -x',
        known: 'Kurva parabola y = x² - 4x + 5 dicerminkan terhadap garis x = 3, kemudian hasilnya dicerminkan lagi terhadap garis y = -x.',
        asked: 'Persamaan akhir kurva bayangan dalam x dan y.',
        question:
          'Sebuah kurva parabola memiliki persamaan y = x² - 4x + 5. Kurva tersebut mula-mula dicerminkan terhadap garis x = 3, kemudian dilanjutkan dengan pencerminan terhadap garis y = -x. Tentukanlah persamaan akhir bayangan parabola tersebut!',
        solution:
          '1. Tahap 1 — Pencerminan terhadap x = 3: titik (x, y) ➔ (x₁, y₁) dengan x₁ = 2(3) - x = 6 - x dan y₁ = y.\n' +
          '2. Tahap 2 — Pencerminan terhadap y = -x: titik (x₁, y₁) ➔ (x\', y\') dengan x\' = -y₁ dan y\' = -x₁.\n' +
          '3. Gabungkan kedua tahap untuk menyatakan x dan y dalam x\' dan y\':\n' +
          '   • Dari x\' = -y₁ = -y ➔ y = -x\'.\n' +
          '   • Dari y\' = -x₁ = -(6 - x) = x - 6 ➔ x = y\' + 6.\n' +
          '4. Substitusikan x = y\' + 6 dan y = -x\' ke parabola awal y = x² - 4x + 5:\n' +
          '   • -x\' = (y\' + 6)² - 4(y\' + 6) + 5\n' +
          '   • -x\' = y\'² + 12y\' + 36 - 4y\' - 24 + 5 = y\'² + 8y\' + 17.\n' +
          '5. Kalikan -1 di kedua ruas dan hilangkan aksen: x = -y² - 8y - 17.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mw1_1',
        type: 'pilihan_ganda',
        prompt:
          'Bayangan titik P(-4, 7) jika dicerminkan terhadap garis y = x lalu dilanjutkan refleksi terhadap garis y = 2 adalah...',
        options: ['(7, 8)', '(7, -2)', '(-7, 8)', '(4, -3)'],
        correctIndex: 0,
        answerKey:
          'Jawaban: A (7, 8). Tahap 1 refleksi y = x menukar koordinat menjadi P₁(7, -4). Tahap 2 refleksi y = 2 mempertahankan x = 7 dan mengubah y\' = 2(2) - (-4) = 4 + 4 = 8, jadi P\'(7, 8).',
      },
      {
        id: 'pq_mw1_2',
        type: 'refleksi',
        prompt:
          'Apa makna geometris dari pencerminan berturut-turut sebuah bangun datar terhadap garis x = 1 dilanjutkan terhadap garis x = 5?',
        answerKey:
          'Pembahasan: x₁ = 2 - x, lalu x\' = 2(5) - x₁ = 10 - (2 - x) = x + 8. Pencerminan dua kali terhadap dua garis sejajar setara dengan sebuah Translasi T(8, 0) sejauh dua kali jarak kedua cermin (2 × 4 = 8 satuan ke kanan).',
      },
      {
        id: 'pq_mw1_3',
        type: 'refleksi',
        prompt:
          'Tuliskan matriks pencerminan 2×2 terhadap garis y = -x dan hitung hasil perkaliannya pada titik (3, -5)!',
        answerKey:
          'Pembahasan: Matriks [[0, -1], [-1, 0]] dikalikan vektor kolom (3, -5)ᵀ menghasilkan (5, -3)ᵀ.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Matematika Wajib kelas 11. Hari ini kita membahas dua transformasi geometri dasar yaitu Translasi dan Refleksi dalam bentuk matriks dua kali dua beserta teknik substitusi invers untuk mencari bayangan persamaan kurva.',
  }),

  defineRichChapter({
    id: 'ch_mw2',
    meetingNumber: 2,
    title: 'Transformasi Geometri: Rotasi, Dilatasi & Komposisi Transformasi Kurva',
    subTopic: 'Matriks Rotasi Pusat (0,0) & (a,b), Dilatasi Faktor Skala k, Komposisi Matriks M₂·M₁ & Perubahan Luas |det(M)|',
    type: 'modul_pdf',
    duration: '25 Menit',
    completed: true,
    learningObjectives: [
      'Menentukan bayangan titik dan kurva akibat Rotasi sebesar sudut θ terhadap pusat O(0,0) maupun pusat sembarang P(a, b).',
      'Menghitung bayangan bangun datar dan koordinat titik oleh Dilatasi dengan pusat tertentu dan faktor skala k (termasuk k negatif).',
      'Menyusun matriks tunggal Komposisi Transformasi T₂ ∘ T₁ dalam urutan perkalian matriks yang benar (M_total = M₂ · M₁).',
      'Menghitung luas bangun datar bayangan dengan memanfaatkan nilai mutlak determinan matriks transformasi: Luas\' = |det(M)| · Luas_awal.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Transformasi Geometri: Translasi dan Refleksi Matriks Ordo 2×2", pada pertemuan ke-2 ini kita melengkapi perangkat transformasi bidang dengan Rotasi (Perputaran) dan Dilatasi (Perkalian/Penskalaan) sekaligus menggabungkannya dalam Komposisi Matriks. Jika Translasi dan Refleksi selalu mempertahankan ukuran bangun, Dilatasi mengubah luas sebanding dengan determinan matriksnya—dasar utama algoritma zoom kamera digital, proyeksi peta GIS, dan animasi perputaran objek teknik.',
    detailedSections: [
      {
        heading: '1. Matriks Rotasi (Perputaran) Pusat O(0,0) & Pusat Sembarang P(a,b)',
        body:
          'Rotasi memutar setiap titik sebesar sudut θ terhadap pusat putar. Perjanjian tanda sudut baku matematika: berlawanan arah jarum jam bernilai POSITIF (+θ), sedangkan searah jarum jam bernilai NEGATIF (-θ). Matriks rotasi terhadap pusat O(0, 0) sebesar θ dirumuskan:\nR(O, θ) = [[cos θ, -sin θ], [sin θ, cos θ]].\nSudut istimewa cepat: θ = +90° (atau -270°): (x, y) ➔ (-y, x); θ = -90° (atau +270°): (x, y) ➔ (y, -x); θ = ±180°: (x, y) ➔ (-x, -y).\n\nApabila pusat putar bukan di (0, 0) melainkan di P(a, b), geser dulu koordinat ke pusat (0, 0), kalikan matriks R(θ), lalu kembalikan ke posisi P(a, b): (x\', y\')ᵀ = R(θ)·[(x - a), (y - b)]ᵀ + [a, b]ᵀ.',
        formulaOrNote: 'R(O, θ) = [[cos θ, -sin θ], [sin θ, cos θ]] | Pusat (a, b): [x\'-a, y\'-b]ᵀ = R(θ)·[x-a, y-b]ᵀ',
      },
      {
        heading: '2. Dilatasi Faktor Skala k & Luas Bangun Bayangan via Determinan',
        body:
          'Dilatasi D[P(a, b), k] memperbesar atau memperkecil jarak titik dari pusat P sebesar faktor skala k: x\' - a = k(x - a) dan y\' - b = k(y - b). Khusus pusat O(0, 0), matriks dilatasinya adalah [[k, 0], [0, k]]. Jika |k| > 1 bangun diperbesar, jika 0 < |k| < 1 diperkecil, dan jika k < 0 bayangan terbalik di sisi berlawanan pusat P.\n\nSalah satu sifat paling ampuh matriks transformasi linear M = [[p, q], [r, s]] adalah hubungannya dengan luas: apabila sebuah poligon atau daerah tertutup dengan luas awal L₀ ditransformasikan oleh matriks M (atau dilatasi skala k yang determinannya k²), maka luas bayangannya selalu bernilai Luas\' = |det(M)| · L₀, di mana det(M) = p·s - q·r!',
        formulaOrNote: 'Dilatasi [P(a,b), k]: x\' = k(x-a)+a, y\' = k(y-b)+b | Luas Bayangan: L\' = |det(M)| · L₀ (Dilatasi: k² · L₀)',
      },
      {
        heading: '3. Komposisi Transformasi Matriks T₂ ∘ T₁ & Pencarian Invers Kurva',
        body:
          'Jika titik (x, y) mengalami transformasi T₁ (matriks M₁) KEMUDIAN dilanjutkan oleh transformasi T₂ (matriks M₂), notasi penulisannya dibaca dari kanan ke kiri sebagai T₂ ∘ T₁. Oleh karena perkalian matriks TIDAK bersifat komutatif, urutan perkalian matriks tunggalnya WAJIB M_total = M₂ · M₁ (yang dikerjakan belakangan ditulis di sebelah KIRI!), sehingga (x\', y\')ᵀ = (M₂ · M₁) · (x, y)ᵀ.\n\nUntuk memperoleh bayangan sebuah persamaan kurva y = f(x) oleh matriks komposisi M_total, gunakan invers matriksnya: (x, y)ᵀ = (M_total)⁻¹ · (x\', y\')ᵀ, lalu substitusikan ekspresi x dan y ke persamaan kurva awal.',
        formulaOrNote: 'T₁ lalu T₂ (T₂ ∘ T₁): M_total = M₂ · M₁ | Kurva: [x, y]ᵀ = (M_total)⁻¹ · [x\', y\']ᵀ',
      },
    ],
    formulaSummary:
      'R(O,θ) = [[cosθ,-sinθ],[sinθ,cosθ]] | D[P,k]: x\'=k(x-a)+a | T₂∘T₁ ➔ M=M₂·M₁ | Luas\' = |det(M)|·L₀',
    importantNote:
      'Dua aturan emas anti-tertukar: (1) Dalam komposisi "transformasi A dilanjutkan transformasi B", tulis matriks B di sebelah KIRI dan matriks A di sebelah KANAN (M_total = M_B · M_A); (2) Arah putar berlawanan jarum jam = sudut POSITIF (+θ), searah jarum jam = NEGATIF (-θ)!',
    keyPoints: [
      'Rotasi +θ berarti berlawanan arah jarum jam, sedangkan -θ berarti searah jarum jam.',
      'Pada pusat selain (0,0), selalu kurangkan koordinat pusat (x - a, y - b) sebelum dikali matriks, lalu tambahkan kembali (a, b).',
      'Komposisi transformasi T₁ dilanjutkan T₂ dikalikan dengan urutan M_total = M₂ · M₁.',
      'Luas bayangan hasil sebarang transformasi matriks linear M dihitung langsung lewat |det(M)| × Luas awal.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Rotasi Pusat Sembarang P(a, b) Dilanjutkan Dilatasi Faktor Skala Negatif',
        known: 'Titik K(5, -1) dirotasi +90° (berlawanan jarum jam) terhadap pusat P(2, 1), lalu didilatasikan D[O(0,0), -2].',
        asked: 'Koordinat bayangan akhir K\'\'.',
        question:
          'Tentukan koordinat bayangan titik K(5, -1) apabila diputar sebesar 90° berlawanan arah jarum jam terhadap titik pusat P(2, 1), lalu dilanjutkan dengan dilatasi berpusat di O(0, 0) dengan faktor skala -2!',
        solution:
          '1. Tahap 1 — Rotasi R[P(2, 1), +90°] dengan matriks [[0, -1], [1, 0]]:\n' +
          '   • x₁ - 2 = 0·(5 - 2) - 1·(-1 - 1) = 0 - (-2) = 2 ➔ x₁ = 4.\n' +
          '   • y₁ - 1 = 1·(5 - 2) + 0·(-1 - 1) = 3 + 0 = 3 ➔ y₁ = 4.\n' +
          '   • Koordinat setelah rotasi adalah K\'(4, 4).\n' +
          '2. Tahap 2 — Dilatasi D[O(0, 0), k = -2]:\n' +
          '   • x\'\' = -2 × 4 = -8.\n' +
          '   • y\'\' = -2 × 4 = -8.\n' +
          '   • Bayangan akhir titik tersebut adalah K\'\'(-8, -8).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Bayangan Garis oleh Komposisi Matriks & Luas Segitiga Hasil Transformasi',
        known: 'Garis g: 2x - y + 4 = 0 dan segitiga ABC berluas 12 cm² ditransformasikan berturut-turut oleh matriks M₁ = [[2, 1], [1, 1]] lalu dicerminkan terhadap garis y = x (M₂ = [[0, 1], [1, 0]]).',
        asked: 'Matriks komposisi tunggal, luas segitiga bayangan A\'B\'C\', dan persamaan garis bayangan g\'.',
        question:
          'Sebuah garis 2x - y + 4 = 0 dan sebuah segitiga berluas 12 cm² ditransformasikan oleh matriks M₁ = [[2, 1], [1, 1]], lalu dilanjutkan dengan pencerminan terhadap garis y = x. Tentukanlah luas segitiga bayangan dan persamaan akhir garis bayangan tersebut!',
        solution:
          '1. Susun matriks komposisi (M₁ dulu, lalu M₂ = [[0, 1], [1, 0]] ➔ M_total = M₂ · M₁):\n' +
          '   • M_total = [[0, 1], [1, 0]] · [[2, 1], [1, 1]] = [[1, 1], [2, 1]].\n' +
          '2. Hitung determinan dan luas bayangan:\n' +
          '   • det(M_total) = (1)(1) - (1)(2) = 1 - 2 = -1.\n' +
          '   • Luas\' = |det(M_total)| × Luas_awal = |-1| × 12 = 12 cm².\n' +
          '3. Cari invers M_total untuk mengganti (x, y) pada garis:\n' +
          '   • (M_total)⁻¹ = (1 / -1) · [[1, -1], [-2, 1]] = [[-1, 1], [2, -1]].\n' +
          '   • Maka x = -x\' + y\' dan y = 2x\' - y\'.\n' +
          '4. Substitusi ke 2x - y + 4 = 0:\n' +
          '   • 2(-x\' + y\') - (2x\' - y\') + 4 = 0 ➔ -2x\' + 2y\' - 2x\' + y\' + 4 = 0 ➔ -4x\' + 3y\' + 4 = 0 ➔ 4x - 3y - 4 = 0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mw2_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah persegi panjang dengan panjang 6 cm dan lebar 4 cm ditransformasikan oleh matriks M = [[3, 1], [1, 2]]. Luas bayangan persegi panjang tersebut adalah...',
        options: ['48 cm²', '96 cm²', '120 cm²', '168 cm²'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (120 cm²). Luas awal = 6 × 4 = 24 cm². det(M) = (3)(2) - (1)(1) = 5. Maka Luas\' = |5| × 24 = 120 cm².',
      },
      {
        id: 'pq_mw2_2',
        type: 'refleksi',
        prompt:
          'Buktikan menggunakan perkalian matriks bahwa rotasi +90° yang dilanjutkan pencerminan terhadap sumbu-X setara dengan pencerminan terhadap satu garis tertentu! Garis apakah itu?',
        answerKey:
          'Pembahasan: M_total = M_x · R(90°) = [[1, 0], [0, -1]] · [[0, -1], [1, 0]] = [[0, -1], [-1, 0]], yang tepat merupakan matriks pencerminan terhadap garis y = -x.',
      },
      {
        id: 'pq_mw2_3',
        type: 'refleksi',
        prompt:
          'Jika sebuah garis g tetap berimpit dengan dirinya sendiri setelah dirotasi 180° terhadap pusat O(0,0), konstanta apakah pada persamaan ax + by + c = 0 yang bernilai nol?',
        answerKey:
          'Pembahasan: Rotasi 180° mengganti x ➔ -x dan y ➔ -y sehingga ax + by + c = 0 menjadi -ax - by + c = 0 (atau ax + by - c = 0). Agar sama persis, nilai konstanta c harus sama dengan 0 (garis melewati titik pusat (0,0)).',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua Matematika Wajib, kita melengkapi transformasi geometri dengan Rotasi dan Dilatasi, mempelajari aturan perkalian matriks komposisi dari kanan ke kiri, serta menghitung luas bayangan memakai harga mutlak determinan matriks.',
  }),

  defineRichChapter({
    id: 'ch_mw3',
    meetingNumber: 3,
    title: 'Statistika Data Kelompok: Distribusi Frekuensi, Mean, Median & Modus',
    subTopic: 'Tabel Distribusi Frekuensi, Metode Nilai Tengah & Pengkodean Mean, Interpolasi Median & Modus Histogram',
    type: 'video',
    duration: '24 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menyusun tabel distribusi frekuensi data kelompok beserta komponen tepi bawah (Tb), tepi atas (Ta), panjang kelas (p), dan titik tengah (xᵢ).',
      'Menghitung rata-rata (Mean) data kelompok dengan metode perkalian titik tengah dan metode rata-rata sementara / pengkodean (uᵢ).',
      'Menentukan nilai Median (Me) data kelompok melalui identifikasi kelas median dan frekuensi kumulatif.',
      'Menghitung Modus (Mo) data kelompok dari tabel distribusi maupun grafik Histogram frekuensi.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Transformasi Geometri: Rotasi, Dilatasi & Komposisi Transformasi Kurva", pada pertemuan ke-3 ini kita beralih ke cabang analisis empiris: Statistika Data Kelompok. Saat jumlah data pengamatan ratusan hingga ribuan (misalnya hasil nilai UTBK satu angkatan atau data tinggi badan siswa satu sekolah), data mentah dikelompokkan dalam interval kelas dan diringkas melalui ukuran pemusatan (Mean, Median, Modus)—bekal langsung sebelum membahas ukuran letak dan penyebaran data pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Anatomi Tabel Distribusi Frekuensi & Perhitungan Mean (Rata-rata)',
        body:
          'Pada tabel data berkelompok dengan batas bawah (Bb) dan batas atas (Ba) bilangan bulat, ingat perbedaan penting antara Batas Kelas dan Tepi Kelas: Tepi Bawah (Tb) = Bb - 0,5; Tepi Atas (Ta) = Ba + 0,5; Panjang Kelas (p) = Ta - Tb = Ba - Bb + 1 (atau selisih dua batas bawah berurutan); dan Nilai Tengah kelas ke-i adalah xᵢ = ½(Bb + Ba).\n\nRata-rata hitung (Mean, x̄) data berkelompok mengasumsikan seluruh anggota di suatu kelas terwakili oleh nilai tengahnya xᵢ:\n• Metode Biasa: x̄ = Σ(fᵢ · xᵢ) / Σfᵢ.\n• Metode Pengkodean / Rataan Sementara (jauh lebih cepat untuk angka besar!): pilih salah satu titik tengah kelas tengah sebagai rataan sementara x̄_s, beri kode uᵢ = 0 pada kelas tersebut, lalu -1, -2 ke atas dan +1, +2 ke bawah, maka x̄ = x̄_s + [Σ(fᵢ · uᵢ) / Σfᵢ] · p.',
        formulaOrNote: 'Tb = Bb - 0,5 | p = Ta - Tb | Mean: x̄ = Σ(fᵢxᵢ)/Σfᵢ = x̄_s + [Σ(fᵢuᵢ)/Σfᵢ]·p',
      },
      {
        heading: '2. Penentuan Median (Nilai Tengah Data Terurut)',
        body:
          'Median (Me) adalah nilai pembatas yang membagi total data n = Σfᵢ terurut menjadi tepat dua bagian sama banyak (50% di bawah Me, 50% di atas Me). Langkah menentukan Median data berkelompok:\n1. Tambahkan kolom Frekuensi Kumulatif kurang dari (f_k).\n2. Cari letak kelas Median pada urutan ke-(½·n), yaitu kelas pertama dengan f_k ≥ ½·n.\n3. Masukkan ke rumus interpolasi linier: Me = Tb + [(½·n - f_k,sebelum) / f_Me] · p, dengan Tb adalah tepi bawah kelas median, f_k,sebelum adalah jumlah seluruh frekuensi di atas kelas median, dan f_Me adalah frekuensi kelas median sendiri.',
        formulaOrNote: 'Me = Tb + [ (½·n - f_k,sebelum) / f_Me ] · p',
        bulletPoints: [
          'Nilai Median hasil perhitungan wajib selalu jatuh di dalam rentang Tb sampai Ta kelas median terpilih.',
          'Jika grafik disajikan dalam bentuk ogive positif (frekuensi kumulatif), tarik garis mendatar dari ½·n pada sumbu tegak ke kurva lalu turun ke sumbu nilai.',
        ],
      },
      {
        heading: '3. Penentuan Modus pada Tabel & Grafik Histogram',
        body:
          'Modus (Mo) adalah nilai dengan frekuensi kemunculan tertinggi. Untuk data berkelompok, tentukan kelas dengan frekuensi terbesar terlebih dahulu (kelas modus), lalu hitung dengan rumus: Mo = Tb + [d₁ / (d₁ + d₂)] · p.\nDi sini, d₁ = selisih frekuensi kelas modus dengan frekuensi kelas tepat SEBELUMNYA (f_mo - f_sebelum), sedangkan d₂ = selisih frekuensi kelas modus dengan frekuensi kelas tepat SESUDAHNYA (f_mo - f_sesudah). Jika data disajikan dalam bentuk Histogram, sumbu mendatar biasanya sudah menuliskan Tepi Kelas langsung (tidak perlu dikurangi 0,5 lagi!), sehingga panjang kelas cukup dicari dari selisih dua tepi berurutan.',
        formulaOrNote: 'Mo = Tb + [ d₁ / (d₁ + d₂) ] · p  | d₁ = f_mo - f_sebelum | d₂ = f_mo - f_sesudah',
      },
    ],
    formulaSummary:
      'x̄ = Σ(fᵢxᵢ)/Σfᵢ | Me = Tb + [(½n - f_k)/f_Me]·p | Mo = Tb + [d₁/(d₁ + d₂)]·p | Tb = Bb - 0,5 | p = Ta - Tb',
    importantNote:
      'Perhatikan label sumbu datar grafik Histogram! Jika label ditulis di perbatasan antarbatang (misal 49,5 | 54,5 | 59,5), angka tersebut SUDAH berupa Tepi Bawah (Tb) sehingga jangan dikurangi 0,5 lagi! Sebaliknya jika label ditulis tepat di tengah batang, angka itu adalah Nilai Tengah (xᵢ) sehingga Tb dicari dengan xᵢ - ½p.',
    keyPoints: [
      'Metode pengkodean uᵢ sangat memperkecil risiko salah hitung ketika nilai tengah kelas berupa ratusan atau ribuan.',
      'Frekuensi kumulatif (f_k) pada rumus Median adalah jumlah frekuensi kelas-kelas SEBELUM kelas median, bukan kelas median itu sendiri.',
      'Pada rumus Modus, d₁ adalah selisih frekuensi ke kelas atas (sebelum) dan d₂ adalah selisih frekuensi ke kelas bawah (sesudah).',
      'Panjang kelas p pada distribusi nilai bulat 60–64 bukan 64 - 60 = 4, melainkan 64,5 - 59,5 = 5.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung Mean, Median & Modus Tabel Nilai Ujian Kelas XI',
        known: 'Tabel nilai: 51–60 (f=4), 61–70 (f=6), 71–80 (f=12), 81–90 (f=10), 91–100 (f=8). Total n = 40 siswa, panjang kelas p = 10.',
        asked: 'Nilai rata-rata (Mean), Median, dan Modus dari data nilai ujian tersebut.',
        question:
          'Data nilai ulangan Fisika 40 siswa dikelompokkan dalam interval: 51–60 (4), 61–70 (6), 71–80 (12), 81–90 (10), dan 91–100 (8). Hitunglah nilai Mean, Median, dan Modus data tersebut!',
        solution:
          '1. Hitung Mean (nilai tengah xᵢ: 55,5; 65,5; 75,5; 85,5; 95,5; gunakan pengkodean dengan x̄_s = 75,5 pada kelas ke-3):\n' +
          '   • uᵢ berturut-turut: -2, -1, 0, +1, +2.\n' +
          '   • Σ(fᵢ·uᵢ) = 4(-2) + 6(-1) + 12(0) + 10(1) + 8(2) = -8 - 6 + 0 + 10 + 16 = +12.\n' +
          '   • x̄ = 75,5 + (12 / 40) × 10 = 75,5 + 3,0 = 78,5.\n' +
          '2. Hitung Median (letak ke ½×40 = 20; f_k berurutan: 4, 10, 22, ... ➔ jatuh di kelas 71–80):\n' +
          '   • Tb = 70,5; f_k,sebelum = 4 + 6 = 10; f_Me = 12; p = 10.\n' +
          '   • Me = 70,5 + [(20 - 10) / 12] × 10 = 70,5 + (100 / 12) ≈ 70,5 + 8,33 = 78,83.\n' +
          '3. Hitung Modus (frekuensi tertinggi f = 12 pada kelas 71–80):\n' +
          '   • Tb = 70,5; d₁ = 12 - 6 = 6; d₂ = 12 - 10 = 2.\n' +
          '   • Mo = 70,5 + [6 / (6 + 2)] × 10 = 70,5 + (6/8) × 10 = 70,5 + 7,5 = 78,0.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menemukan Frekuensi Kelas Hilang dari Informasi Nilai Modus Histogram',
        known: 'Histogram dengan tepi kelas 39,5–44,5 (f=5); 44,5–49,5 (f=8); 49,5–54,5 (f=k, kelas tertinggi); 54,5–59,5 (f=9); 59,5–64,5 (f=4). Diketahui Modus = 52,5.',
        asked: 'Frekuensi k pada kelas modus dan rata-rata hitung seluruh data setelah k ditemukan.',
        question:
          'Pada sebuah histogram hasil survei waktu belajar mingguan, lima batang berurutan memiliki batas tepi bawah-atas: 39,5–44,5 (5), 44,5–49,5 (8), 49,5–54,5 (k), 54,5–59,5 (9), dan 59,5–64,5 (4). Jika diketahui nilai Modus data tersebut tepat 52,5 dengan batang ketiga sebagai batang tertinggi, tentukan nilai frekuensi k dan hitunglah nilai rata-rata (Mean) seluruh data!',
        solution:
          '1. Gunakan rumus Modus pada kelas ketiga (Tb = 49,5; p = 54,5 - 49,5 = 5):\n' +
          '   • d₁ = k - 8; d₂ = k - 9.\n' +
          '   • Mo = 49,5 + [(k - 8) / ((k - 8) + (k - 9))] × 5 = 52,5.\n' +
          '2. Selesaikan persamaan mencari k:\n' +
          '   • [(k - 8) / (2k - 17)] × 5 = 3,0 ➔ 5k - 40 = 6k - 51 ➔ k = 11 (terpenuhi sebagai frekuensi tertinggi > 8 dan > 9).\n' +
          '3. Hitung Mean dengan nilai tengah kelas (42, 47, 52, 57, 62) dan pengkodean pada x̄_s = 52:\n' +
          '   • Total frekuensi n = 5 + 8 + 11 + 9 + 4 = 37.\n' +
          '   • Σ(fᵢ·uᵢ) = 5(-2) + 8(-1) + 11(0) + 9(1) + 4(2) = -10 - 8 + 0 + 9 + 8 = -1.\n' +
          '   • x̄ = 52 + (-1 / 37) × 5 ≈ 52 - 0,14 = 51,86.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mw3_1',
        type: 'pilihan_ganda',
        prompt:
          'Pada suatu tabel distribusi frekuensi, kelas ke-2 tertulis 25–29 dengan frekuensi 10. Nilai tepi bawah (Tb), nilai tengah (x₂), dan panjang kelas (p) kelas tersebut berturut-turut adalah...',
        options: [
          '24,5; 27; dan 4',
          '24,5; 27; dan 5',
          '25; 27,5; dan 5',
          '24,5; 26,5; dan 4',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Tb = 25 - 0,5 = 24,5; x₂ = (25 + 29)/2 = 27; panjang kelas p = 29,5 - 24,5 = 5 (jumlah anggota 25, 26, 27, 28, 29 ada 5 angka).',
      },
      {
        id: 'pq_mw3_2',
        type: 'refleksi',
        prompt:
          'Mengapa nilai Median lebih representatif dibandingkan Mean ketika suatu kumpulan data gaji karyawan memiliki satu nilai ekstrem (outlier) yang sangat tinggi?',
        answerKey:
          'Pembahasan: Mean memperhitungkan besar nominal setiap data sehingga mudah tertarik naik drastis oleh satu outlier ekstrem, sedangkan Median hanya bergantung pada posisi urutan tengah sehingga tahan terhadap nilai ekstrem.',
      },
      {
        id: 'pq_mw3_3',
        type: 'refleksi',
        prompt:
          'Jika seluruh nilai pada tabel distribusi frekuensi ditambah 5 satuan sementara frekuensinya tetap, bagaimana perubahan nilai Mean, Median, dan Modusnya?',
        answerKey:
          'Pembahasan: Seluruh ukuran pemusatan (Mean, Median, dan Modus) akan ikut bertambah tepat sebesar 5 satuan.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Matematika Wajib, kita membahas Statistika Data Kelompok untuk menentukan ukuran pemusatan: Mean memakai metode nilai tengah atau pengkodean, interpolasi Median melalui frekuensi kumulatif, serta Modus pada tabel dan histogram.',
  }),

  defineRichChapter({
    id: 'ch_mw4',
    meetingNumber: 4,
    title: 'Statistika Data Kelompok: Kuartil, Desil, Simpangan Baku & Interpretasi Data',
    subTopic: 'Ukuran Letak (Kuartil Qᵢ, Desil Dᵢ, Persentil Pᵢ), Jangkauan Antarkuartil, Varians & Simpangan Baku',
    type: 'kuis',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Menghitung Kuartil (Q₁, Q₂, Q₃), Desil (D₁–D₉), dan Persentil (P₁–P₉₉) pada data berkelompok sebagai perluasan konsep Median.',
      'Menghitung ukuran penyebaran berbasis kuartil: Jangkauan Antarkuartil (H = Q₃ - Q₁) dan Simpangan Kuartil (Qd = ½H).',
      'Menghitung Simpangan Rata-rata, Varians (s²), dan Simpangan Baku (s = √s²) untuk mengukur tingkat keragaman/konsistensi data.',
      'Menginterpretasikan perbandingan dua kelompok data berdasarkan nilai rata-rata dan simpangan bakunya.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Statistika Data Kelompok: Distribusi Frekuensi, Mean, Median & Modus", dua kelas bisa memiliki nilai rata-rata ulangan yang sama persis 78, tetapi satu kelas nilainya merata di 75–81 sedangkan kelas lainnya terbelah ekstrem dari 40 hingga 100. Pada pertemuan ke-4 ini kita mengukur letak sebaran (Kuartil dan Desil) serta keragaman penyebaran data (Varians dan Simpangan Baku)—parameter utama pengambil keputusan dalam kendali mutu industri, analisis risiko investasi, dan penentuan batas lolos peringkat akademik.',
    detailedSections: [
      {
        heading: '1. Ukuran Letak Data Kelompok: Kuartil, Desil & Persentil',
        body:
          'Jika Median membagi data menjadi 2 bagian (per 2), maka Kuartil membagi data terurut menjadi 4 bagian (Q₁ = kuartil bawah/25%, Q₂ = median/50%, Q₃ = kuartil atas/75%), Desil membagi menjadi 10 bagian (Dᵢ, kelipatan 10%), dan Persentil membagi menjadi 100 bagian (Pᵢ, kelipatan 1%). Semuanya memakai struktur rumus interpolasi linier identik dengan Median—cukup ganti pengali letak (½·n) sesuai pembaginya:\n• Kuartil ke-i (i = 1, 2, 3): letak di (i/4)·n ➔ Qᵢ = Tb + [((i/4)·n - f_k,sebelum) / f_Qi] · p.\n• Desil ke-i (i = 1..9): letak di (i/10)·n ➔ Dᵢ = Tb + [((i/10)·n - f_k,sebelum) / f_Di] · p.\n• Persentil ke-i (i = 1..99): letak di (i/100)·n ➔ Pᵢ = Tb + [((i/100)·n - f_k,sebelum) / f_Pi] · p.\nDari Q₁ dan Q₃ diperoleh Hamparan (Jangkauan Antarkuartil) H = Q₃ - Q₁ dan Simpangan Kuartil Qd = ½(Q₃ - Q₁).',
        formulaOrNote: 'Qᵢ = Tb + [((i/4)n - f_k)/f_Qi]·p | Dᵢ = Tb + [((i/10)n - f_k)/f_Di]·p | Qd = ½(Q₃ - Q₁)',
      },
      {
        heading: '2. Varians (Ragam) & Simpangan Baku (Standar Deviasi)',
        body:
          'Ukuran penyebaran terpenting di sekitar rata-rata x̄ adalah Simpangan Rata-rata (SR = Σfᵢ|xᵢ - x̄| / n), Varians/Ragam (s²), dan Simpangan Baku (s = √s²). Mengapa simpangan dikuadratkan sebelum dijumlahkan? Karena jika tidak dimutlakkan atau dikuadratkan, jumlah selisih positif dan negatif terhadap mean (xᵢ - x̄) selalu tepat bernilai nol! Varians populasi/deskriptif data kelompok dirumuskan:\ns² = Σ[fᵢ · (xᵢ - x̄)²] / Σfᵢ, dan Simpangan Baku s = √s² (memiliki satuan sama dengan data asli).\nSemakin KECIL nilai simpangan baku s, semakin seragam, rapat, dan konsisten data tersebut di sekitar rata-ratanya; sebaliknya semakin BESAR s, data semakin menyebar dan beragam.',
        formulaOrNote: 'SR = Σfᵢ|xᵢ - x̄| / n | Varians s² = Σfᵢ(xᵢ - x̄)² / n | Simpangan Baku s = √s²',
      },
      {
        heading: '3. Efek Transformasi Linear pada Ukuran Pemusatan & Penyebaran',
        body:
          'Sangat penting dipahami dalam statistika terapan: apa yang terjadi jika seluruh data awal dikalikan suatu konstanta a lalu ditambah konstanta b (Y = aX + b)?\n• Ukuran Pemusatan & Letak (Mean, Median, Modus, Kuartil) ikut terkena KEDUA operasi: Nilai_baru = a · Nilai_lama + b.\n• Ukuran Penyebaran (Jangkauan, Qd, Simpangan Rata-rata, dan Simpangan Baku) HANYA terpengaruh oleh perkalian/pembagian skalar |a|, TIDAK berubah sama sekali oleh penjumlahan atau pengurangan konstanta b! (s_baru = |a| · s_lama, dan s²_baru = a² · s²_lama). Mengapa? Karena menggeser seluruh titik sejauh b memelihara jarak relatif antartitik!',
        formulaOrNote: 'Jika data Y = aX + b: Mean_Y = a·Mean_X + b | s_Y = |a|·s_X (penjumlahan +b tidak mengubah penyebaran!)',
      },
    ],
    formulaSummary:
      'Qᵢ = Tb+[((i/4)n-f_k)/f_Qi]·p | H = Q₃-Q₁ | Qd = ½(Q₃-Q₁) | s² = Σfᵢ(xᵢ-x̄)²/n | s = √s² | Y=aX+b ➔ s_Y=|a|·s_X',
    importantNote:
      'Dua hal wajib dicek saat menghitung Varians & Simpangan Baku: (1) Jangan lupa mengalikan (xᵢ - x̄)² dengan frekuensi kelas fᵢ sebelum dijumlahkan; (2) Varians (s²) adalah bentuk kuadrat, sedangkan Simpangan Baku (s) WAJIB diakarkan di langkah terakhir!',
    keyPoints: [
      'Kuartil membagi data menjadi 4 bagian (¼n, ½n, ¾n), Desil per 10 bagian (i/10 · n), dan Persentil per 100 bagian.',
      'Simpangan baku (s) mengukur kedekatan sebaran data ke mean; s lebih kecil berarti performa lebih konsisten.',
      'Varians data kelompok s² = Σfᵢ(xᵢ - x̄)² / n selalu bernilai non-negatif.',
      'Penambahan nilai seragam pada seluruh data mengubah Mean/Median/Kuartil, tetapi TIDAK mengubah Simpangan Baku maupun Jangkauan.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menentukan Kuartil Atas (Q₃) & Simpangan Kuartil (Qd) Data Kelompok',
        known: 'Melanjutkan data nilai ujian Pertemuan 3: 51–60 (4), 61–70 (6), 71–80 (12), 81–90 (10), 91–100 (8); n = 40; p = 10.',
        asked: 'Nilai Kuartil Bawah (Q₁), Kuartil Atas (Q₃), dan Simpangan Kuartil (Qd).',
        question:
          'Dari data nilai ulangan Fisika 40 siswa (51–60: 4; 61–70: 6; 71–80: 12; 81–90: 10; 91–100: 8), tentukanlah batas nilai 25% siswa tertinggi (Kuartil Atas Q₃) serta Simpangan Kuartil (Qd) nilai kelas tersebut!',
        solution:
          '1. Susun frekuensi kumulatif f_k: 4, 10, 22, 32, 40.\n' +
          '2. Hitung Q₁ (letak ke ¼×40 = 10 ➔ tepat jatuh di akhir kelas ke-2 yaitu 61–70):\n' +
          '   • Tb = 60,5; f_k,sebelum = 4; f_Q1 = 6; p = 10.\n' +
          '   • Q₁ = 60,5 + [(10 - 4) / 6] × 10 = 60,5 + 10 = 70,5.\n' +
          '3. Hitung Q₃ (letak ke ¾×40 = 30 ➔ jatuh pada kelas ke-4 yaitu 81–90 karena f_k ke-3 baru 22 dan ke-4 mencapai 32):\n' +
          '   • Tb = 80,5; f_k,sebelum = 22; f_Q3 = 10; p = 10.\n' +
          '   • Q₃ = 80,5 + [(30 - 22) / 10] × 10 = 80,5 + 8 = 88,5.\n' +
          '4. Hitung Simpangan Kuartil: Qd = ½(Q₃ - Q₁) = ½(88,5 - 70,5) = ½(18) = 9,0.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menghitung Varians Data Kelompok & Efek Katrol Nilai (Transformasi Linear)',
        known: 'Data berkelompok ringkas (p = 5): 1–5 (f=2), 6–10 (f=5), 11–15 (f=3); total n = 10. Setelah itu semua skor awal X dikatrol menjadi Y = 2X + 10.',
        asked: 'Mean, Varians (s²), dan Simpangan Baku (s) awal, serta Mean dan Simpangan Baku skor baru Y.',
        question:
          'Diketahui distribusi skor kuis 10 siswa: 1–5 (f = 2), 6–10 (f = 5), dan 11–15 (f = 3). Hitunglah Varians (s²) dan Simpangan Baku (s) skor awal tersebut! Jika guru memutuskan melakukan penskalaan skor baru Y = 2X + 10, berapakah rata-rata dan simpangan baku skor yang baru?',
        solution:
          '1. Nilai tengah kelas: x₁ = 3 (f=2), x₂ = 8 (f=5), x₃ = 13 (f=3).\n' +
          '2. Mean awal: x̄ = [2(3) + 5(8) + 3(13)] / 10 = (6 + 40 + 39) / 10 = 85 / 10 = 8,5.\n' +
          '3. Hitung Σfᵢ(xᵢ - x̄)²:\n' +
          '   • Kelas 1: 2 · (3 - 8,5)² = 2 · (-5,5)² = 2 · 30,25 = 60,5.\n' +
          '   • Kelas 2: 5 · (8 - 8,5)² = 5 · (-0,5)² = 5 · 0,25 = 1,25.\n' +
          '   • Kelas 3: 3 · (13 - 8,5)² = 3 · (4,5)² = 3 · 20,25 = 60,75.\n' +
          '   • Jumlah = 60,5 + 1,25 + 60,75 = 122,5.\n' +
          '4. Varians awal: s² = 122,5 / 10 = 12,25 ➔ Simpangan Baku awal s = √12,25 = 3,5.\n' +
          '5. Penskalaan Y = 2X + 10:\n' +
          '   • Rata-rata baru: ȳ = 2(8,5) + 10 = 27.\n' +
          '   • Simpangan baku baru (hanya dikali 2, +10 diabaikan): s_Y = 2 × 3,5 = 7,0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_mw4_1',
        type: 'pilihan_ganda',
        prompt:
          'Suatu kelompok data ulangan memiliki rata-rata 72 dan simpangan baku 6. Jika nilai seluruh siswa dikalikan ½ lalu ditambah 40 sebagai penyesuaian, maka rata-rata dan simpangan baku yang baru berturut-turut adalah...',
        options: ['36 dan 3', '76 dan 3', '76 dan 43', '72 dan 6'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (76 dan 3). Rata-rata baru = ½(72) + 40 = 36 + 40 = 76; Simpangan baku baru = |½| × 6 = 3 (penambahan +40 tidak mengubah sebaran data).',
      },
      {
        id: 'pq_mw4_2',
        type: 'refleksi',
        prompt:
          'Tim A dan Tim B mengikuti 10 kali uji coba skor menembak dengan rata-rata sama persis 85, namun simpangan baku Tim A = 1,8 sedangkan Tim B = 9,4. Tim manakah yang lebih layak dipilih untuk kejuaraan resmi yang menuntut kestabilan performa?',
        answerKey:
          'Pembahasan: Tim A lebih layak dipilih karena simpangan bakunya jauh lebih kecil (1,8), menunjukkan performa skornya amat konsisten dan rapat di sekitar rata-rata 85, sedangkan Tim B sangat fluktuatif.',
      },
      {
        id: 'pq_mw4_3',
        type: 'refleksi',
        prompt:
          'Jika diketahui suatu data memiliki Varians s² = 0, apakah simpulan pasti mengenai seluruh angka pengamatan dalam kumpulan data tersebut?',
        answerKey:
          'Pembahasan: Varians s² = 0 hanya mungkin terjadi jika setiap nilai xᵢ tepat sama dengan rata-rata x̄, artinya seluruh data dalam kumpulan tersebut bernilai identik/seragam tanpa variasi sama sekali.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Matematika Wajib, kita membahas ukuran letak seperti Kuartil dan Desil serta ukuran penyebaran Varians dan Simpangan Baku untuk menilai keragaman dan konsistensi suatu himpunan data.',
  }),
];
