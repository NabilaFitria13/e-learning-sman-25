import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const BK_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_bk1',
    meetingNumber: 1,
    title: 'Pemetaan Minat Bakat Holland RIASEC & Pilihan Program Studi',
    subTopic: '6 Tipe Kepribadian Karier RIASEC, Matriks Irisan Bakat-Minat-Peluang & Eksplorasi Prodi Lintas MIPA',
    type: 'video',
    duration: '18 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menguraikan karakteristik enam tipe minat karier menurut teori John Holland (**RIASEC**: *Realistic, Investigative, Artistic, Social, Enterprising, Conventional*).',
      'Memetakan kode profil pribadi (kombinasi 2–3 huruf teratas RIASEC) dan mengaitkannya secara realistis dengan rumpun program studi perguruan tinggi bagi siswa jurusan XI MIPA.',
      'Membedakan antara **Minat** (ketertarikan emosional), **Bakat/Aptitude** (potensi kecakapan alami dan terlatih), serta **Nilai Kerja** agar terhindar dari salah jurusan akibat ikut-ikutan tren.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Bimbingan dan Konseling (BK) Kelas XI ini, kita mulai merancang kompas masa depan jauh sebelum kepanikan kelas XII tiba. Mengenal profil kepribadian karier lewat model Holland RIASEC membantu kalian tidak sekadar mengejar label jurusan populer, melainkan mencocokkan kekuatan diri dengan daftar mata pelajaran pendukung SNBP yang akan kita bedah pada Pertemuan ke-2, strategi literasi-penalaran SNBT pada Pertemuan ke-3, serta penjagaan ketahanan mental di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Memahami Enam Tipe Kepribadian Karier Holland (RIASEC)',
        body:
          'Psikolog karier John L. Holland merumuskan bahwa kepuasan dan keberhasilan studi seseorang sangat dipengaruhi oleh kecocokan (*congruence*) antara kepribadiannya dengan lingkungan belajar/kerjanya. Ada enam tipe utama yang membentuk kode profil:\n' +
          '• **R — Realistic (The Doers)**: Menyukai kerja nyata dengan alat, mesin, laboratorium fisik, lapangan alam, atau prototipe teknik (cocok: Teknik Mesin, Teknik Sipil, Teknik Elektro, Agronomi).\n' +
          '• **I — Investigative (The Thinkers)**: Penasaran meneliti sebab-akibat, menganalisis data, memecahkan teka-teki sains dan algoritma (cocok: Kedokteran, Farmasi, Matematika/Aktuaria, Ilmu Komputer, Fisika/Kimia Murni).\n' +
          '• **A — Artistic (The Creators)**: Ekspresif, inovatif, mencipta desain visual, tulisan, musik, atau arsitektur tanpa rutinitas kaku (cocok: Arsitektur, Desain Komunikasi Visual/DKV, Desain Produk).\n' +
          '• **S — Social (The Helpers)**: Senang membimbing, mengajar, menyembuhkan, dan bekerja sama melayani manusia secara langsung (cocok: Psikologi, Pendidikan, Ilmu Keperawatan, Kesehatan Masyarakat).\n' +
          '• **E — Enterprising (The Persuaders)**: Berani mengambil inisiatif memimpin proyek, bernegosiasi, meyakinkan orang lain, dan membangun wirausaha (cocok: Manajemen Bisnis, Teknik Industri, Hukum Bisnis).\n' +
          '• **C — Conventional (The Organizers)**: Terstruktur, teliti terhadap angka, aturan, tata kelola basis data, dan efisiensi sistem administrasi (cocok: Akuntansi, Statistika Terapan, Sistem Informasi, Aktuaria).',
        formulaOrNote: 'Profil Karier Utuh = Kode 3 Huruf Teratas RIASEC (Misal: "IRS" = Kuat Riset + Praktik Alat + Peduli Manusia ➔ Teknik Biomedis / Kedokteran / Geofisika Terapan)',
      },
      {
        heading: '2. Jangan Tertukar Antara Minat, Bakat & Hobi Sesaat',
        body:
          'Banyak siswa memilih program studi hanya berdasarkan tren gaji tinggi atau ajakan teman akrab, padahal **Minat** adalah ketertarikan terhadap suatu aktivitas, sedangkan **Bakat (*Aptitude*)** adalah kapasitas kecepatan seseorang menguasai keterampilan bidang tersebut. Siswa kelas XI MIPA tidak terkunci hanya boleh memilih rumpun Sains-Teknologi atau Kesehatan! Kurikulum Merdeka memberi keluasan mengeksplorasi rumpun sosial-humaniora maupun desain (seperti Arsitektur bagi tipe **AIR**, Aktuaria bagi **IC**, atau Psikologi bagi **SI**) asalkan dipetakan bukti prestasinya secara matang.',
        bulletPoints: [
          'Lakukan *Reality Check* Kurikulum: Baca daftar mata kuliah semester 1 sampai 6 pada prodi incaran melalui situs resmi universitas (jangan hanya menebak dari nama jurusannya!).',
          'Uji langsung melalui kegiatan ekstrakurikuler, proyek P5, atau magang singkat/wawancara alumni di bidang tersebut.',
        ],
      },
      {
        heading: '3. Menghubungkan Profil RIASEC dengan Rencana Akademik Semester 3–5',
        body:
          'Begitu kalian menemukan 2–3 kode RIASEC dominan dan daftar prodi target, langkah berikutnya adalah memeriksa mata pelajaran pendukung dan syarat portofolio yang dibutuhkan pada jalur seleksi masuk perguruan tinggi—topik yang menjadi fokus utama Pertemuan ke-2.',
      },
    ],
    formulaSummary:
      'RIASEC = Realistic · Investigative · Artistic · Social · Enterprising · Conventional | Pilihan Prodi Sehat = Irisan (Minat RIASEC + Bakat/Nilai Rapor + Kenyataan Mata Kuliah & Prospek)',
    importantNote:
      'Profil RIASEC bukanlah kotak sempit yang melarang kalian mencoba hal baru! Setiap individu memiliki kombinasi keenam unsur dengan kadar berbeda—gunakan 2–3 huruf teratas sebagai kompas awal, lalu verifikasi kecocokannya dengan hasil capaian akademik nyata dan pengalaman praktik proyek.',
    keyPoints: [
      'Teori Holland RIASEC memetakan kecenderungan cara kerja seseorang menjadi enam tipe utama yang biasanya dirangkum dalam kode 3 huruf.',
      'Siswa XI MIPA memiliki spektrum pilihan program studi yang sangat luas—mulai dari Sains/Kesehatan/Teknik hingga Arsitektur, Statistika Bisnis, maupun Psikologi.',
      'Mengecek daftar mata kuliah asli prodi incaran mencegah kekecewaan "salah jurusan" di tahun pertama perkuliahan.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memetakan Kode Profil 3 Huruf RIASEC Menjadi Rekomendasi Program Studi',
        known: 'Profil siswa A: Suka mengotak-atik rangkaian elektronika/robotik (R tinggi), gemar menelusuri cara kerja kode pemrograman dan fisika terapan (I tinggi), serta teliti merapikan log data pengujian komponen (C cukup tinggi).\nProfil siswa B: Sangat suka membantu teman memahami masalah pribadi (S tinggi), tertarik mekanisme biologi saraf dan perilaku manusia (I tinggi), dan senang mendesain media edukasi visual (A cukup tinggi).',
        asked: 'Tentukan kode 3 huruf RIASEC untuk Siswa A dan Siswa B, serta rekomendasikan masing-masing 2–3 program studi yang selaras.',
        question:
          'Identifikasi kode profil Holland RIASEC untuk Siswa A dan Siswa B, lalu ajukan pilihan program studi perguruan tinggi yang relevan!',
        solution:
          '1. Siswa A (Kode **R-I-C** atau **I-R-C**): Memadukan minat teknis perancangan perangkat keras (*Realistic*), analisis sistem ilmiah (*Investigative*), dan ketelitian data (*Conventional*). Prodi selaras: **Teknik Elektro, Teknik Komputer/Informatika, Teknik Mekatronika, atau Instrumentasi**. \n' +
          '2. Siswa B (Kode **S-I-A** atau **I-S-A**): Memadukan empati mendampingi manusia (*Social*), rasa ingin tahu ilmiah terhadap fungsi biologis/perilaku (*Investigative*), dan kreativitas komunikasi (*Artistic*). Prodi selaras: **Psikologi, Kedokteran/Ilmu Kesehatan Masyarakat, atau Bimbingan Konseling/Pendidikan Biologi**.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menyelesaikan Dilema Pilihan Prodi antara Keinginan Orang Tua vs Profil Diri Siswa',
        known: 'Rafi siswa XI MIPA unggul dalam Biologi dan Kimia (nilai konsisten 90+), memiliki profil **I-A-R** (suka riset laboratorium botani/lingkungan dan desain produk berkelanjutan), tetapi merasa sangat stres membayangkan darah atau jadwal jaga klinis pasien (skor S klinisnya rendah untuk praktik medis langsung). Orang tuanya berharap Rafi masuk Pendidikan Dokter.',
        asked: 'Bagaimana Rafi sebaiknya menyusun strategi komunikasi berbasis data kepada orang tua serta mencari program studi alternatif di rumpun Hayati/Kesehatan-Teknologi yang tetap menjanjikan?',
        question:
          'Susunlah langkah mediasi karier dan rekomendasi program studi jalan tengah yang memadukan kekuatan Biologi-Kimia Rafi tanpa memaksakan jalur klinis Pendidikan Dokter!',
        solution:
          '1. Alternatif Prodi Titik Temu (Rumpun Hayati/Industri): Rafi tidak harus meninggalkan keunggulannya di Biologi dan Kimia. Opsi prodi yang jauh lebih selaras dengan **I-A-R** antara lain: **Teknologi Pangan, Rekayasa Hayati / Bioteknologi Industri, Farmasi (jalur riset formulasi), Ilmu Lingkungan, atau Arsitektur Lanskap**.\n' +
          '2. Komunikasi Dewasa Berbasis Data kepada Orang Tua: Hindari debat emosional ("Saya tidak mau!"). Ajak orang tua berdiskusi santai membawa hasil pemetaan RIASEC, transkrip nilai, serta cetak kurikulum mata kuliah dari 2–3 prodi alternatif (misal Teknologi Pangan & Bioteknologi) beserta data prospek industri halal, riset BRIN, dan R&D perusahaan—menunjukkan bahwa Rafi sangat serius merencanakan masa depan yang unggul sesuai potensinya.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bk1_1',
        type: 'pilihan_ganda',
        prompt:
          'Seorang siswa XI MIPA sangat menikmati analisis persamaan matematis, pemodelan probabilitas risiko keuangan, serta terbiasa bekerja rapi dengan lembar kerja (*spreadsheet*) dan basis data terstruktur. Kombinasi kode RIASEC yang paling menggambarkan kecenderungannya ialah...',
        options: [
          'Realistic – Artistic (RA)',
          'Investigative – Conventional (IC)',
          'Social – Artistic (SA)',
          'Enterprising – Realistic (ER)',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Investigative – Conventional). Tipe *Investigative* menyukai pemecahan masalah analitis/matematis, sementara *Conventional* menyukai keteraturan angka, struktur data, dan ketelitian tinggi—sangat cocok untuk prodi Statistika atau Ilmu Aktuaria.',
      },
      {
        id: 'pq_bk1_2',
        type: 'refleksi',
        prompt:
          'Apa risiko paling sering terjadi jika seorang siswa memilih program studi hanya karena "tertarik pada gajinya" atau "ikut pilihan sahabat dekat" tanpa mengecek mata kuliah aslinya?',
        answerKey:
          'Pembahasan: Ketika berhadapan langsung dengan beban tugas harian mata kuliah yang sama sekali tidak sesuai dengan minat maupun bakatnya, siswa berisiko mengalami demotivasi berat, indeks prestasi anjlok, atau merasa perlu mengulang seleksi ulang di tahun berikutnya.',
      },
      {
        id: 'pq_bk1_3',
        type: 'refleksi',
        prompt:
          'Tuliskan dua huruf RIASEC yang menurutmu paling kuat menggambarkan dirimu saat ini beserta satu contoh bukti aktivitas nyata di sekolah yang mendukungnya!',
        answerKey:
          'Pembahasan: Refleksi diri bersifat personal, misalnya: "I dan A — saya paling bersemangat ketika merancang simulasi atau poster infografis untuk menjelaskan konsep fisika dan biologi kepada teman sekelas."',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Bimbingan dan Konseling kelas sebelas. Hari ini kita memetakan profil minat dan bakat kalian menggunakan teori Holland RIASEC agar pilihan program studi perguruan tinggi kelak berpijak pada kekuatan autentik diri sendiri, bukan sekadar ikut arus.',
  }),

  defineRichChapter({
    id: 'ch_bk2',
    meetingNumber: 2,
    title: 'Peta Jalan Seleksi Nasional Berdasarkan Prestasi (SNBP)',
    subTopic: 'Komponen Penilaian SNBP (50% Rata-Rata Rapor Semua Mapel + 50% Mapel Pendukung/Prestasi), Eligible & Etika Daftar Ulang',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: true,
    learningObjectives: [
      'Menjelaskan mekanisme pemeringkatan siswa *eligible* SNBP berdasarkan akreditasi sekolah (40% teratas untuk SMA terakreditasi A) dan konsistensi nilai rapor Semester 1 hingga Semester 5.',
      'Memahami rumus bobot penilaian SNBP nasional: minimal 50% nilai rata-rata seluruh mata pelajaran ditambah maksimal 50% nilai mata pelajaran pendukung prodi dan/atau prestasi/portofolio.',
      'Merancang strategi peningkatan nilai rapor sejak Semester 3–4 serta mematuhi aturan etika pemilihan prodi dan larangan mendaftar SNBT/Mandiri PTN jika sudah dinyatakan lulus SNBP.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 1 (Pemetaan Minat Bakat Holland RIASEC & Pilihan Program Studi), setelah kalian mengantongi 2–3 incaran program studi yang sesuai profil diri, pertanyaan strategis berikutnya ialah: *bagaimana jalur masuknya?* Pada Pertemuan ke-2 ini kita membedah secara presisi peta jalan **SNBP (Seleksi Nasional Berdasarkan Prestasi)** agar kalian tidak lengah mengabaikan rapor semester 3–4—sekaligus menyeimbangkannya dengan rencana cadangan jalur tes UTBK-SNBT di Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Skema Pemeringkatan Eligible & Formula Penilaian 50% + 50% SNBP',
        body:
          'Berbeda dari era lama yang hanya menyoroti 6 mata pelajaran jurusan, regulasi SNBP terkini dirancang agar siswa belajar utuh namun tetap terarah pada prodi tujuan:\n' +
          '1. **Syarat Siswa Eligible**: Sekolah dengan akreditasi A berhak mengirimkan 40% siswa terbaik per jurusan/tingkat berdasarkan nilai rapor Semester 1 sampai 5 (akreditasi B: 25%, akreditasi C: 5%; dapat ditambah kuota +5% bila sekolah memakai e-Rapor).\n' +
          '2. **Dua Komponen Utama Nilai SNBP**:\n' +
          '   • **Minimal 50%** berasal dari **nilai rata-rata seluruh mata pelajaran** dari Semester 1–5 (artinya nilai PPKn, Sejarah, Agama, Seni, PJOK, Bahasa Indonesia, dan Bahasa Inggris SAMA-SAMA menentukan nasib pemeringkatan eligible dan skor 50% pertama!).\n' +
          '   • **Maksimal 50%** berasal dari komponen penggali minat dan bakat: nilai **maksimal 2 mata pelajaran pendukung program studi** (sesuai ketentuan Kepmendikbudristek, misal Biologi/Kimia untuk Kedokteran; Matematika Lanjut/Fisika untuk Teknik; Matematika untuk Informatika/Aktuaria), ditambah nilai **prestasi lomba** (maksimal 3 sertifikat terbaik tingkat kabupaten/provinsi/nasional/internasional, atau portofolio khusus bagi prodi Seni & Olahraga).',
        formulaOrNote: 'Peta Nilai SNBP = [≥ 50% Rata-Rata Rapor Semua Mapel Sem 1–5] + [≤ 50% (Maks 2 Mapel Pendukung Prodi + Prestasi / Portofolio)]',
      },
      {
        heading: '2. Tren Grafik Rapor Semester 1–5 & Strategi Penetapan Pilihan Prodi',
        body:
          'Selain angka rata-rata, banyak PTN mengevaluasi **tren stabilitas atau kenaikan nilai** dari Semester 1 menuju Semester 5. Kelas XI (Semester 3 dan 4) adalah titik krusial yang sering merosot jika siswa mulai terlalu santai! Usahakan rata-rata nilai konsisten meningkat atau stabil tinggi. Pada pendaftaran SNBP, siswa *eligible* dapat memilih maksimal 2 prodi (bila memilih 2 prodi, salah satu PTN WAJIB berada di provinsi yang sama dengan SMA asal; bila memilih 1 prodi, bebas memilih PTN di provinsi mana pun di Indonesia).',
        bulletPoints: [
          'Lomba yang Diperhitungkan: Sertifikat kejuaraan berjenjang resmi (seperti OSN, O2SN, FLS2N, LKIR BRIN) atau kejuaraan perguruan tinggi terakreditasi—utamakan bidang yang relevan dengan prodi pilihan!',
          'Indeks Sekolah (*Track Record Alumni*): Kejujuran alumni yang tidak menyia-nyiakan kursi kelulusan menjaga kuota penerimaan adik kelas di masa depan.',
        ],
      },
      {
        heading: '3. Konsekuensi Tegas Lulus SNBP: Kewajiban Daftar Ulang & Penguncian Jalur Lain',
        body:
          'Berdasarkan aturan nasional SNPMB, peserta yang **sudah dinyatakan LULUS SNBP TIDAK DIPERBOLEHKAN mendaftar UTBK-SNBT maupun jalur Seleksi Mandiri PTN negeri mana pun**! Oleh sebab itu, jangan pernah meletakkan prodi pilihan ke-2 secara asal-asalan sekadar "coba-coba". Hanya cantumkan program studi yang benar-benar siap kalian jalani apabila dinyatakan diterima.',
      },
    ],
    formulaSummary:
      'Kuota Sekolah Akreditasi A = 40% Terbaik (+5% jika e-Rapor) | Bobot = ≥50% Semua Mapel + ≤50% (Mapel Pendukung + Prestasi) | Lulus SNBP = Wajib Diambil (Terkunci dari SNBT & Mandiri PTN)',
    importantNote:
      'Mitos berbahaya yang sering menjebak siswa XI MIPA adalah: "Yang penting nilai Fisika, Kimia, Matematika 95; nilai PJOK, Seni, atau Bahasa cukup KKM 78 saja!" Padahal komponen pertama SNBP (minimal 50%) dan syarat masuk daftar *eligible* sekolah dihitung dari RATA-RATA SELURUH MATA PELAJARAN. Satu nilai 78 pada 3 mapel umum bisa menjatuhkan peringkatmu di luar batas 40%!',
    keyPoints: [
      'Menjaga performa seluruh mata pelajaran (umum maupun peminatan) sejak Semester 1–5 mutlak penting untuk lolos pemeringkatan *eligible* dan komponen 50% pertama.',
      'Kelas XI merupakan momentum krusial memperbaiki grafik tren rapor dan mengumpulkan prestasi pendukung atau portofolio.',
      'Setiap pilihan prodi di formulir SNBP harus dipilih penuh tanggung jawab karena kelulusan SNBP mengunci peserta dari jalur SNBT dan Mandiri PTN.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memeriksa Kelayakan Pilihan Geografis PTN & Mengidentifikasi Mapel Pendukung',
        known: 'Budi adalah siswa *eligible* SMAN 25 Jakarta Barat (DKI Jakarta) yang bercita-cita masuk Teknik Kimia. Ia ingin mengisi dua slot pilihan SNBP: Pilihan 1 = Teknik Kimia ITB (Jawa Barat), dan Pilihan 2 = Teknik Kimia UGM (DI Yogyakarta).',
        asked: 'Evaluasi apakah kombinasi dua pilihan PTN Budi sah menurut aturan domisili SNBP, dan sebutkan dua mata pelajaran pendukung utama untuk Teknik Kimia.',
        question:
          'Apakah kombinasi pilihan PTN Budi di atas diperbolehkan pada aturan SNBP? Jika tidak, bagaimana solusinya, dan mapel apa saja yang menjadi pendukung utamanya?',
        solution:
          '1. Evaluasi Aturan Domisili Provinsi: Kombinasi Pilihan 1 di Jawa Barat (ITB) dan Pilihan 2 di DI Yogyakarta (UGM) **TIDAK DIPERBOLEHKAN** untuk siswa SMA asal DKI Jakarta! Aturan SNBP mewajibkan jika memilih 2 prodi, **minimal satu PTN harus berada di provinsi yang sama dengan sekolah asal (DKI Jakarta)**.\n' +
          '2. Solusi Budi: Pilih salah satu prodi di PTN wilayah DKI Jakarta (misal Teknik Kimia UI — secara domisili UI masuk Jawa Barat/Depok atau UNJ/UPNVJ masuk DKI Jakarta; pastikan status provinsi kampus tujuan di portal SNPMB—jika UI terhitung Jawa Barat, maka Budi harus memilih UNJ/UPNVJ untuk slot DKI Jakarta, atau cukup memilih **1 prodi saja** di luar provinsi tanpa mengisi pilihan ke-2).\n' +
          '3. Mata Pelajaran Pendukung Teknik Kimia (Kurikulum Merdeka): **Kimia** dan **Matematika (Tingkat Lanjut)** / **Fisika**.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Strategis Tren Nilai Rapor & Prioritas Perbaikan Siswa Kelas XI',
        known: 'Siswa Rina memiliki data rapor berikut: Semester 1 rata-rata semua mapel = 86,2 (Fisika 84, Matematika 85); Semester 2 rata-rata = 87,4 (Fisika 87, Matematika 88). Memasuki Semester 3 (Kelas XI), nilai mapel peminatannya tinggi (Fisika 91, Matematika 92), tetapi ia lalai mengumpulkan tugas 3 mapel umum sehingga ketiganya mendapat skor 76, yang menarik rata-rata Semester 3 turun menjadi 85,8.',
        asked: 'Analisis dampak penurunan rata-rata Semester 3 terhadap peluang SNBP Rina dan rumuskan rencana koreksi terukur untuk Semester 4 & 5.',
        question:
          'Mengapa kelalaian Rina pada tiga mapel umum di Semester 3 berbahaya bagi peluang SNBP-nya meski nilai peminatannya 91–92? Susun strategi pemulihannya di Semester 4–5!',
        solution:
          '1. Analisis Dampak SNBP: Meskipun Fisika & Matematika naik bagus ke 91–92 (menguatkan komponen ≤50% mapel pendukung), penurunan rata-rata keseluruhan dari 87,4 ke 85,8 mematahkan grafik tren naik sekaligus mengancam posisinya di pemeringkatan *eligible* 40% sekolah yang menghitung seluruh mapel rata.\n' +
          '2. Strategi Pemulihan Semester 4 & 5:\n' +
          '   - Kembalikan disiplin tugas tepat waktu di seluruh mapel umum (target minimal ≥86 pada semua mapel non-peminatan agar rata-rata naik tajam kembali ke >88,5).\n' +
          '   - Pertahankan puncak skor 92–95 di mapel pendukung prodi tujuan.\n' +
          '   - Paralel: Mulai membangun kesiapan UTBK-SNBT sejak kelas XI (Pertemuan 3) sebagai jaring pengaman strategis apabila persaingan *eligible* sangat ketat.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bk2_1',
        type: 'pilihan_ganda',
        prompt:
          'Konsekuensi mutlak apabila seorang siswa *eligible* telah dinyatakan LULUS pada pengumuman jalur SNBP di pilihan keduanya yang sebenarnya kurang ia sukai lalu ia memutuskan tidak mendaftar ulang adalah...',
        options: [
          'Ia bebas langsung mendaftar UTBK-SNBT dan Seleksi Mandiri PTN sebulan kemudian tanpa kendala',
          'Ia tetap berhak memilih PTN lain di UTBK-SNBT gelombang kedua saja',
          'Ia diblokir otomatis dari pendaftaran UTBK-SNBT maupun jalur Seleksi Mandiri seluruh PTN pada tahun berjalan',
          'Nilainya di SNBP otomatis dipindahkan ke pilihan pertamanya',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Aturan tegas SNPMB melarang peserta yang sudah dinyatakan lulus SNBP mengikuti UTBK-SNBT maupun Seleksi Mandiri PTN negeri mana pun pada tahun tersebut.',
      },
      {
        id: 'pq_bk2_2',
        type: 'refleksi',
        prompt:
          'Mengapa pengumpulan sertifikat prestasi sebaiknya diseleksi maksimal 3 sertifikat terbaik yang linier atau tingkat penyelenggaraannya kredibel, bukan menumpuk belasan sertifikat peserta webinar?',
        answerKey:
          'Pembahasan: Sistem SNBP membatasi unggahan maksimal 3 prestasi dan tim penilai memprioritaskan capaian juara berjenjang resmi (kabupaten/provinsi/nasional) yang relevan dengan program studi. Sertifikat peserta seminar biasa tidak memiliki bobot prestasi kompetitif.',
      },
      {
        id: 'pq_bk2_3',
        type: 'refleksi',
        prompt:
          'Apa langkah konkret yang dapat kalian mulai minggu ini di Kelas XI agar grafik nilai rapor Semester 3–4 kalian tetap aman dalam radar pemeringkatan *eligible* sekolah?',
        answerKey:
          'Pembahasan: Memetakan posisi rata-rata nilai semua mapel saat ini, memastikan tidak ada nilai mapel umum yang tertinggal di batas KKM akibat tugas belum dikumpulkan, dan menargetkan kenaikan minimal 1–2 poin per semester pada mapel pendukung jurusan incaran.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan pemetaan jurusan di pertemuan pertama, hari ini di pertemuan kedua kita membedah peta jalan SNBP: mekanisme kuota sekolah eligible, aturan bobot lima puluh persen seluruh mapel plus mapel pendukung, hingga konsekuensi penguncian jalur seleksi apabila dinyatakan lulus.',
  }),

  defineRichChapter({
    id: 'ch_bk3',
    meetingNumber: 3,
    title: 'Strategi Persiapan Tes Potensi Skolastik (TPS) & Literasi UTBK SNBT',
    subTopic: 'Struktur 7 Subtes UTBK-SNBT (TPS, Literasi Bahasa & Penalaran Matematika), Manajemen Waktu & Trik Eliminasi',
    type: 'kuis',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Memerinci 7 subtes resmi UTBK-SNBT terkini yang terbagi dalam kelompok Tes Potensi Skolastik (TPS) dan Tes Literasi (Bahasa Indonesia, Bahasa Inggris, Penalaran Matematika).',
      'Membedakan paradigma soal UTBK berbasis penalaran kontekstual dari hafalan rumus mekanis mata pelajaran.',
      'Menerapkan strategi manajemen waktu berbasis *pacing* per soal, teknik membaca cepat (*skimming-scanning*), dan metode eliminasi opsi pengecoh secara efektif tanpa sistem minus.',
    ],
    introBridge:
      'Melanjutkan strategi jalur rapor SNBP pada Pertemuan 2, setiap pelajar bijak wajib menyiapkan jalur utama tes tulis berbasis penalaran: **UTBK-SNBT** (yang tidak dibatasi kuota *eligible* sekolah maupun lintas jurusan!). Pada Pertemuan ke-3 ini kita membongkar struktur 7 subtes TPS dan Tes Literasi agar persiapan sejak kelas XI berjalan cerdas dan bertahap—sambil tetap menjaga keseimbangan mental dari kelelahan belajar di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Peta Lengkap 7 Subtes UTBK-SNBT: Fokus Penalaran, Bukan Hafalan',
        body:
          'Sejak transformasi seleksi nasional tanpa Tes Kemampuan Akademik (TKA) hafalan materi terpisah, UTBK-SNBT menguji daya nalar lintas disiplin ilmu dalam dua komponen besar berjumlah total **7 Subtes**:\n' +
          '• **A. Tes Potensi Skolastik (TPS)** — mengukur kecakapan kognitif umum: (1) **Penalaran Umum** (induktif, deduktif silogisme, penalaran kuantitatif pola bilangan/grafik); (2) **Pengetahuan & Pemahaman Umum** (relasi makna kata, koherensi kalimat, gagasan paragraf); (3) **Pemahaman Bacaan & Menulis** (kaidah EYD V, kalimat efektif, suntingan wacana); dan (4) **Pengetahuan Kuantitatif** (konsep dasar aljabar, geometri, fungsi, dan kecukupan data P vs Q).\n' +
          '• **B. Tes Literasi & Penalaran Matematika** — mengukur kemampuan memaknai wacana kompleks: (5) **Literasi dalam Bahasa Indonesia**; (6) **Literasi dalam Bahasa Inggris** (pemahaman wacana argumentatif/eksposisi lintas topik); serta (7) **Penalaran Matematika** (menerapkan konsep matematika pada masalah kontekstual nyata seperti jadwal transportasi, tarif bunga, luas lahan, hingga peluang kejadian).',
        formulaOrNote: '7 Subtes UTBK: TPS [Penalaran Umum + PPU + PBM + Pengetahuan Kuantitatif] + Literasi [Lit. Indonesia + Lit. Inggris + Penalaran Matematika] | Tidak Ada Sistem Pengurangan Nilai (No Minus)!',
      },
      {
        heading: '2. Cara Kerja Penilaian IRT (Item Response Theory) & Manajemen Waktu',
        body:
          'Sistem penilaian UTBK memakai metode **IRT (Item Response Theory)**, bukan sekadar menjumlah poin sama rata! Dalam IRT, setiap butir soal memiliki bobot kesulitan berbeda berdasarkan pola jawaban seluruh peserta nasional: menjawab benar soal sulit yang hanya sedikit dijawab benar peserta lain menghasilkan lonjakan skor lebih tinggi, sedangkan jawaban benar konsisten pada soal mudah-sedang menjaga stabilitas skor dasar.\n' +
          'Karena setiap subtes memiliki pengatur waktu terkunci otomatis (tidak bisa pindah ke subtes lain lebih cepat atau meminjam waktu subtes sebelumnya) dan **tidak ada pengurangan skor untuk jawaban salah**, strategi manajemen waktunya ialah: (1) Kerjakan tipe soal cepat (< 45 detik, misal suntingan ejaan atau perbandingan aljabar sederhana) terlebih dahulu; (2) Jangan terpaku >2 menit pada satu soal sulit—tandai *ragu-ragu* dan lanjutkan; serta (3) Di 1 menit terakhir subtes, pastikan **tidak ada satu pun nomor soal yang dibiarkan kosong**!',
        bulletPoints: [
          'Keterkaitan Materi Sekolah dengan UTBK: Teks Argumentasi & Kalimat Efektif EYD V (Pertemuan 1–2 Bahasa Indonesia) dan Analytical/Hortatory Exposition (Bahasa Inggris) adalah materi INTI yang langsung diujikan di TPS dan Tes Literasi!',
          'Pada tipe soal Pengetahuan Kuantitatif "P vs Q" dan "Kecukupan Pernyataan (1) dan (2)", uji selalu bilangan batas negatif, nol, pecahan, serta positif sebelum menyimpulkan.',
        ],
      },
      {
        heading: '3. Peta Jalan Persiapan Ringan Sejak Kelas XI (Tanpa Burnout)',
        body:
          'Jangan menunggu kelas XII semester akhir untuk berlatih soal literasi panjang! Sejak kelas XI, biasakan membaca 1–2 artikel analitis Bahasa Indonesia dan Bahasa Inggris per pekan sambil melatih menemukan ide pokok dan kelemahan argumen, serta mengerjakan 10 soal Penalaran Matematika mingguan dengan fokus memahami alur bacaan soal cerita.',
      },
    ],
    formulaSummary:
      'Strategi UTBK = Kuasai Konsep Dasar + Baca Pertanyaan Dulu Sebelum Teks Panjang (Skimming/Scanning) + Cek Kasus Bilangan Negatif/0/Pecahan di Kuantitatif + Wajib Isi Semua Nomor di Akhir Sesi (No Minus)',
    importantNote:
      'Waspadai jebakan dalam soal "Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan"! Jangan pernah memakai informasi dari Pernyataan (1) ketika kalian sedang menguji kecukupan Pernyataan (2) secara mandiri! Uji masing-masing pernyataan secara terpisah terlebih dahulu.',
    keyPoints: [
      'Seluruh 7 subtes UTBK-SNBT menekankan kemampuan bernalar, membaca kritis wacana panjang, dan menerapkan logika matematika dalam konteks nyata.',
      'Pemahaman EYD V, kalimat efektif, dan teks eksposisi Bahasa Inggris di kelas XI berkontribusi langsung terhadap skor PBM, PPU, dan Literasi.',
      'Sistem IRT dan ketiadaan penalti nilai minus menuntut akurasi tinggi pada soal mudah-sedang sekaligus disiplin memastikan tidak ada soal terlewat kosong.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menjawab Tipe Soal Penalaran Deduktif Silogisme & Uji Kecukupan Pernyataan (1) dan (2)',
        known: 'Soal Logika: "Semua siswa peserta klub robotika wajib menguasai pemrograman dasar. Sebagian siswa kelas XI MIPA 1 adalah peserta klub robotika. Raka adalah siswa kelas XI MIPA 1."\nSoal Kuantitatif: "Berapakah nilai x? (1) x² = 25; (2) x > 0."',
        asked: 'Tentukan simpulan paling pasti dari premis logika di atas, dan tentukan status kecukupan pernyataan (1) dan (2) secara runtut.',
        question:
          'Selesaikan kedua contoh soal khas TPS (Penalaran Umum dan Pengetahuan Kuantitatif) di atas dengan langkah analisis yang tepat!',
        solution:
          '1. Penyelesaian Soal Logika:\n' +
          '   - Dari "Sebagian XI MIPA 1 ikut robotika" dan "Semua peserta robotika kuasai pemrograman dasar", simpulan paling sah adalah: **"Sebagian siswa kelas XI MIPA 1 wajib menguasai pemrograman dasar."**\n' +
          '   - Jebakan yang harus dihindari: Kita TIDAK boleh menyimpulkan "Raka menguasai pemrograman dasar", karena tidak ada keterangan apakah Raka termasuk sebagian siswa yang ikut klub robotika atau bukan!\n' +
          '2. Penyelesaian Kecukupan Pernyataan (1) dan (2):\n' +
          '   - Uji (1) saja: x² = 25 menghasilkan dua nilai berbeda, x = 5 atau x = -5 (Belum Cukup).\n' +
          '   - Uji (2) saja: x > 0 memiliki tak hingga bilangan (Belum Cukup).\n' +
          '   - Gabungkan (1) dan (2): x² = 25 DAN x > 0 mengunci nilai tunggal x = 5. Jadi jawabannya: **Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.**',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Strategi Membaca Cepat Wacana Panjang Literasi & Menghitung Rasio Waktu Subtes',
        known: 'Sebuah subtes Literasi Bahasa Indonesia menyediakan waktu 42,5 menit untuk 30 soal dengan 8 wacana panjang masing-masing 4–5 paragraf. Di menit ke-25, seorang siswa baru selesai nomor 14 karena ia membaca setiap wacana secara penuh dari awal hingga akhir sebelum melihat pertanyaan.',
        asked: 'Analisis penyebab ketertinggalan waktu tersebut dan susun teknik pengerjaan efisien untuk 16 soal tersisa dalam 17,5 menit.',
        question:
          'Mengapa membaca seluruh teks panjang terlebih dahulu kerap membuat kehabisan waktu di UTBK, dan teknik baca apa yang wajib diterapkan pada 16 soal sisa tersebut?',
        solution:
          '1. Diagnosis Pemborosan Waktu: Membaca tuntas 5 paragraf tanpa tujuan sering membuat peserta lupa detail begitu membaca pertanyaan sehingga terpaksa membaca ulang teks dari awal (*double reading*).\n' +
          '2. Teknik Pemulihan Efisien (Target ~1 Menit/Soal Sisa):\n' +
          '   - **Question-First Strategy**: Baca pertanyaan dan opsi inti lebih dulu untuk mengetahui apakah soal menanyakan *ide pokok* (cek kalimat awal/akhir paragraf), *detail fakta spesifik* (gunakan teknik **scanning** mencari kata kunci/tahun/angka di teks), atau *simpulan sikap penulis*.\n' +
          '   - **Eliminasi Pengecoh Ekstrem**: Dalam soal literasi, opsi yang mengandung kata absolut tanpa dasar teks ("seluruh", "pasti gagal", "sama sekali tidak") hampir selalu salah.\n' +
          '   - **Checkpoint 2 Menit Akhir**: Pastikan seluruh nomor sisa terisi pilihan paling masuk akal sebelum timer terkunci.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bk3_1',
        type: 'pilihan_ganda',
        prompt:
          'Apabila dalam satu subtes UTBK tersisa waktu 40 detik dan masih ada 3 butir soal Penalaran Matematika yang belum sempat kalian hitung tuntas, tindakan paling strategis sesuai aturan penilaian SNBT adalah...',
        options: [
          'Membiarkan ketiga nomor kosong supaya tidak terkena pengurangan poin minus',
          'Mengisi ketiga nomor dengan opsi hasil eliminasi cepat paling masuk akal karena UTBK-SNBT tidak memberlakukan sistem nilai minus',
          'Meminta pengawas memindahkan sisa waktu dari subtes berikutnya',
          'Menghentikan pengisian jawaban dan langsung keluar dari ruangan ujian',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Karena UTBK-SNBT tidak memiliki sistem penalti jawaban salah (minus), membiarkan soal kosong sama dengan peluang 0%, sedangkan mengisi opsi eliminasi terbaik masih memberi peluang poin.',
      },
      {
        id: 'pq_bk3_2',
        type: 'refleksi',
        prompt:
          'Mengapa latihan soal TPS tidak cukup hanya dengan membaca kunci pembahasannya saja, melainkan harus selalu disertai evaluasi *mengapa jawaban salahmu sempat terlihat meyakinkan*?',
        answerKey:
          'Pembahasan: Pembuat soal UTBK merancang opsi pengecoh (*distractor*) berdasarkan pola kesalahan nalar atau bias baca yang umum dilakukan siswa. Dengan mencatat jebakan logika apa yang membuat kita terkecoh, otak belajar mengenali pola jebakan serupa pada ujian sesungguhnya.',
      },
      {
        id: 'pq_bk3_3',
        type: 'refleksi',
        prompt:
          'Dari 7 subtes UTBK-SNBT, subtes mana yang paling kalian rasa perlu dilatih rutin sejak kelas XI dan strategi mingguan ringan apa yang bisa kalian lakukan?',
        answerKey:
          'Pembahasan: Misalnya subtes Penalaran Matematika atau Literasi Bahasa Inggris—dilatih ringan dengan 1 paket bacaan atau 5 soal cerita kontekstual setiap akhir pekan selama 30 menit lalu dicatat pola kesalahannya.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan jalur prestasi di pertemuan kedua, hari ini di pertemuan ketiga kita membedah strategi UTBK-SNBT: memahami ketujuh subtes TPS dan Tes Literasi, cara kerja penilaian IRT tanpa penalti minus, serta teknik membaca cepat soal cerita.',
  }),

  defineRichChapter({
    id: 'ch_bk4',
    meetingNumber: 4,
    title: 'Manajemen Stres Akademik, Resiliensi & Keseimbangan Belajar Remaja',
    subTopic: 'Eustress vs Distress, Teknik Manajemen Waktu Eisenhower/Pomodoro, Pencegahan Burnout & Koping Sehat',
    type: 'modul_pdf',
    duration: '18 Menit',
    completed: false,
    learningObjectives: [
      'Membedakan stres positif pendorong kinerja (*Eustress*) dengan stres kronis merusak (*Distress*) dan mengenali tanda awal kelelahan emosional (*Academic Burnout*).',
      'Menerapkan sistem prioritas tugas menggunakan **Matriks Eisenhower** serta fokus belajar bebas gangguan dengan teknik **Pomodoro** untuk menggantikan kebiasaan menunda (*procrastination*).',
      'Mempraktikkan strategi koping sehat berbasis masalah (*problem-focused coping*), kontrol emosi (pernapasan 4-7-8 / *grounding*), dukungan sosial, serta kebersihan tidur (*sleep hygiene*).',
    ],
    introBridge:
      'Menutup rangkaian Bimbingan dan Konseling Kelas XI—setelah merancang peta minat RIASEC (Pertemuan 1), menata strategi rapor SNBP (Pertemuan 2), dan mempersiapkan diri menuju UTBK-SNBT (Pertemuan 3)—rencana terhebat sekalipun akan ambruk jika pengendalinya kelelahan mental dan emosional! Pertemuan ke-4 ini melengkapi kesiapan kalian lewat keterampilan manajemen stres, resiliensi psikologis, dan keseimbangan hidup (*study-life balance*) pelajar.',
    detailedSections: [
      {
        heading: '1. Eustress vs Distress & Mengatasi Penundaan (Prokrastinasi) Akademik',
        body:
          'Tidak semua stres bersifat buruk! Menurut hukum Yerkes-Dodson, tekanan dalam kadar terukur—disebut **Eustress**—membantu otak tetap waspada, terpacu mempersiapkan presentasi, dan fokus menyelesaikan tugas. Namun, apabila tuntutan menumpuk melebihi kapasitas pemulihan diri dalam jangka panjang, muncullah **Distress** hingga berujung pada **Academic Burnout** (kelelahan fisik-emosional kronis, sikap sinis malas menyentuh buku, serta hilangnya kepercayaan diri meskipun jam belajar panjang).\n' +
          'Salah satu pemicu utama stres dadakan pada pelajar ialah **Prokrastinasi** (menunda tugas penting hingga mepet tenggat). Prokrastinasi sering kali bukan karena "malas", melainkan rasa takut tugas tidak sempurna (*perfeksionisme*) atau bingung memulai langkah besar. Cara memecahnya adalah **Aturan 5 Menit** dikombinasikan dengan **Matriks Eisenhower** (membagi tugas ke dalam 4 kuadran: Kuadran I Mendesak & Penting; Kuadran II Tidak Mendesak tapi Penting—seperti mencicil latihan UTBK dan catatan materi jauh hari; Kuadran III Mendesak tapi Kurang Penting; Kuadran IV Tidak Mendesak & Tidak Penting—seperti *doomscrolling* media sosial berjam-jam).',
        formulaOrNote: 'Siklus Belajar Sehat = Matriks Eisenhower (Prioritaskan Kuadran II!) + Teknik Pomodoro (25 Mnt Fokus Penuh + 5 Mnt Istirahat Tanpa Layar) + Tidur 7–8 Jam',
      },
      {
        heading: '2. Strategi Koping Sehat: Problem-Focused vs Emotion-Focused Coping',
        body:
          'Ketika tekanan nilai ulangan atau konflik organisasi menumpuk, psikologi mengenal dua jenis penanganan adaptif yang saling melengkapi:\n' +
          '• **Problem-Focused Coping** (menangani akar masalahnya): memecah proyek KTI raksasa menjadi bagian kecil harian, berdiskusi menanyakan materi sulit ke guru atau teman tutor sebaya, serta membuat jadwal belajar realistis.\n' +
          '• **Emotion-Focused Coping** (menenangkan respons emosi yang bergejolak agar pikiran kembali jernih): latihan pernapasan diafragma (tarik napas 4 detik – tahan 7 detik – hembuskan perlahan 8 detik), olahraga aerobik santai melepas hormon endorfin, menulis jurnal refleksi syukur, serta membatasi paparan perbandingan sosial (*social comparison*) di media sosial.\n' +
          'Hindari koping maladaptif seperti begadang sistem kebut semalam (*SKS*) dengan minuman berkafein tinggi, melampiaskan emosi pada orang terdekat, atau melarikan diri ke gim tanpa batas waktu.',
        bulletPoints: [
          'Keseimbangan Tidur (*Sleep Hygiene*): Konsolidasi memori jangka panjang hasil belajar siang hari justru terjadi saat tidur malam nyenyak (fase *REM* dan *deep sleep*)—begadang semalaman sebelum ujian justru menurunkan daya ingat dan penalaran logika hingga 30–40%!',
        ],
      },
      {
        heading: '3. Membangun Resiliensi & Kapan Harus Mencari Bantuan Profesional/Guru BK',
        body:
          '**Resiliensi** bukanlah tidak pernah merasa sedih atau kecewa ketika nilai ujian jatuh, melainkan kemampuan bangkit, mengevaluasi strategi secara objektif tanpa merendahkan harga diri (*self-compassion*), dan mencoba pendekatan belajar baru. Jika rasa cemas, sulit tidur, atau kehilangan semangat berlangsung terus-menerus lebih dari dua minggu hingga mengganggu aktivitas harian, jangan memikulnya sendirian—segera temui guru BK, wali kelas, atau orang tua untuk berdialog mencari solusi.',
      },
    ],
    formulaSummary:
      'Eustress (Memacu) vs Distress (Melemahkan) | Prioritas = Matriks Eisenhower Kuadran II (Penting-Belum Mendesak) | Resiliensi = Evaluasi Strategi + Self-Compassion + Dukungan Sosial/Guru BK',
    importantNote:
      'Membandingkan diri secara tidak adil dengan "pencitraan kesempurnaan" siswa lain di media sosial adalah pencuri energi psikologis terbesar remaja! Jadikan capaian kemarin milikmu sendiri sebagai tolok ukur kemajuan harian, bukan meniru ritme orang lain yang kondisinya berbeda.',
    keyPoints: [
      'Menunda tugas (*procrastination*) umumnya bersumber dari kecemasan memulai langkah awal; memecah tugas menjadi target 25 menit Pomodoro membantu mengatasinya.',
      'Menempatkan aktivitas belajar terencana di Kuadran II Matriks Eisenhower mencegah penumpukan krisis mendadak di Kuadran I.',
      'Tidur cukup 7–8 jam merupakan bagian tak terpisahkan dari proses belajar karena memori dan regulasi emosi dipulihkan saat tidur.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengelompokkan Aktivitas Pelajar ke Dalam Matriks Eisenhower & Jadwal Pomodoro',
        known: 'Daftar aktivitas siswa pada Minggu sore: (A) Menonton video pendek media sosial tanpa tujuan 2 jam; (B) Mengerjakan laporan praktikum Kimia yang dikumpulkan Senin pagi besok; (C) Menyicil ringkasan materi PTS yang masih 2 minggu lagi; (D) Membalas obrolan grup obrolan ringan soal warna stiker.',
        asked: 'Petakan keempat aktivitas tersebut ke Kuadran I, II, III, atau IV Matriks Eisenhower dan tentukan urutan prioritas pelaksanaannya.',
        question:
          'Klasifikasikan keempat aktivitas Minggu sore di atas memakai Matriks Eisenhower dan susun rencana eksekusinya!',
        solution:
          '1. Klasifikasi Kuadran:\n' +
          '   - **Kuadran I (Mendesak & Penting)**: (B) Laporan praktikum Kimia dikumpulkan Senin pagi.\n' +
          '   - **Kuadran II (Tidak Mendesak tapi Penting)**: (C) Menyicil ringkasan materi PTS 2 minggu lagi.\n' +
          '   - **Kuadran III (Mendesak tapi Kurang Penting)**: (D) Membalas obrolan ringan soal stiker.\n' +
          '   - **Kuadran IV (Tidak Mendesak & Tidak Penting)**: (A) Scrolling video pendek 2 jam tanpa tujuan.\n' +
          '2. Urutan Eksekusi Sehat: Segera selesaikan (B) terlebih dahulu memakai 2 sesi Pomodoro (2 × 25 menit), beristirahat sejenak, lalu alokasikan 1 sesi Pomodoro untuk menyicil (C) agar tugas tidak berubah menjadi krisis di kemudian hari; pangkas (A) dan batasi (D) hanya pada waktu jeda hiburan.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menangani Krisis Nilai Turun & Gejala Burnout Melalui Koping Ganda',
        known: 'Nadia rutin belajar hingga pukul 01.30 dini hari setiap malam demi mempertahankan peringkat rapor SNBP. Namun pada dua ulangan harian berturut-turut nilainya justru anjlok ke 68, ia mudah menangis jika ditanya soal sekolah, sering sakit kepala, dan kehilangan minat membuka buku pelajaran.',
        asked: 'Identifikasi kondisi psikologis yang dialami Nadia beserta penyebab fisiologis turunnya nilai tersebut, lalu rancang intervensi terpadu (*Problem-Focused* + *Emotion-Focused* + Keterlibatan Guru BK).',
        question:
          'Analisislah kasus penurunan nilai dan kelelahan Nadia di atas serta susun rencana pemulihan yang realistis!',
        solution:
          '1. Identifikasi Kondisi: Nadia mengalami **Academic Burnout** dan kelelahan kognitif akibat kurang tidur kronis (*sleep deprivation*). Belajar sampai pukul 01.30 dini hari memangkas fase tidur lelap sehingga otak gagal mengonsolidasikan memori dan menurunkan ketelitian kerja saat ulangan.\n' +
          '2. Rencana Pemulihan Terpadu:\n' +
          '   - **Perbaikan Akar Masalah (*Problem-Focused*)**: Terapkan batas keras tidur pukul 22.00–22.30 WIB (tidur 7,5 jam) dan ganti maraton belajar malam panjang dengan metode aktif ringkas (*active recall* dan latihan soal 90 menit efektif sore/malam awal).\n' +
          '   - **Regulasi Emosi (*Emotion-Focused*)**: Ambil 1 hari akhir pekan bebas buku untuk aktivitas fisik santai bersama keluarga atau hobi tanpa rasa bersalah, serta berhenti menyalahkan diri secara berlebihan.\n' +
          '   - **Konsultasi Dukungan**: Ajak Nadia berbicara terbuka dengan guru BK untuk meninjau beban kegiatannya dan menyusun ritme belajar yang berkelanjutan.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bk4_1',
        type: 'pilihan_ganda',
        prompt:
          'Menurut Matriks Manajemen Waktu Eisenhower, kebiasaan pelajar yang efektif dalam mencegah munculnya stres dadakan (*sistem kebut semalam*) ialah mengalokasikan waktu rutin pada aktivitas di...',
        options: [
          'Kuadran I (Mendesak dan Penting terus-menerus setiap malam)',
          'Kuadran II (Penting tetapi Belum Mendesak, seperti menyicil belajar dan merencanakan proyek lebih awal)',
          'Kuadran III (Mendesak tetapi Kurang Penting)',
          'Kuadran IV (Tidak Mendesak dan Tidak Penting)',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Kuadran II). Mengelola materi di Kuadran II sebelum tenggat waktunya menjadi mendesak merupakan inti manajemen waktu proaktif yang menekan angka *distress*.',
      },
      {
        id: 'pq_bk4_2',
        type: 'refleksi',
        prompt:
          'Mengapa istirahat 5 menit di sela siklus Pomodoro jauh lebih memulihkan otak jika dipakai berdiri meregangkan badan atau minum air daripada langsung membuka media sosial di ponsel?',
        answerKey:
          'Pembahasan: Membuka media sosial tetap membanjiri korteks visual dan sistem perhatian otak dengan puluhan stimulus informasi baru yang memicu kelelahan kognitif serta berisiko menyeret jeda 5 menit molor menjadi 45 menit; sedangkan peregangan fisik memberi jeda pemulihan saraf perhatian secara nyata.',
      },
      {
        id: 'pq_bk4_3',
        type: 'refleksi',
        prompt:
          'Tuliskan satu tanda peringatan dini dari tubuh atau emosimu sendiri yang menandakan kamu mulai mendekati kelelahan belajar (*burnout*) dan cara koping sehat apa yang paling manjur untuk dirimu!',
        answerKey:
          'Pembahasan: Contoh tanda dini: sulit fokus membaca ulang satu kalimat berulang kali, cepat tersinggung, atau kualitas tidur memburuk. Langkah koping sehatnya antara lain memotong target malam itu, tidur cukup lebih awal, dan berolahraga ringan keesokan harinya.',
      },
    ],
    teacherVoiceScript:
      'Menutup rangkaian Bimbingan dan Konseling pada pertemuan keempat ini, mari menyeimbangkan ambisi prestasi dengan ketahanan mental: mengenali batas eustress dan distress, mengatur prioritas lewat Matriks Eisenhower, serta menjaga kualitas tidur agar belajar tetap sehat dan berkelanjutan.',
  }),
];

export const P5_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_p5_1',
    meetingNumber: 1,
    title: 'Pengantar Projek P5: Menakar Jejak Karbon & Audit Sampah Sekolah',
    subTopic: 'Tema Gaya Hidup Berkelanjutan, Metode Audit Pilah Sampah 3 Kategori & Kalkulasi Dasar Jejak Karbon',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menjelaskan keterkaitan antara pola konsumsi harian warga sekolah, timbulan sampah organik/anorganik, dan emisi gas rumah kaca (metana CH₄ dan CO₂) sebagai dasar proyek P5 bertema *Gaya Hidup Berkelanjutan*.',
      'Melaksanakan **Audit Sampah Sekolah** secara sistematis dengan menimbang dan mengelompokkan timbulan limbah ke dalam kategori Organik Basah, Anorganik Daur Ulang (PET/Kertas/Kaleng), dan Residu.',
      'Menghitung estimasi dasar **Jejak Karbon (*Carbon Footprint*)** harian siswa dari aktivitas transportasi, listrik kelas, dan konsumsi plastik sekali pakai.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Projek Penguatan Profil Pelajar Pancasila (P5) bertema *Gaya Hidup Berkelanjutan*, kita memasuki tahap **Temukan & Kontekstualisasi**. Alih-alih langsung membuat produk tanpa mengenal akar masalah sekolah sendiri, kita memulai dengan riset lapangan nyata—Audit Sampah dan Penakaran Jejak Karbon SMAN 25 Jakarta—yang hasilnya menentukan rancangan instalasi Biopori dan Pupuk Organik Cair pada Pertemuan ke-2, pemantauan eksperimen sains di Pertemuan ke-3, hingga Gelar Karya di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Dari Sampah Sekolah ke Pemanasan Global: Mengapa Audit Data Itu Wajib?',
        body:
          'Banyak program kebersihan sekolah berhenti pada slogan "buanglah sampah pada tempatnya" tanpa pernah memetakan apa isi tempat sampah tersebut dan ke mana akhirnya. Ketika sampah organik (sisa makanan kantin, daun gugur taman) dibuang tercampur ke TPA tanpa oksigen (pembusukan anaerob), mikroorganisme menghasilkan gas **Metana (CH₄)** yang daya tangkap panas atmosfernya **~28 kali lebih kuat daripada CO₂** dalam rentang 100 tahun!\n' +
          'Melalui tahap *Temukan* P5, setiap kelompok siswa melakukan **Audit Sampah 3 Hari** pada titik strategis (kantin, koridor kelas, taman sekolah) memakai sarung tangan kerja, timbangan gantung/duduk, dan terpal pemilahan untuk mencatat massa (kg) masing-masing fraksi limbah.',
        formulaOrNote: 'Audit Massa Sampah = Σ Massa Organik (Sisa Makan & Daun) + Σ Massa Anorganik Bernilai (Botol PET, Kardus, Kaleng) + Σ Massa Residu (Plastik Lapis Aluminium, Tisu Kotor)',
      },
      {
        heading: '2. Menakar Jejak Karbon (Carbon Footprint) Aktivitas Warga Sekolah',
        body:
          '**Jejak Karbon** adalah total emisi gas rumah kaca (dinyatakan dalam satuan **kg CO₂-ekuivalen / kg CO₂e**) yang dilepaskan langsung maupun tidak langsung akibat aktivitas harian manusia. Tiga penyumbang utama di lingkungan pelajar adalah:\n' +
          '1. **Transportasi Pulang-Pergi**: Sepeda motor atau mobil berbahan bakar bensin menyumbang emisi jauh lebih tinggi per penumpang daripada bus TransJakarta/KRL, sepeda kayuh, atau jalan kaki.\n' +
          '2. **Konsumsi Listrik Ruang Belajar**: Penggunaan AC ruangan dengan jendela terbuka dan lampu menyala saat siang terang memperbesar konsumsi kWh listrik jaringan (faktor emisi rata-rata listrik Jawa-Bali sekitar ~0,8 kg CO₂e/kWh).\n' +
          '3. **Limbah Kemasan Sekali Pakai**: Produksi hingga pembuangan satu botol air PET atau gelas plastik sekali pakai menyisakan jejak karbon rantai pasoknya.',
        bulletPoints: [
          'Prinsip Keselamatan Audit: Selalu gunakan sarung tangan karet tebal, masker, dan penjepit saat memilah kantong sampah kantin agar terlindung dari benda tajam maupun cairan basi.',
          'Catat data audit lengkap dengan waktu, lokasi titik sampel, foto bukti, dan persentase tiap jenis sampah.',
        ],
      },
      {
        heading: '3. Menghubungkan Temuan Audit ke Dimensi Profil Pelajar Pancasila',
        body:
          'Proses menimbang fakta masalah lingkungan sendiri secara jujur melatih tiga dimensi P5 sejak hari pertama: *Beriman & Bertakwa kepada Tuhan YME serta Berakhlak Mulia* (akhlak menjaga kelestarian alam ciptaan-Nya), *Bernalar Kritis* (mengambil keputusan berbasis angka timbangan nyata, bukan asumsi), dan *Bergotong Royong* dalam kerja tim audit lapangan.',
      },
    ],
    formulaSummary:
      '% Fraksi Sampah = (Massa Kategori / Total Massa Audit) × 100% | Estimasi Emisi Sederhana = Kuantitas Aktivitas (km, kWh, kg) × Faktor Emisi (kg CO₂e/satuan)',
    importantNote:
      'Audit sampah hanya bermakna jika sampah dipilah dan ditimbang DALAM KEADAAN TERPISAH berdasarkan sifatnya (Organik vs Anorganik Daur Ulang vs Residu)! Jangan mencampur sampah basah kantin ke dalam karung kertas/kardus bekas karena kontaminasi minyak membuat kertas tidak laku didaur ulang.',
    keyPoints: [
      'Sampah organik yang membusuk tercampur di TPA melepaskan gas metana (CH₄) pemicu efek rumah kaca jauh lebih kuat dibanding CO₂.',
      'Audit massa 3 kategori memberi baseline data kuantitatif agar kelompok tahu apakah fokus solusi lebih cocok ke pengomposan organik atau bank sampah anorganik.',
      'Mengubah kebiasaan kecil seperti memakai botol minum guna ulang (*tumbler*) dan mematikan AC ruang kosong langsung memangkas jejak karbon harian sekolah.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung Persentase Komposisi Hasil Audit Sampah Kantin Sekolah',
        known: 'Hasil penimbangan 1 hari sampah area kantin oleh Kelompok 1 P5: Sisa makanan & kulit buah = 18 kg; Daun kering taman sekitar = 6 kg; Botol plastik PET & gelas bening bersih = 9 kg; Kemasan plastik kotor/tisu residu = 7 kg.',
        asked: 'Hitung total timbulan sampah harian, persentase sampah Organik total, serta simpulkan prioritas aksi nyata yang paling mendesak untuk kantin tersebut.',
        question:
          'Olah data audit penimbangan sampah kantin di atas dan tentukan prioritas program aksi P5 yang paling relevan!',
        solution:
          '1. Total Massa Sampah = 18 + 6 + 9 + 7 = **40 kg/hari**.\n' +
          '2. Massa & Persentase Organik Total = (18 + 6) = 24 kg ➔ (24 / 40) × 100% = **60%**.\n' +
          '   - Anorganik Daur Ulang = (9 / 40) × 100% = **22,5%**.\n' +
          '   - Residu = (7 / 40) × 100% = **17,5%**.\n' +
          '3. Simpulan Prioritas Aksi: Karena **60% massa timbulan kantin didominasi limbah organik**, intervensi paling berdampak pada Pertemuan ke-2 adalah membangun sistem pemilahan organik di kantin untuk diolah menjadi **Pupuk Organik Cair (POC)** (limbah buah/sayur) dan kompos **Lubang Biopori** (daun kering taman).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Membandingkan Penghematan Jejak Karbon Transportasi & Listrik Kelas Selama 1 Semester',
        known: 'Sebanyak 20 siswa kelas XI yang rumahnya berjarak 5 km PP (pergi-pulang = 10 km/hari) beralih dari diantar mobil pribadi (faktor emisi ~0,18 kg CO₂e/km) ke bus sekolah/TransJakarta (faktor emisi ~0,04 kg CO₂e/km per penumpang) selama 100 hari efektif sekolah. Selain itu, piket kelas rutin mematikan 2 unit AC (total daya 2 kW) selama 2 jam kosong sore hari dengan faktor emisi listrik 0,8 kg CO₂e/kWh.',
        asked: 'Hitung total emisi CO₂e yang berhasil dihemat oleh 20 siswa tersebut dari sektor transportasi maupun penghematan AC kelas dalam 100 hari sekolah.',
        question:
          'Hitunglah penghematan total jejak karbon (dalam kg CO₂e) dari kolaborasi perubahan gaya hidup transportasi dan listrik kelas di atas!',
        solution:
          '1. Penghematan Sektor Transportasi (20 siswa × 10 km/hari × 100 hari = 20.000 km-penumpang):\n' +
          '   - Selisih faktor emisi per km = 0,18 − 0,04 = 0,14 kg CO₂e/km.\n' +
          '   - Penghematan Transportasi = 20.000 × 0,14 = **2.800 kg CO₂e**.\n' +
          '2. Penghematan Sektor Listrik AC (2 kW × 2 jam/hari × 100 hari = 400 kWh):\n' +
          '   - Penghematan Listrik = 400 kWh × 0,8 kg CO₂e/kWh = **320 kg CO₂e**.\n' +
          '3. Total Penghematan Gabungan: 2.800 + 320 = **3.120 kg CO₂e** (lebih dari 3,1 ton emisi karbon dicegah dalam satu semester oleh satu kelas saja!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p5_1_1',
        type: 'pilihan_ganda',
        prompt:
          'Alasan lingkungan paling utama mengapa sampah sisa makanan kantin dan daun taman TIDAK boleh dibuang tercampur ke tumpukan sampah plastik hingga membusuk di TPA tertutup adalah...',
        options: [
          'Sampah organik akan berubah menjadi logam berat berbahaya',
          'Pembusukan organik secara anaerob (tanpa oksigen) di TPA melepaskan gas metana (CH₄) yang memperparah efek rumah kaca',
          'Daun kering membuat botol plastik langsung meleleh di udara bebas',
          'Sampah organik memiliki nilai jual lebih mahal daripada kaleng aluminium',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pembusukan tanpa udara (anaerob) di tumpukan TPA memproduksi gas metana dengan potensi pemanasan global puluhan kali lebih tinggi dari CO₂, sedangkan jika diolah dengan udara (aerob) lewat kompos/biopori justru menyuburkan tanah.',
      },
      {
        id: 'pq_p5_1_2',
        type: 'refleksi',
        prompt:
          'Mengapa gelas kopi kertas berlapis plastik tipis bagian dalam (*paper cup*) dan kemasan bungkus keripik berlapis aluminium foil umumnya dimasukkan ke kategori **Residu**, bukan ke kategori daur ulang kertas atau plastik bersih?',
        answerKey:
          'Pembahasan: Karena keduanya merupakan material berlapis majemuk (*multi-layer*) yang menempel erat sehingga sangat sulit dan tidak ekonomis dipisahkan secara mekanis di fasilitas daur ulang standar sekolah.',
      },
      {
        id: 'pq_p5_1_3',
        type: 'refleksi',
        prompt:
          'Berdasarkan pengamatan keseharian kalian di lingkungan sekolah saat ini, titik manakah yang menghasilkan sampah paling tinggi dan jenis limbah apa yang mendominasinya?',
        answerKey:
          'Pembahasan: Umumnya area kantin dan lapangan seusai istirahat kedua menyumbang limbah tertinggi berupa gelas/kemasan plastik sekali pakai serta sisa makanan berkuah—yang keduanya dapat ditekan lewat gerakan bawa tumbler/kotak makan pribadi dan pemilahan kompos.',
      },
    ],
    teacherVoiceScript:
      'Selamat memulai Projek Penguatan Profil Pelajar Pancasila bertema Gaya Hidup Berkelanjutan. Pada pertemuan pertama ini kita mengawali langkah riset nyata di lingkungan SMAN 25 Jakarta: melaksanakan audit timbulan sampah tiga kategori dan menakar jejak karbon harian warga sekolah.',
  }),

  defineRichChapter({
    id: 'ch_p5_2',
    meetingNumber: 2,
    title: 'Perancangan Aksi Nyata: Instalasi Biopori & Pupuk Organik Cair (POC)',
    subTopic: 'Teknik Pembuatan Lubang Resapan Biopori (LRB) & Bioreaktor Fermentasi Anaerob EM4 POC',
    type: 'modul_pdf',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Merancang dan mempraktikkan pembuatan **Lubang Resapan Biopori (LRB)** berdiameter 10 cm dengan kedalaman 80–100 cm di titik rawan genangan sekolah beserta fungsi ekologis fauna tanah (*cacing/akar*).',
      'Menyusun protokol pembuatan **Pupuk Organik Cair (POC)** dari limbah buah-sayur kantin menggunakan bioaktivator bakteri fermentasi (**EM4**) dan sumber karbon gula merah/molase.',
      'Menjelaskan rasio seimbang **Karbon dan Nitrogen (C/N Ratio)** serta perbedaan mekanisme pengomposan padat aerobik (biopori) vs fermentasi cair tertutup (POC).',
    ],
    introBridge:
      'Melanjutkan langsung dari temuan Audit Sampah Pertemuan 1—yang menunjukkan tingginya porsi limbah organik sisa makanan kantin dan daun taman—Pertemuan ke-2 membawa kita masuk ke tahap **Aksi Nyata**. Hari ini kalian merancang solusi rekayasa ekologi ganda untuk sekolah: instalasi **Lubang Resapan Biopori (LRB)** untuk mengolah guguran daun sekaligus mencegah genangan air hujan, serta reaktor **Pupuk Organik Cair (POC)** yang kelak dipantau kematangannya secara ilmiah pada Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Rekayasa Lubang Resapan Biopori (LRB): Mengatasi Genangan & Mengompos Daun',
        body:
          'Lubang Resapan Biopori (dicetuskan oleh Dr. Kamir Raziudin Brata dari IPB) adalah lubang silindris vertikal ke dalam tanah dengan **diameter 10 cm dan kedalaman 80–100 cm** (jangan melebihi muka air tanah dangkal) yang diisi sampah organik daun kering atau sisa sayuran non-lemak. Fungsi lubang bukan sekadar lubang kosong penampung air, melainkan rumah bagi fauna tanah (cacing tanah, semut, rayap mikro, dan akar tanaman) yang menggali terowongan-terowongan kecil alami (*pori-pori biologis*) di dinding tanah sehingga laju peresapan air hujan melonjak drastis!\n' +
          'Langkah instalasi: pilih lokasi aliran air hujan (jarak aman ≥ 50 cm dari pondasi tembok bangunan), bor tanah memakai bor biopori sambil dibasahi sedikit air agar tanah liat mudah terangkat, pasang selongsong pipa PVC berlubang kecil di bibir atas sedalam 15–20 cm agar mulut lubang tidak longsor, isi penuh dengan sampah daun tanpa dipadatkan mati, lalu pasang tutup berlubang di permukaan agar aman dilalui pejalan kaki.',
        formulaOrNote: 'Spesifikasi LRB Standar: Diameter = 10 cm | Kedalaman = 80–100 cm | Jarak Antar-Lubang = 50–100 cm | Pengisian = Daun/Sisa Tanaman Berpori (Hindari Daging/Minyak)',
      },
      {
        heading: '2. Pembuatan Pupuk Organik Cair (POC) Menggunakan Bioaktivator EM4 & Molase',
        body:
          'Sisa buah dan sayuran basah dari kantin sangat kaya unsur hara (Nitrogen, Kalium, Fosfor). Agar cepat terurai tanpa menimbulkan bau busuk menyengat seperti pembusukan liar, kita mengolahnya dalam ember/galon bertutup rapat (fermentasi terkendali *anaerob fakultatif*) memakai **Bioaktivator EM4** (*Effective Microorganisms 4* berisi bakteri asam laktat *Lactobacillus*, bakteri fotosintetik, ragi *Saccharomyces*, dan *Actinomycetes*).\n' +
          'Aturan takaran komposisi kunci untuk volume reaktor 10 liter:\n' +
          '• **Cacahan Halus Limbah Sayur/Buah (~3–4 kg)**: semakin kecil ukuran potongannya, semakin luas permukaan kerja mikroba sehingga fermentasi tuntas dalam 14–21 hari.\n' +
          '• **Air Bersih Bebas Klorin (~6 liter)**: sebaiknya air sumur atau air PDAM yang sudah diendapkan 24 jam agar kaporit tidak membunuh bakteri baik EM4.\n' +
          '• **Starter EM4 (100 mL) + Sumber Karbon Molase / Larutan Gula Merah (100–150 gram)**: gula merah menjadi "sarapan energi" langsung agar mikroba berkembang biak pesat dan mendominasi bakteri pembusuk.',
        bulletPoints: [
          'Kunci Anti-Meledak & Anti-Bau Busuk: Karena fermentasi menghasilkan gas CO₂, pasang selang kecil di tutup wadah yang ujungnya dicelupkan ke botol berisi air (*water-lock* satu arah), atau buka tutup wadah sebentar setiap 2 hari sekali untuk membuang gas!',
          'Jaga keseimbangan **Rasio C/N**: Bahan hijau basah kaya Nitrogen (sisa sayur) dapat diseimbangkan dengan sedikit sekam/serbuk daun kering kaya Karbon agar bau amonia tidak tajam.',
        ],
      },
      {
        heading: '3. Peta Kerja Lapangan & Pembagian Peran Tim P5',
        body:
          'Pelaksanaan instalasi biopori dan pencampuran POC menuntut koordinasi tim (*Bergotong Royong*): tim bor & pemetaan titik genangan, tim pencacah limbah organik, tim penimbang rasio bahan dan larutan EM4-molase, serta tim pencatat logbook foto berkala untuk persiapan pemantauan sains di Pertemuan ke-3.',
      },
    ],
    formulaSummary:
      'LRB = Diameter 10 cm, Dalam 80–100 cm + Selongsong Pipa Berlubang + Daun Organik | Formula Dasar POC 10 L = 3–4 kg Limbah Buah/Sayur Cacah + 6 L Air Non-Klorin + 100 mL EM4 + 120 g Gula Merah + Ventilasi Gas Berkala',
    importantNote:
      'Jangan pernah langsung menuangkan air keran berkaporit tinggi atau memasukkan sisa tulang daging, minyak goreng bekas, serta kotoran karnivora ke dalam tong POC atau Lubang Biopori! Kaporit membunuh mikroba EM4, sedangkan lemak daging dan minyak menyumbat pori tanah serta memicu bau busuk menyengat.',
    keyPoints: [
      'Lubang Resapan Biopori mengandalkan aktivitas cacing tanah dan mikroorganisme membuka pori penyerapan air sekaligus menghasilkan kompos alami tiap 2–3 bulan.',
      'Mencacah limbah sayur/buah hingga kecil mempercepat proses penguraian POC dan mencegah timbulnya lapisan busuk tak merata.',
      'Gula merah/molase berfungsi sebagai nutrisi energi awal bagi bakteri menguntungkan dalam EM4 untuk menekan pertumbuhan bakteri pembusuk.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung Volume Kapasitas Silinder Lubang Biopori & Takaran Bahan POC 20 Liter',
        known: 'Sekolah ingin membuat 1 Lubang Resapan Biopori (LRB) standar berdiameter d = 10 cm (jari-jari r = 5 cm) dan kedalaman h = 100 cm. Selain itu, kelompok membuat 1 tong POC berkapasitas total 20 liter (2× lipat resep standar 10 liter di atas).',
        asked: '(a) Hitung volume ruang tabung 1 LRB dalam liter; (b) Tentukan takaran cacahan sayur/buah, air endapan, EM4, dan gula merah untuk tong POC 20 liter.',
        question:
          'Hitung volume 1 lubang biopori standar dalam liter serta tentukan kebutuhan bahan untuk membuat 20 liter Pupuk Organik Cair!',
        solution:
          '1. Volume Silinder LRB (π ≈ 3,14):\n' +
          '   V = π · r² · h = 3,14 × (5 cm)² × 100 cm = 3,14 × 25 × 100 = 7.850 cm³.\n' +
          '   Karena 1 liter = 1.000 cm³, maka volume 1 LRB = **7,85 liter** ruang pengomposan daun.\n' +
          '2. Takaran Resep POC Skala 20 Liter (2 × skala 10 liter):\n' +
          '   - Limbah buah & sayur cacah halus: **6–8 kg**.\n' +
          '   - Air bersih endapan bebas kaporit: **12 liter**.\n' +
          '   - Bioaktivator EM4: **200 mL**.\n' +
          '   - Gula merah cair / molase: **200–300 gram**.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Mengatasi Kegagalan Fermentasi POC (Bau Busuk Menyengat & Muncul Belatung)',
        known: 'Pada hari ke-5 pemantauan, tong POC Kelompok B berbau busuk tajam seperti bangkai/amonia dan ditemukan banyak belatung di permukaan cairan, sedangkan tutup embernya diketahui retak longgar sehingga lalat keluar masuk serta mereka lupa mencampur gula merah di hari pertama.',
        asked: 'Analisis penyebab biologis-kimia dari dua gejala kegagalan tersebut dan berikan langkah penyelamatan (*troubleshooting*) agar bakteri fermentasi baik kembali dominan.',
        question:
          'Mengapa tong POC Kelompok B bisa berbau busuk menyengat dan dipenuhi belatung? Bagaimana langkah koreksi ilmiahnya?',
        solution:
          '1. Analisis Penyebab:\n' +
          '   - **Absennya Gula Merah (Kekurangan Sumber Karbon)**: Tanpa gula sebagai energi cepat, bakteri asam laktat EM4 tidak berkembang pesat sehingga kalah bersaing oleh bakteri pembusuk protein anaerob yang melepaskan gas amonia (NH₃) dan hidrogen sulfida (H₂S) berbau busuk.\n' +
          '   - **Tutup Retak/Terbuka**: Lalat masuk bertelur langsung di atas limbah basah sehingga muncul larva/belatung.\n' +
          '2. Langkah Perbaikan (*Troubleshooting*):\n' +
          '   - Saring/buang larva lalat di lapisan atas serta tambahkan **150 g larutan gula merah + 50 mL tambahan EM4** untuk memberi asupan karbon agar pH kembali turun menjadi asam sehat dan membunuh patogen pembusuk.\n' +
          '   - Pindahkan ke wadah bertutup rapat kedap lalat dilengkapi selang *water-lock* satu arah, lalu aduk merata dan pantau ulang aroma serta pH pada hari ke-10.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p5_2_1',
        type: 'pilihan_ganda',
        prompt:
          'Fungsi utama penambahan molase atau larutan gula merah ke dalam campuran Pupuk Organik Cair (POC) yang diberi bioaktivator EM4 ialah...',
        options: [
          'Memberi rasa manis agar daun tanaman lebih disukai ulat',
          'Menjadi sumber energi karbon cepat bagi perkembangbiakan mikroorganisme menguntungkan EM4',
          'Membunuh seluruh bakteri termasuk bakteri baik agar limbah tetap awet',
          'Mengubah warna air menjadi cokelat agar terlihat seperti pupuk kimia pabrikan',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Mikroorganisme menguntungkan dalam EM4 membutuhkan sumber karbon gula untuk tumbuh pesat mendominasi reaktor dan mempercepat penguraian bahan organik tanpa pembusukan busuk.',
      },
      {
        id: 'pq_p5_2_2',
        type: 'refleksi',
        prompt:
          'Mengapa memasang pipa selongsong PVC kecil di bagian bibir atas Lubang Resapan Biopori tetap penting meskipun sampah daun akan dimasukkan terus-menerus?',
        answerKey:
          'Pembahasan: Bagian atas permukaan tanah paling rentan terinjak atau tergerus aliran air hujan yang membawa lumpur. Pipa penguat setinggi 15–20 cm di bibir lubang menjaga dinding atas lubang tidak longsor menyumbat terowongan resapan di bawahnya.',
      },
      {
        id: 'pq_p5_2_3',
        type: 'refleksi',
        prompt:
          'Apa alasan ilmiah di balik anjuran mengendapkan air keran PDAM selama minimal 24 jam sebelum dipakai mengencerkan EM4 pada pembuatan POC?',
        answerKey:
          'Pembahasan: Air keran PDAM mengandung desinfektan klorin/kaporit untuk membunuh kuman di pipa; jika langsung dicampur, klorin tersebut ikut mematikan bakteri hidup EM4 sehingga fermentasi gagal. Mengendapkan air dalam wadah terbuka membuat gas klorin menguap aman.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan data audit sampah pertemuan pertama, hari ini di pertemuan kedua P5 kita merancang aksi nyata ekologi sekolah: mengebor serta mengisi Lubang Resapan Biopori dan meracik bioreaktor Pupuk Organik Cair memakai EM4 dan molase dengan takaran tepat.',
  }),

  defineRichChapter({
    id: 'ch_p5_3',
    meetingNumber: 3,
    title: 'Monitoring Sains & Pengemasan Produk Inovasi Eco-School',
    subTopic: 'Pengukuran pH-Aroma Kematangan POC, Uji Laju Infiltrasi Biopori & Desain Kemasan-Infografis Ilmiah',
    type: 'video',
    duration: '18 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Memantau indikator fisik dan kimia kematangan Pupuk Organik Cair (aroma asam segar khas tape, warna cokelat tua/kehitaman, suhu kembali stabil, pH ideal 4,5–6,5) sebelum penyaringan dan pengenceran.',
      'Mengukur efektivitas **Laju Infiltrasi Air (cm/menit)** pada Lubang Resapan Biopori dibandingkan kontrol tanah padat tanpa biopori.',
      'Mengolah data hasil pemantauan sains menjadi label pengemasan produk yang informatif (dosis pengenceran aman 1:10 hingga 1:20) dan poster infografis persiapan Gelar Karya.',
    ],
    introBridge:
      'Melanjutkan instalasi Biopori dan racikan reaktor POC dari Pertemuan 2, pekerjaan proyek sains belum selesai sebelum kita memverifikasi apakah inovasi tersebut benar-benar bekerja berdasarkan data! Pada Pertemuan ke-3 ini kita mengintegrasikan metode ilmu MIPA (Kimia pengukuran pH, Fisika laju resapan air, Biologi uji tanam kontrol vs perlakuan) untuk memantau kematangan produk sekaligus mengemasnya secara menarik menuju Gelar Karya pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Uji Kematangan Sains Pupuk Organik Cair (POC) & Aturan Pengenceran',
        body:
          'Memasuki hari ke-14 hingga ke-21, siswa menguji apakah cairan POC sudah aman dipanen dan diaplikasikan ke tanaman (jangan aplikasikan POC yang belum matang karena masih panas dan melepaskan asam organik mentah yang membakar akar!). Empat parameter verifikasi kematangan:\n' +
          '1. **Aroma & Warna**: Berubah dari bau sampah segar menjadi aroma **asam-manis segar khas fermentasi tape/buah**, berwarna cokelat tua keruh tanpa lapisan busa busuk.\n' +
          '2. **Suhu & Gas**: Suhu cairan turun mendekati suhu ruang dan gelembung gas CO₂ mereda.\n' +
          '3. **Pengukuran pH (Kertas Lakmus/pH Meter)**: Selama fermentasi asam laktat aktif, pH turun ke rentang **4,0–5,5** (asam aman bukti mikroba bekerja), dan setelah disaring matang siap pakai stabil di kisaran **5,0–6,5**.\n' +
          '4. **Pengenceran Wajib Sebelum Pemupukan**: POC murni hasil saringan terlalu pekat! Untuk penyiraman ke akar tanaman cabai, sawi, atau tanaman hias sekolah, encerkan dengan perbandingan **1:10 hingga 1:20** (misal 100 mL POC dicampur 1–2 liter air bersih).',
        formulaOrNote: 'Uji Dosis Aman POC = 1 bagian POC Murni : 10–20 bagian Air Bersih (100 mL POC + 1.000–2.000 mL Air) | POC Matang = Aroma Tape Segar + Suhu Ruang + pH ~5,0–6,5',
      },
      {
        heading: '2. Pengukuran Laju Infiltrasi Lubang Biopori vs Tanah Kontrol',
        body:
          'Untuk membuktikan efektivitas biopori secara kuantitatif pada infografis pameran, lakukan **Uji Laju Infiltrasi Sederhana**: tuangkan air dalam volume tetap (misal **5 liter**) sekaligus ke dalam Lubang Resapan Biopori sambil menyalakan stopwatch hingga seluruh permukaan air habis meresap, lalu bandingkan dengan waktu habis meresapnya volume air yang sama di dalam pipa cincin infiltrasi berdiameter 10 cm yang ditancapkan dangkal di tanah padat biasa (kontrol).\n' +
          'Catat **Laju Resapan (L/menit = Volume Air / Waktu Resap)** dalam 3 kali ulangan untuk memperoleh rata-rata data yang sahih.',
        bulletPoints: [
          'Eksperimen Pendamping Biologi: Uji dampak penyiraman POC encer 1:15 pada 5 pot tanaman sawi/kacang hijau selama 14 hari dibanding 5 pot kontrol air biasa—ukur tinggi batang (cm) dan jumlah daun tiap 3 hari!',
        ],
      },
      {
        heading: '3. Pengemasan Produk Eco-School & Label Informatif Siap Pamer',
        body:
          'Setelah disaring bersih melalui kain kasa dua lapis agar tidak menyumbat semprotan, kemas POC matang dalam botol daur ulang bersih berukuran 500 mL dengan tutup bersegel aman (sisakan ruang udara 10% di leher botol sebagai ruang ekspansi gas sisa). Tempelkan label kemasan berkualitas desain Pertemuan 1 Seni Rupa yang mencantumkan: Nama Produk, Komposisi Bahan Limbah Organik, Tanggal Panen, **Aturan Wajib Pengenceran 1:15**, serta QR/kode kelompok.',
      },
    ],
    formulaSummary:
      'Laju Infiltrasi (L/mnt) = Volume Uji (L) / Waktu Habis Resap (mnt) | Uji Pertumbuhan = ΔTinggi Perlakuan vs Kontrol | Kemasan POC = Saring 2 Lapis + Ruang Udara 10% + Label Dosis Pengenceran',
    importantNote:
      'Saat mengemas POC matang ke dalam botol plastik tertutup untuk pameran, sisakan ruang kosong ~10% di atas cairan dan ingatkan pembeli/pengunjung untuk sesekali melonggarkan tutup botol! Meski sudah disaring, aktivitas mikroba hidup dalam POC masih dapat menghasilkan sedikit gas tekanan apabila terkena panas ruangan.',
    keyPoints: [
      'POC matang memiliki ciri aroma asam segar mirip tape tanpa bau busuk menyengat, suhu stabil, dan pH berkisar 5,0–6,5.',
      'Pengenceran 1:10 sampai 1:20 sebelum penyiraman mencegah akar tanaman terbakar akibat kepekatan unsur hara dan asam organik.',
      'Data komparatif laju infiltrasi biopori dan pertumbuhan tanaman kontrol vs perlakuan menjadi bukti ilmiah utama pada stan pameran P5.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung Laju Infiltrasi Biopori & Takaran Pengenceran POC untuk Tanaman Taman',
        known: 'Pada uji lapangan, 5 liter air yang dituang ke Lubang Resapan Biopori Kelompok 4 habis meresap dalam waktu 2 menit 30 detik (2,5 menit), sedangkan 5 liter air pada silinder kontrol tanah padat butuh waktu 20 menit. Selain itu, sekolah ingin menyiram tanaman taman dengan 15 liter larutan pupuk encer rasio 1:14 (1 bagian POC : 14 bagian air).',
        asked: '(a) Hitung laju infiltrasi (L/menit) biopori vs kontrol dan berapa kali lipat peningkatannya; (b) Hitung volume POC murni dan air yang dibutuhkan untuk membuat 15 liter larutan siram 1:14.',
        question:
          'Hitunglah rasio peningkatan laju resapan air pada biopori dibanding tanah kontrol serta volume POC murni yang diperlukan untuk campuran siram 15 liter!',
        solution:
          '1. Perbandingan Laju Infiltrasi:\n' +
          '   - Laju Biopori = 5 L / 2,5 menit = **2,0 liter/menit**.\n' +
          '   - Laju Tanah Kontrol = 5 L / 20 menit = **0,25 liter/menit**.\n' +
          '   - Peningkatan = 2,0 / 0,25 = **8 kali lebih cepat** meresapkan air hujan dibanding tanah padat biasa!\n' +
          '2. Takaran Campuran Pupuk (Total perbandingan = 1 + 14 = 15 bagian):\n' +
          '   - Volume POC Murni = (1 / 15) × 15 liter = **1 liter POC murni**.\n' +
          '   - Volume Air Pengencer = (14 / 15) × 15 liter = **14 liter air bersih**.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menginterpretasi Data Uji Tanam Anomali Akibat Kesalahan Pengenceran POC',
        known: 'Saat menyusun poster infografis ilmiah, Kelompok 2 menemukan data mengejutkan: 5 pot sawi kelompok kontrol (air biasa) tumbuh segar rata-rata 14 cm pada hari ke-14, sedangkan 5 pot perlakuan POC milik mereka justru layu dan daunnya menguning kering di tepian. Ketika dicek ulang buku catatan logbook, mereka menyiram tanaman setiap hari dengan POC murni tanpa pengenceran (100% pekat) saat pH cairan terukur 4,1.',
        asked: 'Jelaskan mekanisme biologis-kimia (osmosis & pH tanah) mengapa perlakuan tersebut membuat tanaman layu, dan bagaimana kelompok tetap menyajikan temuan ini secara jujur sebagai bagian pelajaran ilmiah.',
        question:
          'Analisislah penyebab layunya tanaman perlakuan Kelompok 2 secara ilmiah dan bagaimana cara melaporkan temuan kegagalan ini secara jujur pada infografis P5?',
        solution:
          '1. Analisis Mekanisme Biologis-Kimia:\n' +
          '   - **Plasmolisis (Stres Osmotik)**: Larutan POC 100% murni memiliki konsentrasi zat terlarut jauh lebih pekat (*hipertonik*) daripada cairan di dalam sel akar sawi, sehingga air justru tertarik KELUAR dari sel akar ke tanah dan tanaman layu kekeringan!\n' +
          '   - **pH Terlalu Asam (4,1)**: Penyiraman setiap hari pada pH 4,1 mengasamkan media tanam drastis sehingga membakar ujung rambut akar dan menghambat penyerapan unsur hara.\n' +
          '2. Pelaporan Jujur & Rekomendasi Perbaikan: Dalam sains dan P5 (*Bernalar Kritis*), data gagal TIDAK BOLEH dipalsukan! Kelompok memaparkan grafik perbandingan jujur bersama kesimpulan korektif—lalu segera melakukan uji ulang 7 hari terakhir menggunakan takaran benar (encer **1:15** setiap **5 hari sekali** setelah pH POC distabilkan) untuk membuktikan efektivitas dosis tepat.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p5_3_1',
        type: 'pilihan_ganda',
        prompt:
          'Manakah kombinasi ciri fisik dan kimia yang menandakan Pupuk Organik Cair (POC) telah matang sempurna dan siap dipanen setelah 2–3 minggu fermentasi?',
        options: [
          'Berbau busuk menyengat seperti bangkai dengan banyak belatung putih di permukaan',
          'Cairan masih sangat panas, berbuih keras putih pekat, dan berwarna merah menyala',
          'Beraroma asam-manis segar seperti fermentasi tape, warna cokelat tua stabil, dan suhu kembali ke suhu ruang',
          'Semua bahan sayuran masih keras utuh persis seperti hari pertama dicacah',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Fermentasi anaerob fakultatif yang berhasil oleh EM4 menghasilkan bau asam segar khas tape/fermentasi alami tanpa pembusukan bau bangkai.',
      },
      {
        id: 'pq_p5_3_2',
        type: 'refleksi',
        prompt:
          'Mengapa penyaringan cairan POC dengan kain kasa halus dua lapis penting dilakukan sebelum memasukkan produk ke botol kemasan?',
        answerKey:
          'Pembahasan: Sisa ampas padat sayur masih dapat memicu fermentasi lanjutan tak terkendali di dalam botol tertutup serta berisiko menyumbat nosel semprotan (*sprayer*) ketika pupuk dipakai pengguna. Ampas saringan tersebut dapat langsung dimasukkan ke Lubang Resapan Biopori sebagai bahan kompos padat!',
      },
      {
        id: 'pq_p5_3_3',
        type: 'refleksi',
        prompt:
          'Mengapa data perbandingan kontrol (tanpa biopori atau penyiraman air biasa) wajib disertakan pada poster infografis P5?',
        answerKey:
          'Pembahasan: Tanpa kelompok kontrol pembanding, kita tidak dapat membuktikan secara ilmiah apakah pertambahan laju resapan air atau pertumbuhan tanaman memang disebabkan oleh inovasi Biopori/POC kita atau sekadar kebetulan kondisi tanah dan cuaca semata.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga P5 ini kita memanen hasil kerja keras pertemuan sebelumnya dengan kacamata peneliti muda: menguji kematangan POC lewat pH dan aroma, mengukur laju infiltrasi air di lubang biopori versus tanah kontrol, serta mengemas produk secara informatif menuju Gelar Karya.',
  }),

  defineRichChapter({
    id: 'ch_p4_4',
    meetingNumber: 4,
    title: 'Gelar Karya, Pameran Inovasi & Refleksi 6 Dimensi Profil Pelajar Pancasila',
    subTopic: 'Presentasi Publik Stan Pameran, Evaluasi Dampak Komunitas & Jurnal Refleksi Diri',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Menyajikan stan **Gelar Karya P5** secara komunikatif dan persuasif—memamerkan prototipe miniatur biopori, sampel botol POC berlabel, grafik data audit-eksperimen, serta dokumentasi proses kerja tim.',
      'Menjawab pertanyaan pengunjung (guru, orang tua, siswa kelas lain) dengan argumentasi berbasis data ilmiah dan pengalaman lapangan yang jujur.',
      'Merefleksikan capaian perkembangan karakter diri berdasarkan enam dimensi **Profil Pelajar Pancasila** serta merumuskan rencana tindak lanjut kebiasaan hijau berkelanjutan di rumah dan sekolah.',
    ],
    introBridge:
      'Memasuki fase puncak **Bagikan & Refleksi** dari keseluruhan proyek P5 Pertemuan 1–3, hari ini data audit sampah, instalasi biopori, pengemasan POC, serta hasil pemantauan sains kalian tampil di panggung **Gelar Karya Sekolah**. Di Pertemuan ke-4 ini kita memastikan pameran tidak berhenti sebagai pajangan seremonial sehari, melainkan melahirkan dampak kebiasaan hijau dan kedewasaan karakter 6 dimensi Profil Pelajar Pancasila.',
    detailedSections: [
      {
        heading: '1. Anatomi Stan Gelar Karya P5 yang Informatif & Interaktif',
        body:
          'Agar stan pameran kelompok tidak membosankan atau sekadar berisi teks panjang di dinding, susun tata display stan mengikuti empat zona mikro terpadu:\n' +
          '1. **Zona Masalah (Data Audit P1)**: Poster ringkas menampilkan grafik donat komposisi sampah sekolah sebelum aksi dan perhitungan jejak karbon harian.\n' +
          '2. **Zona Prototipe Nyata (Aksi P2)**: Miniatur penampang botol transparan Lubang Resapan Biopori (memperlihatkan lapisan tanah, pipa berlubang, dan daun kompos) serta sampel POC matang siap cium aroma segarnya (sediakan gelas sampel kecil tersegel).\n' +
          '3. **Zona Pembuktian Sains (Data P3)**: Grafik batang perbandingan laju infiltrasi (L/menit) serta dua pot tanaman pembanding hidup (Kontrol vs Perlakuan POC encer 1:15) sehingga tamu melihat bukti nyata!\n' +
          '4. **Zona Ajak Pengunjung (*Call to Action*)**: Kartu janji ramah lingkungan, papan stiker komitmen membawa *tumbler*, atau panduan cetak 1 halaman cara membuat POC sederhana di dapur rumah.',
        formulaOrNote: 'Alur Pitching Stan 3 Menit: [30 dtk Masalah Audit Sekolah] ➔ [60 dtk Demo Produk Biopori/POC] ➔ [60 dtk Bukti Data Sains] ➔ [30 dtk Ajakan Aksi di Rumah]',
      },
      {
        heading: '2. Etika Komunikasi Presentasi Publik & Menangani Pertanyaan Pengunjung',
        body:
          'Pengunjung Gelar Karya memiliki latar belakang beragam—mulai dari orang tua, adik kelas, hingga juri guru. Latih teknik *storytelling* 3 menit tanpa membaca papan poster secara kaku: sapa tamu dengan ramah, tunjukkan objek fisik paling menarik di meja (misal membandingkan langsung tinggi dua pot sawi atau memperlihatkan foto before-after genangan sekolah), gunakan bahasa lugas bebas istilah teknis berbelit, dan bagikan giliran bicara merata antaranggota tim agar semua memahami keseluruhan proses proyek.',
        bulletPoints: [
          'Siapkan lembar logbook proses asli di sudut meja sebagai bukti autentik bahwa kelompok benar-benar mengamati dan mencatat perkembangan sejak minggu pertama.',
        ],
      },
      {
        heading: '3. Jurnal Refleksi 6 Dimensi Profil Pelajar Pancasila & Rencana Tindak Lanjut',
        body:
          'Tujuan sejati P5 bukanlah mencetak produk sempurna tanpa cacat, melainkan menumbuhkan **6 Dimensi Profil Pelajar Pancasila** di dalam diri tiap siswa:\n' +
          '• **Beriman, Bertakwa kepada Tuhan YME & Berakhlak Mulia** (menjaga akhlak terhadap alam).\n' +
          '• **Berkebinekaan Global** (menghargai perbedaan pendapat anggota kelompok lintas latar belakang).\n' +
          '• **Bergotong Royong** (kolaborasi adil, saling membantu saat tugas berat di lapangan).\n' +
          '• **Mandiri** (inisiatif mengatur jadwal pengamatan tanpa terus disuruh).\n' +
          '• **Bernalar Kritis** (menganalisis sebab kegagalan/keberhasilan memakai data nyata).\n' +
          '• **Kreatif** (merancang solusi kemasan dan penyampaian infografis menarik).\n' +
          'Tutup jurnal dengan komitmen tindak lanjut nyata agar biopori sekolah terus dirawat secara bergilir oleh ekstrakurikuler pencinta alam maupun OSIS.',
      },
    ],
    formulaSummary:
      'Stan Ideal = Masalah (Audit) + Solusi Fisik (Biopori/POC) + Bukti Data (Grafik & Pot Hidup) + Aksi Pengunjung | 6 Dimensi P5: Akhlak Alam, Kebinekaan, Gotong Royong, Mandiri, Bernalar Kritis, Kreatif',
    importantNote:
      'Refleksi akhir yang bernilai BUKAN menulis kalimat pujian seragam ("Kelompok kami sangat kompak dan semua berjalan sempurna tanpa hambatan"), melainkan keberanian jujur mengidentifikasi kendala nyata yang terjadi (misal pembagian tugas awalnya timpang atau percobaan awal gagal) beserta pelajaran apa yang mengubah sikap kalian setelahnya!',
    keyPoints: [
      'Stan pameran yang kuat memadukan bukti objek fisik, tanaman pembanding hidup, serta infografis data sebelum-sesudah secara ringkas dan terstruktur.',
      'Setiap anggota tim wajib menguasai alur penjelasan 3 menit dari tahap audit hingga evaluasi data agar presentasi terasa hidup dan merata.',
      'Jurnal refleksi pribadi mengukur pertumbuhan karakter enam dimensi Profil Pelajar Pancasila serta menjaga keberlanjutan proyek pasca-pameran.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menyusun Naskah Pitching Stan 3 Menit untuk Tamu Orang Tua/Guru',
        known: 'Kelompok 3 memamerkan produk POC dari sisa buah kantin dan data uji resapan 5 LRB di taman utara sekolah yang mempercepat resapan air dari 20 menit menjadi 2,5 menit.',
        asked: 'Buatlah rancangan alur *pitching* lisan berdurasi ~3 menit untuk menyambut tamu yang berhenti di depan stan.',
        question:
          'Susunlah kerangka presentasi lisan 3 menit yang ramah, runtut, dan memikat untuk stan Gelar Karya Kelompok 3!',
        solution:
          '1. Pembuka & Masalah (30 detik): "Selamat pagi Bapak/Ibu! Tahukah Bapak/Ibu bahwa sebelum proyek ini, hampir 60% sampah kantin sekolah kita berupa limbah organik basah dan taman utara sering tergenang seusai hujan?"\n' +
          '2. Solusi Produk (60 detik): "Kami mengolah sisa buah kantin menjadi Pupuk Organik Cair dengan EM4, sekaligus memasang 5 Lubang Resapan Biopori untuk mengomposkan daun gugur taman—bisa dilihat aromanya di botol sampel ini sudah segar seperti tape tanpa bau busuk."\n' +
          '3. Bukti Data Sains (60 detik): "Hasil uji lapangan kami menunjukkan air 5 liter di lubang biopori meresap dalam 2,5 menit—delapan kali lebih cepat dibanding tanah biasa—dan dua pot sawi di depan ini membuktikan penyiraman POC encer 1:15 menghasilkan pertumbuhan daun lebih rimbun."\n' +
          '4. Penutup & Ajak Aksi (30 detik): "Jika Bapak/Ibu ingin mencoba di pot rumah, silakan bawa kartu panduan takaran pengenceran ini dan jangan lupa tempelkan stiker komitmen membawa tumbler di papan kami!"',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menulis Jurnal Refleksi Kritis 6 Dimensi P5 & Rencana Keberlanjutan Komunitas',
        known: 'Selama proyek P5 berlangsung, pada awalnya dua anggota tim pasif tidak hadir saat pengeboran tanah karena merasa pekerjaan fisik itu melelahkan, serta kelompok sempat mengalami kegagalan fermentasi akibat lupa melubangi ventilasi gas. Namun di minggu kedua mereka berhasil membagi ulang peran berdasarkan kekuatan anggota (yang kuat fisik menggali, yang teliti mencatat pH dan mendesain infografis) hingga pameran berjalan sukses.',
        asked: 'Tuliskan contoh refleksi kritis mencakup tiga dimensi Profil Pelajar Pancasila sekaligus rancang mekanisme agar 5 lubang biopori sekolah tetap terawat setelah nilai rapor semester keluar.',
        question:
          'Susunlah refleksi diri mendalam atas dinamika tantangan kelompok di atas serta ajukan rencana keberlanjutan nyata bagi biopori sekolah!',
        solution:
          '1. Refleksi Karakter Kritis:\n' +
          '   - **Bergotong Royong**: Awalnya kami keliru memaksa semua tugas dikerjakan dengan porsi fisik sama tanpa berdialog soal kendala masing-masing. Saat kami membagi peran secara adil sesuai kekuatan anggota, rasa memiliki tim tumbuh dan proyek selesai tepat waktu.\n' +
          '   - **Bernalar Kritis & Mandiri**: Insiden tutup tong hampir meledak akibat gas CO₂ mengajarkan kami pentingnya memahami reaksi fermentasi sebelum praktik serta disiplin mengecek alat tanpa menunggu diingatkan guru.\n' +
          '2. Rencana Keberlanjutan (*Post-Exhibition Sustainability*): Agar biopori tidak terbengkalai menjadi lubang kosong seusai pameran, kelompok mengusulkan jadwal piket pengisian daun bergilir setiap Jumat bersih bersama Seksi Lingkungan Hidup OSIS serta memanen kompos padatnya setiap 3 bulan untuk menyuburkan taman sekolah.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p4_4_1',
        type: 'pilihan_ganda',
        prompt:
          'Strategi penyajian stan Gelar Karya P5 yang paling efektif agar pengunjung langsung percaya pada dampak inovasi kelompok adalah...',
        options: [
          'Menempelkan laporan makalah setebal 40 halaman dengan ukuran huruf kecil di seluruh papan stan',
          'Menampilkan langsung bukti fisik komparatif (dua pot tanaman kontrol vs perlakuan POC dan data ringkas grafik laju resapan) beserta demo singkat',
          'Memutar musik latar sekeras mungkin agar pengunjung tertarik mendekat tanpa perlu diskusi',
          'Membagikan suvenir acak tanpa menjelaskan latar belakang proyek lingkungan sama sekali',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Bukti nyata komparatif yang dapat dilihat, dibandingkan, dan dipahami melalui grafik ringkas membuat pengunjung langsung menangkap nilai ilmiah proyek dalam hitungan menit.',
      },
      {
        id: 'pq_p4_4_2',
        type: 'refleksi',
        prompt:
          'Mengapa dimensi **Bernalar Kritis** dan **Kreatif** sangat erat kaitannya saat kelompok kalian menghadapi kendala teknis di lapangan selama projek P5?',
        answerKey:
          'Pembahasan: Bernalar Kritis membantu kelompok mendiagnosis akar penyebab masalah secara objektif menggunakan data logbook (misalnya mengapa tanah keras atau POC berbau), lalu Kreatif melahirkan cara adaptasi baru yang efektif (seperti membasahi tanah saat mengebor atau merancang selang water-lock dari bahan bekas).',
      },
      {
        id: 'pq_p4_4_3',
        type: 'refleksi',
        prompt:
          'Satu kebiasaan berkelanjutan konkret apa yang akan tetap kalian praktikkan di rumah dan sekolah setelah Gelar Karya P5 semester ini selesai?',
        answerKey:
          'Pembahasan: Misalnya konsisten membawa botol minum guna ulang (*tumbler*) dan kotak makan sendiri untuk mengurangi sampah plastik kantin, serta memilah sisa buah di rumah untuk dikomposkan bersama keluarga.',
      },
    ],
    teacherVoiceScript:
      'Selamat tiba pada pertemuan keempat sekaligus panggung puncak Gelar Karya P5! Sajikan data riset audit sampah, demonstrasi biopori dan POC, serta refleksi jujur enam dimensi Profil Pelajar Pancasila kalian sebagai pelopor gaya hidup berkelanjutan.',
  }),
];
