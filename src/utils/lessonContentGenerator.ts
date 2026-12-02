import {
  CourseChapter,
  LessonSubSection,
  ModulAjarData,
  PracticeQuestionItem,
  WorkedExampleItem,
} from '../types';

export interface GeneratedLessonDraft {
  subTopic: string;
  learningObjectives: string[];
  introBridge: string;
  detailedSections: LessonSubSection[];
  contentBody: string;
  keyPoints: string[];
  formulaOrConcept: string;
  importantNote: string;
  workedExample: {
    question: string;
    solution: string;
  };
  workedExamples: WorkedExampleItem[];
  shortExercise: {
    prompt: string;
    options: string[];
    correctIndex: number;
    answerKey: string;
  };
  practiceQuestions: PracticeQuestionItem[];
  teacherVoiceScript: string;
}

export interface ChapterSubSection {
  judul: string;
  isi: string;
  formulaOrNote?: string;
  poinPenting?: string[];
  contohAplikasi?: string;
}

export interface ChapterGlossaryItem {
  istilah: string;
  arti: string;
}

export interface ChapterLKPDData {
  judulAktivitas: string;
  alatBahan: string[];
  langkahKerja: string[];
  pertanyaanDiskusi: string[];
}

export interface ChapterLessonBundle {
  chapterId: string;
  meetingNumber: number;
  title: string;
  subTopic: string;
  duration: string;
  courseName: string;
  author: string;
  capaianPembelajaran: string;
  learningObjectives: string[];
  introBridge: string;
  detailedSections: LessonSubSection[];
  contentBody: string;
  subSections: ChapterSubSection[];
  formulaOrConcept: string;
  importantNote: string;
  keyConcepts: { title: string; desc: string }[];
  keyPoints: string[];
  workedExample: {
    question: string;
    solution: string;
  };
  workedExamples: WorkedExampleItem[];
  shortExercise: {
    prompt: string;
    options: string[];
    correctIndex: number;
    answerKey: string;
  };
  practiceQuestions: PracticeQuestionItem[];
  summaryTakeaways: string[];
  studyTip: string;
  lkpdActivity: ChapterLKPDData;
  glossaryTerms: ChapterGlossaryItem[];
  voiceScript: string;
}

const CHAPTER_SPECIFIC_FORMULAS: Record<string, string> = {
  // Fisika Peminatan
  ch_f1: 'Diagram Benda Bebas: w = m·g | w_x = m·g·sin θ | w_y = m·g·cos θ | N = m·g·cos θ | f_s ≤ μ_s·N',
  ch_f2: 'Bidang Miring Kasar & Katrol: ΣF = m·a | f_k = μ_k·m·g·cos θ | a_miring = g(sin θ - μ_k·cos θ) | a_katrol = (w_Ax - f_k - w_B)/(m_A + m_B)',
  ch_f3: 'Usaha & Energi Kinetik: W = F·s·cos α | W_gesek = -f_k·s | W_total = ΔEk = ½·m·(v₂² - v₁²)',
  ch_f4: 'Kekekalan Energi & Daya: Em₁ = Em₂ ➔ m·g·h₁ + ½m·v₁² = m·g·h₂ + ½m·v₂² | W_non-konservatif = Em₂ - Em₁ | P = W/t = F·v',
  ch_f5: 'Verifikasi Lab Virtual: tan θ_kritis = μ_s | a_eksperimen ≈ g·(sin θ - μ_k·cos θ) | ΔEm = W_gesek',
  ch_f6: 'Impuls & Momentum: p = m·v | I = F·Δt = Δp | m₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\' | e = -(v₂\' - v₁\')/(v₂ - v₁)',

  // Kimia Peminatan
  ch_k1: 'Teori Asam-Basa: Arrhenius (H⁺/OH⁻) | Bronsted-Lowry: Asam (Donor H⁺) + Basa (Akseptor H⁺) ⇌ Basa Konjugasi + Asam Konjugasi',
  ch_k2: 'Perhitungan pH: Asam Kuat [H⁺] = a·M | Asam Lemah [H⁺] = √(Ka·M) = α·M | pH = -log[H⁺] | pH + pOH = 14 (25°C)',
  ch_k3: 'Stoikiometri Titrasi: Titik Ekuivalen ➔ a·M_a·V_a = b·M_b·V_b | PP (8,3–10,0) | BTB (6,0–7,6)',
  ch_k4: 'Buffer & Hidrolisis: Buffer [H⁺] = Ka·(n_asam / n_konjugasi) | Hidrolisis Garam Basa [OH⁻] = √((Kw/Ka)·[Anion])',
  ch_k5: 'Kelarutan (Ksp): AₓBᵧ(s) ⇌ xAʸ⁺ + yBˣ⁻ | Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ | Mengendap jika Qsp > Ksp',
  ch_k6: 'Matriks Campuran Asam-Basa: Sisa Lemah + Garam ➔ Buffer | Habis Keduanya ➔ Hidrolisis | Sisa Kuat ➔ pH Kuat',

  // Biologi Peminatan
  ch_bio1: 'Transpor Membran: Pasif (Difusi & Osmosis: Hipotonik ➔ Hipertonik, tanpa ATP) vs Aktif (Pompa 3Na⁺/2K⁺, Endositosis, butuh ATP)',
  ch_bio2: 'Katabolisme Sel: Glikolisis (2 Piruvat + 2 ATP + 2 NADH) ➔ DO (2 Asetil-KoA + 2 CO₂ + 2 NADH) ➔ Siklus Krebs (6 NADH + 2 FADH₂ + 2 ATP + 4 CO₂)',
  ch_bio3: 'STE & Fotosintesis: STE Krista (32–34 ATP + H₂O) | Anaerob (2 ATP) | Fotosintesis: 6CO₂ + 6H₂O —(cahaya/klorofil)→ C₆H₁₂O₆ + 6O₂',
  ch_bio4: 'Hukum Mendel: Gamet = 2ⁿ | Dihibrid F₂ = 9:3:3:1 | Kriptomeri 9:3:4 | Epistasis 12:3:1 | Polimeri 15:1',

  // Matematika Tingkat Lanjut
  ch_mp1: 'Limit Trigonometri: lim(x→0) sin(ax)/(bx) = a/b | tan(ax)/(bx) = a/b | 1 - cos(ax) = 2·sin²(½ax)',
  ch_mp2: 'Turunan & Rantai: d/dx(sin u) = cos(u)·u\' | d/dx(cos u) = -sin(u)·u\' | d/dx(tan u) = sec²(u)·u\' | d/dx[sinⁿ(u)] = n·sinⁿ⁻¹(u)·cos(u)·u\'',
  ch_mp3: 'Aplikasi Kurva: Gradien m = f\'(x₁) | Garis Singgung: y - y₁ = m(x - x₁) | Stasioner: f\'(x) = 0 | Naik: f\'(x) > 0',
  ch_mp4: 'Polinomial: P(x) = Q(x)·H(x) + S(x) | Teorema Sisa: S = P(k) | Teorema Faktor: P(k) = 0 | Vieta: x₁+x₂+x₃ = -b/a',
  ch_mp5: 'Lingkaran Analitik: (x - a)² + (y - b)² = r² | Bagi Adil di (x₁,y₁): (x₁-a)(x-a) + (y₁-b)(y-b) = r²',
  ch_mp6: 'Sintesis Kalkulus-Aljabar: Limit 0/0 ➔ Chain Rule ➔ Stasioner f\'(x)=0 ➔ Horner P(k)=0',

  // Matematika Wajib
  ch_mw1: 'Translasi & Refleksi: T(a,b): (x+a, y+b) | Sumbu-X: (x,-y) | Sumbu-Y: (-x,y) | Garis y=x: (y,x) | x=h: (2h-x, y)',
  ch_mw2: 'Rotasi, Dilatasi & Komposisi: R(O,θ) = [[cosθ,-sinθ],[sinθ,cosθ]] | Luas\' = |det(M)|·L₀ | Komposisi T₂∘T₁ ➔ M_total = M₂·M₁',
  ch_mw3: 'Statistika Pemusatan: x̄ = Σ(fᵢxᵢ)/Σfᵢ | Me = Tb + [(½n - f_k)/f_Me]·p | Mo = Tb + [d₁/(d₁+d₂)]·p',
  ch_mw4: 'Letak & Penyebaran: Qᵢ = Tb + [((i/4)n - f_k)/f_Qi]·p | Varians s² = Σfᵢ(xᵢ - x̄)² / n | Simpangan Baku s = √s²',

  // Informatika
  ch_inf1: '4 Pilar Computational Thinking: Dekomposisi ➔ Pengenalan Pola ➔ Abstraksi ➔ Desain Algoritma (Flowchart & Pseudocode)',
  ch_inf2: 'Struktur Data: Array O(1) | Stack LIFO (Push/Pop) | Queue FIFO (Enqueue/Dequeue) | Graph G = (Vertex, Edge)',
  ch_inf3: 'Pipeline Data: Data Cleaning ➔ Agregasi Pivot ➔ Visualisasi (Line: Tren | Bar: Kategori | Scatter: Korelasi | Histogram: Distribusi)',
  ch_inf4: 'Keamanan Informasi & AI: Triad CIA (Confidentiality, Integrity, Availability) | Enkripsi Simetris vs Asimetris (Public/Private Key) | 2FA',

  // General Courses
  ch_b1: 'Struktur Teks Argumentasi: Tesis (Klaim Posisi) ➔ Tubuh Argumen (Alasan + Evidensi Statistik/Pakar) ➔ Penegasan Ulang',
  ch_b2: 'Kaidah Bahasa Efektif: Subjek-Predikat Jelas (tanpa preposisi depan S) + Paralelisme + Konjungsi Kausalitas + Bebas Pleonasme',
  ch_b3: 'Debat Pola AREL: Assertion (Klaim) ➔ Reasoning (Alasan) ➔ Evidence (Bukti) ➔ Link Back (Kaitkan Mosi) | Bebas Ad Hominem',
  ch_b4: 'Sistematika Resensi: Judul ➔ Identitas Karya ➔ Sinopsis ➔ Keunggulan & Kelemahan Berbasis Kutipan ➔ Rekomendasi',
  ch_b5: 'Struktur KTI: Abstrak (150–250 kata) ➔ Pendahuluan ➔ Tinjauan Pustaka ➔ Metodologi ➔ Hasil & Pembahasan ➔ Daftar Pustaka (APA)',
  ch_b6: 'Evaluasi Kebahasaan KBBI/EYD V: Analisis (bukan analisa), Sistem (bukan sistim), Risiko (bukan resiko), Praktik (bukan praktek)',
  ch_eng1: 'Analytical Exposition: Thesis (Position) ➔ Arguments (Topic Sentence + Evidence) ➔ Reiteration (Restatement in Simple Present)',
  ch_eng2: 'Academic Devices: Internal Connectors (Furthermore, Moreover) | Causal (Consequently) | Passive Voice (S + be + V₃) | Modality',
  ch_eng3: 'Analytical vs Hortatory: Analytical ends with Reiteration ("This proves...") vs Hortatory ends with Recommendation ("Should/Ought to...")',
  ch_eng4: 'Parliamentary Debate: Motion Framing ➔ PEEL Arguments ➔ Point of Information (15s) ➔ Impact Comparison',
  ch_sej1: 'Politik Etis 1901 (Van Deventer): Irigasi, Emigrasi, Edukasi ➔ Golongan Terpelajar STOVIA ➔ Budi Utomo (20 Mei 1908)',
  ch_sej2: 'Spektrum Pergerakan 1911–1927: Sarekat Islam (Massa Rakyat) | Indische Partij (Tiga Serangkai) | PNI 1927 (Non-Kooperatif)',
  ch_sej3: 'Pers & Konsolidasi Pemuda: Medan Prijaji (Tirto Adhi Soerjo) ➔ Kongres Pemuda I (1926) ➔ Kongres Pemuda II (PPPI, 1928)',
  ch_sej4: 'Sumpah Pemuda (28 Okt 1928): Satu Tanah Air · Satu Bangsa · Satu Bahasa Indonesia | Kramat Raya 106 & Lagu Indonesia Raya',
  ch_sej5: 'Metode Sejarah: Heuristik (Kumpul Sumber) ➔ Verifikasi (Kritik Ekstern & Intern) ➔ Interpretasi ➔ Historiografi',
  ch_sej6: 'Linimasa Pergerakan: 1901 Politik Etis ➔ 1908 Budi Utomo ➔ 1912 SI & IP ➔ 1927 PNI ➔ 28 Okt 1928 Sumpah Pemuda',
  ch_p1: 'Supremasi Konstitusi: Pasal 1 ayat (3) Negara Hukum | Pembukaan UUD 1945 (Staatsfundamentalnorm) vs Pasal Amandemen',
  ch_p2: 'Hierarki UU No. 12/2011: UUD 1945 ➔ Tap MPR ➔ UU/Perppu ➔ PP ➔ Perpres ➔ Perda Prov ➔ Perda Kab/Kota | Lex Superior',
  ch_p3: 'Konstitusi HAM: Pasal 28A–28J UUD 1945 | Non-Derogable Rights (28I) | Kewajiban Menghormati Hak Orang Lain (28J)',
  ch_p4: 'Warga Negara Digital: Bhinneka Tunggal Ika + Toleransi Aktif + Musyawarah Sila ke-4 + Verifikasi Fakta Anti-Hoaks',
  ch_ag1: 'Rukun Jual Beli Islam: Penjual & Pembeli Berakal + Objek Halal & Jelas + Ijab Kabul Saling Rela (Antaradhin, QS. An-Nisa: 29)',
  ch_ag2: 'Larangan Ekonomi Modern: Bebas Riba (Bunga Zalim), Gharar (Ketidakjelasan Objek/Akad), dan Maisir (Spekulasi Judi)',
  ch_ag3: 'Wasathiyah (QS. Al-Hujurat: 13): Ta\'aruf ➔ Ukhuwah Islamiyah, Ukhuwah Wathaniyah, dan Ukhuwah Basyariyah',
  ch_ag4: 'Akhlak Pelajar: Shiddiq (Jujur Bebas Contek) + Amanah (Integritas CBT) + Syaja\'ah (Berani Membela Kebenaran)',
  ch_pj1: 'Kardiorespirasi: MHR = 220 - Usia | Zona Target Heart Rate (THR) Aerobik Aman = 60% – 80% × MHR',
  ch_pj2: 'Circuit Training (6 Pos): Push-up · Shuttle Run · Plank · Squat Jump · Jumping Jack · Back-up | Prinsip FITT',
  ch_pj3: 'Taktik Bola Basket: Chest/Bounce Pass · Gerakan Pivot (1 Kaki Poros) · Man-to-Man vs Zone Defense 2-3',
  ch_pj4: 'Nutrisi & Cedera: Pedoman Isi Piringku | Protokol Cedera Akut 48 Jam: RICE (Rest, Ice, Compression, Elevation)',
  ch_sn1: 'Prinsip Desain 2D: Kesatuan (Unity) · Keseimbangan (Simetris/Asimetris) · Penekanan (Emphasis) · Irama (Rhythm)',
  ch_sn2: 'Mixed Media Terapan: Fungsi Ergonomis + Tekstur Nyata vs Semu + Teknik Kolase Daur Ulang Ramah Lingkungan',
  ch_sn3: 'Tangga Nada Pentatonis: Laras Slendro (1-2-3-5-6, ceria) vs Laras Pelog (5 nada pokok, khidmat) | Klasifikasi Gamelan',
  ch_sn4: 'Kurasi & Kritik Seni Feldman: Deskripsi ➔ Analisis Formal ➔ Interpretasi ➔ Evaluasi + Label Kuratorial Karya',
  ch_bk1: 'Model Karier Holland RIASEC: Realistic · Investigative · Artistic · Social · Enterprising · Conventional',
  ch_bk2: 'Komponen SNBP: Minimal 50% Rata-rata Rapor Semester 1–5 + Maksimal 50% (2 Mapel Pendukung Prodi & Prestasi)',
  ch_bk3: 'Peta UTBK-SNBT: TPS (PU, PPU, PBM, PK) + Literasi Bahasa Indonesia & Inggris + Penalaran Matematika (60–75 dtk/soal)',
  ch_bk4: 'Resiliensi & Manajemen Waktu: Siklus Pomodoro (25 Menit Fokus + 5 Menit Jeda) + Tidur 7–8 Jam + Konseling BK',
  ch_p5_1: 'Tahap 1 P5 (Temukan): Audit Timbulan Sampah Kantin (Organik vs Plastik) & Estimasi Jejak Karbon Sekolah',
  ch_p5_2: 'Tahap 2 P5 (Lakukan): Lubang Resapan Biopori (80–100 cm, rasio C/N daun-sayur) & Fermentasi POC Bioaktivator EM4',
  ch_p5_3: 'Tahap 3 P5 (Monitor): Uji Infiltrasi 2 Liter Air + Logbook Suhu/pH Kompos Matang + Poster Infografis Data',
  ch_p4_4: 'Tahap 4 P5 (Bagikan & Refleksi): Gelar Karya Inovasi Eco-School & Jurnal Evaluasi 6 Dimensi Profil Pelajar Pancasila',
};

interface DomainTemplate {
  keywords: RegExp;
  domainLabel: string;
  formula: string;
  principle: string;
  application: string;
  exampleQuestion: (title: string) => string;
  exampleSolution: (title: string) => string;
  quizPrompt: (title: string) => string;
  quizOptions: string[];
  quizCorrectIdx: number;
  quizAnswerKey: string;
}

const DOMAIN_TEMPLATES: DomainTemplate[] = [
  {
    keywords: /(elektrolisis|faraday|sel volta|redoks|elektrokimia)/i,
    domainLabel: 'Elektrokimia & Reaksi Redoks',
    formula: 'Hukum Faraday I: m = (e · i · t) / 96.500 | E°_sel = E°_katoda - E°_anoda',
    principle:
      'reaksi transfer elektron antara anoda (oksidasi) dan katoda (reduksi) serta perhitungan stoikiometri massa zat terendapkan terhadap muatan listrik (Faraday = i·t / 96.500)',
    application: 'pelapisan logam anti-korosi (elektroplating), pemurnian tembaga industri, dan baterai kendaraan listrik',
    exampleQuestion: (title) =>
      `Pada percobaan terkait "${title}", arus listrik sebesar 5 Ampere dialirkan selama 1.930 detik ke dalam larutan CuSO₄ (Ar Cu = 63,5; valensi = 2). Hitung massa endapan tembaga yang terbentuk di katoda!`,
    exampleSolution: () =>
      '1. Hitung jumlah muatan dalam Faraday: F = (i × t) / 96.500 = (5 × 1.930) / 96.500 = 0,1 Faraday.\n2. Massa ekivalen Cu: e = Ar / valensi = 63,5 / 2 = 31,75.\n3. Massa endapan m = e × F = 31,75 × 0,1 = 3,175 gram Cu.',
    quizPrompt: (title) =>
      `Dalam kajian "${title}", proses kimia manakah yang selalu berlangsung di elektroda Katoda baik pada sel Volta maupun sel Elektrolisis?`,
    quizOptions: ['Reaksi Oksidasi', 'Reaksi Reduksi', 'Pelarutan Anoda', 'Penguapan Pelarut'],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B (Reaksi Reduksi). Di katoda selalu terjadi reduksi (KRAO: Katoda Reduksi, Anoda Oksidasi).',
  },
  {
    keywords: /(laju reaksi|orde reaksi|katalis|tumbukan|kesetimbangan kimia|kc|kp)/i,
    domainLabel: 'Kinetika & Kesetimbangan Kimia',
    formula: 'v = k·[A]ˣ[B]ʸ | Kc = [Produk]ᵖ / [Reaktan]ʳ | Pergeseran Le Chatelier',
    principle:
      'laju perubahan konsentrasi reaktan tiap satuan waktu yang ditentukan oleh energi aktivasi, tumbukan efektif, orde reaksi eksperimen, serta pergeseran kesetimbangan dinamis',
    application: 'optimasi sintesis amonia (proses Haber-Bosch) dan penggunaan konverter katalitik pada knalpot kendaraan',
    exampleQuestion: (title) =>
      `Pada eksperimen "${title}", jika konsentrasi reaktan A dinaikkan 2 kali lipat sementara reaktan B tetap, laju reaksi meningkat 4 kali lipat. Tentukan orde reaksi terhadap zat A!`,
    exampleSolution: () =>
      'Gunakan perbandingan hukum laju: (v₂/v₁) = ([A]₂/[A]₁)ˣ ➔ 4 = 2ˣ ➔ x = 2.\nJadi reaksi berorde 2 terhadap reaktan A.',
    quizPrompt: (title) =>
      `Berdasarkan konsep "${title}", bagaimana cara kerja katalis dalam mempercepat tercapainya reaksi?`,
    quizOptions: [
      'Menaikkan suhu sistem secara spontan',
      'Menurunkan energi aktivasi reaksi melalui jalur alternatif',
      'Mengubah nilai perubahan entalpi ΔH menjadi lebih negatif',
      'Menambah konsentrasi reaktan awal',
    ],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B. Katalis menyediakan mekanisme jalur baru dengan energi aktivasi (Ea) lebih rendah.',
  },
  {
    keywords: /(termokimia|entalpi|kalorimetri|hess|termodinamika|carnot|kalor)/i,
    domainLabel: 'Termodinamika & Energetika',
    formula: 'ΔH = H_produk - H_reaktan | Q = m·c·ΔT | ΔU = Q - W | η = (1 - T_c/T_h) × 100%',
    principle:
      'konservasi energi kalor dan kerja mekanik/kimia yang melibatkan perpindahan panas sistem-lingkungan, hukum Hess, dan efisiensi siklus kalor',
    application: 'perancangan kalorimeter bom untuk uji nilai kalor bahan bakar serta mesin pendingin/kalor industri',
    exampleQuestion: (title) =>
      `Dalam studi kasus "${title}", kalor sebesar 4.200 Joule memanaskan 200 gram air (c = 4,2 J/g°C) dari suhu awal 25°C. Tentukan suhu akhir air tersebut!`,
    exampleSolution: () =>
      '1. Gunakan Q = m · c · ΔT ➔ 4.200 = 200 × 4,2 × ΔT.\n2. 4.200 = 840 · ΔT ➔ ΔT = 5°C.\n3. Suhu akhir = 25°C + 5°C = 30°C.',
    quizPrompt: (title) =>
      `Pada pembelajaran "${title}", ciri utama reaksi atau proses yang melepaskan energi kalor dari sistem ke lingkungan adalah...`,
    quizOptions: [
      'Entalpi sistem meningkat (ΔH > 0)',
      'Suhu lingkungan di sekitarnya menurun',
      'Perubahan entalpi bertanda negatif (ΔH < 0) dan suhu lingkungan naik',
      'Tidak terjadi pertukaran energi sama sekali',
    ],
    quizCorrectIdx: 2,
    quizAnswerKey: 'Jawaban: C. Reaksi eksoterm melepas kalor ke lingkungan sehingga ΔH < 0 dan wadah terasa lebih hangat.',
  },
  {
    keywords: /(gelombang|bunyi|doppler|cahaya|optik|interferensi|difraksi)/i,
    domainLabel: 'Gelombang & Optika Fisika',
    formula: 'v = λ · f | Efek Doppler: f_p = [(v ± v_p)/(v ∓ v_s)] · f_s | d·sin θ = n·λ',
    principle:
      'perambatan energi getaran melalui medium maupun ruang hampa yang mematuhi hubungan panjang gelombang, frekuensi, cepat rambat, dan superposisi fase',
    application: 'radar kecepatan lalu lintas (Efek Doppler), ultrasonografi medis (USG), dan serat optik telekomunikasi',
    exampleQuestion: (title) =>
      `Berkaitan dengan "${title}", sebuah gelombang merambat dengan frekuensi 50 Hz dan panjang gelombang 4 meter. Hitung cepat rambat gelombang serta periodenya!`,
    exampleSolution: () =>
      '1. Periode gelombang: T = 1 / f = 1 / 50 = 0,02 sekon.\n2. Cepat rambat: v = λ · f = 4 × 50 = 200 m/s.',
    quizPrompt: (title) =>
      `Dalam materi "${title}", besaran gelombang manakah yang NILAINYA TETAP (tidak berubah) ketika gelombang merambat melewati batas dua medium berbeda?`,
    quizOptions: ['Panjang gelombang (λ)', 'Cepat rambat (v)', 'Frekuensi (f)', 'Amplitudo maksimum'],
    quizCorrectIdx: 2,
    quizAnswerKey: 'Jawaban: C (Frekuensi f) hanya bergantung pada sumber getarnya sehingga konstan saat berpindah medium.',
  },
  {
    keywords: /(listrik|magnet|induksi|lorentz|kapasitor|hambatan|ohm|kirchhoff)/i,
    domainLabel: 'Listrik & Elektromagnetisme',
    formula: 'V = I · R | Hukum Kirchhoff: ΣI_masuk = ΣI_keluar | F_Lorentz = B·I·L·sin θ | ε = -N·(ΔΦ/Δt)',
    principle:
      'interaksi muatan listrik, beda potensial, pembagian arus dalam rangkaian tertutup, serta induksi medan magnet terhadap penghantar berarus',
    application: 'generator pembangkit listrik, transformator distribusi PLN, dan motor listrik efisiensi tinggi',
    exampleQuestion: (title) =>
      `Pada rangkaian terkait "${title}", dua resistor 6 Ω dan 3 Ω disusun paralel lalu dihubungkan dengan baterai 12 Volt berhambatan dalam nol. Berapakah kuat arus totalnya?`,
    exampleSolution: () =>
      '1. Hambatan pengganti paralel: 1/R_p = 1/6 + 1/3 = 3/6 ➔ R_p = 2 Ω.\n2. Hukum Ohm: I = V / R_p = 12 / 2 = 6 Ampere.',
    quizPrompt: (title) =>
      `Sesuai kaidah Hukum Lenz dalam topik "${title}", arah arus induksi yang timbul selalu bersifat...`,
    quizOptions: [
      'Searah dengan kecepatan gerak magnet tanpa hambatan',
      'Menentang perubahan fluks magnetik penyebabnya',
      'Menghilangkan hambatan dalam kumparan',
      'Berbanding terbalik dengan jumlah lilitan',
    ],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B. Hukum Lenz menyatakan arus induksi menimbulkan medan magnet yang melawan perubahan fluks penyebabnya.',
  },
  {
    keywords: /(integral|matriks|vektor|logaritma|eksponen|barisan|deret|peluang|kombinatorik|fungsi|persamaan)/i,
    domainLabel: 'Matematika Analitik & Aljabar',
    formula: '∫ xⁿ dx = (1/(n+1))·xⁿ⁺¹ + C | det(A) = ad - bc | Σ Operasi Aljabar Terstruktur',
    principle:
      'pembuktian langkah demi langkah operasi simbolik, pemodelan masalah nyata menjadi ekspresi matematis, serta verifikasi syarat batas domain penyelesaian',
    application: 'perhitungan luas area tak beraturan, transformasi grafika komputer, serta pemodelan pertumbuhan/peluang ilmiah',
    exampleQuestion: (title) =>
      `Diberikan soal latihan terapan untuk topik "${title}": Jika laju pertumbuhan fungsi dimodelkan oleh f\'(x) = 6x² - 4x + 3 dengan nilai awal f(0) = 5, tentukan rumus fungsi f(x)!`,
    exampleSolution: () =>
      '1. Integralkan f\'(x): f(x) = ∫(6x² - 4x + 3) dx = 2x³ - 2x² + 3x + C.\n2. Substitusi syarat batas f(0) = 5 ➔ C = 5.\n3. Jadi f(x) = 2x³ - 2x² + 3x + 5.',
    quizPrompt: (title) =>
      `Dalam penyelesaian soal "${title}", langkah verifikasi pertama yang wajib dilakukan agar terhindar dari kesalahan perhitungan adalah...`,
    quizOptions: [
      'Mengabaikan syarat domain dan tanda negatif',
      'Menuliskan variabel diketahui, model persamaan, serta syarat batas sebelum substitusi',
      'Langsung menebak angka akhir tanpa pemodelan',
      'Menghapus konstanta integrasi atau suku awal',
    ],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B. Menyusun variabel, syarat batas/domain, dan model aljabar menjaga akurasi perhitungan.',
  },
  {
    keywords: /(algoritma|sorting|searching|basis data|sql|python|pemrograman|jaringan|rekursi|tree|ai|kecerdasan)/i,
    domainLabel: 'Informatika & Rekayasa Komputasi',
    formula: 'Kompleksitas Waktu O(n log n) vs O(n²) | Basis Data Relasional | Siklus Input-Proses-Output',
    principle:
      'perancangan logika algoritmik yang benar, efisien terhadap memori/waktu komputasi, dan tervalidasi dengan kasus uji batas (edge cases)',
    application: 'mesin pencari data cepat, sistem manajemen basis data akademik sekolah, dan pemrosesan data real-time',
    exampleQuestion: (title) =>
      `Pada studi kasus "${title}", bandingkan jumlah langkah pencarian maksimum pada daftar terurut berisi 1.024 data menggunakan Linear Search vs Binary Search!`,
    exampleSolution: () =>
      '1. Linear Search memeriksa satu per satu ➔ maksimal 1.024 langkah O(n).\n2. Binary Search membelah dua himpunan tiap langkah ➔ maksimal log₂(1.024) = 10 langkah O(log n).',
    quizPrompt: (title) =>
      `Dalam implementasi "${title}", syarat mutlak agar algoritma Binary Search bekerja valid pada sebuah array adalah...`,
    quizOptions: [
      'Data harus memiliki tipe teks seluruhnya',
      'Data di dalam array harus sudah dalam keadaan terurut (sorted)',
      'Array hanya boleh berisi bilangan genap',
      'Ukuran array maksimal 10 elemen',
    ],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B. Binary Search membagi ruang pencarian berdasarkan perbandingan nilai tengah sehingga array wajib terurut.',
  },
  {
    keywords: /(dna|rna|sintesis protein|genetika|mutasi|saraf|hormon|imun|ekosistem|jaringan tumbuhan|sel)/i,
    domainLabel: 'Biologi Molekuler & Fisiologi',
    formula: 'Dogma Sentral Biologi: DNA —(Transkripsi)→ mRNA —(Translasi Ribosom)→ Polipeptida',
    principle:
      'hubungan struktur anatomi-molekuler dengan fungsi biologis, regulasi homeostasis sistem organ, dan pewarisan informasi genetik',
    application: 'diagnostik bioteknologi PCR, pemahaman respon imun vaksinasi, dan rekayasa genetika tanaman unggul',
    exampleQuestion: (title) =>
      `Berkaitan dengan mekanisme "${title}", jika rantai DNA sense memiliki urutan basa 3\'-TAC-GGA-CTT-5\', tentukan urutan kodon mRNA yang terbentuk saat transkripsi!`,
    exampleSolution: () =>
      'Pasangan basa RNA (A↔U, T↔A, G↔C, C↔G):\nDNA 3\'-TAC-GGA-CTT-5\' ditranskripsi menjadi mRNA 5\'-AUG-CCU-GAA-3\'.',
    quizPrompt: (title) =>
      `Dalam proses biologi sel pada materi "${title}", di organel manakah tahap translasi mRNA menjadi rantai polipeptida berlangsung?`,
    quizOptions: ['Nukleolus', 'Ribosom', 'Lisosom', 'Vakuola Sentral'],
    quizCorrectIdx: 1,
    quizAnswerKey: 'Jawaban: B (Ribosom) membaca kodon mRNA dengan bantuan tRNA pembawa asam amino.',
  },
];

function extractTitleConcepts(title: string): string[] {
  const cleaned = title
    .replace(/^(pertemuan|bab|modul|materi|topik)\s*\d*\s*[:-]?\s*/i, '')
    .replace(/[()]/g, ' ');
  const parts = cleaned
    .split(/[:,&/|+\-–—]+|\bdan\b|\bserta\b|\bpada\b|\buntuk\b|\bdalam\b/i)
    .map((p) => p.trim())
    .filter((p) => p.length >= 3);
  if (parts.length === 0) return [title.trim()];
  return Array.from(new Set(parts)).slice(0, 4);
}

/**
 * Generates topic-specific initial lesson content strictly tailored to any newly entered or edited material title.
 */
export function generateDraftContentFromTitle(params: {
  courseName: string;
  title: string;
  subTopic?: string;
  meetingNumber?: number;
  previousChapterTitle?: string;
}): GeneratedLessonDraft {
  const title = params.title.trim() || 'Materi Pembelajaran Lanjutan';
  const courseName = params.courseName.trim() || 'Mata Pelajaran MIPA';
  const meetingNum = params.meetingNumber || 1;
  const prevTitle = params.previousChapterTitle?.trim();
  const concepts = extractTitleConcepts(title);
  const c1 = concepts[0] || title;
  const c2 = concepts[1] || `Prinsip Dasar ${c1}`;
  const c3 = concepts[2] || `Penerapan Kontekstual ${c1}`;

  const matchedTemplate = DOMAIN_TEMPLATES.find((tpl) =>
    tpl.keywords.test(`${title} ${params.subTopic || ''} ${courseName}`)
  );

  const subTopic =
    params.subTopic?.trim() ||
    (concepts.length > 1
      ? `${c1}, ${c2} & Analisis Penerapan ${courseName}`
      : `Konsep Inti ${c1}, Analisis Kasus & Latihan Terapan ${courseName}`);

  const introBridge = '';

  if (matchedTemplate) {

    const detailedSections: LessonSubSection[] = [
      {
        heading: `1. Landasan Konseptual & Definisi Ilmiah: ${c1}`,
        body:
          `Dalam lingkup ${matchedTemplate.domainLabel}, kajian "${title}" berfokus secara mendalam pada ${matchedTemplate.principle}. ` +
          `Peserta didik perlu memahami bagaimana besaran atau konsep ${c1} didefinisikan secara operasional dan bagaimana interaksinya dengan ${c2}. ` +
          `Pendekatan sistematis selalu dimulai dengan memetakan kondisi awal sistem, menentukan kerangka acuan, serta memastikan setiap satuan berada dalam Standar Internasional (SI) atau satuan baku ilmiah yang konsisten.`,
        bulletPoints: [
          `Identifikasi parameter pokok pada ${c1} beserta simbol dan satuannya secara konsisten.`,
          `Pahami syarat batas atau asumsi ideal agar persamaan ${matchedTemplate.domainLabel} berlaku sahih.`,
        ],
      },
      {
        heading: `2. Formulasi Matematis, Variabel & Langkah Analisis Kasus ${c2}`,
        body:
          `Hubungan kuantitatif maupun prosedural pada topik "${title}" dirumuskan melalui kaidah utama: ${matchedTemplate.formula}. ` +
          `Agar tidak terjebak pada hafalan rumus semata, lakukan analisis tiga langkah setiap menghadapi soal baru: (a) daftarkan seluruh variabel yang diketahui beserta konversi satuannya; (b) pilih hubungan matematis atau hukum prinsipil yang tepat antara ${c1} dan ${c2}; dan (c) evaluasi kewajaran angka maupun tanda aljabar pada hasil akhir.`,
        formulaOrNote: matchedTemplate.formula,
        bulletPoints: [
          `Periksa ketergantungan antarvariabel (sebanding atau berbanding terbalik) dalam ${c2}.`,
          `Validasi kembali kesesuaian arah vektor, tanda reaksi, atau syarat domain sebelum menarik simpulan.`,
        ],
      },
      {
        heading: `3. Aplikasi Kontekstual & Integrasi Pemecahan Masalah (${c3})`,
        body:
          `Dalam kehidupan nyata dan teknologi modern, prinsip "${title}" diterapkan secara luas pada ${matchedTemplate.application}. ` +
          `Penguasaan materi ini melatih siswa menafsirkan fenomena laboratorium, grafik eksperimen, serta studi kasus kompleks tingkat HOTS. ` +
          `Pelajari dua contoh soal bertingkat di bawah ini dan uji ketuntasan pemahaman melalui latihan mandiri sebelum melanjutkan ke pertemuan berikutnya.`,
      },
    ];

    const contentBody = detailedSections.map((s) => `${s.heading}\n${s.body}`).join('\n\n');
    const importantNote =
      `Catatan Penting: Sebelum memasukkan nilai ke dalam rumus (${matchedTemplate.formula}), pastikan seluruh besaran telah dikonversi ke satuan SI yang seragam dan cek apakah asumsi sistem memenuhi hukum ${matchedTemplate.domainLabel}.`;

    const workedExampleBasic: WorkedExampleItem = {
      level: 'Tingkat Dasar',
      title: `Penerapan Konsep Dasar ${c1}`,
      known: `Parameter awal sesuai konteks percobaan "${title}" pada ${matchedTemplate.domainLabel}.`,
      asked: `Nilai besaran utama berdasarkan kaidah ${c1}.`,
      question: matchedTemplate.exampleQuestion(title),
      solution: matchedTemplate.exampleSolution(title),
    };

    const workedExampleHots: WorkedExampleItem = {
      level: 'Tingkat Analisis / HOTS',
      title: `Analisis Variasi Parameter & Evaluasi Kasus "${title}"`,
      known: `Kondisi sistem mengalami perubahan salah satu variabel pengontrol pada ${c1} dan ${c2} sebesar dua kali kondisi semula sementara parameter batas lain dipertahankan konstan.`,
      asked: `Evaluasi dampak perubahan parameter tersebut terhadap keluaran sistem dan tentukan langkah koreksi/optimasinya.`,
      question:
        `Dalam analisis eksperimen "${title}" (${courseName}), apabila variabel pengontrol pada ${c1} digandakan sementara faktor penahan/pembatas pada ${c2} tetap, bagaimana perubahan kuantitatif keluaran sistem dan langkah verifikasi apa yang perlu dilakukan agar sistem kembali optimal?`,
      solution:
        `1. Identifikasi model ketergantungan variabel berdasarkan kaidah ${matchedTemplate.formula}.\n` +
        `2. Bandingkan rasio keadaan akhir terhadap keadaan awal (metode perbandingan terukur) tanpa bergantung pada satu angka tunggal.\n` +
        `3. Evaluasi faktor efisiensi serta keselamatan atau ketelitian alat ukur pada penerapan ${matchedTemplate.application}.\n` +
        `4. Kesimpulan: Perubahan variabel utama berdampak proporsional sesuai pangkat ordenya pada persamaan ${matchedTemplate.domainLabel}, sehingga penyesuaian parameter pengendali wajib mengacu pada keseimbangan kedua ruas.`,
    };

    const mcQuestion: PracticeQuestionItem = {
      id: 'pq_1',
      type: 'pilihan_ganda',
      prompt: matchedTemplate.quizPrompt(title),
      options: matchedTemplate.quizOptions,
      correctIndex: matchedTemplate.quizCorrectIdx,
      answerKey: matchedTemplate.quizAnswerKey,
    };

    const reflection1: PracticeQuestionItem = {
      id: 'pq_2',
      type: 'refleksi',
      prompt: `Jelaskan secara singkat bagaimana perubahan satu variabel kontrol pada "${c1}" memengaruhi hasil akhir pada sistem "${title}"!`,
      answerKey: `Pembahasan: Variabel pada ${c1} berhubungan langsung melalui kaidah ${matchedTemplate.formula}. Mengetahui proporsionalitas antarvariabel membantu memprediksi arah perubahan hasil tanpa menghitung ulang dari nol.`,
    };

    const reflection2: PracticeQuestionItem = {
      id: 'pq_3',
      type: 'refleksi',
      prompt: `Sebutkan satu contoh penerapan nyata konsep "${title}" dalam kehidupan sehari-hari atau teknologi serta jelaskan prinsip kerjanya!`,
      answerKey: `Pembahasan: Contoh penerapan relevan meliputi ${matchedTemplate.application}, yang bekerja dengan memanfaatkan prinsip ${matchedTemplate.principle}.`,
    };

    return {
      subTopic,
      learningObjectives: [
        `Menjelaskan definisi, konsep utama, dan ruang lingkup materi "${title}" pada mata pelajaran ${courseName}.`,
        `Menganalisis keterkaitan antara ${c1} dan ${c2} dalam pemecahan masalah ${matchedTemplate.domainLabel}.`,
        prevTitle
          ? `Menghubungkan kesinambungan konsep dari materi sebelumnya ("${prevTitle}") ke penerapan "${title}".`
          : `Menyelesaikan soal studi kasus dan evaluasi singkat terkait "${title}" secara mandiri.`,
      ],
      introBridge,
      detailedSections,
      contentBody,
      keyPoints: [
        `Fokus utama "${title}": kuasai prinsip ${c1} beserta parameter kuncinya.`,
        `Rumus / kaidah inti: ${matchedTemplate.formula}.`,
        `Aplikasi relevan: ${matchedTemplate.application}.`,
      ],
      formulaOrConcept: `${title} ➔ ${matchedTemplate.formula}`,
      importantNote,
      workedExample: {
        question: workedExampleBasic.question,
        solution: workedExampleBasic.solution,
      },
      workedExamples: [workedExampleBasic, workedExampleHots],
      shortExercise: {
        prompt: mcQuestion.prompt,
        options: mcQuestion.options || [],
        correctIndex: mcQuestion.correctIndex ?? 0,
        answerKey: mcQuestion.answerKey,
      },
      practiceQuestions: [mcQuestion, reflection1, reflection2],
      teacherVoiceScript:
        `Halo siswa SMAN 25 Jakarta. Pada pertemuan ke-${meetingNum} mata pelajaran ${courseName}, kita membahas topik ${title}. ` +
        `${prevTitle ? `Materi ini merupakan kelanjutan langsung dari pembahasan ${prevTitle}. ` : ''}` +
        `Fokus kita hari ini adalah memahami ${c1}, mencermati kaidah ${matchedTemplate.domainLabel}, serta mempraktikkannya pada contoh kasus ${title}.`,
    };
  }

  const detailedSections: LessonSubSection[] = [
    {
      heading: `1. Konsep Inti & Karakteristik Utama: ${c1}`,
      body:
        `Secara konseptual, topik "${title}" memadukan penguasaan ${c1}${concepts[1] ? `, analisis ${c2},` : ''} dan penerapannya dalam konteks ${c3} pada kurikulum ${courseName} Fase F. ` +
        `Peserta didik diarahkan untuk memahami unsur pokok pembentuk materi, definisi operasional setiap istilah kunci, serta hubungan sebab-akibat antarkonsep secara runtut dan objektif.`,
      bulletPoints: [
        `Pahami definisi dasar serta ruang lingkup ${c1} dalam konteks ${courseName}.`,
        `Petakan ciri pembeda ${c1} dibandingkan konsep pada pertemuan sebelumnya.`,
      ],
    },
    {
      heading: `2. Sistematika Analisis & Kaidah ${c2}`,
      body:
        `Saat menelaah persoalan terkait "${title}", lakukan pemetaan secara bertahap: identifikasi fakta atau data utama pada ${c1}, hubungkan dengan kaidah ${c2}, dan periksa syarat batas yang berlaku. ` +
        `Hindari kesalahan umum berupa penarikan simpulan tergesa-gesa tanpa menguji relevansi bukti atau ketepatan langkah prosedural.`,
      formulaOrNote: `Alur Analisis "${title}": Identifikasi ${c1} ➔ Hubungkan Kaidah ${c2} ➔ Validasi Solusi ${c3}`,
      bulletPoints: [
        `Periksa kejelasan data atau premis pendukung sebelum menyimpulkan.`,
        `Gunakan istilah baku dan argumen runtut sesuai standar keilmuan ${courseName}.`,
      ],
    },
    {
      heading: `3. Penerapan Kontekstual & Refleksi Kritis (${c3})`,
      body:
        `Penguasaan "${title}" diukur bukan sekadar dari kemampuan mengingat definisi, melainkan ketepatan menerapkannya pada studi kasus kontekstual maupun evaluasi berbasis literasi dan penalaran. ` +
        `Telaah kedua contoh kasus bertingkat serta latihan pemahaman di bawah ini agar Anda siap melangkah ke pertemuan berikutnya.`,
    },
  ];

  const contentBody = detailedSections.map((s) => `${s.heading}\n${s.body}`).join('\n\n');
  const importantNote =
    `Catatan Penting: Selalu hubungkan konsep inti ${c1} dengan kaidah ${c2} dan sertakan bukti atau alasan logis saat menyusun jawaban analisis pada topik "${title}".`;

  const workedExampleBasic: WorkedExampleItem = {
    level: 'Tingkat Dasar',
    title: `Identifikasi Unsur Pokok "${title}"`,
    known: `Data/teks kasus pertemuan ke-${meetingNum} mata pelajaran ${courseName} bertopik "${title}".`,
    asked: `Komponen inti ${c1} beserta keterkaitannya dengan kaidah ${c2}.`,
    question: `Studi Kasus Dasar Pertemuan ke-${meetingNum} (${courseName}): Jelaskan langkah analitis untuk mengidentifikasi komponen ${c1} dalam persoalan bertema "${title}"!`,
    solution:
      `1. Identifikasi unsur atau variabel utama yang berkaitan langsung dengan ${c1}.\n` +
      `2. Hubungkan temuan tersebut dengan kaidah ${c2} pada mata pelajaran ${courseName}${prevTitle ? ` (merujuk konsep dasar "${prevTitle}")` : ''}.\n` +
      `3. Tarik simpulan terverifikasi yang menjawab inti permasalahan "${title}".`,
  };

  const workedExampleHots: WorkedExampleItem = {
    level: 'Tingkat Analisis / HOTS',
    title: `Evaluasi Kasus Kompleks & Pemecahan Masalah "${c3}"`,
    known: `Situasi nyata dengan dua sudut pandang atau kendala data pada kajian "${title}".`,
    asked: `Analisis kelemahan pendekatan konvensional dan rumuskan solusi komprehensif berbasis ${c2}.`,
    question: `Studi Kasus HOTS (${courseName}): Apabila ditemukan ketidaksesuaian data atau argumen pada penerapan "${title}", bagaimana prosedur koreksi dan validasi paling tepat untuk menghasilkan keputusan akurat?`,
    solution:
      `1. Lakukan verifikasi silang terhadap premis awal ${c1} dan pisahkan fakta dari asumsi tidak berdasar.\n` +
      `2. Uji konsistensi hubungan antara ${c1} dan ${c2} menggunakan parameter evaluasi ${c3}.\n` +
      `3. Rumuskan solusi perbaikan yang logis, terukur, dan dapat dipertanggungjawabkan secara akademik.`,
  };

  const mcQuestion: PracticeQuestionItem = {
    id: 'pq_1',
    type: 'pilihan_ganda',
    prompt: `Dalam pembahasan "${title}" (${courseName}), pendekatan manakah yang paling tepat untuk menganalisis permasalahan berbasis ${c1}?`,
    options: [
      `Mengidentifikasi data/variabel kunci ${c1} lalu mengaitkannya dengan kaidah ${c2}`,
      'Menarik kesimpulan tanpa memeriksa fakta atau syarat dasar materi',
      `Mengabaikan keterkaitan ${c1} terhadap konteks permasalahan`,
      'Menghafal definisi tanpa memahami alur penalarannya',
    ],
    correctIndex: 0,
    answerKey: `Jawaban: A. Penguasaan "${title}" menuntut identifikasi akurat unsur ${c1} yang dianalisis sesuai kaidah ${c2}.`,
  };

  const reflection1: PracticeQuestionItem = {
    id: 'pq_2',
    type: 'refleksi',
    prompt: `Apa perbedaan utama konsep "${title}" pada pertemuan ke-${meetingNum} dibandingkan materi pada pertemuan sebelumnya?`,
    answerKey: `Pembahasan: Pertemuan ke-${meetingNum} memperdalam aspek ${c1} dan penerapannya melalui kaidah ${c2}${prevTitle ? ` sebagai pengembangan langsung dari "${prevTitle}"` : ''}.`,
  };

  const reflection2: PracticeQuestionItem = {
    id: 'pq_3',
    type: 'refleksi',
    prompt: `Berikan satu contoh penerapan nyata "${title}" di lingkungan sekolah atau masyarakat beserta alasan pentingnya!`,
    answerKey: `Pembahasan: Penerapan ${c1} dan ${c3} membantu pengambilan keputusan berbasis fakta, logika ilmiah, dan kaidah yang teruji.`,
  };

  return {
    subTopic,
    learningObjectives: [
      `Mengidentifikasi prinsip dasar dan unsur utama dalam bahasan "${title}".`,
      `Menganalisis hubungan antara ${c1} dengan ${c2} melalui contoh kasus ${courseName}.`,
      prevTitle
        ? `Mengintegrasikan pemahaman "${prevTitle}" sebagai dasar penyelesaian persoalan "${title}".`
        : `Menerapkan konsep "${title}" untuk menyelesaikan latihan pemahaman secara akurat.`,
    ],
    introBridge,
    detailedSections,
    contentBody,
    keyPoints: [
      `Konsep inti "${title}": pahami karakteristik utama dari ${c1}.`,
      concepts[1]
        ? `Korelasi analitis: hubungkan prinsip ${c1} dengan ${c2} saat menelaah kasus.`
        : `Sistematika analisis ${title}: identifikasi data/fakta terlebih dahulu sebelum menyimpulkan.`,
      `Evaluasi pemahaman dengan mengerjakan studi kasus dan kuis pada akhir pertemuan ke-${meetingNum}.`,
    ],
    formulaOrConcept: `Peta Konsep "${title}": ${c1} ➔ Analisis ${c2} ➔ Aplikasi ${c3}`,
    importantNote,
    workedExample: {
      question: workedExampleBasic.question,
      solution: workedExampleBasic.solution,
    },
    workedExamples: [workedExampleBasic, workedExampleHots],
    shortExercise: {
      prompt: mcQuestion.prompt,
      options: mcQuestion.options || [],
      correctIndex: mcQuestion.correctIndex ?? 0,
      answerKey: mcQuestion.answerKey,
    },
    practiceQuestions: [mcQuestion, reflection1, reflection2],
    teacherVoiceScript:
      `Halo siswa SMAN 25 Jakarta. Selamat mengikuti pertemuan ke-${meetingNum} mata pelajaran ${courseName} dengan judul ${title}. ` +
      `${prevTitle ? `Topik ini melanjutkan materi sebelumnya yaitu ${prevTitle}. ` : ''}` +
      `Mari kita cermati konsep inti ${c1}, analisis ${c2}, serta pembahasan contoh kasusnya agar kalian siap menghadapi evaluasi.`,
  };
}

function splitParagraphsToSubSections(
  title: string,
  subTopic: string,
  courseName: string,
  contentBody: string,
  keyPoints: string[],
  workedExample: { question: string; solution: string },
  prevTitle?: string,
  detailedSections?: LessonSubSection[]
): ChapterSubSection[] {
  if (detailedSections && detailedSections.length > 0) {
    return detailedSections.map((sec) => ({
      judul: sec.heading,
      isi: sec.body,
      formulaOrNote: sec.formulaOrNote,
      poinPenting: sec.bulletPoints,
    }));
  }

  const concepts = extractTitleConcepts(title);
  const paragraphs = contentBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const part1 =
    paragraphs[0] ||
    `Pengantar dan landasan konseptual "${title}" dalam lingkup ${courseName}.`;
  const part2 =
    paragraphs.slice(1).join('\n\n') ||
    `Pendalaman mekanisme ${subTopic || title} beserta penerapan langkah analitis dalam menyelesaikan soal ${courseName}.`;

  return [
    {
      judul: `1. Konsep Fundamental: ${concepts[0] || title}`,
      isi: part1,
      poinPenting: keyPoints.slice(0, 2),
      contohAplikasi: prevTitle
        ? `Kesinambungan langsung dari Pertemuan sebelumnya ("${prevTitle}") menuju pendalaman ${concepts[0] || title}.`
        : `Pondasi awal untuk memahami tahapan lanjutan pada materi ${courseName}.`,
    },
    {
      judul: `2. Pendalaman Analisis & Kaidah ${concepts[1] || subTopic}`,
      isi: part2,
      poinPenting: keyPoints.slice(1).length > 0 ? keyPoints.slice(1) : keyPoints,
      contohAplikasi: workedExample.question,
    },
  ];
}

function buildChapterGlossary(
  title: string,
  subTopic: string,
  courseName: string,
  keyPoints: string[],
  formula: string
): ChapterGlossaryItem[] {
  const concepts = extractTitleConcepts(`${title}, ${subTopic}`);
  const items: ChapterGlossaryItem[] = [];

  if (concepts[0]) {
    items.push({
      istilah: concepts[0],
      arti: `Konsep sentral pada bahasan "${title}" (${courseName}) yang menjadi dasar analisis pertemuan ini.`,
    });
  }
  if (concepts[1]) {
    items.push({
      istilah: concepts[1],
      arti: `Sub-komponen atau mekanisme lanjutan yang menjelaskan cara kerja serta perhitungan pada topik ${title}.`,
    });
  }
  if (concepts[2]) {
    items.push({
      istilah: concepts[2],
      arti: `Parameter atau aspek terapan yang digunakan untuk menyelesaikan kasus kontekstual pada ${courseName}.`,
    });
  }
  items.push({
    istilah: 'Kaidah / Skema Pertemuan',
    arti: `${formula}. (${keyPoints[0] || `Ringkasan inti materi ${title}`})`,
  });

  return items.slice(0, 4);
}

function buildChapterLKPD(
  title: string,
  meetingNumber: number,
  courseName: string,
  objectives: string[],
  workedExample: { question: string; solution: string },
  formula: string
): ChapterLKPDData {
  const concepts = extractTitleConcepts(title);
  return {
    judulAktivitas: `LKPD Pertemuan ke-${meetingNumber}: Eksplorasi & Analisis "${title}"`,
    alatBahan: [
      `Modul Interaktif Pertemuan ke-${meetingNumber} (${courseName})`,
      `Referensi Skema / Formula: ${formula}`,
      'Buku catatan analisis konsep / alat hitung ilmiah sesuai kebutuhan mapel',
    ],
    langkahKerja: [
      `Cermati kembali tujuan pembelajaran pertemuan ke-${meetingNumber}: ${objectives[0] || `Memahami ${title}`}.`,
      `Identifikasi seluruh komponen atau variabel kunci terkait "${concepts[0] || title}" pada bagian Konsep Inti.`,
      `Telaah alur penyelesaian pada Contoh Kasus: "${workedExample.question.slice(0, 120)}${workedExample.question.length > 120 ? '...' : ''}".`,
      `Kerjakan Latihan Pemahaman Mandiri khusus pertemuan "${title}" untuk menguji ketuntasan.`,
    ],
    pertanyaanDiskusi: [
      `Apa konsep paling menentukan pada topik "${title}" yang membedakannya dari pertemuan lain di ${courseName}?`,
      `Bagaimana penerapan kaidah "${concepts[0] || title}" membantu menyelesaikan permasalahan nyata atau eksperimen di bidang ${courseName}?`,
    ],
  };
}

/**
 * Resolves a 100% chapter-unique lesson bundle strictly keyed by chapter.id & chapter.title.
 * Never leaks static per-subject ModulAjar text across different chapters or subjects.
 */
export function resolveChapterLessonBundle(params: {
  courseName: string;
  author: string;
  chapter: CourseChapter;
  prevChapter?: CourseChapter;
  nextChapter?: CourseChapter;
  baseModul?: ModulAjarData;
}): ChapterLessonBundle {
  const { courseName, author, chapter, prevChapter, nextChapter } = params;
  const meetingNumber = chapter.meetingNumber || 1;
  const prevTitle = chapter.previousChapterTitle || prevChapter?.title;

  const generated = generateDraftContentFromTitle({
    courseName,
    title: chapter.title,
    subTopic: chapter.subTopic,
    meetingNumber,
    previousChapterTitle: prevTitle,
  });

  const subTopic = chapter.subTopic?.trim() || generated.subTopic;
  const learningObjectives =
    chapter.learningObjectives && chapter.learningObjectives.length > 0
      ? chapter.learningObjectives
      : generated.learningObjectives;

  const introBridge = '';

  const detailedSections =
    chapter.detailedSections && chapter.detailedSections.length > 0
      ? chapter.detailedSections
      : chapter.contentBody && chapter.contentBody.trim().length > 120
        ? splitParagraphsToSubSections(
            chapter.title,
            subTopic,
            courseName,
            chapter.contentBody.trim(),
            chapter.keyPoints || generated.keyPoints,
            chapter.workedExample || generated.workedExample,
            prevTitle
          ).map((s) => ({
            heading: s.judul,
            body: s.isi,
            bulletPoints: s.poinPenting,
          }))
        : generated.detailedSections;

  const contentBody =
    chapter.contentBody && chapter.contentBody.trim().length > 20
      ? chapter.contentBody.trim()
      : detailedSections.map((s) => `${s.heading}\n${s.body}`).join('\n\n');

  const keyPoints =
    chapter.keyPoints && chapter.keyPoints.length > 0
      ? chapter.keyPoints
      : generated.keyPoints;

  const workedExamples: WorkedExampleItem[] =
    chapter.workedExamples && chapter.workedExamples.length > 0
      ? chapter.workedExamples
      : chapter.workedExample && chapter.workedExample.question && chapter.workedExample.solution
        ? [
            {
              level: 'Tingkat Dasar',
              question: chapter.workedExample.question,
              solution: chapter.workedExample.solution,
            },
            generated.workedExamples[1],
          ]
        : generated.workedExamples;

  const workedExample =
    chapter.workedExample && chapter.workedExample.question && chapter.workedExample.solution
      ? chapter.workedExample
      : {
          question: workedExamples[0].question,
          solution: workedExamples[0].solution,
        };

  const practiceQuestions: PracticeQuestionItem[] =
    chapter.practiceQuestions && chapter.practiceQuestions.length > 0
      ? chapter.practiceQuestions
      : chapter.shortExercise && chapter.shortExercise.prompt && chapter.shortExercise.answerKey
        ? [
            {
              id: 'pq_1',
              type: 'pilihan_ganda',
              prompt: chapter.shortExercise.prompt,
              options:
                chapter.shortExercise.options && chapter.shortExercise.options.length > 0
                  ? chapter.shortExercise.options
                  : generated.shortExercise.options,
              correctIndex:
                typeof chapter.shortExercise.correctIndex === 'number'
                  ? chapter.shortExercise.correctIndex
                  : generated.shortExercise.correctIndex,
              answerKey: chapter.shortExercise.answerKey,
            },
            ...generated.practiceQuestions.slice(1),
          ]
        : generated.practiceQuestions;

  const firstMc =
    practiceQuestions.find((q) => q.type === 'pilihan_ganda' && q.options && q.options.length > 0) ||
    practiceQuestions[0];

  const shortExercise =
    chapter.shortExercise && chapter.shortExercise.prompt && chapter.shortExercise.answerKey
      ? {
          prompt: chapter.shortExercise.prompt,
          options:
            chapter.shortExercise.options && chapter.shortExercise.options.length > 0
              ? chapter.shortExercise.options
              : generated.shortExercise.options,
          correctIndex:
            typeof chapter.shortExercise.correctIndex === 'number'
              ? chapter.shortExercise.correctIndex
              : generated.shortExercise.correctIndex,
          answerKey: chapter.shortExercise.answerKey,
        }
      : {
          prompt: firstMc.prompt,
          options: firstMc.options || generated.shortExercise.options,
          correctIndex: firstMc.correctIndex ?? 0,
          answerKey: firstMc.answerKey,
        };

  const formulaOrConcept =
    chapter.formulaSummary?.trim() ||
    CHAPTER_SPECIFIC_FORMULAS[chapter.id] ||
    generated.formulaOrConcept;

  const importantNote =
    chapter.importantNote?.trim() ||
    generated.importantNote;

  const voiceScript =
    chapter.teacherVoiceScript && chapter.teacherVoiceScript.trim().length > 20
      ? chapter.teacherVoiceScript.trim()
      : generated.teacherVoiceScript;

  const subSections = splitParagraphsToSubSections(
    chapter.title,
    subTopic,
    courseName,
    contentBody,
    keyPoints,
    workedExample,
    prevTitle,
    detailedSections
  );

  const concepts = extractTitleConcepts(chapter.title);
  const keyConcepts = [
    {
      title: concepts[0] || `Inti Pertemuan ${meetingNumber}`,
      desc: keyPoints[0] || learningObjectives[0] || `Memahami konsep utama "${chapter.title}".`,
    },
    {
      title: concepts[1] || 'Analisis & Kaidah',
      desc: keyPoints[1] || learningObjectives[1] || `Kaidah penting: ${formulaOrConcept}`,
    },
    {
      title: concepts[2] || 'Aplikasi & Evaluasi',
      desc:
        keyPoints[2] ||
        (nextChapter
          ? `Menjadi landasan langsung untuk Pertemuan berikutnya: "${nextChapter.title}".`
          : `Penerapan "${chapter.title}" pada studi kasus dan asesmen formatif.`),
    },
  ];

  const summaryTakeaways = [
    ...keyPoints,
    ...(nextChapter
      ? [`Keterhubungan Bab: Materi "${chapter.title}" menjadi pijakan untuk Pertemuan ke-${nextChapter.meetingNumber || meetingNumber + 1} ("${nextChapter.title}").`]
      : [`Evaluasi Bab: Pastikan seluruh indikator "${chapter.title}" dikuasai sebelum asesmen sumatif.`]),
  ];

  const studyTip = prevChapter
    ? `Tinjau ulang catatan "${prevChapter.title}" sebelum mendalami "${chapter.title}". Uji penguasaan Anda dengan menutupi bagian Pembahasan Contoh Soal lalu kerjakan ulang secara mandiri.`
    : `Fokuslah pada penguasaan definisi inti "${concepts[0] || chapter.title}" dan ${formulaOrConcept}, lalu kerjakan latihan mandiri di akhir pertemuan ke-${meetingNumber}.`;

  const capaianPembelajaran = `Capaian Pertemuan ke-${meetingNumber} (${courseName} Fase F): Peserta didik mampu memahami, menganalisis, dan mengaplikasikan topik "${chapter.title}" (${subTopic})${
    prevChapter ? ` sebagai kesinambungan dari "${prevChapter.title}"` : ''
  }.`;

  const lkpdActivity = buildChapterLKPD(
    chapter.title,
    meetingNumber,
    courseName,
    learningObjectives,
    workedExample,
    formulaOrConcept
  );

  const glossaryTerms = buildChapterGlossary(
    chapter.title,
    subTopic,
    courseName,
    keyPoints,
    formulaOrConcept
  );

  return {
    chapterId: chapter.id,
    meetingNumber,
    title: chapter.title,
    subTopic,
    duration: chapter.duration || '25 Menit',
    courseName,
    author: chapter.createdByTeacher || author,
    capaianPembelajaran,
    learningObjectives,
    introBridge,
    detailedSections,
    contentBody,
    subSections,
    formulaOrConcept,
    importantNote,
    keyConcepts,
    keyPoints,
    workedExample,
    workedExamples,
    shortExercise,
    practiceQuestions,
    summaryTakeaways,
    studyTip,
    lkpdActivity,
    glossaryTerms,
    voiceScript,
  };
}
