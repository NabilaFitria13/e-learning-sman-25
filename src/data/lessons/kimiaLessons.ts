import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const KIMIA_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_k1',
    meetingNumber: 1,
    title: 'Teori Asam-Basa: Konsep Arrhenius, Bronsted-Lowry & Pasangan Konjugasi',
    subTopic: 'Donor-Akseptor Proton, Pasangan Asam-Basa Konjugasi, Sifat Amfiprotik & Asam-Basa Lewis',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Membandingkan definisi asam dan basa menurut teori Arrhenius, Brønsted-Lowry, serta Lewis beserta batasan pelarutnya.',
      'Menentukan pasangan asam-basa konjugasi dari persamaan kesetimbangan reaksi asam-basa Brønsted-Lowry.',
      'Mengidentifikasi spesi amfiprotik (amfoter) yang mampu berperan sebagai asam maupun basa pada lingkungan reaksi berbeda.',
      'Menjelaskan peran pasangan elektron bebas (PEB) dalam ikatan kovalen koordinasi pada teori asam-basa Lewis.',
    ],
    introBridge:
      'Pada pertemuan ke-1 Kimia Peminatan Kelas XI MIPA ini, kita mengawali bab Kimia Larutan dengan memahami hakikat asam dan basa pada tingkat molekuler. Pemahaman definisi protonasi dan transfer pasangan elektron ini akan menjadi fondasi utama saat menghitung pH pada Pertemuan ke-2 hingga analisis titrasi dan larutan penyangga darah manusia pada pertemuan berikutnya. Dalam kehidupan sehari-hari, konsep asam-basa menjelaskan kerja obat maag menetralkan asam lambung, pengawetan makanan dengan asam asetat, hingga uji keasaman tanah pertanian.',
    detailedSections: [
      {
        heading: '1. Evolusi Teori Asam-Basa: Arrhenius ke Brønsted-Lowry',
        body:
          'Svante Arrhenius (1884) mendefinisikan Asam sebagai zat yang terionisasi dalam pelarut air menghasilkan ion hidrogen H⁺ (secara riil membentuk ion hidronium H₃O⁺), sedangkan Basa menghasilkan ion hidroksida OH⁻. Kelemahan teori Arrhenius adalah keterbatasannya hanya pada pelarut air (akuos) dan ketidakmampuannya menjelaskan sifat basa amonia (NH₃) tanpa gugus OH⁻.\n\nPada tahun 1923, Johannes Brønsted dan Thomas Lowry memperluas konsep ini menjadi transfer proton (H⁺) yang berlaku di berbagai pelarut maupun fase gas. Menurut Brønsted-Lowry: Asam adalah spesi pendonor proton (H⁺), sedangkan Basa adalah spesi akseptor (penerima) proton (H⁺). Karena transfer proton selalu melibatkan pemberi dan penerima secara bersamaan, reaksi asam-basa menghasilkan pasangan konjugasi dengan selisih tepat satu ion H⁺.',
        formulaOrNote: 'Asam₁ + Basa₂ ⇌ Basa Konjugasi₁ + Asam Konjugasi₂ (selisih tepat 1 atom H⁺)',
        bulletPoints: [
          'Asam setelah melepas 1 H⁺ berubah menjadi Basa Konjugasinya (muatan turun -1).',
          'Basa setelah menerima 1 H⁺ berubah menjadi Asam Konjugasinya (muatan naik +1).',
          'Semakin kuat suatu asam, semakin lemah basa konjugasinya (misal HCl asam sangat kuat ➔ Cl⁻ basa konjugasi amat lemah).',
        ],
      },
      {
        heading: '2. Spesi Amfiprotik & Perluasan Teori Asam-Basa Lewis',
        body:
          'Beberapa molekul atau ion memiliki kemampuan ganda sebagai donor sekaligus akseptor proton, yang disebut spesi Amfiprotik (contoh: H₂O, HCO₃⁻, HSO₄⁻, dan H₂PO₄⁻). Saat air bereaksi dengan HCl, H₂O menerima proton dan berperan sebagai basa membentuk H₃O⁺; sebaliknya ketika bereaksi dengan NH₃, H₂O mendonorkan proton berperan sebagai asam membentuk OH⁻.\n\nGilbert N. Lewis memberikan definisi paling luas yang mencakup reaksi tanpa keterlibatan ion H⁺ sama sekali, seperti reaksi antara BF₃ dan NH₃. Menurut Lewis: Asam Lewis adalah akseptor pasangan elektron bebas (memiliki orbital kosong, misalnya kation logam Al³⁺, Fe³⁺, atau molekul kekurangan oktet BF₃), sedangkan Basa Lewis adalah donor pasangan elektron bebas membentuk ikatan kovalen koordinasi (misal NH₃, H₂O, atau ion halida).',
        formulaOrNote: 'Lewis: Basa (Donor PEB, nukleofil) + Asam (Akseptor PEB, elektrofil) ➔ Ikatan Kovalen Koordinasi',
      },
      {
        heading: '3. Metode Analisis Cepat Pasangan Asam-Basa Konjugasi',
        body:
          'Untuk mengidentifikasi pasangan konjugasi tanpa keliru pada reaksi bolak-balik, ikuti langkah berikut: (1) Pasangkan spesi di ruas kiri dan kanan yang memiliki kerangka unsur utama sama (misalnya NH₃ berpasangan dengan NH₄⁺); (2) Hitung jumlah atom H pada keduanya—spesi dengan jumlah atom H lebih banyak satu buah adalah Asam, dan pasangannya yang memiliki atom H lebih sedikit satu buah adalah Basa Konjugasi; (3) Pastikan keseimbangan muatan listrik di kedua ruas reaksi sudah tepat.',
      },
    ],
    formulaSummary:
      'Arrhenius: HA → H⁺ + A⁻ | Brønsted-Lowry: Asam (Donor H⁺) + Basa (Akseptor H⁺) ⇌ Basa Konj. + Asam Konj. | Lewis: Asam = Akseptor PEB, Basa = Donor PEB',
    importantNote:
      'Waspadai selisih proton: H₂SO₄ dan SO₄²⁻ BUKAN pasangan asam-basa konjugasi secara langsung karena berselisih dua proton (2 H⁺)! Pasangan konjugasi dari H₂SO₄ adalah HSO₄⁻, dan pasangan konjugasi dari HSO₄⁻ adalah SO₄²⁻.',
    keyPoints: [
      'Arrhenius terbatas pada pelarut air (H⁺ dan OH⁻), sedangkan Brønsted-Lowry berbasis transfer proton (H⁺).',
      'Setiap pasangan asam-basa konjugasi selalu berbeda tepat satu proton (H⁺).',
      'Spesi amfiprotik seperti HCO₃⁻ dan H₂O dapat bertindak sebagai asam maupun basa bergantung lawan reaksinya.',
      'Teori Lewis mendefinisikan asam sebagai akseptor pasangan elektron bebas dan basa sebagai donor pasangan elektron bebas.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menentukan Pasangan Asam-Basa Konjugasi Brønsted-Lowry',
        known: 'Persamaan kesetimbangan: CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq).',
        asked: 'Identifikasi Asam, Basa, Basa Konjugasi, dan Asam Konjugasi beserta dua pasang konjugasinya.',
        question:
          'Pada reaksi ionisasi asam asetat dalam air: CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq), tentukan peran masing-masing spesi menurut teori Brønsted-Lowry dan sebutkan pasangan asam-basa konjugasinya!',
        solution:
          '1. Bandingkan CH₃COOH dengan CH₃COO⁻: CH₃COOH memiliki 1 atom H lebih banyak dan melepaskan H⁺ ➔ CH₃COOH = Asam₁, sedangkan CH₃COO⁻ = Basa Konjugasi₁.\n' +
          '2. Bandingkan H₂O dengan H₃O⁺: H₂O menerima H⁺ menjadi H₃O⁺ ➔ H₂O = Basa₂, sedangkan H₃O⁺ = Asam Konjugasi₂.\n' +
          '3. Pasangan konjugasi 1: CH₃COOH / CH₃COO⁻. Pasangan konjugasi 2: H₃O⁺ / H₂O.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Sifat Amfiprotik Ion Bikarbonat & Reaksi Kompleks Lewis',
        known: 'Ion amfiprotik HCO₃⁻ direaksikan dalam dua wadah berbeda: (a) dengan ion H₃O⁺; (b) dengan ion OH⁻. Serta reaksi NH₃ + BF₃ → H₃N:BF₃.',
        asked: 'Persamaan reaksi peran ganda HCO₃⁻ dan penjelasan mengapa BF₃ termasuk asam menurut Lewis.',
        question:
          'Ion bikarbonat (HCO₃⁻) merupakan penyangga utama pH darah yang bersifat amfiprotik. Tuliskan reaksi HCO₃⁻ ketika berperan sebagai asam maupun sebagai basa, lalu jelaskan mengapa reaksi pembentukan H₃N–BF₃ hanya dapat dijelaskan dengan teori Lewis!',
        solution:
          '1. Sebagai ASAM (pendonor proton ke basa kuat OH⁻): HCO₃⁻(aq) + OH⁻(aq) ⇌ CO₃²⁻(aq) + H₂O(l). Di sini HCO₃⁻ melepas H⁺ membentuk basa konjugasinya CO₃²⁻.\n' +
          '2. Sebagai BASA (akseptor proton dari asam H₃O⁺): HCO₃⁻(aq) + H₃O⁺(aq) ⇌ H₂CO₃(aq) + H₂O(l). Di sini HCO₃⁻ menerima H⁺ membentuk asam konjugasinya H₂CO₃.\n' +
          '3. Analisis reaksi NH₃ + BF₃ → H₃N:BF₃: Tidak terjadi pelepasan H⁺ ataupun OH⁻ (gagal dijelaskan Arrhenius & Brønsted-Lowry). Atom Boron pada BF₃ hanya memiliki 6 elektron valensi (orbital 2p kosong) sehingga bertindak sebagai Asam Lewis (akseptor PEB), sedangkan atom Nitrogen pada NH₃ menyumbangkan 1 pasang elektron bebas sebagai Basa Lewis.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k1_1',
        type: 'pilihan_ganda',
        prompt:
          'Diketahui reaksi: H₂PO₄⁻(aq) + NH₃(aq) ⇌ HPO₄²⁻(aq) + NH₄⁺(aq). Spesi yang merupakan pasangan asam dan basa konjugasinya berturut-turut adalah...',
        options: [
          'H₂PO₄⁻ dan NH₄⁺',
          'H₂PO₄⁻ dan HPO₄²⁻',
          'NH₃ dan HPO₄²⁻',
          'NH₄⁺ dan HPO₄²⁻',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (H₂PO₄⁻ dan HPO₄²⁻). H₂PO₄⁻ mendonorkan 1 proton H⁺ sehingga berperan sebagai asam, dan sisanya HPO₄²⁻ adalah basa konjugasinya.',
      },
      {
        id: 'pq_k1_2',
        type: 'refleksi',
        prompt:
          'Tuliskan rumus kimia asam konjugasi dan basa konjugasi dari spesi amfiprotik HSO₄⁻!',
        answerKey:
          'Pembahasan: Asam konjugasi diperoleh dengan menambah 1 H⁺ menjadi H₂SO₄; basa konjugasi diperoleh dengan melepas 1 H⁺ menjadi SO₄²⁻.',
      },
      {
        id: 'pq_k1_3',
        type: 'refleksi',
        prompt:
          'Mengapa gas NH₃ kering yang bereaksi dengan gas HCl kering membentuk asap putih NH₄Cl membuktikan keterbatasan teori Arrhenius?',
        answerKey:
          'Pembahasan: Reaksi terjadi pada fase gas tanpa pelarut air maupun ionisasi menghasilkan H⁺/OH⁻ bebas. Namun transfer proton tetap terjadi langsung dari HCl (asam) ke NH₃ (basa) sesuai definisi Brønsted-Lowry.',
      },
    ],
    teacherVoiceScript:
      'Assalamu alaikum siswa 11 MIPA. Pada pertemuan pertama Kimia Peminatan, kita membedah tiga teori utama asam-basa: Arrhenius di pelarut air, transfer proton Bronsted-Lowry beserta pasangan asam-basa konjugasi, dan donor-akseptor pasangan elektron bebas menurut Lewis.',
  }),

  defineRichChapter({
    id: 'ch_k2',
    meetingNumber: 2,
    title: 'Kesetimbangan Ion: Derajat Ionisasi (α) & Perhitungan pH Asam-Basa Kuat dan Lemah',
    subTopic: 'Tetapan Kesetimbangan Air (Kw), Kekuatan Elektrolit, Rumus Ka/Kb, α & Skala Logaritma pH',
    type: 'modul_pdf',
    duration: '25 Menit',
    completed: true,
    learningObjectives: [
      'Menghitung konsentrasi ion [H⁺] dan [OH⁻] dari asam kuat dan basa kuat berdasarkan valensi dan molaritasnya.',
      'Menentukan konsentrasi ion [H⁺] atau [OH⁻] asam/basa lemah menggunakan tetapan ionisasi (Ka/Kb) dan derajat ionisasi (α).',
      'Mengonversi konsentrasi ion menggunakan operasi logaritma negatif menjadi nilai pH dan pOH pada suhu 25°C (Kw = 10⁻¹⁴).',
      'Menganalisis pengaruh pengenceran terhadap derajat ionisasi (Hukum Pengenceran Ostwald) dan perubahan skala pH.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Teori Asam-Basa: Konsep Arrhenius, Bronsted-Lowry & Pasangan Konjugasi", pada pertemuan ke-2 ini kita mempelajari aspek kuantitatif kekuatan asam-basa melalui perhitungan derajat ionisasi (α) dan skala pH. Kemampuan menghitung pH secara akurat ini wajib dikuasai sebelum melakukan simulasi titrasi dan kurva indikator pada Pertemuan ke-3. Dalam industri farmasi dan pengolahan air bersih (PDAM), pengendalian pH hingga ketelitian desimal menentukan stabilitas obat maupun efektivitas koagulasi air.',
    detailedSections: [
      {
        heading: '1. Skala pH, Autoionisasi Air (Kw) & Asam-Basa Kuat',
        body:
          'Air murni mengalami autoionisasi amat kecil: H₂O(l) + H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq) dengan tetapan kesetimbangan air pada suhu 25°C bernilai Kw = [H⁺][OH⁻] = 1,0 × 10⁻¹⁴. Untuk memudahkan penyajian konsentrasi yang sangat kecil, Søren Sørensen memperkenalkan skala logaritma pH = -log [H⁺] dan pOH = -log [OH⁻], sehingga pada 25°C berlaku hubungan mutlak pH + pOH = 14 (netral jika pH = 7).\n\nAsam Kuat (seperti HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄) dan Basa Kuat (hidroksida golongan IA seperti NaOH, KOH serta golongan IIA seperti Ca(OH)₂, Ba(OH)₂) terionisasi sempurna (α = 1). Oleh sebab itu, konsentrasi ion hidrogen atau hidroksida dihitung langsung dari perkalian valensi (a atau b) dengan molaritas larutan: [H⁺] = a · M_a dan [OH⁻] = b · M_b.',
        formulaOrNote: '[H⁺]_kuat = a·M_a | [OH⁻]_kuat = b·M_b | pH = -log[H⁺] | pOH = -log[OH⁻] | pH + pOH = 14 (25°C)',
      },
      {
        heading: '2. Kesetimbangan Asam-Basa Lemah, Tetapan Ka/Kb & Derajat Ionisasi (α)',
        body:
          'Berbeda dengan asam kuat, asam lemah (HA, misal CH₃COOH, HF, HCN, H₂CO₃) dan basa lemah (BOH, misal NH₃/NH₄OH) hanya terionisasi sebagian (0 < α < 1) membentuk reaksi kesetimbangan: HA(aq) ⇌ H⁺(aq) + A⁻(aq). Dari tabel kesetimbangan mula-mula–reaksi–setimbang (MRS), diperoleh tetapan ionisasi asam Ka = [H⁺][A⁻] / [HA] ≈ [H⁺]² / M_a (ketika α < 5%).\n\nDari persamaan tersebut diturunkan tiga hubungan penting untuk asam lemah: [H⁺] = √(Ka · M_a), [H⁺] = α · M_a, dan derajat ionisasi α = √(Ka / M_a). Secara analog untuk basa lemah berlaku [OH⁻] = √(Kb · M_b) = α · M_b dengan α = √(Kb / M_b). Nilai Ka atau Kb tetap konstan pada suhu sama dan langsung mengukur kekuatan hakiki asam-basa lemah.',
        formulaOrNote: 'Asam Lemah: [H⁺] = √(Ka·M_a) = α·M_a | α = √(Ka/M_a) | Basa Lemah: [OH⁻] = √(Kb·M_b) = α·M_b',
        bulletPoints: [
          'Gunakan sifat logaritma: jika [H⁺] = k × 10⁻ⁿ, maka pH = n - log k.',
          'Pada asam lemah yang sama, semakin encer larutan (M menurun), derajat ionisasi α justru MENINGKAT (Hukum Pengenceran Ostwald).',
        ],
      },
      {
        heading: '3. Efek Pengenceran & Perbandingan Kuantitatif Larutan Sangat Encer',
        body:
          'Ketika larutan asam diencerkan dengan menambahkan air murni sebanyak volume tertentu hingga volume akhir V₂, jumlah mol zat terlarut tetap sehingga berlaku rumus pengenceran M₁ · V₁ = M₂ · V₂. Untuk asam kuat, pengenceran 10× lipat menaikkan pH tepat sebesar 1 satuan (selama pH masih jauh di bawah 7); namun pada asam lemah, pengenceran 100× lipat menurunkan [H⁺] hanya 10× lipat (karena akar kuadrat M) sehingga pH hanya naik 1 satuan! Perhatikan pula bila larutan HCl sangat encer (misal 10⁻⁸ M), sumbangan ion H⁺ dari air (10⁻⁷ M) tidak boleh diabaikan sehingga pH tetap sedikit di bawah 7, bukan 8.',
      },
    ],
    formulaSummary:
      'Kuat: [H⁺]=a·M_a | Lemah: [H⁺]=√(Ka·M_a)=α·M_a | α=√(Ka/M_a) | pH=-log[H⁺] | pOH=-log[OH⁻] | pH+pOH=14 | Pengenceran: M₁V₁=M₂V₂ (M: mol/L)',
    importantNote:
      'Hati-hati saat menghitung pH basa: dari [OH⁻] kita memperoleh pOH terlebih dahulu! Jangan langsung menuliskan nilai -log[OH⁻] sebagai pH; wajib kurangi dari 14 (pH = 14 - pOH) agar tidak terbalik menjadi pH asam.',
    keyPoints: [
      'Asam/basa kuat terionisasi sempurna (α = 1), sedangkan asam/basa lemah hanya terionisasi sebagian (α ≪ 1).',
      'Rumus cepat asam lemah [H⁺] = √(Ka·M) berlaku selama derajat ionisasi α relatif kecil (< 5%).',
      'Untuk basa kuat/lemah, hitung [OH⁻] dan pOH dahulu, lalu konversi ke pH = 14 - pOH.',
      'Pengenceran meningkatkan derajat ionisasi α pada elektrolit lemah sesuai rumus α = √(Ka/M).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Perhitungan pH & Derajat Ionisasi Asam Asetat',
        known: 'Larutan CH₃COOH 0,1 M; tetapan ionisasi asam Ka = 1 × 10⁻⁵ pada suhu 25°C.',
        asked: 'Konsentrasi ion [H⁺], nilai pH larutan, dan derajat ionisasi α.',
        question:
          'Hitunglah konsentrasi ion [H⁺], nilai pH, dan derajat ionisasi (α) dari 100 mL larutan asam asetat (CH₃COOH) 0,1 M jika diketahui Ka CH₃COOH = 1 × 10⁻⁵!',
        solution:
          '1. Hitung konsentrasi ion H⁺ asam lemah: [H⁺] = √(Ka · M_a) = √(10⁻⁵ × 10⁻¹) = √10⁻⁶ = 10⁻³ M.\n' +
          '2. Hitung pH: pH = -log[H⁺] = -log(10⁻³) = 3.\n' +
          '3. Hitung derajat ionisasi: α = [H⁺] / M_a = 10⁻³ / 10⁻¹ = 10⁻² = 0,01 atau 1%.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Penentuan Tetapan Kb Basa Lemah dari Pengenceran Larutan IsopH',
        known: '10 mL larutan basa kuat Ba(OH)₂ 0,05 M diencerkan menjadi 100 mL, lalu diketahui memiliki pH yang sama persis dengan 100 mL larutan NH₄OH 0,1 M pada suhu 25°C.',
        asked: 'Nilai pH Ba(OH)₂ setelah pengenceran serta nilai tetapan ionisasi basa (Kb) NH₄OH.',
        question:
          'Sebanyak 10 mL larutan Ba(OH)₂ 0,05 M diencerkan dengan akuades hingga volumenya tepat menjadi 100 mL pada suhu 25°C. Apabila larutan encer Ba(OH)₂ tersebut memiliki nilai pH yang sama persis dengan larutan basa lemah NH₄OH 0,1 M, hitunglah nilai pH Ba(OH)₂ setelah pengenceran dan tentukan tetapan ionisasi basa (Kb) dari NH₄OH!',
        solution:
          '1. Hitung molaritas Ba(OH)₂ setelah pengenceran (M₁·V₁ = M₂·V₂):\n' +
          '   • M₂ = (0,05 M × 10 mL) / 100 mL = 0,005 M.\n' +
          '2. Hitung [OH⁻] dan pH Ba(OH)₂ encer (basa kuat bervalensi b = 2):\n' +
          '   • [OH⁻] = b · M₂ = 2 × 0,005 = 0,01 M = 10⁻² M.\n' +
          '   • pOH = -log(10⁻²) = 2 ➔ pH = 14 - 2 = 12.\n' +
          '3. Karena NH₄OH 0,1 M bersifat isopH (pH = 12 ➔ pOH = 2), maka [OH⁻] di dalam NH₄OH juga sebesar 10⁻² M.\n' +
          '4. Substitusikan ke rumus basa lemah [OH⁻] = √(Kb · M_b):\n' +
          '   • 10⁻² = √(Kb × 0,1) ➔ kuadratkan kedua ruas: 10⁻⁴ = 0,1 · Kb ➔ Kb = 10⁻⁴ / 10⁻¹ = 1,0 × 10⁻³.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k2_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebanyak 200 mL larutan Ca(OH)₂ 0,005 M (log 1 = 0) pada suhu 25°C memiliki nilai pH sebesar...',
        options: ['2', '3', '11', '12'],
        correctIndex: 3,
        answerKey:
          'Jawaban: D (12). Ca(OH)₂ adalah basa kuat bervalensi 2: [OH⁻] = 2 × 0,005 = 0,01 = 10⁻² M ➔ pOH = 2 ➔ pH = 14 - 2 = 12.',
      },
      {
        id: 'pq_k2_2',
        type: 'refleksi',
        prompt:
          'Mengapa asam asetat (CH₃COOH) 0,1 M memiliki pH 3 sedangkan HCl 0,1 M memiliki pH 1 padahal kemolarannya sama?',
        answerKey:
          'Pembahasan: HCl adalah asam kuat yang terionisasi 100% menghasilkan [H⁺] = 0,1 M (pH 1), sedangkan CH₃COOH asam lemah yang hanya terionisasi sekitar 1% (α = 0,01) menghasilkan [H⁺] = 0,001 M (pH 3).',
      },
      {
        id: 'pq_k2_3',
        type: 'refleksi',
        prompt:
          'Berapa kali volume air harus ditambahkan agar larutan HCl pH = 2 berubah menjadi pH = 4?',
        answerKey:
          'Pembahasan: Kenaikan pH dari 2 ke 4 berarti [H⁺] turun dari 10⁻² M menjadi 10⁻⁴ M (1/100 kalinya), sehingga volume total harus dibuat menjadi 100 kali volume awal (misal dari 10 mL menjadi 1.000 mL dengan menambah 990 mL air).',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua Kimia Peminatan, kita menghitung derajat ionisasi dan pH larutan asam maupun basa. Bedakan antara elektrolit kuat yang terionisasi sempurna dengan elektrolit lemah yang dikendalikan oleh tetapan Ka atau Kb, serta pastikan selalu mengonversi pOH ke pH pada larutan basa.',
  }),

  defineRichChapter({
    id: 'ch_k3',
    meetingNumber: 3,
    title: 'Stoikiometri Larutan: Titrasi Asam-Basa, Titik Ekuivalen & Kurva Indikator',
    subTopic: 'Prinsip Netralisasi Mol H⁺ = OH⁻, Teknik Buret, Pemilihan Indikator & Kurva Titrasi',
    type: 'lab_sim',
    duration: '30 Menit',
    completed: false,
    learningObjectives: [
      'Menjelaskan fungsi larutan standar (titran) dalam buret, analit dalam labu Erlenmeyer, titik ekuivalen, dan titik akhir titrasi.',
      'Menghitung konsentrasi analit yang tidak diketahui dari data volume titrasi menggunakan persamaan a·M_a·V_a = b·M_b·V_b.',
      'Menentukan nilai pH di berbagai titik kurva titrasi (sebelum titrasi, daerah buffer/pra-ekuivalen, titik ekuivalen, dan pasca-ekuivalen).',
      'Memilih indikator asam-basa yang tepat (PP, BTB, Metil Merah) berdasarkan rentang trayek pH di sekitar titik ekuivalen.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Kesetimbangan Ion: Derajat Ionisasi (α) & Perhitungan pH Asam-Basa Kuat dan Lemah", pada pertemuan ke-3 ini kita mengaplikasikan perhitungan pH dan stoikiometri ke dalam metode analisis volumetri penting: Titrasi Asam-Basa. Melalui simulasi praktikum virtual Titrasi Kimia, siswa dapat melihat langsung lonjakan kurva pH serta perubahan warna indikator. Teknik titrasi digunakan secara luas di laboratorium BPOM untuk menguji kadar asam asetat dalam cuka komersial, vitamin C pada suplemen, hingga alkalinitas air limbah industri.',
    detailedSections: [
      {
        heading: '1. Konsep Dasar Titrasi & Stoikiometri Titik Ekuivalen',
        body:
          'Titrasi asam-basa adalah prosedur analisis kuantitatif untuk menentukan konsentrasi larutan asam atau basa yang belum diketahui (analit, diletakkan di labu Erlenmeyer) dengan cara meneteskan sedikit demi sedikit larutan standar yang sudah diketahui konsentrasinya secara presisi (titran, dimasukkan ke dalam buret). Reaksi netralisasi terjadi ketika ion H⁺ dari asam bergabung dengan ion OH⁻ dari basa membentuk molekul air netral (H₂O).\n\nTitik Ekuivalen tercapai secara teoretis tepat ketika jumlah mol ion H⁺ sama dengan jumlah mol ion OH⁻ (n_H⁺ = n_OH⁻). Dari definisi molaritas n = M · V, diperoleh persamaan kunci titrasi asam-basa: a · M_a · V_a = b · M_b · V_b, di mana a adalah valensi asam (jumlah H⁺ per molekul) dan b adalah valensi basa (jumlah OH⁻ per molekul).',
        formulaOrNote: 'Titik Ekuivalen: n_H⁺ = n_OH⁻ ➔ a · M_a · V_a = b · M_b · V_b (M: mol/L, V: mL atau L konsisten)',
      },
      {
        heading: '2. Anatomi Kurva Titrasi & Perbedaan Titik Ekuivalen Asam Kuat vs Lemah',
        body:
          'Kurva titrasi adalah grafik perubahan pH analit terhadap volume titran yang ditambahkan. Bentuk kurva bergantung pada kekuatan asam-basa yang bereaksi:\n• Titrasi Asam Kuat (HCl) oleh Basa Kuat (NaOH): pH awal sangat rendah (~1), naik perlahan, lalu mengalami lonjakan tajam vertikal dari pH 3 hingga pH 11 melewati Titik Ekuivalen tepat pada pH = 7,0 (garam NaCl bersifat netral).\n• Titrasi Asam Lemah (CH₃COOH) oleh Basa Kuat (NaOH): pH awal lebih tinggi (~3), kurva naik agak landai membentuk daerah larutan penyangga (buffer, dengan pH = pKa tepat pada setengah volume ekuivalen!), lalu mengalami lonjakan pendek di sekitar Titik Ekuivalen yang berada di daerah BASA (pH > 7, biasanya 8–9) karena hidrolisis anion asetat.\n• Titrasi Basa Lemah (NH₃) oleh Asam Kuat (HCl): Titik Ekuivalen berada di daerah ASAM (pH < 7, biasanya 5–6).',
        bulletPoints: [
          'Titik Akhir Titrasi adalah momen eksperimental saat warna indikator tepat berubah permanen setelah pengocokan.',
          'Pada setengah titik ekuivalen titrasi asam lemah oleh basa kuat (V_b = ½ V_ekuivalen), konsentrasi [HA] = [A⁻] sehingga pH = pKa.',
        ],
      },
      {
        heading: '3. Kaidah Pemilihan Indikator Titrasi yang Akurat',
        body:
          'Agar Titik Akhir Titrasi mendekati Titik Ekuivalen dengan galat sekecil mungkin, trayek perubahan warna indikator wajib berada di dalam daerah lonjakan curam kurva pH di sekitar titik ekuivalen:\n1. Asam Kuat + Basa Kuat (ekuivalen pH 7): dapat menggunakan Fenolftalein/PP (8,3–10,0), Bromtimol Biru/BTB (6,0–7,6), atau Metil Merah (4,2–6,3).\n2. Asam Lemah + Basa Kuat (ekuivalen pH 8–9): WAJIB menggunakan Fenolftalein/PP (tak berwarna menjadi merah muda pucat di pH 8,3–10,0).\n3. Basa Lemah + Asam Kuat (ekuivalen pH 5–6): WAJIB menggunakan Metil Merah (4,2–6,3) atau Metil Jingga (3,1–4,4).',
        formulaOrNote: 'PP (8,3–10,0): Asam Lemah + Basa Kuat | BTB (6,0–7,6): Kuat + Kuat | Metil Merah (4,2–6,3): Basa Lemah + Asam Kuat',
      },
    ],
    formulaSummary:
      'a · M_a · V_a = b · M_b · V_b | Kadar Massa = M_analit · V_sampel(L) · Mr | Setengah Ekuivalen Lemah: pH = pKa | Ekuivalen Kuat-Kuat: pH = 7',
    importantNote:
      'Kesalahan paling sering di laboratorium: Memakai indikator Metil Jingga (pH 3,1–4,4) pada titrasi asam asetat oleh NaOH. Karena lonjakan kurva asam lemah baru dimulai di sekitar pH 7, warna metil jingga sudah berubah jauh sebelum titik ekuivalen tercapai sehingga perhitungan kadar cuka menjadi keliru besar!',
    keyPoints: [
      'Pada titik ekuivalen berlaku a·M_a·V_a = b·M_b·V_b tanpa bergantung pada kuat-lemahnya asam atau basa.',
      'pH titik ekuivalen: Kuat+Kuat = 7; Asam Lemah+Basa Kuat > 7; Basa Lemah+Asam Kuat < 7.',
      'Pemilihan indikator wajib menyesuaikan posisi trayek pH pada lonjakan kurva di sekitar titik ekuivalen.',
      'Pada praktikum nyata, lakukan titrasi minimal 3 kali (triplo) lalu ambil rata-rata volume titran yang selisihnya ≤ 0,1 mL.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menentukan Konsentrasi Asam Sulfat dari Data Volume Titrasi Triplo',
        known: 'Analit H₂SO₄ (valensi a = 2), V_a = 25 mL; Titran NaOH (valensi b = 1), M_b = 0,2 M; V_b rata-rata = (24,9 + 25,1 + 25,0)/3 = 25,0 mL.',
        asked: 'Molaritas larutan H₂SO₄ (M_a).',
        question:
          'Untuk mengetahui konsentrasi larutan H₂SO₄, seorang siswa menitrasi 25 mL sampel H₂SO₄ menggunakan larutan standar NaOH 0,2 M dengan indikator BTB. Dari tiga kali pengulangan, volume NaOH yang dibutuhkan hingga titik akhir masing-masing 24,9 mL, 25,1 mL, dan 25,0 mL. Hitunglah molaritas larutan H₂SO₄ tersebut!',
        solution:
          '1. Hitung volume rata-rata NaOH: V_b = (24,9 + 25,1 + 25,0) / 3 = 25,0 mL.\n' +
          '2. Gunakan rumus titrasi (H₂SO₄ bervalensi a = 2; NaOH bervalensi b = 1):\n' +
          '   a · M_a · V_a = b · M_b · V_b.\n' +
          '3. 2 · M_a · 25 = 1 · 0,2 · 25.\n' +
          '4. 50 · M_a = 5 ➔ M_a = 5 / 50 = 0,10 M.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Penentuan Kadar Asam Asetat Cuka Perdagangan dengan Pengenceran Sampel',
        known: '10 mL sampel cuka pekat diencerkan ke labu ukur 100 mL; 20 mL larutan encer dititrasi sempurna oleh 25 mL NaOH 0,1 M; Mr CH₃COOH = 60 g/mol; massa jenis cuka = 1,05 g/mL.',
        asked: 'Molaritas cuka pekat sebelum pengenceran dan kadar massa (% b/b) CH₃COOH dalam sampel cuka.',
        question:
          'Sebanyak 10 mL cuka dapur diencerkan dengan akuades dalam labu takar hingga volume tepat 100 mL. Kemudian diambil 20 mL larutan encer tersebut dan dititrasi dengan larutan standar NaOH 0,1 M menggunakan indikator fenolftalein, ternyata mencapai titik akhir pada penambahan 25 mL NaOH. Jika Mr CH₃COOH = 60 g/mol dan massa jenis cuka 1,05 g/mL, tentukan persentase kadar (% massa) asam asetat dalam cuka dapur tersebut!',
        solution:
          '1. Hitung molaritas CH₃COOH dalam 20 mL larutan encer (a = 1, b = 1): 1 · M_encer · 20 = 1 · 0,1 · 25 ➔ M_encer = 2,5 / 20 = 0,125 M.\n' +
          '2. Kembalikan ke konsentrasi sampel asli sebelum pengenceran (faktor pengenceran 100/10 = 10×): M_asli = 0,125 M × 10 = 1,25 M (mol/L).\n' +
          '3. Hitung massa CH₃COOH dalam 10 mL (0,01 L) sampel asli: n = 1,25 × 0,01 = 0,0125 mol ➔ m_asetat = 0,0125 × 60 = 0,75 gram.\n' +
          '4. Hitung massa total 10 mL cuka: m_larutan = ρ · V = 1,05 × 10 = 10,5 gram.\n' +
          '5. Kadar (% b/b) = (0,75 / 10,5) × 100% ≈ 7,14%.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k3_1',
        type: 'pilihan_ganda',
        prompt:
          'Indikator manakah yang paling tepat digunakan pada titrasi larutan NH₃ (basa lemah) menggunakan larutan standar HCl (asam kuat) agar galat titik akhir minimal?',
        options: [
          'Fenolftalein (trayek pH 8,3–10,0)',
          'Metil Merah (trayek pH 4,2–6,3)',
          'Alizarin Kuning (trayek pH 10,1–12,0)',
          'Timolftalein (trayek pH 9,3–10,5)',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Metil Merah). Garam NH₄Cl yang terbentuk pada titik ekuivalen bersifat asam (pH ≈ 5–5,5), sehingga paling cocok dengan Metil Merah (4,2–6,3).',
      },
      {
        id: 'pq_k3_2',
        type: 'refleksi',
        prompt:
          'Mengapa penambahan sedikit akuades ke dalam labu Erlenmeyer sebelum atau selama titrasi untuk membilas dinding labu TIDAK mengubah volume NaOH yang dibutuhkan mencapai titik ekuivalen?',
        answerKey:
          'Pembahasan: Penambahan akuades hanya mengencerkan larutan analit, tetapi tidak mengubah jumlah mol H⁺ awal di dalam Erlenmeyer. Karena titik ekuivalen bergantung pada kesetaraan mol (n_H⁺ = n_OH⁻), volume titran yang diperlukan tetap identik.',
      },
      {
        id: 'pq_k3_3',
        type: 'refleksi',
        prompt:
          'Pada titrasi 25 mL asam asetat oleh NaOH 0,1 M yang ekuivalen di 20 mL, pH larutan tepat saat penambahan 10 mL NaOH tercatat sebesar 4,74. Berapakah nilai Ka asam asetat tersebut?',
        answerKey:
          'Pembahasan: Pada volume 10 mL (setengah titik ekuivalen), separuh CH₃COOH telah berubah menjadi CH₃COO⁻ sehingga pH = pKa = 4,74 ➔ Ka = 10⁻⁴,⁷⁴ ≈ 1,8 × 10⁻⁵.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Kimia Peminatan, kita membedah stoikiometri Titrasi Asam-Basa dan kurva pH. Ingat rumus kesetaraan mol H plus dan OH minus serta cara memilih indikator seperti Fenolftalein atau Metil Merah sesuai pH titik ekuivalennya.',
  }),

  defineRichChapter({
    id: 'ch_k4',
    meetingNumber: 4,
    title: 'Larutan Penyangga (Buffer) & Hidrolisis Garam dalam Sistem Biologis',
    subTopic: 'Mekanisme Penjaga pH Buffer Asam/Basa, Persamaan Henderson-Hasselbalch & Rumus Hidrolisis Garam',
    type: 'modul_pdf',
    duration: '24 Menit',
    completed: false,
    learningObjectives: [
      'Menjelaskan komposisi kimia dan mekanisme kerja larutan penyangga (buffer) dalam menahan perubahan pH saat ditambah sedikit asam, basa, atau diencerkan.',
      'Menghitung pH larutan penyangga asam maupun basa menggunakan jumlah mol komponen konjugasinya (persamaan Henderson-Hasselbalch).',
      'Membedakan reaksi hidrolisis sebagian (garam asam/basa) dan hidrolisis total dari empat jenis kombinasi garam.',
      'Menghitung pH larutan garam terhidrolisis berdasarkan tetapan Ka, Kb, dan molaritas ion garam yang bereaksi.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Stoikiometri Larutan: Titrasi Asam-Basa, Titik Ekuivalen & Kurva Indikator", pada pertemuan ke-4 ini kita memperdalam dua kondisi khusus yang muncul sepanjang kurva titrasi: daerah penyangga (buffer) sebelum titik ekuivalen dan titik hidrolisis garam tepat di titik ekuivalen. Kedua sistem ini krusial dalam fisiologi tubuh: sistem buffer bikarbonat (H₂CO₃/HCO₃⁻) dan fosfat menjaga pH darah manusia tetap stabil di rentang sempit 7,35–7,45 agar enzim tidak mengalami denaturasi.',
    detailedSections: [
      {
        heading: '1. Komponen & Mekanisme Larutan Penyangga (Buffer)',
        body:
          'Larutan penyangga (buffer) adalah sistem larutan yang mampu mempertahankan nilai pH relatif konstan walaupun ditambahkan sedikit asam kuat, sedikit basa kuat, maupun air (pengenceran). Syarat mutlak buffer adalah terdapatnya dua spesi pasangan asam-basa konjugasi lemah sekaligus:\n• Buffer Asam: campuran Asam Lemah dan Basa Konjugasinya (contoh: CH₃COOH + CH₃COONa, atau H₂CO₃ + NaHCO₃). Jika ditambah sedikit H⁺, basa konjugasi A⁻ segera mengikat H⁺ menjadi HA; jika ditambah sedikit OH⁻, asam lemah HA segera menetralkannya menjadi A⁻ + H₂O.\n• Buffer Basa: campuran Basa Lemah dan Asam Konjugasinya (contoh: NH₃ + NH₄Cl).\n\nPersamaan perhitungannya menggunakan perbandingan jumlah MOL (karena volume keduanya sama dalam satu wadah): [H⁺] = Ka · (n_asam lemah / n_basa konjugasi) atau pH = pKa + log(n_garam / n_asam), sedangkan untuk buffer basa: [OH⁻] = Kb · (n_basa lemah / n_asam konjugasi).',
        formulaOrNote: 'Buffer Asam: [H⁺] = Ka · (n_AL / n_BK) | Buffer Basa: [OH⁻] = Kb · (n_BL / n_AK)',
      },
      {
        heading: '2. Konsep Hidrolisis Garam & Identifikasi Sifat Garam',
        body:
          'Hidrolisis garam adalah reaksi penguraian air (H₂O) oleh ion kation atau anion garam yang berasal dari asam LEMAH atau basa LEMAH. Ion yang berasal dari asam kuat atau basa kuat TIDAK mengalami hidrolisis karena terlalu lemah sebagai pasangan konjugasi.\n1. Garam dari Asam Kuat + Basa Kuat (NaCl, K₂SO₄): Tidak terhidrolisis ➔ pH = 7 (Netral).\n2. Garam dari Asam Kuat + Basa Lemah (NH₄Cl, (NH₄)₂SO₄): Kation NH₄⁺ terhidrolisis menghasilkan H₃O⁺ ➔ Bersifat ASAM (pH < 7), dengan [H⁺] = √((Kw / Kb) · [Kation]).\n3. Garam dari Asam Lemah + Basa Kuat (CH₃COONa, NaF, KCN): Anion A⁻ terhidrolisis menghasilkan OH⁻ ➔ Bersifat BASA (pH > 7), dengan [OH⁻] = √((Kw / Ka) · [Anion]).\n4. Garam dari Asam Lemah + Basa Lemah (CH₃COONH₄): Terhidrolisis total; pH ditentukan perbandingan Ka dan Kb melalui [H⁺] = √(Kw · Ka / Kb).',
        formulaOrNote: 'Hidrolisis Asam (Kuat+Lemah): [H⁺] = √((Kw/Kb)·M_kation) | Hidrolisis Basa (Lemah+Kuat): [OH⁻] = √((Kw/Ka)·M_anion)',
        bulletPoints: [
          'Perhatikan valensi garam! Dalam 0,1 M (CH₃COO)₂Ca, konsentrasi anion terhidrolisis [CH₃COO⁻] = 2 × 0,1 = 0,2 M.',
          'Jika kedua zat dicampurkan dan habis bereaksi membentuk garam (n_asam = n_basa), hitung dulu molaritas garam dari volume total!',
        ],
      },
      {
        heading: '3. Cara Membedakan Soal Buffer vs Hidrolisis dari Campuran Asam dan Basa',
        body:
          'Siswa sering tertukar menentukan rumus ketika soal memberikan reaksi antara larutan asam dan basa (bukan pencampuran langsung asam+garam). Gunakan aturan stoikiometri MRS berikut: tuliskan reaksi netralisasi dan hitung mol mula-mula (n = M·V). Setelah bereaksi:\n• Apabila zat LEMAH bersisa bersama garam konjugasinya sementara zat kuat habis ➔ Terbentuk LARUTAN PENYANGGA (pakai rumus Buffer).\n• Apabila asam dan basa HABIS BEREAKSI tepat menyisakan garam (tidak ada sisa asam atau basa) ➔ Terjadi HIDROLISIS GARAM (pakai rumus Hidrolisis dengan [Ion] = n_garam × indeks / V_total).\n• Apabila zat KUAT yang bersisa ➔ pH ditentukan langsung oleh sisa zat kuat tersebut.',
      },
    ],
    formulaSummary:
      'Buffer Asam: [H⁺]=Ka(n_AL/n_BK) | Buffer Basa: [OH⁻]=Kb(n_BL/n_AK) | Hidrolisis Garam Basa: [OH⁻]=√((Kw/Ka)·M_ion) | Hidrolisis Garam Asam: [H⁺]=√((Kw/Kb)·M_ion)',
    importantNote:
      'Perbedaan fatal yang wajib dihindari: Pada rumus Hidrolisis Garam, wajib memakai MOLARITAS ION garam dalam volume campuran total (M_ion = mol_garam / V_total), sedangkan pada rumus Buffer cukup memakai perbandingan MOL langsung (n_lemah / n_konjugasi) karena V_total saling meniadakan!',
    keyPoints: [
      'Buffer terbentuk dari pasangan konjugasi lemah yang keduanya ada dalam jumlah cukup; pH-nya tahan terhadap pengenceran.',
      'Kapasitas buffer optimum tercapai ketika rasio [basa konjugasi]/[asam lemah] = 1 (pH = pKa).',
      'Hidrolisis hanya dialami oleh kation dari basa lemah atau anion dari asam lemah.',
      'Reaksi campuran Asam Lemah + Basa Kuat menghasilkan Buffer jika Asam Lemah bersisa, tetapi mengalami Hidrolisis jika tepat habis bereaksi.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung pH Larutan Penyangga Asam Secara Langsung & Setelah Penambahan Asam Kuat',
        known: '100 mL CH₃COOH 0,2 M (Ka = 10⁻⁵) dicampur 100 mL CH₃COONa 0,2 M.',
        asked: 'pH buffer awal dan pH setelah ditambahkan 1 mL HCl 1 M (volume penambahan 1 mL diabaikan atau dihitung sebagai 0,001 mol).',
        question:
          'Sebanyak 100 mL larutan CH₃COOH 0,2 M (Ka = 1 × 10⁻⁵) dicampur dengan 100 mL larutan CH₃COONa 0,2 M. Hitunglah pH larutan penyangga tersebut, dan hitung pH barunya apabila ke dalam campuran ditambahkan 1 mmol (0,001 mol) asam kuat HCl!',
        solution:
          '1. Hitung mol mula-mula komponen buffer: n_CH₃COOH = 0,1 L × 0,2 M = 0,02 mol = 20 mmol; n_CH₃COO⁻ = 0,1 L × 0,2 M = 20 mmol.\n' +
          '2. Hitung pH buffer awal: [H⁺] = Ka · (n_AL / n_BK) = 10⁻⁵ × (20 / 20) = 10⁻⁵ M ➔ pH awal = 5,00.\n' +
          '3. Saat ditambah 1 mmol H⁺ (dari HCl), ion basa konjugasi CH₃COO⁻ menetralkannya menjadi CH₃COOH:\n' +
          '   • n_CH₃COO⁻ berkurang: 20 - 1 = 19 mmol.\n' +
          '   • n_CH₃COOH bertambah: 20 + 1 = 21 mmol.\n' +
          '4. [H⁺]_baru = 10⁻⁵ × (21 / 19) ≈ 1,105 × 10⁻⁵ M ➔ pH baru = 5 - log(1,105) ≈ 4,96 (hanya turun 0,04 satuan!).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Membedakan Reaksi Pembentukan Hidrolisis Garam pada Pencampuran Asam Lemah dan Basa Kuat',
        known: '100 mL HCN 0,2 M (Ka = 4 × 10⁻⁶) dicampur dengan 100 mL KOH 0,2 M pada suhu 25°C (Kw = 10⁻¹⁴).',
        asked: 'Jenis sistem larutan yang terbentuk dan nilai pH campuran akhir.',
        question:
          'Sebanyak 100 mL larutan asam sianida (HCN) 0,2 M (Ka = 4 × 10⁻⁶) direaksikan tepat dengan 100 mL larutan kalium hidroksida (KOH) 0,2 M pada suhu 25°C. Analisis apakah sistem yang terbentuk tergolong penyangga atau hidrolisis, lalu hitunglah pH akhir campuran!',
        solution:
          '1. Hitung mol masing-masing reaktan: n_HCN = 100 mL × 0,2 M = 20 mmol; n_KOH = 100 mL × 0,2 M = 20 mmol.\n' +
          '2. Persamaan reaksi: HCN + KOH → KCN + H₂O.\n' +
          '   • Karena rasio koefisien 1:1 dan mol awal sama (20 mmol), baik HCN maupun KOH HABIS BEREAKSI menyisakan 20 mmol garam KCN.\n' +
          '   • Kesimpulan: Sistem BUKAN penyangga, melainkan HIDROLISIS GARAM BASA (dari asam lemah HCN + basa kuat KOH).\n' +
          '3. Hitung molaritas garam KCN (indeks CN⁻ = 1) dalam volume total V_total = 100 + 100 = 200 mL:\n' +
          '   • [CN⁻] = [KCN] = 20 mmol / 200 mL = 0,1 M = 10⁻¹ M.\n' +
          '4. Rumus hidrolisis anion basa: [OH⁻] = √((Kw / Ka) · [CN⁻]) = √((10⁻¹⁴ / 4×10⁻⁶) × 10⁻¹) = √(0,25 × 10⁻⁹) = √(2,5 × 10⁻¹⁰) ≈ 1,58 × 10⁻⁵ M.\n' +
          '5. pOH = 5 - log(1,58) ≈ 4,80 ➔ pH = 14 - 4,80 = 9,20.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k4_1',
        type: 'pilihan_ganda',
        prompt:
          'Untuk membuat 200 mL larutan penyangga dengan pH = 9 dari larutan NH₃ 0,2 M (Kb = 10⁻⁵) dan padatan garam NH₄Cl (Mr = 53,5 g/mol), berapa gram padatan NH₄Cl yang harus dilarutkan?',
        options: ['1,07 gram', '2,14 gram', '4,28 gram', '5,35 gram'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (2,14 gram). pH = 9 ➔ pOH = 5 ➔ [OH⁻] = 10⁻⁵ M. n_NH₃ = 0,2 L × 0,2 M = 0,04 mol. [OH⁻] = Kb · (n_NH₃ / n_NH₄⁺) ➔ 10⁻⁵ = 10⁻⁵ · (0,04 / n_garam) ➔ n_NH₄Cl = 0,04 mol ➔ massa = 0,04 × 53,5 = 2,14 gram.',
      },
      {
        id: 'pq_k4_2',
        type: 'refleksi',
        prompt:
          'Mengapa penambahan air sebanyak 500 mL ke dalam 100 mL larutan buffer asetat hampir tidak mengubah pH larutan tersebut?',
        answerKey:
          'Pembahasan: Pengenceran mengurangi konsentrasi [HA] dan [A⁻] secara proporsional dengan faktor pembagi volume yang identik, sehingga rasio [HA]/[A⁻] dalam rumus [H⁺] = Ka·(n_HA/n_A⁻) tetap konstan.',
      },
      {
        id: 'pq_k4_3',
        type: 'refleksi',
        prompt:
          'Manakah yang menghasilkan pH lebih tinggi: larutan CH₃COONa 0,1 M atau larutan NH₄Cl 0,1 M? Jelaskan melalui reaksi hidrolisisnya!',
        answerKey:
          'Pembahasan: CH₃COONa 0,1 M memiliki pH > 7 karena anion CH₃COO⁻ menghidrolisis air menghasilkan ion OH⁻, sedangkan NH₄Cl 0,1 M memiliki pH < 7 karena kation NH₄⁺ mendonorkan H⁺ ke air menghasilkan H₃O⁺.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Kimia Peminatan, kita membedah Larutan Penyangga dan Hidrolisis Garam. Kuncinya adalah memeriksa apakah asam-basa lemah tersisa membentuk pasangan konjugasi penyangga, atau tepat habis bereaksi menyisakan garam yang mengalami hidrolisis sebagian.',
  }),

  defineRichChapter({
    id: 'ch_k5',
    meetingNumber: 5,
    title: 'Kelarutan & Hasil Kali Kelarutan (Ksp): Pengaruh Ion Senama & Pengendapan',
    subTopic: 'Hubungan Kelarutan Molar (s) dengan Ksp, Efek Ion Senama, Prediksi Qsp vs Ksp & Pengaruh pH',
    type: 'video',
    duration: '22 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menuliskan persamaan kesetimbangan garam sukar larut dan menurunkan rumus hubungan antara kelarutan molar (s) dengan tetapan Ksp.',
      'Menghitung kelarutan suatu garam sukar larut di dalam air murni maupun di dalam larutan yang mengandung ion senama.',
      'Memprediksi terbentuknya endapan saat dua larutan dicampurkan dengan membandingkan hasil kali ion (Qsp) terhadap nilai Ksp.',
      'Menganalisis pengaruh perubahan pH larutan terhadap kelarutan garam hidroksida sukar larut seperti Mg(OH)₂ atau Fe(OH)₃.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-4: "Larutan Penyangga (Buffer) & Hidrolisis Garam dalam Sistem Biologis", pada pertemuan ke-5 ini kita mengkaji kesetimbangan heterogen antara padatan garam yang sukar larut dan ion-ionnya di dalam larutan jenuh melalui konsep Kelarutan (s) dan Tetapan Hasil Kali Kelarutan (Ksp). Prinsip pengendapan selektif dan efek ion senama menjelaskan terbentuknya batu ginjal (kalsium oksalat) dalam tubuh, terjadinya kerak kapur ketel uap, hingga pemisahan logam berat dari limbah cair pabrik menggunakan kontrol pH.',
    detailedSections: [
      {
        heading: '1. Kelarutan Molar (s) & Tetapan Hasil Kali Kelarutan (Ksp)',
        body:
          'Meskipun suatu garam sering disebut "tidak larut" (misal AgCl, CaCO₃, atau PbI₂), sejatinya sebagian amat kecil tetap terurai menjadi ion-ionnya hingga tercapai keadaan tepat jenuh. Kelarutan molar (simbol s, satuan mol/L) menyatakan jumlah mol maksimum zat padat yang dapat melarut dalam 1 liter pelarut pada suhu tertentu. Untuk garam tipe AₓBᵧ(s) ⇌ x Aʸ⁺(aq) + y Bˣ⁻(aq), apabila kelarutannya s mol/L, maka konsentrasi ion di kesetimbangan adalah [Aʸ⁺] = x·s dan [Bˣ⁻] = y·s.\n\nTetapan Hasil Kali Kelarutan (Ksp) adalah hasil kali konsentrasi molar ion-ion penyusun garam dalam larutan jenuh dipangkatkan koefisien stokiometrinya (padatan murni tidak dimasukkan dalam rumus K): Ksp = [Aʸ⁺]ˣ [Bˣ⁻]ʸ = (x·s)ˣ (y·s)ʸ = xˣ·yʸ·s⁽ˣ⁺ʸ⁾.\n• Tipe biner 1:1 (AgCl, BaSO₄, n = 2): Ksp = s² ➔ s = √Ksp.\n• Tipe terner 1:2 atau 2:1 (PbI₂, Mg(OH)₂, Ag₂CrO₄, n = 3): Ksp = 4s³ ➔ s = ∛(Ksp/4).\n• Tipe 1:3 atau 3:1 (Fe(OH)₃, n = 4): Ksp = 27s⁴.',
        formulaOrNote: 'AₓBᵧ(s) ⇌ xAʸ⁺ + yBˣ⁻ | Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ | n=2: s² | n=3: 4s³ | n=4: 27s⁴',
      },
      {
        heading: '2. Efek Ion Senama (Common Ion Effect) & Pengaruh pH',
        body:
          'Menurut asas pergeseran kesetimbangan Le Chatelier, apabila ke dalam larutan jenuh AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) ditambahkan larutan NaCl yang kaya akan ion senama Cl⁻, kesetimbangan bergeser ke kiri membentuk lebih banyak endapan AgCl padat. Akibatnya, kelarutan AgCl dalam larutan NaCl menjadi JAUH LEBIH KECIL daripada kelarutannya di dalam air murni! Secara matematis, karena kelarutan baru s\' sangat kecil dibandingkan konsentrasi ion senama dari elektrolit kuat (M_senama), maka [Ion_senama]_total ≈ M_senama + s\' ≈ M_senama.\n\nKhusus untuk basa sukar larut seperti Mg(OH)₂ atau Fe(OH)₃, ion OH⁻ bertindak langsung sebagai ion senama sehingga nilai pH mengendalikan kelarutannya: dalam suasana asam (pH rendah, [OH⁻] amat kecil) padatan lebih mudah larut, sedangkan dalam suasana basa pekat (pH tinggi) padatan cepat mengendap.',
        formulaOrNote: 'Dalam Ion Senama: Ksp = [s\']ˣ · [M_senama]ʸ (abaikan s\' yang amat kecil terhadap M_senama)',
      },
      {
        heading: '3. Prediksi Pengendapan Menggunakan Hasil Kali Ion (Qsp vs Ksp)',
        body:
          'Ketika dua larutan encer berisi ion pembentuk garam sukar larut dicampurkan (misal mencampur AgNO₃ dengan NaCl), pertama-tama hitung konsentrasi masing-masing ion SETELAH pencampuran dengan membagi mol tiap ion oleh VOLUME TOTAL (V_total = V₁ + V₂). Kemudian hitung Hasil Kali Ion sesaat: Qsp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ.\nBandingkan nilai Qsp terhadap data Ksp:\n• Qsp < Ksp: Larutan belum jenuh, belum ada endapan terbentuk.\n• Qsp = Ksp: Larutan tepat jenuh, mulai pada ambang pengendapan.\n• Qsp > Ksp: Larutan lewat jenuh, TERBENTUK ENDAPAN hingga Qsp turun menyamai Ksp.',
        formulaOrNote: 'Qsp < Ksp (Larut) | Qsp = Ksp (Tepat Jenuh) | Qsp > Ksp (Mengendap) | Wajib bagi dengan V_total!',
      },
    ],
    formulaSummary:
      'Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ | Tipe AB: Ksp=s² | AB₂/A₂B: Ksp=4s³ | AB₃: Ksp=27s⁴ | Mengendap jika Qsp > Ksp | Ion Senama menurunkan kelarutan',
    importantNote:
      'Jangan pernah membandingkan kelarutan dua garam secara langsung hanya dari angka Ksp jika jumlah ionnya (n = x + y) berbeda! Garam dengan Ksp = 10⁻¹¹ bertipe 1:2 (4s³) bisa jadi lebih mudah larut daripada garam bertipe 1:1 (s²) dengan Ksp = 10⁻¹⁰. Wajib hitung nilai s masing-masing!',
    keyPoints: [
      'Ksp hanya dipengaruhi suhu, sedangkan kelarutan (s) dipengaruhi suhu, ion senama, dan pH.',
      'Penambahan ion senama menggeser kesetimbangan kelarutan ke arah padatan sehingga memperkecil nilai s.',
      'Untuk menguji pengendapan (Qsp vs Ksp), pastikan konsentrasi ion sudah dibagi dengan volume total campuran.',
      'Basa sukar larut M(OH)ₙ makin larut pada pH rendah (asam) dan mengendap pada pH tertentu ketika [OH⁻] melampaui batas Ksp.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Kelarutan PbI₂ dalam Air Murni vs dalam Larutan Ion Senama KI',
        known: 'Ksp PbI₂ = 4 × 10⁻⁹ pada suhu 25°C; konsentrasi larutan ion senama KI = 0,1 M.',
        asked: 'Kelarutan PbI₂ dalam air murni dan kelarutan PbI₂ dalam larutan KI 0,1 M.',
        question:
          'Diketahui Ksp timbal(II) iodida (PbI₂) pada suhu 25°C sebesar 4 × 10⁻⁹. Hitunglah kelarutan molar (s) PbI₂ dalam air murni, lalu bandingkan dengan kelarutannya di dalam larutan KI 0,1 M!',
        solution:
          '1. Di dalam air murni: PbI₂(s) ⇌ Pb²⁺(aq) + 2 I⁻(aq) (tipe 1:2, Ksp = 4s³).\n' +
          '   • 4s³ = 4 × 10⁻⁹ ➔ s³ = 10⁻⁹ ➔ s = 10⁻³ mol/L.\n' +
          '2. Di dalam larutan KI 0,1 M: KI terion sempurna menjadi K⁺ (0,1 M) + I⁻ (0,1 M). Terdapat ion senama [I⁻] = 0,1 + 2s\' ≈ 0,1 M.\n' +
          '   • Ksp = [Pb²⁺][I⁻]² ➔ 4 × 10⁻⁹ = s\' × (0,1)² = s\' × 10⁻².\n' +
          '   • s\' = 4 × 10⁻⁷ mol/L (turun 2.500 kali lipat akibat efek ion senama I⁻!).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Kontrol pH Minimum Pengendapan Selektif Ion Logam Berat',
        known: 'Larutan mengandung MgCl₂ 0,01 M dan Ksp Mg(OH)₂ = 1,6 × 10⁻¹¹.',
        asked: 'Pada pH berapakah endapan putih Mg(OH)₂ tepat mulai terbentuk?',
        question:
          'Suatu larutan limbah industri mengandung ion Mg²⁺ dengan konsentrasi 0,01 M. Untuk mengendapkan ion magnesium sebagai Mg(OH)₂ (Ksp = 1,6 × 10⁻¹¹), ditambahkan larutan basa perlahan-lahan. Tentukan nilai pH minimum saat endapan Mg(OH)₂ tepat mulai terbentuk (log 2 = 0,30)!',
        solution:
          '1. Syarat tepat mulai mengendap adalah Qsp = Ksp pada reaksi Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻.\n' +
          '2. Substitusi [Mg²⁺] = 0,01 = 10⁻² M ke persamaan Ksp:\n' +
          '   • Ksp = [Mg²⁺][OH⁻]² ➔ 1,6 × 10⁻¹¹ = 10⁻² × [OH⁻]².\n' +
          '   • [OH⁻]² = 1,6 × 10⁻⁹ = 16 × 10⁻¹⁰.\n' +
          '   • [OH⁻] = √(16 × 10⁻¹⁰) = 4 × 10⁻⁵ M.\n' +
          '3. Hitung pOH dan pH: pOH = -log(4 × 10⁻⁵) = 5 - log 4 = 5 - 2(log 2) = 5 - 0,60 = 4,40.\n' +
          '4. pH minimum pengendapan = 14 - 4,40 = 9,60 (endapan muncul tepat saat pH > 9,60).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k5_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebanyak 100 mL AgNO₃ 2×10⁻⁴ M dicampur dengan 100 mL NaCl 2×10⁻⁴ M (Ksp AgCl = 1×10⁻¹⁰). Manakah pernyataan yang benar mengenai hasil pencampuran?',
        options: [
          'Qsp = 4×10⁻⁸ > Ksp sehingga terbentuk endapan AgCl',
          'Qsp = 1×10⁻⁸ > Ksp sehingga terbentuk endapan AgCl',
          'Qsp = 1×10⁻¹⁰ = Ksp sehingga larutan tepat jenuh tanpa endapan',
          'Qsp = 1×10⁻¹¹ < Ksp sehingga belum terbentuk endapan',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Setelah dicampur ke V_total = 200 mL (2× volume semula), [Ag⁺] = 1×10⁻⁴ M dan [Cl⁻] = 1×10⁻⁴ M. Qsp = [Ag⁺][Cl⁻] = 1×10⁻⁸ > Ksp (1×10⁻¹⁰), jadi terbentuk endapan AgCl.',
      },
      {
        id: 'pq_k5_2',
        type: 'refleksi',
        prompt:
          'Diketahui Ksp Ag₂CrO₄ = 4×10⁻¹² (3 ion) dan Ksp AgBr = 4×10⁻¹³ (2 ion). Garam manakah yang memiliki kelarutan molar (s) lebih besar di air murni?',
        answerKey:
          'Pembahasan: Ag₂CrO₄ memiliki s = ∛(4×10⁻¹² / 4) = 10⁻⁴ M; sedangkan AgBr memiliki s = √(4×10⁻¹³) = √(40×10⁻¹⁴) ≈ 6,32×10⁻⁷ M. Maka Ag₂CrO₄ jauh lebih mudah larut.',
      },
      {
        id: 'pq_k5_3',
        type: 'refleksi',
        prompt:
          'Bagaimana pengaruh penambahan asam sulfat encer terhadap kelarutan endapan kalsium hidroksida Ca(OH)₂?',
        answerKey:
          'Pembahasan: Penambahan asam menaikkan [H⁺] yang segera menetralkan ion OH⁻ menjadi air (H₂O). Berkurangnya [OH⁻] menggeser kesetimbangan Ca(OH)₂(s) ⇌ Ca²⁺ + 2 OH⁻ ke arah kanan sehingga endapan makin larut.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kelima Kimia Peminatan, kita membedah Kelarutan dan Tetapan Hasil Kali Kelarutan Ksp. Ingat bagaimana ion senama menekan kelarutan ke kiri serta selalu bagi konsentrasi ion dengan volume total saat membandingkan Qsp terhadap Ksp.',
  }),

  defineRichChapter({
    id: 'ch_k6',
    meetingNumber: 6,
    title: 'Evaluasi Formatif: Kurva Titrasi, Penyangga & Hidrolisis Garam',
    subTopic: 'Matriks Penentuan Sifat Campuran (Sisa Lemah vs Habis Bereaksi vs Sisa Kuat) & Studi Kasus Integratif',
    type: 'kuis',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Menyusun tabel reaksi mula-mula–bereaksi–setimbang (MRS) untuk mengklasifikasikan hasil campuran asam-basa secara cepat.',
      'Menghitung pH akhir pada empat zona campuran: sisa asam kuat, penyangga, hidrolisis garam, dan larutan jenuh.',
      'Memetakan titik-titik kunci sepanjang kurva titrasi asam lemah oleh basa kuat (titik awal, setengah ekuivalen, ekuivalen, dan kelebihan titran).',
      'Menyelesaikan soal evaluasi formatif campuran bertingkat sebagai persiapan ulangan harian maupun PTS Kimia.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-5: "Kelarutan & Hasil Kali Kelarutan (Ksp): Pengaruh Ion Senama & Pengendapan", pertemuan ke-6 ini berfungsi sebagai sintesis konseptual seluruh bab Larutan Asam-Basa (Pertemuan 1–5). Kemampuan membedakan secara tepat kapan harus memakai rumus kuat, buffer, hidrolisis, atau Qsp merupakan keterampilan penentu keberhasilan siswa menghadapi ujian CBT sekolah maupun UTBK SNBT.',
    detailedSections: [
      {
        heading: '1. Matriks Keputusan Cepat Campuran Asam-Basa (Metode 3 Skenario)',
        body:
          'Setiap kali soal menggabungkan larutan Asam dan Basa, jangan langsung menebak rumus! Tuliskan persamaan reaksi dan hitung jumlah milimol (mmol = M × V_mL) masing-masing reaktan, lalu periksa hasil akhir tabel MRS:\n• Skenario 1 — Zat KUAT tersisa (misal HCl lebih banyak daripada NaOH atau NH₃): Sifat larutan didominasi mutlak oleh sisa ion H⁺ atau OH⁻ kuat. Abaikan pengaruh asam/basa lemah maupun garamnya, lalu hitung [H⁺]_sisa = mmol_sisa × valensi / V_total.\n• Skenario 2 — Zat LEMAH bersisa bersama garamnya (zat kuat habis bereaksi): Terbentuk LARUTAN PENYANGGA. Gunakan rumus [H⁺] = Ka · (mmol_asam lemah sisa / mmol_garam terbentuk) tanpa perlu membagi volume total.\n• Skenario 3 — Asam dan Basa HABIS BEREAKSI (mmol ekuivalen): Terjadi HIDROLISIS GARAM. Jika keduanya kuat ➔ pH = 7; jika salah satu lemah ➔ hitung molaritas ion garam [Ion] = mmol_garam / V_total lalu masuk ke rumus √(Kw/Ka · [Ion]) atau √(Kw/Kb · [Ion]).',
        formulaOrNote: 'Sisa Kuat ➔ pH Kuat ([Ion] = n_sisa/V_tot) | Sisa Lemah + Garam ➔ Buffer | Habis Keduanya ➔ Hidrolisis',
      },
      {
        heading: '2. Pelacakan pH Lengkap Sepanjang Kurva Titrasi Asam Lemah–Basa Kuat',
        body:
          'Sebagai uji penguasaan integratif, tinjau titrasi 25 mL CH₃COOH 0,1 M (2,5 mmol, Ka = 10⁻⁵) dengan NaOH 0,1 M:\n1. Volume NaOH = 0 mL (Asam Lemah Murni): [H⁺] = √(10⁻⁵ × 0,1) = 10⁻³ ➔ pH = 3,00.\n2. Volume NaOH = 12,5 mL (Setengah Ekuivalen, 1,25 mmol NaOH): Sisa CH₃COOH = 1,25 mmol, Garam = 1,25 mmol ➔ Zona Buffer dengan [H⁺] = 10⁻⁵ × (1,25/1,25) ➔ pH = 5,00 (= pKa).\n3. Volume NaOH = 25,0 mL (Titik Ekuivalen, 2,5 mmol NaOH): Semua habis membentuk 2,5 mmol garam dalam V_total = 50 mL ([CH₃COO⁻] = 2,5/50 = 0,05 M) ➔ Zona Hidrolisis Basa [OH⁻] = √((10⁻¹⁴/10⁻⁵)×0,05) ≈ 7,07×10⁻⁶ ➔ pH ≈ 8,85.\n4. Volume NaOH = 30,0 mL (Pasca-Ekuivalen, 3,0 mmol NaOH): Sisa basa kuat NaOH = 0,5 mmol dalam 55 mL ➔ [OH⁻] ≈ 9,09×10⁻³ ➔ pH ≈ 11,96.',
        bulletPoints: [
          'Satu percobaan titrasi merangkum empat materi sekaligus: Asam Lemah Murni, Buffer, Hidrolisis Garam, dan Basa Kuat!',
          'Kurva melonjak paling curam dari pH ~7 menuju ~11,5 di sekitar volume 25 mL sehingga indikator PP (8,3–10,0) memberikan hasil presisi.',
        ],
      },
      {
        heading: '3. Checklist Ketelitian Sebelum Memasuki Asesmen CBT Kimia',
        body:
          'Sebelum menekan tombol pengumpulan pada kuis evaluasi bab Larutan, pastikan Anda selalu memverifikasi tiga hal kritis: (1) Periksa valensi zat terlarut terutama H₂SO₄, Ca(OH)₂, Ba(OH)₂, serta garam bertipe M₂X atau MX₂ saat menghitung konsentrasi ion konjugasi; (2) Pastikan V_total telah dijumlahkan apabila soal meminta pH sisa kuat atau hidrolisis garam; dan (3) Konversikan nilai logaritma dengan teliti antara pH dan pOH.',
      },
    ],
    formulaSummary:
      'Sisa Kuat: [H⁺]=n_sisa/V_tot | Buffer: [H⁺]=Ka(n_AL/n_BK) | Hidrolisis: [OH⁻]=√((Kw/Ka)·(n_garam/V_tot)) | Ksp Pengendapan: Qsp > Ksp',
    importantNote:
      'Pada pencampuran Asam Lemah + Garam Konjugasinya yang TIDAK bereaksi (misal CH₃COOH + CH₃COONa), jangan buat tabel MRS karena keduanya tidak saling menetralkan—langsung masukkan mol masing-masing ke rumus Buffer!',
    keyPoints: [
      'Gunakan tabel MRS dalam satuan mmol terlebih dahulu setiap kali dua larutan asam dan basa dicampurkan.',
      'Jika zat kuat bersisa, pH mutlak ditentukan oleh konsentrasi sisa zat kuat dalam volume total.',
      'Jika zat lemah bersisa bersama garamnya, gunakan rumus Buffer; jika keduanya habis bereaksi, gunakan Hidrolisis.',
      'Integrasi Ksp dan pengendapan selalu membutuhkan penyesuaian konsentrasi dengan volume total campuran.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Klasifikasi pH Tiga Tabung Reaksi Berbeda dari Pasangan Zat Sama',
        known: 'Reaksi CH₃COOH (Ka = 10⁻⁵) dengan NaOH pada tiga tabung dengan V_total masing-masing 100 mL: (A) 10 mmol CH₃COOH + 5 mmol NaOH; (B) 10 mmol CH₃COOH + 10 mmol NaOH; (C) 10 mmol CH₃COOH + 12 mmol NaOH.',
        asked: 'Klasifikasi jenis larutan dan nilai pH masing-masing tabung.',
        question:
          'Ke dalam tiga tabung berbeda dengan volume akhir tepat 100 mL dicampurkan 10 mmol CH₃COOH (Ka = 10⁻⁵) masing-masing dengan: Tabung A (5 mmol NaOH), Tabung B (10 mmol NaOH), dan Tabung C (12 mmol NaOH). Tentukan sifat sistem serta nilai pH setiap tabung!',
        solution:
          '1. Tabung A (10 mmol CH₃COOH + 5 mmol NaOH):\n' +
          '   • Sisa CH₃COOH = 5 mmol, terbentuk CH₃COONa = 5 mmol ➔ Larutan PENYANGGA.\n' +
          '   • [H⁺] = 10⁻⁵ × (5/5) = 10⁻⁵ M ➔ pH = 5.\n' +
          '2. Tabung B (10 mmol CH₃COOH + 10 mmol NaOH):\n' +
          '   • Habis bereaksi membentuk 10 mmol garam CH₃COONa ➔ HIDROLISIS GARAM BASA.\n' +
          '   • [CH₃COO⁻] = 10 mmol / 100 mL = 0,1 M.\n' +
          '   • [OH⁻] = √((10⁻¹⁴/10⁻⁵) × 0,1) = √10⁻¹⁰ = 10⁻⁵ M ➔ pOH = 5 ➔ pH = 9.\n' +
          '3. Tabung C (10 mmol CH₃COOH + 12 mmol NaOH):\n' +
          '   • Sisa basa kuat NaOH = 2 mmol dalam 100 mL ➔ BASA KUAT SISA.\n' +
          '   • [OH⁻] = 2 mmol / 100 mL = 0,02 M = 2×10⁻² M ➔ pOH = 2 - log 2 ➔ pH = 12 + log 2 ≈ 12,30.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menggabungkan Buffer Asetat & Uji Pengendapan Garam Sukar Larut',
        known: 'Buffer dibuat dari 200 mL CH₃COOH 0,1 M dan 200 mL NaOH 0,05 M (Ka = 10⁻⁵). Lalu ditambah MgCl₂ hingga [Mg²⁺] = 0,01 M. Ksp Mg(OH)₂ = 2×10⁻¹¹.',
        asked: 'Apakah terbentuk endapan Mg(OH)₂ di dalam larutan penyangga tersebut?',
        question:
          'Seorang laboran membuat larutan penyangga dengan mencampurkan 200 mL CH₃COOH 0,1 M (Ka = 10⁻⁵) dan 200 mL NaOH 0,05 M, kemudian menambahkan kristal MgCl₂ hingga konsentrasi ion Mg²⁺ menjadi 0,01 M. Jika diketahui Ksp Mg(OH)₂ = 2 × 10⁻¹¹, tentukan apakah endapan Mg(OH)₂ akan terbentuk dalam larutan penyangga tersebut!',
        solution:
          '1. Hitung komponen buffer: n_CH₃COOH awal = 200 × 0,1 = 20 mmol; n_NaOH = 200 × 0,05 = 10 mmol.\n' +
          '   • Setelah bereaksi: sisa CH₃COOH = 10 mmol, terbentuk CH₃COONa = 10 mmol.\n' +
          '2. Hitung [H⁺] dan [OH⁻] dalam buffer:\n' +
          '   • [H⁺] = 10⁻⁵ × (10/10) = 10⁻⁵ M ➔ pH = 5 ➔ pOH = 9 ➔ [OH⁻] = 10⁻⁹ M.\n' +
          '3. Uji pengendapan Mg(OH)₂: Qsp = [Mg²⁺][OH⁻]² = (0,01) × (10⁻⁹)² = 10⁻² × 10⁻¹⁸ = 1 × 10⁻²⁰.\n' +
          '4. Bandingkan Qsp terhadap Ksp: Qsp (1×10⁻²⁰) ≪ Ksp (2×10⁻¹¹). Kesimpulan: TIDAK terbentuk endapan Mg(OH)₂ karena konsentrasi ion OH⁻ dalam buffer asam jauh terlalu kecil.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_k6_1',
        type: 'pilihan_ganda',
        prompt:
          'Campuran larutan berikut yang menghasilkan sistem Hidrolisis Garam bersifat Asam (pH < 7) adalah...',
        options: [
          '50 mL HCl 0,1 M + 50 mL NaOH 0,1 M',
          '50 mL CH₃COOH 0,2 M + 50 mL NaOH 0,1 M',
          '50 mL HCl 0,1 M + 50 mL NH₃ 0,1 M',
          '50 mL CH₃COOH 0,1 M + 50 mL NaOH 0,1 M',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. 50 mL HCl 0,1 M (5 mmol) habis bereaksi dengan 50 mL NH₃ 0,1 M (5 mmol) membentuk garam NH₄Cl yang mengalami hidrolisis kation asam (pH < 7). Pilihan B membentuk buffer.',
      },
      {
        id: 'pq_k6_2',
        type: 'refleksi',
        prompt:
          'Mengapa pH larutan CH₃COOH 0,1 M lebih rendah daripada pH larutan penyangga CH₃COOH 0,1 M + CH₃COONa 0,1 M?',
        answerKey:
          'Pembahasan: Penambahan ion senama CH₃COO⁻ dari garam menggeser kesetimbangan ionisasi CH₃COOH ⇌ H⁺ + CH₃COO⁻ ke arah kiri sehingga [H⁺] berkurang dan pH larutan buffer lebih tinggi dibanding asam lemah murninya.',
      },
      {
        id: 'pq_k6_3',
        type: 'refleksi',
        prompt:
          'Dalam kasus apa nilai Ksp dapat digunakan untuk memisahkan dua jenis kation logam dalam satu wadah secara efektif?',
        answerKey:
          'Pembahasan: Ketika selisih kelarutan/Ksp dua hidroksida atau sulfida logam cukup besar, pengaturan pH bertahap membuat satu kation melampaui Ksp dan mengendap sempurna sementara kation lainnya masih Qsp < Ksp tetap larut.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keenam Kimia Peminatan, kita mengevaluasi seluruh spektrum larutan asam-basa: membedakan zona penyangga, hidrolisis garam, sisa zat kuat, serta pengujian pengendapan Ksp dalam satu alur analisis terpadu.',
  }),
];
