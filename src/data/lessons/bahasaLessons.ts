import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const BAHASA_INDO_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_b1',
    meetingNumber: 1,
    title: 'Teks Argumentasi Ilmiah: Perumusan Tesis & Validasi Evidensi Faktual',
    subTopic: 'Struktur Tesis-Argumen-Penegasan Ulang & Verifikasi Data Statistik Kredibel',
    type: 'video',
    duration: '18 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Membedakan kalimat pernyataan pendapat (tesis) yang dapat diperdebatkan dari opini subjektif tanpa dasar maupun fakta mentah.',
      'Mengidentifikasi dan menyusun struktur utuh teks argumentasi ilmiah: Tesis, Rangkaian Argumen Berbasis Evidensi, dan Penegasan Ulang.',
      'Mengevaluasi kredibilitas sumber data pendukung (data statistik resmi, laporan riset peer-reviewed, dan kesaksian pakar terverifikasi).',
      'Menyusun kerangka tulisan argumentasi bertema isu ketahanan pangan dan ekologi Indonesia dengan logika induktif maupun deduktif.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Bahasa Indonesia Kelas XI ini, kita memulai kompetensi literasi akademik kritis melalui Teks Argumentasi Ilmiah. Berbeda dari teks eksposisi informatif pada jenjang sebelumnya, teks argumentasi menuntut penulis untuk tidak sekadar memaparkan informasi, melainkan mempertahankan suatu pendirian (klaim) menggunakan penalaran rasional dan bukti faktual yang teruji—kemampuan dasar yang kelak diperhalus kaidah kebahasaannya pada Pertemuan ke-2 dan dipertahankan secara lisan dalam Debat Ilmiah pada Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Hakikat Teks Argumentasi & Syarat Tesis yang Kuat',
        body:
          'Teks argumentasi adalah ragam wacana yang bertujuan meyakinkan pembaca agar menerima atau mempertimbangkan suatu gagasan, sikap, maupun kebijakan berdasarkan pembuktian logis dan data empiris—bukan melalui paksaan emosional atau retorika kosong seperti dalam iklan persuasif semata. Bagian pembuka teks ini memuat Tesis, yaitu pernyataan posisi sentral (klaim utama) penulis terhadap suatu isu kontroversial. Agar berkualitas ilmiah, sebuah tesis wajib memenuhi tiga kriteria: (a) bersifat dapat diperdebatkan (debatable)—bukan sekadar fakta geografis seperti "Jakarta ibu kota", melainkan posisi kebijakan atau penilaian sebab-akibat; (b) spesifik dan terfokus ruang lingkupnya; serta (c) dinyatakan secara lugas dengan nada objektif.',
        formulaOrNote: 'Formula Tesis Efektif = [Subjek Isu Spesifik] + [Posisi/Sikap Penulis] + [Garis Besar Alasan Logis/Dampak]',
      },
      {
        heading: '2. Arsitektur Paragraf Tubuh Argumen: Pola Klaim–Bukti–Penalaran (CER)',
        body:
          'Setiap paragraf pada bagian Tubuh Argumen semestinya hanya mengembangkan satu gagasan penjelas yang secara langsung menopang tesis utama. Untuk mencegah paragraf argumentasi melompat-lompat atau terasa seperti opini pribadi, terapkan struktur Claim–Evidence–Reasoning (CER): pertama, nyatakan sub-klaim dalam kalimat topik; kedua, hadirkan evidensi (bukti) berupa angka statistik resmi (misalnya Badan Pusat Statistik/BPS, FAO, atau LIPI/BRIN), temuan eksperimen, atau kutipan pakar; ketiga, berikan analisis/penalaran (warrant/reasoning) yang menjelaskan bagaimana bukti tersebut membuktikan klaim—karena data angka tidak pernah "berbicara sendiri" tanpa penafsiran penulis.',
        bulletPoints: [
          'Evidensi Kuantitatif: data survei terukur dengan tahun pengambilan, populasi sampel, dan lembaga penerbit yang jelas.',
          'Evidensi Kualitatif: hasil wawancara mendalam, studi kasus lapangan, atau regulasi hukum tertulis (Undang-Undang/Perpres).',
          'Penegasan Ulang (Reiterasi): paragraf penutup yang mensintesis bobot seluruh argumen dan menawarkan rekomendasi konkret tanpa memperkenalkan data mentah baru.',
        ],
      },
      {
        heading: '3. Uji Validitas Sumber & Pencegahan Bias Konfirmasi',
        body:
          'Di era banjir informasi digital, argumen ilmiah mudah gugur apabila bertumpu pada sumber cacat atau kedaluwarsa. Penulis wajib melakukan verifikasi silang (cross-check) menggunakan parameter otoritas penulis/lembaga penerbit, objektivitas metodologi (apakah ada konflik kepentingan sponsor?), kemutakhiran tahun terbit (umumnya 5–10 tahun terakhir untuk isu sosial-ekonomi), serta konteks angka statistik agar tidak terjadi manipulasi korelasi menjadi sebab-akibat semu.',
      },
    ],
    formulaSummary:
      'Struktur Teks Argumentasi: (1) Tesis [Posisi Debatable] ➔ (2) Tubuh Argumen [Klaim + Evidensi Terverifikasi + Penalaran CER] ➔ (3) Penegasan Ulang [Sintesis & Rekomendasi]',
    importantNote:
      'Jangan pernah mencampuradukkan opini emosional tanpa ukuran ("hampir semua orang setuju...", "sudah jelas sekali...") dengan evidensi ilmiah! Selalu cantumkan lembaga sumber, rentang waktu, dan cakupan wilayah setiap kali mengutip angka statistik.',
    keyPoints: [
      'Tesis argumentasi harus berupa pernyataan posisi yang dapat dipertanggungjawabkan secara rasional, bukan fakta datar atau selera pribadi.',
      'Struktur Claim–Evidence–Reasoning (CER) memastikan data statistik terhubung logis dengan simpulan paragraf.',
      'Validitas evidensi ditentukan oleh kredibilitas lembaga sumber, ketepatan konteks waktu, dan kejelasan metode pengumpulan data.',
      'Penegasan ulang menutup wacana dengan mensintesis poin argumen paling menentukan tanpa membuka cabang isu baru.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengubah Opini Subjektif Menjadi Kalimat Argumen Berbasis Evidensi',
        known: 'Kalimat opini mentah siswa: "Pangan lokal seperti singkong dan sagu jauh lebih bagus untuk masa depan Indonesia daripada terus-terusan makan roti gandum."',
        asked: 'Perbaiki kalimat tersebut menjadi satu paragraf ringkas berpola Klaim–Bukti–Penalaran yang objektif dan ilmiah.',
        question:
          'Evaluasi kelemahan kalimat opini mentah di atas, lalu ubahlah menjadi pernyataan argumentatif ilmiah yang kuat dengan pola Klaim–Bukti–Penalaran!',
        solution:
          '1. Identifikasi Kelemahan: Frasa "jauh lebih bagus" dan "terus-terusan" bersifat emosional, subjektif, tidak terukur, serta belum menyertakan bukti.\n' +
          '2. Perumusan Klaim Objektif: "Diversifikasi pangan berbasis umbi dan pati lokal seperti singkong serta sagu merupakan langkah strategis untuk memperkuat ketahanan pangan nasional."\n' +
          '3. Integrasi Bukti & Penalaran: "Berdasarkan data Badan Pusat Statistik (BPS), volume impor gandum Indonesia menembus lebih dari 10 juta ton per tahun karena iklim tropis tidak mendukung budidaya gandum secara luas. Oleh karena itu, pengalihan sebagian konsumsi tepung terigu ke tepung mocaf (singkong) dan sagu—yang mampu tumbuh adaptif pada lahan marjinal tropis—akan menekan kerentanan pasokan pangan akibat gejolak harga internasional."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Evaluasi Kredibilitas Bukti & Perbandingan Dua Draf Tesis Kebijakan',
        known: 'Draf A: "Penggunaan plastik sekali pakai di kantin sekolah seharusnya dikurangi."\nDraf B: "Penerapan kebijakan nol-plastik sekali pakai bertahap di kantin SMA Negeri melalui sistem wadah guna ulang dapat menurunkan volume timbulan sampah anorganik sekolah hingga 40% dalam satu semester tanpa membebani pedagang."\nBukti pendukung dikutip dari unggahan blog anonim tanpa daftar pustaka yang menyebut "plastik pasti terurai dalam 2 minggu".',
        asked: 'Analisis perbandingan ketajaman Draf A vs Draf B dan evaluasi validitas bukti blog anonim tersebut.',
        question:
          'Bandingkan kelayakan Draf Tesis A dan Draf Tesis B untuk karya tulis argumentasi kebijakan sekolah, lalu jelaskan mengapa bukti dari blog anonim tersebut wajib ditolak secara metodologis!',
        solution:
          '1. Perbandingan Tesis: Draf A terlalu umum, pasif, dan tidak menawarkan mekanisme solusi terukur sehingga sulit diuji efektivitasnya. Draf B jauh lebih unggul karena memuat subjek jelas (kantin SMA Negeri), mekanisme kebijakan (wadah guna ulang bertahap), indikator dampak terukur (penurunan sampah anorganik), dan cakupan batasan yang wajar.\n' +
          '2. Evaluasi Bukti Blog Anonim: Bukti tersebut gagal secara fatal dalam dua aspek validitas sekaligus: (a) Kredibilitas sumber nol karena penulis anonim tidak memiliki otoritas keilmuan maupun tinjauan sejawat; (b) Kebenaran faktual salah secara ilmiah, sebab polimer plastik konvensional (LDPE/PP) justru membutuhkan puluhan hingga ratusan tahun untuk terfragmentasi, bukan dua minggu. Penulis wajib menggantinya dengan data laporan Kementerian Lingkungan Hidup dan Kehutanan (KLHK) atau jurnal teknik lingkungan.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b1_1',
        type: 'pilihan_ganda',
        prompt:
          'Di antara pernyataan berikut, manakah yang paling tepat dijadikan kalimat Tesis dalam teks argumentasi ilmiah?',
        options: [
          'Indonesia merupakan negara kepulauan terbesar di Asia Tenggara dengan lebih dari 17.000 pulau.',
          'Menurut saya pribadi, pelajaran jam pagi itu menyebalkan dan membuat siswa mengantuk.',
          'Penyesuaian jam masuk sekolah pukul 07.30 WIB bagi siswa SMA urban berpotensi meningkatkan fokus belajar dan durasi tidur sehat remaja sesuai ritme sirkadian.',
          'Semua orang di dunia sudah sepakat bahwa teknologi digital selalu membawa dampak buruk bagi pelajar.',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Pilihan C bersifat spesifik, mengandung sikap/klaim kausalitas yang dapat diperdebatkan secara rasional, dan dapat diuji dengan riset psikologi/pendidikan.',
      },
      {
        id: 'pq_b1_2',
        type: 'refleksi',
        prompt:
          'Mengapa penyajian angka statistik resmi saja belum cukup disebut paragraf argumentasi yang baik tanpa kalimat penalaran (reasoning)?',
        answerKey:
          'Pembahasan: Data angka bersifat netral dan mentah; pembaca membutuhkan penalaran penulis untuk menjelaskan hubungan sebab-akibat antara data tersebut dengan klaim tesis agar simpulan tidak terasa melompat.',
      },
      {
        id: 'pq_b1_3',
        type: 'refleksi',
        prompt:
          'Sebutkan tiga indikator praktis untuk menguji apakah sebuah artikel daring layak dijadikan rujukan evidensi teks argumentasi!',
        answerKey:
          'Pembahasan: (1) Kejelasan identitas penulis/institusi resmi (BRIN, BPS, Kemendikbud, jurnal akademik); (2) Adanya rujukan data primer dan tahun publikasi mutakhir; (3) Bahasa objektif bebas clickbait emosional atau promosi produk tersembunyi.',
      },
    ],
    teacherVoiceScript:
      'Assalamu alaikum dan salam literasi siswa SMAN 25 Jakarta. Pada pertemuan pertama Bahasa Indonesia kelas sebelas ini, kita membedah fondasi teks argumentasi ilmiah: merumuskan tesis yang tajam dan teruji, merangkai paragraf pola klaim-bukti-penalaran, serta memvalidasi evidensi statistik agar tulisan kita berwibawa secara akademik.',
  }),

  defineRichChapter({
    id: 'ch_b2',
    meetingNumber: 2,
    title: 'Kaidah Kebahasaan Argumentasi: Kalimat Efektif, Kohesi & Konjungsi Kausalitas',
    subTopic: 'Konjungsi Antarkalimat, Kepaduan Paragraf & Perbaikan Kalimat Pleonastis',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: true,
    learningObjectives: [
      'Menerapkan konjungsi intrakalimat dan antarkalimat (kausalitas, pertentangan, dan penegasan) secara tepat sesuai EYD V.',
      'Mendiagnosis dan menyunting kesalahan kalimat tidak efektif meliputi kalimat tanpa subjek, pleonasme, ambiguitas makna, dan ketidaksejajaran bentuk.',
      'Membangun kepaduan bentuk (kohesi gramatikal dan leksikal) serta kepaduan makna (koherensi) antarparagraf dalam teks argumentasi.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 1 (Teks Argumentasi Ilmiah: Perumusan Tesis & Validasi Evidensi Faktual), kerangka tesis dan data faktual yang kuat akan kehilangan daya yakinnnya apabila dituangkan dengan kalimat yang rancu atau melompat-lompat antarparagraf. Pada Pertemuan ke-2 ini, kita mempertajam aspek penyuntingan kebahasaan—kalimat efektif, konjungsi kausalitas, dan mekanisme kohesi-koherensi sesuai Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V)—yang menjadi senjata utama pada Pertemuan ke-3 dan ke-5 nanti.',
    detailedSections: [
      {
        heading: '1. Kohesi, Koherensi & Konjungsi Kausalitas Menurut EYD V',
        body:
          'Paragraf argumentatif yang mengalir logis dibangun oleh dua penopang: Kohesi (kepaduan bentuk kebahasaan melalui kata ganti/pronomina rujukan seperti "hal tersebut", "upaya ini", pengulangan kata kunci secara terukur, serta konjungsi) dan Koherensi (kesinambungan hubungan logis antaride). Dalam argumentasi, konjungsi kausalitas menautkan sebab dan akibat. Penulis wajib membedakan penulisan Konjungsi Intrakalimat (sebab, karena, sehingga, maka — berada di tengah kalimat tanpa tanda koma sesudahnya) dengan Konjungsi Antarkalimat (Oleh karena itu,, Akibatnya,, Dengan demikian,, Namun,, Akan tetapi, — diletakkan di awal kalimat baru dan WAJIB diikuti tanda koma!).',
        formulaOrNote: 'Aturan Emas EYD V: "Oleh karena itu, [klausa]" (pakai koma!) | "... karena [klausa]" (JANGAN diawali koma pada klausa sebab biasa)',
      },
      {
        heading: '2. Empat Penyakit Kalimat Tidak Efektif & Cara Penyuntingannya',
        body:
          'Kalimat efektif mampu menyampaikan pesan penulis secara tepat sasaran kepada pembaca tanpa salah tafsir maupun pemborosan kata. Empat kesalahan yang paling sering ditemukan dalam esai pelajar SMA adalah: (1) Kalimat Rancu / Tanpa Subjek Akibat Preposisi: meletakkan kata depan ("bagi", "dalam", "untuk", "pada") tepat sebelum frasa subjek (contoh salah: "Dalam rapat OSIS membahas program bersih lingkungan."); (2) Pleonasme (kemubaziran kata bersinonim): misalnya "agar supaya", "demi untuk", "sangat baik sekali", "para hadirin sekalian", "naik ke atas"; (3) Ketidakparalelan Bentuk Kata: mencampur imbuhan aktif dan pasif atau nomina dan verba dalam satu perincian; serta (4) Kontaminasi / Kerancuan Struktur dari dua ungkapan berbeda (misal "berulang kali" + "berkali-kali" menjadi "berulang-kali").',
        bulletPoints: [
          'Uji Kejelasan S-P: Tanyakan "Siapa/Apa yang melakukan?" (Subjek) dan "Melakukan apa/Bagaimana?" (Predikat). Hapus preposisi di depan Subjek atau ubah bentuk aktif menjadi pasif.',
          'Uji Paralelisme: Jika item pertama perincian berimbuhan me-N ("mengumpulkan"), item berikutnya wajib sejajar ("mengolah, dan menyajikan", bukan "dan penyajian").',
        ],
      },
      {
        heading: '3. Teknik Penekanan Retoris & Variasi Panjang Kalimat',
        body:
          'Selain benar secara gramatikal, argumen yang memikat memadukan variasi panjang kalimat. Kalimat majemuk bertingkat dipakai untuk menjabarkan hubungan syarat dan sebab-akibat yang kompleks, sementara kalimat tunggal singkat yang padat ("Ketergantungan pangan impor bukanlah takdir geografis.") diletakkan strategis di awal atau akhir paragraf untuk memberi penegasan (emphasis) psikologis yang membekas di benak pembaca.',
      },
    ],
    formulaSummary:
      'Syarat Kalimat Efektif: (1) Kelengkapan S-P jelas | (2) Hemat/Bebas Pleonasme | (3) Paralelisme Imbuhan | (4) Logis & Baku sesuai EYD V | (5) Tepat Konjungsi Antarkalimat (+ koma)',
    importantNote:
      'Kesalahan klasik di soal UTBK dan penulisan ilmiah adalah menulis "Sedangkan ..." atau "Sehingga ..." sebagai awal kalimat baru! Dalam kaidah baku bahasa Indonesia, "sedangkan" dan "sehingga" adalah konjungsi intrakalimat—gunakan "Sementara itu," atau "Oleh sebab itu," di awal kalimat baru.',
    keyPoints: [
      'Konjungsi antarkalimat seperti "Oleh karena itu,", "Meskipun demikian,", dan "Sebaliknya," wajib diawali huruf kapital dan diikuti tanda koma.',
      'Preposisi di awal kalimat menjadikan frasa setelahnya sebagai Keterangan; pastikan kata kerja predikat tetap memiliki Subjek yang berdiri sendiri.',
      'Paralelisme menjaga konsistensi kelas kata dan imbuhan dalam deret perincian gagasan.',
      'Menghilangkan pleonasme membuat argumen ilmiah terasa ringkas, tegas, dan berwibawa.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menyunting Kalimat Rancu Preposisi & Pleonasme',
        known: 'Kalimat tidak baku: "Bagi seluruh siswa-siswa kelas XI yang berminat mengikuti lomba karya ilmiah agar supaya segera mendaftarkan dirinya di perpustakaan. Sehingga panitia dapat mendata lebih awal."',
        asked: 'Identifikasi empat kesalahan kebahasaan pada dua kalimat di atas dan tuliskan hasil suntingannya yang efektif sesuai EYD V.',
        question:
          'Temukan kesalahan kaidah kalimat efektif dan tanda baca pada kutipan di atas, lalu tulis ulang menjadi kalimat baku!',
        solution:
          '1. Identifikasi Kesalahan:\n' +
          '   - Kalimat 1 tidak memiliki Subjek jelas karena diawali preposisi "Bagi" sekaligus predikat "mendaftarkan" kehilangan subjek.\n' +
          '   - "seluruh siswa-siswa" bersifat pleonasme jamak ganda (cukup "seluruh siswa" atau "siswa-siswa").\n' +
          '   - "agar supaya" adalah pleonasme konjungsi tujuan.\n' +
          '   - Kalimat 2 diawali konjungsi intrakalimat "Sehingga" setelah tanda titik.\n' +
          '2. Suntingan Kalimat Efektif:\n' +
          '   "Seluruh siswa kelas XI yang berminat mengikuti lomba karya ilmiah diharapkan segera mendaftarkan diri di perpustakaan sehingga panitia dapat mendata peserta lebih awal." (atau gunakan tanda titik diikuti "Dengan demikian, panitia...").',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Penyuntingan Paragraf Kohesi, Paralelisme & Konjungsi Kausalitas Kompleks',
        known: 'Draf paragraf: "Dalam penelitian BRIN menunjukkan bahwa penurunan muka tanah di pesisir utara Jawa sangat kritis sekali. Kegiatan proyek ini meliputi pemetaan sumur bor, mengendalikan ekstraksi air tanah, dan membuat tanggul resapan. Namun demikian, belum semua kawasan industri mematuhi regulasi tersebut. Akibatnya wilayah pesisir tetap terancam banjir rob setiap tahun."',
        asked: 'Sunting keseluruhan paragraf agar memenuhi kelengkapan S-P, hemat kata, paralelisme, dan tanda baca konjungsi antarkalimat EYD V.',
        question:
          'Lakukan penyuntingan menyeluruh terhadap draf paragraf di atas dan jelaskan alasan perbaikan di tiap kalimatnya!',
        solution:
          '1. Kalimat 1 (Hilangkan preposisi "Dalam" + pleonasme "sangat ... sekali"): "Penelitian BRIN menunjukkan bahwa penurunan muka tanah di pesisir utara Jawa tergolong sangat kritis."\n' +
          '2. Kalimat 2 (Samakan paralelisme nomina "pe-an"): "Kegiatan proyek ini meliputi pemetaan sumur bor, pengendalian ekstraksi air tanah, dan pembangunan tanggul resapan."\n' +
          '3. Kalimat 3 & 4 (Bakukan konjungsi antarkalimat + koma): Gunakan "Meskipun demikian," (lebih baku dibanding "Namun demikian," menurut EYD V) dan tambahkan koma setelah "Akibatnya,".\n' +
          '4. Paragraf Hasil Suntingan Utuh: "Penelitian BRIN menunjukkan bahwa penurunan muka tanah di pesisir utara Jawa tergolong sangat kritis. Kegiatan proyek ini meliputi pemetaan sumur bor, pengendalian ekstraksi air tanah, dan pembangunan tanggul resapan. Meskipun demikian, belum semua kawasan industri mematuhi regulasi tersebut. Akibatnya, wilayah pesisir tetap terancam banjir rob setiap tahun."',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b2_1',
        type: 'pilihan_ganda',
        prompt:
          'Manakah di antara kalimat berikut yang memenuhi kaidah keefektifan kalimat, paralelisme, dan ejaan EYD V secara utuh?',
        options: [
          'Untuk mengatasi kemacetan membutuhkan transportasi massal yang terintegrasi, aman, dan kenyamanan penumpang terjaga.',
          'Pemerintah kota merencanakan perluasan jalur pedestrian, penambahan armada bus listrik, dan penertiban parkir liar.',
          'Banyak para pengamat ekonomi memprediksi kenaikan inflasi pangan di awal tahun. Oleh karena itu masyarakat perlu berhemat.',
          'Dalam laporan tahunan Dinas Kesehatan mencatat penurunan kasus demam berdarah secara sangat drastis sekali.',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pilihan B memiliki Subjek ("Pemerintah kota"), Predikat ("merencanakan"), dan Objek berimbuhan pe-an yang paralel sempurna ("perluasan..., penambahan..., dan penertiban...").',
      },
      {
        id: 'pq_b2_2',
        type: 'refleksi',
        prompt:
          'Mengapa kalimat "Dalam buku tersebut menjelaskan sejarah pergerakan nasional" dinyatakan tidak efektif secara sintaksis? Tunjukkan dua cara memperbaikinya!',
        answerKey:
          'Pembahasan: Frasa "Dalam buku tersebut" berstatus Keterangan karena diawali preposisi "Dalam", sehingga predikat aktif "menjelaskan" tidak memiliki Subjek. Perbaikan 1 (hapus preposisi): "Buku tersebut menjelaskan sejarah pergerakan nasional." Perbaikan 2 (jadikan pasif): "Dalam buku tersebut dijelaskan sejarah pergerakan nasional."',
      },
      {
        id: 'pq_b2_3',
        type: 'refleksi',
        prompt:
          'Tuliskan satu contoh sepasang kalimat yang menggunakan kata rujukan (pronomina anaforis) dan konjungsi antarkalimat kausalitas untuk menciptakan kohesi yang baik!',
        answerKey:
          'Pembahasan: Contoh: "Kadar oksigen terlarut di sungai hilir turun di bawah 4 mg/L akibat pembuangan limbah domestik. Kondisi tersebut membahayakan kelestarian ikan lokal; oleh karena itu, instalasi pengolahan air limbah komunal perlu segera dibangun."',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan perumusan tesis pada pertemuan sebelumnya, pada pertemuan kedua ini kita mendalami penyuntingan kebahasaan argumentasi: membangun kohesi dengan konjungsi kausalitas yang tepat menurut EYD lima, sekaligus membasmi kalimat tanpa subjek, pleonasme, dan ketidaksejajaran bentuk.',
  }),

  defineRichChapter({
    id: 'ch_b3',
    meetingNumber: 3,
    title: 'Debat Ilmiah Terstruktur: Perumusan Mosi, Sanggahan Data & Hindari Sesat Pikir',
    subTopic: 'Struktur Tim Afirmasi-Oposisi, Logika Deduktif-Induktif & Deteksi Logical Fallacy',
    type: 'video',
    duration: '26 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Membedah fungsi mosi debat, peran pembicara 1, 2, 3 pada Tim Afirmasi (Pro) dan Tim Oposisi (Kontra), serta pembicara simpulan.',
      'Merancang argumen lisan dan sanggahan (rebuttal) berbasis data empiris serta analisis untung-rugi kebijakan secara sportif.',
      'Mendeteksi berbagai sesat pikir (logical fallacy) seperti ad hominem, strawman, bandwagon, false dilemma, dan hasty generalization dalam forum diskusi.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 2 (Kaidah Kebahasaan Argumentasi: Kalimat Efektif, Kohesi & Konjungsi Kausalitas), kemampuan menyusun klaim yang runtut dan bebas dari kerancuan bahasa kini kita terapkan ke dalam komunikasi lisan interaktif melalui Debat Ilmiah Terstruktur. Di sini siswa belajar mempertahankan posisi terhadap mosi publik secara santun, menguji kekuatan bukti lawan melalui sanggahan terukur, serta mewaspadai jebakan sesat pikir.',
    detailedSections: [
      {
        heading: '1. Mekanisme Debat Ilmiah, Peran Pembicara & Teknik Pembingkaian Mosi',
        body:
          'Debat ilmiah bukanlah adu suara keras atau menang-kalah secara personal, melainkan proses menguji kelayakan suatu gagasan atau kebijakan (disebut Mosi, biasanya diawali "Dewan ini percaya bahwa..." atau "Dewan ini akan mewajibkan..."). Dalam format parlemen sekolah (3 lawan 3): Tim Afirmasi (Pemerintah/Pro) bertugas mendefinisikan istilah kunci mosi, menentukan parameter ukur keberhasilan (goal/status quo gap), dan membuktikan mengapa mosi mendesak diterapkan; sedangkan Tim Oposisi (Kontra) membantah relevansi masalah, menawarkan alternatif kebijakan (counter-proposal) atau membuktikan bahwa dampak negatif mosi jauh melampaui manfaatnya. Pembicara ke-1 membuka definisi dan argumen fondasi; Pembicara ke-2 menyanggah argumen Pembicara 1 lawan lalu memperdalam argumen timnya; Pembicara ke-3 membongkar titik lemah keseluruhan argumentasi lawan tanpa memperkenalkan materi kasus baru.',
        formulaOrNote: 'Alur Sanggahan (Rebuttal) 4-Langkah: (1) Sebut klaim lawan secara jujur ➔ (2) Tunjukkan cacat logika/datanya ➔ (3) Ajukan bukti pembanding ➔ (4) Tegaskan dampak terhadap keunggulan posisi tim kita',
      },
      {
        heading: '2. Penalaran Deduktif-Induktif vs Generalisasi Terburu-buru',
        body:
          'Argumen dalam debat bertumpu pada penalaran logis. Penalaran Deduktif (Silogisme) bergerak dari premis umum yang terbukti sah menuju simpulan khusus—syarat sahnya adalah kedua premis benar dan term penengahnya terhubung tepat. Penalaran Induktif bergerak dari serangkaian observasi atau data sampel representatif menuju simpulan umum (Generalisasi) atau perbandingan setara (Analogi). Kesalahan fatal sering muncul ketika pembicara melakukan Hasty Generalization (generalisasi gegabah): menyimpulkan perilaku seluruh generasi pelajar hanya berdasarkan satu kasus viral di media sosial tanpa survei acak yang memadai.',
      },
      {
        heading: '3. Mengenali 5 Sesat Pikir (Logical Fallacy) Paling Umum di Forum Debat',
        body:
          'Pembicara yang jeli tidak hanya pandai membangun argumen sendiri, tetapi juga cepat mendeteksi manipulasi logika lawan:\n' +
          '1. Ad Hominem: Menyerang pribadi, usia, asal sekolah, atau karakter pembicara, bukan membantah argumennya ("Pendapatmu salah karena kamu sendiri baru kelas X!").\n' +
          '2. Strawman (Orang-orangan Sawah): Memelintir argumen lawan menjadi versi ekstrem agar mudah diserang ("Jadi kalian ingin seluruh ponsel pelajar dibakar semua dan kita kembali ke zaman batu?!").\n' +
          '3. False Dilemma (Dikotomi Palsu): Memaksa audiens memilih hanya dua ekstrem padahal tersedia jalan tengah ("Pilih tutup media sosial selamanya atau biarkan prestasi siswa hancur!").\n' +
          '4. Bandwagon (Ad Populum): Mengklaim sesuatu pasti benar hanya karena mayoritas orang/tren viral mempercayainya.\n' +
          '5. Slippery Slope (Lereng Licin): Mengklaim satu langkah kecil otomatis memicu rentetan bencana ekstrem tanpa rantai sebab-akibat masuk akal.',
        bulletPoints: [
          'Etika Debat Akademik: Fokus serang gagasan (attack the argument, never the person), jaga gestur profesional, dan ajukan Interupsi (Point of Information) secara ringkas maksimal 15 detik.',
        ],
      },
    ],
    formulaSummary:
      'Debat Berkualitas = Definisi Mosi Adil + Argumen Berbasis Mekanisme & Data + Sanggahan Tepat Sasaran (Rebuttal) + Bebas Sesat Pikir (Ad Hominem, Strawman, False Dilemma)',
    importantNote:
      'Dalam debat kompetitif, menyatakan ketidaksetujuan saja ("Saya menolak argumen lawan karena kurang tepat") tidak bernilai poin! Sanggahan wajib menjelaskan MENGAPA argumen lawan gagal secara logika atau kalah bobot dampaknya dibanding mekanisme tim kita.',
    keyPoints: [
      'Pembicara ke-1 Tim Afirmasi wajib menetapkan definisi mosi yang adil dan dapat diperdebatkan (fair debate space), tidak curang mendefinisikan mosi agar otomatis benar.',
      'Rebuttal yang tajam selalu merujuk ulang pernyataan spesifik lawan, lalu membongkar asumsi kelirunya dengan data atau penalaran alternatif.',
      'Mengenali logical fallacy (ad hominem, strawman, false dilemma, bandwagon) menjaga diskusi tetap bermutu dan objektif.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Identifikasi Jenis Sesat Pikir & Penyusunan Sanggahan Bermutu',
        known: 'Mosi: "Dewan ini akan membatasi akses gim daring pada hari sekolah bagi pelajar di bawah usia 17 tahun."\nPernyataan Pembicara Oposisi: "Teman-teman tim pro melarang total kebahagiaan remaja dengan ingin menghapus seluruh industri gim lokal sampai bangkrut. Padahal teman sebangku saya kemarin juara olimpiade meski main gim tiap malam!"',
        asked: 'Identifikasi dua jenis logical fallacy dalam pernyataan tersebut dan susun contoh sanggahan santun berbasis data oleh Pembicara Afirmasi.',
        question:
          'Temukan dua sesat pikir dalam pernyataan di atas, lalu tuliskan balasan sanggahan yang rasional dan sportif!',
        solution:
          '1. Identifikasi Sesat Pikir:\n' +
          '   - Strawman: Mosi hanya menyebut "membatasi akses pada hari sekolah", tetapi dipelintir menjadi "melarang total" dan "membubarkan seluruh industri gim".\n' +
          '   - Hasty Generalization / Anecdotal Fallacy: Mengambil kasus tunggal satu teman sebangku sebagai bukti untuk menyamaratakan kondisi jutaan pelajar.\n' +
          '2. Balasan Sanggahan (Rebuttal) Afirmasi:\n' +
          '   "Terima kasih atas tanggapannya. Pertama, tim afirmasi tidak mengusulkan penghapusan industri gim maupun pelarangan di akhir pekan—kami hanya mengatur pembatasan durasi di hari efektif sekolah untuk menjaga jam tidur remaja. Kedua, keberhasilan satu individu tidak mewakili pola populasi luas; data survei kesehatan tidur remaja menunjukkan penggunaan layar berlebih di atas 3 jam per malam pada hari sekolah berkorelasi menurunkan konsentrasi belajar pagi hari."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Merancang Pembingkaian Mosi (Framing) & Counter-Mechanism Berimbang',
        known: 'Mosi: "Dewan ini mewajibkan siswa SMA mengikuti ekstrakurikuler pemrograman atau literasi data sebelum lulus."',
        asked: 'Susun masing-masing satu garis argumen prinsip & dampak untuk Tim Afirmasi maupun Tim Oposisi yang sama-sama logis dan bebas sesat pikir.',
        question:
          'Bagaimana strategi pembingkaian argumen terkuat bagi Tim Afirmasi maupun Tim Oposisi untuk mosi tersebut agar perdebatan berjalan substantif?',
        solution:
          '1. Strategi Tim Afirmasi (Fokus Kesiapan Karier & Keadilan Akses):\n' +
          '   - Mekanisme: Mengintegrasikan 1 semester proyek analisis spreadsheet/algoritma dasar tanpa memaksa menjadi programer profesional.\n' +
          '   - Argumen Dampak: Transformasi ekonomi menuntut literasi data di seluruh profesi (medis, hukum, jurnalisme). Mewajibkannya di sekolah negeri justru menutup kesenjangan akses antara siswa berbiaya les privat dengan siswa prasejahtera.\n' +
          '2. Strategi Tim Oposisi (Fokus Beban Kurikulum & Keberagaman Bakat):\n' +
          '   - Counter-Mechanism: Jadikan sebagai kelas peminatan/pilihan lintas minat dengan sertifikasi sukarela, bukan syarat wajib kelulusan.\n' +
          '   - Argumen Dampak: Kewajiban kaku berisiko membebani siswa berbakat seni, olahraga, atau bahasa sekaligus memperlebar ketimpangan bagi sekolah di wilayah 3T yang kekurangan komputer dan guru TIK memadai.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b3_1',
        type: 'pilihan_ganda',
        prompt:
          'Perhatikan kutipan debat berikut: "Usulan kebijakan kantin sehat yang disampaikan pembicara afirmasi tidak layak didengar, sebab dia sendiri kemarin terlihat membeli gorengan di depan gerbang sekolah." Sesat pikir yang terjadi pada kutipan tersebut adalah...',
        options: ['Strawman', 'False Dilemma', 'Ad Hominem (Tu Quoque)', 'Bandwagon'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Ad Hominem varian Tu Quoque) — menyerang inkonsistensi personal pembicara alih-alih menguji kebenaran substansi usulan kebijakan kantin sehat.',
      },
      {
        id: 'pq_b3_2',
        type: 'refleksi',
        prompt:
          'Mengapa Pembicara ke-3 dalam debat parlemen sekolah tidak diperbolehkan melontarkan argumen inti yang sama sekali baru (new matter)?',
        answerKey:
          'Pembahasan: Karena posisi Pembicara ke-3 berada di akhir giliran konstruktif sehingga tim lawan tidak lagi memiliki waktu pembicara utama yang cukup adil untuk menyanggah materi baru tersebut; tugas Pembicara ke-3 adalah merangkum benturan argumen (clash of ideas) dan membongkar kelemahan lawan.',
      },
      {
        id: 'pq_b3_3',
        type: 'refleksi',
        prompt:
          'Ubahlah pernyataan dikotomi palsu berikut menjadi opsi kebijakan jalan tengah yang lebih rasional: "Sekolah harus melarang penggunaan AI sepenuhnya atau membiarkan semua tugas dikerjakan robot tanpa aturan!"',
        answerKey:
          'Pembahasan: Jalan tengahnya adalah menerapkan regulasi pemanfaatan etis AI: AI boleh dipakai sebagai alat bantu curah gagasan atau umpan balik awal dengan kewajiban deklarasi sitasi transparan serta asesmen akhir berbasis diskusi lisan dan ujian tertulis di kelas.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan ketajaman kalimat efektif dari pertemuan kedua, pada pertemuan ketiga ini kita berlatih menguji argumen secara lisan melalui Debat Ilmiah Terstruktur: membingkai mosi secara adil, menyusun sanggahan berbasis data, dan mengenali jebakan sesat pikir.',
  }),

  defineRichChapter({
    id: 'ch_b4',
    meetingNumber: 4,
    title: 'Kritik Sastra & Resensi Karya: Analisis Unsur Intrinsik-Ekstrinsik dan Penilaian Kritis',
    subTopic: 'Struktur Resensi Karya Fiksi-Nonfiksi, Pendekatan Strukturalisme & Penilaian Estetika Berimbang',
    type: 'video',
    duration: '22 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Membedakan tujuan serta kedalaman analisis antara resensi (ulasan) populer untuk pembaca umum dan kritik sastra akademik.',
      'Menganalisis keterpaduan unsur intrinsik (penokohan, alur, latar, sudut pandang, gaya bahasa, amanat) dan unsur ekstrinsik karya sastra.',
      'Menyusun teks resensi/kritik sastra berimbang yang memadukan ringkasan sinopsis tanpa bocoran akhir cerita (no spoiler) dengan evaluasi keunggulan dan kelemahan objektif.',
    ],
    introBridge:
      'Setelah berlatih menyusun argumen ilmiah dan sanggahan objektif pada Pertemuan 1–3, keterampilan bernalar kritis tersebut kini kita arahkan untuk mengapresiasi dan menilai karya intelektual maupun estetika orang lain melalui Kritik Sastra dan Resensi Karya. Kemampuan mengulas referensi buku serta karya sastra dengan adil ini nantinya juga mendukung penyusunan Tinjauan Pustaka pada Karya Tulis Ilmiah di Pertemuan ke-5.',
    detailedSections: [
      {
        heading: '1. Perbedaan Resensi Karya & Kritik Sastra Ilmiah',
        body:
          'Keduanya sama-sama menilai karya, namun berbeda dalam audiens dan perangkat pisau analisis. Resensi adalah ulasan evaluatif yang membantu calon pembaca menimbang apakah suatu buku fiksi, buku pengetahuan, atau film layak dibaca/ditonton—bahasanya komunikatif, memuat identitas lengkap karya, sinopsis padat tanpa membocorkan akhir cerita (no spoiler), serta analisis kelebihan-kekurangan bagi segmen pembaca tertentu. Sementara itu, Kritik Sastra membedah karya secara lebih mendalam menggunakan kerangka teori sastra (misalnya pendekatan struktural, sosiologi sastra, atau psikologi sastra) untuk menyingkap lapisan makna tersembunyi, nilai budaya, serta kedudukan karya dalam sejarah kesusastraan.',
        formulaOrNote: 'Sistematika Resensi Lengkap: Judul Menarik ➔ Identitas Karya (Judul, Penulis, Penerbit, Tahun, Tebal) ➔ Pembuka Kontekstual ➔ Sinopsis Singkat ➔ Evaluasi Keunggulan & Kelemahan (Bukti Kutipan!) ➔ Simpulan & Rekomendasi Pembaca',
      },
      {
        heading: '2. Bedah Unsur Intrinsik & Ekstrinsik sebagai Dasar Bukti Kritik',
        body:
          'Penilaian resensi yang bermutu tidak boleh berbunyi hambar ("novel ini sangat seru dan bagus sekali"), melainkan harus menunjuk unsur spesifik sebagai bukti tekstual. Pada tataran Intrinsik, periksa: (a) Alur (plot): apakah alur maju atau sorot balik dibangun dengan logika kausalitas atau terlalu mengandalkan kebetulan (deus ex machina)?; (b) Penokohan: apakah karakter berkembang secara psikologis (tokoh bulat) atau kaku satu dimensi (tokoh datar)?; (c) Sudut Pandang (point of view) dan Diksi/Majas: seberapa efektif pilihan kata membangun atmosfer?; serta (d) Latar sosial-historis. Pada tataran Ekstrinsik, telaah latar belakang sosial-budaya pengarang, situasi zaman ketika karya terbit, dan nilai moral/kemasyarakatan yang dikritik karya tersebut.',
        bulletPoints: [
          'Prinsip Kritik Berimbang: Sebutkan kekuatan artistik/konten karya terlebih dahulu, lalu sampaikan kelemahan (misal tempo bab tengah terlalu lambat atau penyuntingan ejaan kurang teliti) secara objektif beserta kutipan bukti.',
        ],
      },
      {
        heading: '3. Menghindari Kesalahan Fatal dalam Penulisan Resensi Pelajar',
        body:
          'Tiga kesalahan umum saat siswa menulis resensi adalah: (1) porsi sinopsis terlalu panjang hingga menghabiskan 80% tulisan sehingga bagian analisis justru dangkal; (2) membocorkan kejutan penutup cerita (ending spoiler) yang merusak kenikmatan pembaca baru; serta (3) menilai karya nonfiksi tanpa membandingkannya dengan buku pembanding sejenis atau tidak mencantumkan sasaran pembaca yang tepat (misalnya buku pengantar populer jangan dikritik seolah buku teks doktoral).',
      },
    ],
    formulaSummary:
      'Kualitas Kritik Sastra/Resensi = Keseimbangan Sinopsis Ringkas (≤30%) + Analisis Tajam Intrinsik/Ekstrinsik Berbukti Kutipan (≥50%) + Rekomendasi Sasaran Pembaca (20%)',
    importantNote:
      'Setiap pujian maupun kritik dalam resensi WAJIB diikuti alasan dan contoh nyata dari dalam karya! Menulis "alur ceritanya membosankan" tanpa merujuk bagian bab mana yang bertele-tele merupakan opini kosong, bukan kritik sastra.',
    keyPoints: [
      'Resensi memandu calon pembaca lewat identitas karya, sinopsis tanpa spoiler, serta ulasan keunggulan-kelemahan secara proporsional.',
      'Kritik sastra membedah relasi unsur intrinsik (alur, penokohan, diksi, latar) dengan konteks ekstrinsik sosial-budaya pengarang.',
      'Porsi analisis evaluatif dalam resensi harus jauh lebih besar daripada sekadar ringkasan isi buku.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memperbaiki Paragraf Kelemahan Resensi yang Subjektif Menjadi Objektif',
        known: 'Kalimat resensi awal: "Sayangnya, bagian pertengahan novel ini agak membosankan dan akhir ceritanya dipaksakan sehingga saya kurang suka membacanya."',
        asked: 'Ubah penilaian tersebut menjadi ulasan kritis yang santun, objektif, dan menunjuk unsur intrinsik spesifik.',
        question:
          'Sunting kalimat penilaian kelemahan resensi di atas agar memenuhi standar kritik karya yang argumentatif!',
        solution:
          '1. Identifikasi Masalah: Kata "agak membosankan" dan "saya kurang suka" terlalu berpusat pada selera pribadi tanpa menyebut unsur teknik penceritaan.\n' +
          '2. Hasil Suntingan Objektif: "Meskipun pembukaannya memikat, tempo penceritaan pada bab keempat hingga keenam terasa melambat karena pengulangan deskripsi rutinitas tokoh utama yang tidak banyak menggerakkan konflik utama. Selain itu, penyelesaian konflik keluarga di babak penutup terasa agak tergesa-gesa akibat kemunculan tokoh penolong yang sebelumnya tidak pernah dibangun latar keterlibatannya."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Keterpaduan Unsur Ekstrinsik Sosial & Intrinsik Penokohan dalam Kritik Cerpen',
        known: 'Sebuah cerpen berlatar pasar tradisional tahun 1998 menggambarkan tokoh ibu penjahit yang tetap memilih menambal seragam sekolah anaknya berkali-kali dengan perca berwarna beda sambil mendengarkan siaran radio tentang krisis moneter. Gaya bahasanya datar tanpa ratapan emosional, namun sarat detail barang bekas yang dirawat penuh ketelitian.',
        asked: 'Susun satu paragraf kritik sastra yang menghubungkan latar ekstrinsik krisis ekonomi dengan teknik penokohan dan diksi pengarang.',
        question:
          'Analisislah bagaimana pengarang memadukan unsur ekstrinsik sejarah dengan kekuatan intrinsik penokohan dalam skenario cerpen di atas!',
        solution:
          '1. Keterkaitan Konteks Ekstrinsik: Latar peristiwa krisis moneter 1998 tidak dijadikan pengarang sebagai ceramah sejarah atau laporan berita yang kaku, melainkan hadir halus sebagai gema siaran radio yang melatarbelakangi tekanan ekonomi keluarga pekerja informal.\n' +
          '2. Penguatan Penokohan & Gaya Bahasa: Pengarang berhasil menerapkan prinsip "show, don\'t tell"—alih-alih menulis tokoh itu sabar atau miskin secara eksplisit, keteguhan dan daya tahan batin sang ibu ditunjukkan lewat ketelitian tangannya menambal kain perca serta nada narasi yang tenang tanpa melodrama. Kombinasi ini menciptakan empati pembaca yang jauh lebih autentik.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b4_1',
        type: 'pilihan_ganda',
        prompt:
          'Manakah pernyataan yang paling mencerminkan prinsip penilaian resensi buku nonfiksi yang objektif dan berkualitas?',
        options: [
          'Buku ini sangat buruk karena sampulnya berwarna suram dan tebalnya lebih dari 400 halaman.',
          'Pembahasan konsep fisika kuantum pada Bab 3 tersaji sangat komunikatif berkat analogi sehari-hari, meski buku ini belum menyertakan latihan soal numerik bagi pembaca tingkat lanjut.',
          'Saya menyukai buku ini karena pengarangnya adalah penulis idola saya sejak SMP.',
          'Ringkasan dari halaman 1 sampai halaman terakhir perlu disalin utuh agar pembaca tidak perlu membeli bukunya.',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pilihan B menilai kualitas penyajian isi (keunggulan analogi Bab 3) sekaligus kekurangan terukur (absennya latihan numerik untuk pembaca lanjut) secara berimbang.',
      },
      {
        id: 'pq_b4_2',
        type: 'refleksi',
        prompt:
          'Mengapa seorang peresensi dilarang membocorkan bagian klimaks atau penyelesaian akhir (ending) novel misteri di dalam tulisan resensinya?',
        answerKey:
          'Pembahasan: Fungsi resensi adalah memberi informasi dan pertimbangan awal kepada calon pembaca; membocorkan penyelesaian misteri merusak ketegangan alur serta mengurangi nilai pengalaman membaca karya aslinya.',
      },
      {
        id: 'pq_b4_3',
        type: 'refleksi',
        prompt:
          'Apa perbedaan mendasar jika kita menganalisis novel "Laskar Pelangi" memakai pendekatan intrinsik versus pendekatan ekstrinsik sosiologi sastra?',
        answerKey:
          'Pembahasan: Pendekatan intrinsik membedah keterkaitan unsur dalam teks (alur perjuangan 10 siswa, penokohan Bu Muslimah, gaya bahasa metaforis), sedangkan pendekatan sosiologi sastra menelaah bagaimana karya tersebut merefleksikan ketimpangan akses pendidikan dan kondisi sosial-ekonomi masyarakat Belitung di era pertambangan timah.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat ini kita mempelajari Kritik Sastra dan Resensi Karya. Kalian akan berlatih mengulas karya fiksi maupun nonfiksi secara adil, menimbang unsur intrinsik dan konteks sosial-ekstrinsik, serta menyajikan evaluasi yang ditopang bukti kutipan yang nyata.',
  }),

  defineRichChapter({
    id: 'ch_b5',
    meetingNumber: 5,
    title: 'Penulisan Karya Tulis Ilmiah (KTI): Abstrak, Tinjauan Pustaka & Sitasi',
    subTopic: 'Sistematika KTI Baku (IMRaD), Parafrasa Anti-Plagiarisme & Gaya Kutipan APA/IEEE',
    type: 'modul_pdf',
    duration: '24 Menit',
    completed: false,
    learningObjectives: [
      'Menyusun kerangka Karya Tulis Ilmiah (KTI) lengkap dari Pendahuluan, Tinjauan Pustaka, Metode, Hasil-Pembahasan, hingga Simpulan.',
      'Menulis Abstrak ringkas yang memuat empat komponen kunci (latar belakang/tujuan, metode, hasil utama, dan simpulan) dalam kisaran 150–250 kata.',
      'Menerapkan teknik parafrasa substantif serta penulisan kutipan dan daftar pustaka secara konsisten untuk mencegah plagiarisme akademik.',
    ],
    introBridge:
      'Melanjutkan keterampilan argumentasi, penyuntingan kalimat efektif EYD V, dan ulasan pustaka dari Pertemuan 1–4, seluruh kemampuan berbahasa ilmiah tersebut kini bermuara pada puncak penulisan akademik siswa SMA: Karya Tulis Ilmiah (KTI). Penguasaan struktur KTI, penulisan abstrak, dan etika sitasi pada pertemuan ini menjadi bekal langsung untuk seminar presentasi dan evaluasi akhir pada Pertemuan ke-6.',
    detailedSections: [
      {
        heading: '1. Sistematika Karya Tulis Ilmiah (KTI) & Ragam Bahasa Akademik',
        body:
          'Karya Tulis Ilmiah adalah laporan tertulis hasil kajian pustaka sistematis maupun penelitian eksperimen/lapangan yang dapat dipertanggungjawabkan secara metodologis dan etis. Berbeda dengan opini populer, bahasa KTI bersifat objektif, denotatif (makna lugas bebas kiasan puitis), meminimalkan kata ganti orang pertama ("saya/aku") dengan bentuk kalimat pasif ilmiah atau frasa "peneliti/penulis", serta tersusun logis mengikuti alur baku: Bagian Awal (Judul, Abstrak, Daftar Isi), Bagian Inti (Bab I Pendahuluan: latar belakang kesenjangan fakta-teori, rumusan masalah, tujuan; Bab II Tinjauan Pustaka & Kerangka Berpikir; Bab III Metodologi Penelitian; Bab IV Hasil dan Pembahasan; Bab V Simpulan & Saran), serta Bagian Akhir (Daftar Pustaka & Lampiran).',
        formulaOrNote: '4 Unsur Wajib Abstrak (150–250 kata, 1 paragraf spasi tunggal): [1] Masalah & Tujuan + [2] Metode Penelitian + [3] Temuan Data Utama + [4] Simpulan & Kata Kunci (3–5 istilah)',
      },
      {
        heading: '2. Teknik Parafrasa Ilmiah & Pencegahan Plagiarisme',
        body:
          'Plagiarisme terjadi ketika penulis menyalin kalimat, data, atau gagasan peneliti lain tanpa mencantumkan sumbernya—termasuk "plagiarisme mosaik" (sekadar mengganti satu-dua kata dengan sinonim sementara struktur kalimat masih menjiplak sumber). Cara ilmiah mengolah Tinjauan Pustaka adalah melalui Sintesis & Parafrasa: (1) baca paragraf sumber hingga paham maknanya secara utuh; (2) tutup teks sumber; (3) tuliskan kembali inti gagasan menggunakan struktur kalimat sendiri serta hubungkan dengan posisi penelitian kita; lalu (4) cantumkan sitasi pengarang dan tahun terbit (in-text citation) tepat di akhir atau awal pernyataan.',
        bulletPoints: [
          'Kutipan Langsung Pendek (< 40 kata): diapit tanda petik ganda ("...") di dalam paragraf beserta nomor halaman sumber jika tersedia.',
          'Kutipan Tidak Langsung (Parafrasa): tanpa tanda petik ganda, disusun dengan struktur bahasa penulis sendiri, dan WAJIB tetap mencantumkan sitasi sumber asli.',
        ],
      },
      {
        heading: '3. Konsistensi Sitasi & Penulisan Daftar Pustaka Baku (Format APA)',
        body:
          'Setiap sumber yang dikutip di dalam batang tubuh naskah (misal: Wahyuni, 2024) wajib tercantum lengkap dalam Daftar Pustaka yang disusun alfabetis menurut nama belakang pengarang pertama. Pada format APA Edisi ke-7 yang umum dipakai dalam KTI pelajar dan sains sosial: Nama Belakang, Inisial Nama Depan. (Tahun). Judul Buku dicetak miring (hanya huruf awal judul/subjudul dan nama diri kapital) atau Judul Artikel Jurnal tegak. Nama Jurnal dicetak miring, Volume(Nomor), halaman. DOI/URL. Jangan mencampuradukkan gaya APA dan IEEE dalam satu naskah yang sama.',
      },
    ],
    formulaSummary:
      'Format APA Buku: Nama Belakang, Inisial. (Tahun). Judul buku dicetak miring. Penerbit. | Format Artikel Jurnal: Nama Belakang, Inisial. (Tahun). Judul artikel tegak. Nama Jurnal Miring, Vol(No), hal.',
    importantNote:
      'Kesalahan paling sering pada siswa saat menulis Daftar Pustaka adalah membalik urutan penulisan hanya jika 1 pengarang, lupa mencetak miring judul buku/nama jurnal, serta mencantumkan tautan situs tanpa nama penulis, tahun akses, atau judul halaman.',
    keyPoints: [
      'Abstrak bukan kata pengantar, melainkan miniatur utuh seluruh isi penelitian dari tujuan hingga temuan hasil dalam satu paragraf padat.',
      'Tinjauan Pustaka harus membandingkan dan mensintesis beberapa sumber, bukan sekadar menumpuk definisi kamus satu per satu.',
      'Parafrasa mengubah struktur kalimat sekaligus mempertahankan makna asli dan tetap wajib menyertakan sitasi sumber.',
      'Konsistensi satu gaya sitasi (misalnya APA) dari teks isi hingga daftar pustaka mencerminkan ketelitian akademis peneliti.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menyusun Daftar Pustaka Format APA untuk Buku & Artikel Jurnal',
        known: 'Sumber 1 (Buku): Judul "Kimia Lingkungan Terapan", Penulis Dr. Ratna Kartika Sari, Tahun 2023, Penerbit Pustaka Edukasi Jakarta.\nSumber 2 (Jurnal): Artikel "Efektivitas Biofilter Eceng Gondok Menurunkan BOD Limbah Kantin", Penulis Bagus Pratama dan Dwi Lestari, Tahun 2024, Nama Jurnal "Jurnal Sains Terapan Indonesia", Volume 12 Nomor 2, halaman 45–56.',
        asked: 'Susun kedua sumber menjadi entri Daftar Pustaka berurutan alfabetis sesuai kaidah APA.',
        question:
          'Tuliskan penulisan Daftar Pustaka yang benar menurut gaya APA dari dua data referensi di atas!',
        solution:
          '1. Aturan Urut Alfabetis: Bandingkan nama belakang pengarang pertama ("Pratama" lebih dahulu daripada "Sari").\n' +
          '2. Entri Jurnal (Pratama, B., & Lestari, D.): Judul artikel tegak (sentence case), nama jurnal serta volume dicetak miring.\n' +
          '3. Entri Buku (Sari, R. K.): Gelar akademik ("Dr.") tidak dicantumkan dalam daftar pustaka APA! Judul buku dicetak miring.\n' +
          '4. Hasil Daftar Pustaka Akhir:\n' +
          'Pratama, B., & Lestari, D. (2024). Efektivitas biofilter eceng gondok menurunkan BOD limbah kantin. Jurnal Sains Terapan Indonesia, 12(2), 45–56.\n' +
          'Sari, R. K. (2023). Kimia lingkungan terapan. Pustaka Edukasi.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Melakukan Parafrasa Anti-Plagiarisme & Evaluasi Kelengkapan Abstrak KTI',
        known: 'Teks Sumber (Hidayat, 2023): "Penggunaan pupuk organik cair dari limbah buah nanas terbukti mempercepat pertumbuhan tinggi tanaman sawi hingga 28% dalam waktu tiga minggu dibandingkan kontrol air biasa karena kandungan unsur hara kalium dan mikroorganisme pelarut fosfatnya."\nDraf Abstrak Siswa: "Penelitian ini bertujuan mengetahui pengaruh pupuk organik cair limbah buah terhadap sawi. Kami membagi tanaman menjadi 2 kelompok dengan 3 dosis berbeda selama 21 hari menggunakan Rancangan Acak Lengkap."',
        asked: '(a) Parafrasakan pernyataan Hidayat (2023) secara sah untuk Bab II Tinjauan Pustaka; (b) Analisis dua komponen wajib yang masih hilang dari draf abstrak siswa tersebut.',
        question:
          'Buatlah kalimat parafrasa non-plagiat dari kutipan Hidayat (2023), lalu evaluasi bagian apa yang belum lengkap pada draf abstrak siswa di atas!',
        solution:
          '1. Parafrasa Sah untuk Bab II:\n' +
          '   "Fermentasi limbah buah nanas menjadi pupuk organik cair berpotensi memacu pertumbuhan vegetatif sawi hampir sepertiga lebih tinggi selama masa tanam tiga pekan dibanding kontrol tanpa pupuk, berkat ketersediaan kalium dan bakteri pelarut fosfat di dalamnya (Hidayat, 2023)."\n' +
          '   (Struktur klausa sebab-akibat diubah, istilah disintesis tepat tanpa memalsukan angka 28% ≈ hampir sepertiga atau tetap mempertahankan angka terukur dengan kutipan jelas).\n' +
          '2. Audit Kelengkapan Draf Abstrak:\n' +
          '   Draf siswa baru memuat Komponen 1 (Tujuan) dan Komponen 2 (Metode). Dua komponen vital yang masih hilang adalah Komponen 3 (Hasil Utama kuantitatif/temuan spesifik antar-perlakuan) serta Komponen 4 (Simpulan utama dan 3–5 Kata Kunci di bawah paragraf abstrak).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b5_1',
        type: 'pilihan_ganda',
        prompt:
          'Di antara penulisan daftar pustaka berikut, manakah yang paling sesuai dengan konvensi gaya APA Edisi ke-7 untuk sumber berupa buku?',
        options: [
          'Prof. Dr. Rahmawati, S.Pd. (2022). Metodologi Penelitian Pendidikan SMA. Penerbit Cendekia: Bandung.',
          'Rahmawati. (2022). Metodologi penelitian pendidikan SMA. Penerbit Cendekia.',
          'Rahmawati, 2022, "Metodologi Penelitian Pendidikan SMA", Bandung: Penerbit Cendekia.',
          'Rahmawati. Metodologi Penelitian Pendidikan SMA. (2022). Penerbit Cendekia.',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pada standar APA, gelar akademik tidak ditulis, nama belakang diletakkan di depan, tahun di dalam tanda kurung setelah nama, judul memakai sentence case (hanya awal kalimat dan singkatan baku kapital), dan tidak perlu nama kota terbit lagi di APA edisi ke-7.',
      },
      {
        id: 'pq_b5_2',
        type: 'refleksi',
        prompt:
          'Mengapa menukar beberapa kata dalam kalimat peneliti lain dengan sinonim dari kamus tanpa mengubah struktur kalimat dan tanpa sitasi tetap dikategorikan sebagai plagiarisme?',
        answerKey:
          'Pembahasan: Tindakan tersebut termasuk plagiarisme mosaik (patchwriting) karena kerangka alur gagasan dan susunan sintaksisnya masih menjiplak karya asli, sementara ide ilmiahnya pun diakui seolah milik penulis sendiri akibat ketiadaan sitasi.',
      },
      {
        id: 'pq_b5_3',
        type: 'refleksi',
        prompt:
          'Sebutkan perbedaan fungsi utama antara Bab I (Latar Belakang Masalah) dan Bab II (Tinjauan Pustaka) dalam sebuah KTI!',
        answerKey:
          'Pembahasan: Bab I memaparkan urgensi persoalan nyata dan kesenjangan antara kondisi ideal dengan fakta lapangan hingga memunculkan rumusan masalah; sedangkan Bab II mengulas teori ilmiah, konsep variabel, serta temuan penelitian terdahulu yang menjadi landasan dalam menjawab masalah tersebut.',
      },
    ],
    teacherVoiceScript:
      'Memasuki pertemuan kelima ini, seluruh bekal penulisan kritis bermuara pada penyusunan Karya Tulis Ilmiah. Kita membedah cara menulis abstrak padat bermakna, menyusun tinjauan pustaka melalui teknik parafrasa anti-plagiarisme, dan merapikan sitasi bergaya APA.',
  }),

  defineRichChapter({
    id: 'ch_b6',
    meetingNumber: 6,
    title: 'Kuis Evaluasi & Seminar Presentasi Karya Tulis Ilmiah',
    subTopic: 'Teknik Presentasi Visual Ilmiah, Komunikasi Pertahanan Argumen & Refleksi Literasi Akademik',
    type: 'kuis',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Merancang salindia (slide) presentasi seminar KTI yang ringkas, berbasis visualisasi grafik/tabel, dan bebas dinding teks (wall of text).',
      'Mempertahankan metodologi, validitas temuan, serta batas penelitian secara tenang dan objektif dalam sesi tanya jawab panel penguji.',
      'Merefleksikan keterpaduan keterampilan membaca kritis, menulis efektif, menyunting ejaan, dan berargumen lisan dari Pertemuan 1 hingga Pertemuan 6.',
    ],
    introBridge:
      'Sebagai penutup rangkaian pembelajaran Bahasa Indonesia Semester Ini—melanjutkan penyusunan naskah KTI pada Pertemuan ke-5 serta bekal argumentasi lisan dari Pertemuan ke-1 sampai ke-4—Pertemuan ke-6 memadukan seminar presentasi hasil penelitian secara lisan dengan evaluasi menyeluruh. Sebuah karya ilmiah belum selesai dampaknya sampai gagasannya dikomunikasikan secara jernih dan dipertanggungjawabkan di hadapan forum akademis.',
    detailedSections: [
      {
        heading: '1. Alih Wahana Naskah KTI Menjadi Presentasi Seminar Berdampak',
        body:
          'Kesalahan paling umum saat mempresentasikan KTI adalah memindahkan seluruh paragraf makalah ke dalam layar salindia lalu membacakannya kata demi kata (reading slides). Seminar ilmiah berdurasi terbatas (biasanya 7–10 menit pemaparan diikuti 5 menit tanya jawab) menuntut prinsip "Show Visuals, Speak Context": satu salindia cukup memuat satu gagasan inti dengan poin maksimal 5–6 baris frasa kunci (bukan paragraf panjang), didukung grafik batang/garis, diagram alur metode, atau foto bukti eksperimen beresolusi tinggi dengan ukuran huruf minimal 20–24 pt.',
        formulaOrNote: 'Alokasi Waktu Presentasi 8 Menit: Pembukaan & Urgensi Masalah (1,5 mnt) ➔ Tujuan & Metode (2 mnt) ➔ Hasil Kunci & Grafik Data (3 mnt) ➔ Simpulan & Keterbatasan Riset (1,5 mnt)',
      },
      {
        heading: '2. Strategi Menjawab Pertanyaan Penguji Secara Ilmiah & Jujur',
        body:
          'Dalam sesi diskusi seminar, penguji kerap menanyakan validitas sampel, variabel pengganggu yang belum dikendalikan, atau perbedaan temuan dibanding penelitian sebelumnya. Terapkan protokol komunikasi defensif-konstruktif: (1) Dengarkan pertanyaan hingga tuntas sambil mencatat kata kuncinya—jangan memotong; (2) Ucapkan terima kasih atas pertanyaan atau masukan penguji; (3) Jawab langsung ke inti pertanyaan dengan merujuk data Bab IV atau literatur Bab II; serta (4) Jika penguji menemukan keterbatasan nyata pada risetmu, akui secara jujur dan jadikan itu rekomendasi penelitian lanjutan ("Benar Bapak/Ibu, pada uji kali ini pengukuran hanya dilakukan selama 14 hari; untuk riset lanjutan kami merekomendasikan pemantauan hingga 30 hari"). Mengakui keterbatasan metodologi justru menaikkan kredibilitas ilmiah peneliti!',
        bulletPoints: [
          'Kuasai artikulasi vokal, jeda antarpoin (pause), dan kontak mata merata ke penguji maupun audiens.',
          'Siapkan salindia cadangan (appendix slides) berisi tabel data mentah atau rumus uji statistik untuk berjaga-jaga jika ditanyakan secara spesifik.',
        ],
      },
      {
        heading: '3. Sintesis Kompetensi Literasi Akademik Pertemuan 1–6',
        body:
          'Keenam pertemuan semester ini membentuk satu ekosistem utuh kecakapan abad ke-21: perumusan tesis & validasi data (P1) mendasari logika kalimat efektif bebas pleonasme (P2); keduanya diuji ketahanannya lewat debat lisan anti-sesat pikir (P3) dan ketajaman menilai karya orang lain melalui resensi (P4); kemudian dikristalkan menjadi laporan KTI berkaidah etis anti-plagiarisme (P5) sebelum dipertanggungjawabkan dalam seminar terbuka (P6).',
      },
    ],
    formulaSummary:
      'Prinsip Salindia Seminar = Maks 6 Poin Singkat/Slide + Visual Grafik Terbaca Jelas | Etika Jawab Penguji = Simak Utuh ➔ Apresiasi ➔ Jawab Berbasis Data ➔ Jujur Atas Limitasi',
    importantNote:
      'Saat tidak mengetahui jawaban teknis yang berada di luar ruang lingkup eksperimen kalian, JANGAN mengarang jawaban! Lebih terhormat menyatakan batasan penelitian saat ini dan menawarkan cara pengujiannya secara metodologis.',
    keyPoints: [
      'Salindia presentasi berfungsi sebagai jangkar visual bagi audiens, bukan naskah bacaan penyaji.',
      'Visualisasi tabel/grafik harus dilengkapi judul sumbu, satuan ukur, dan sorotan angka temuan paling signifikan.',
      'Sikap terbuka menerima kritik metodologis dari penguji mencerminkan integritas seorang peneliti muda sejati.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menyederhanakan Paragraf Makalah Menjadi Poin Salindia Presentasi',
        known: 'Teks makalah (72 kata): "Berdasarkan hasil pengukuran di laboratorium biologi selama dua minggu berturut-turut, tanaman kacang hijau yang disiram dengan pupuk organik cair berkonsentrasi 15% menunjukkan rata-rata pertambahan tinggi batang sebesar 24,5 sentimeter, sedangkan kelompok kontrol yang hanya diberi air keran biasa hanya tumbuh setinggi 16,2 sentimeter sehingga terjadi selisih peningkatan pertumbuhan sebesar 51,2 persen."',
        asked: 'Ubah paragraf tersebut menjadi tata letak isi 1 salindia presentasi yang ringkas, mudah dibaca dalam 5 detik, dan tentukan jenis visualisasinya.',
        question:
          'Rancang ulang teks makalah di atas menjadi poin ringkas pada salindia presentasi seminar KTI!',
        solution:
          '1. Judul Salindia (Kalimat Temuan Utama): "POC 15% Meningkatkan Tinggi Kacang Hijau +51,2% dalam 14 Hari"\n' +
          '2. Poin Ringkas (Maks 3 Baris):\n' +
          '   • Perlakuan POC 15%: rata-rata 24,5 cm\n' +
          '   • Kelompok Kontrol (air keran): rata-rata 16,2 cm\n' +
          '   • Periode uji lab: 14 hari pengukuran berulang\n' +
          '3. Elemen Visual: Grafik batang berdampingan (Kontrol 16,2 cm vs POC 15% 24,5 cm) disertai label "+51,2%" berwarna kontras di atas batang perlakuan.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Simulasi Pertahanan Argumen Terhadap Pertanyaan Kritis Penguji Seminar',
        known: 'Situasi Seminar: Kamu mempresentasikan survei kebiasaan baca digital 60 siswa di kelas XI MIPA saja, lalu menyimpulkan "Mayoritas pelajar SMA di Jakarta Barat lebih menyukai e-book dibanding buku cetak". Penguji bertanya: "Bagaimana kalian berani menyamaratakan kesimpulan untuk seluruh pelajar Jakarta Barat padahal seluruh responden kalian hanya berasal dari jurusan MIPA di satu sekolah?"',
        asked: 'Susun respons seminar yang santun, jujur terhadap batas metodologi, sekaligus menawarkan revisi rumusan simpulan yang tepat.',
        question:
          'Bagaimana cara menjawab kritik penguji tersebut secara profesional tanpa bersikap defensif berlebihan atau menyangkal fakta data?',
        solution:
          '1. Apresiasi & Pengakuan Jujur: "Terima kasih Bapak/Ibu penguji atas koreksi metodologis yang sangat tepat. Memang benar, sampel dalam riset awal ini baru menjangkau 60 responden siswa XI MIPA di satu sekolah sehingga belum merepresentasikan keragaman jurusan IPS maupun seluruh SMA se-Jakarta Barat."\n' +
          '2. Revisi Klaim Sesuai Batas Data: "Oleh sebab itu, kami akan segera merevisi cakupan simpulan di Bab V menjadi spesifik: \'Mayoritas responden siswa XI MIPA SMAN 25 Jakarta yang diteliti...\', dan mencantumkan keterbatasan jangkauan sampel tersebut sebagai saran bagi riset lanjutan dengan metode stratified random sampling lintas sekolah."',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_b6_1',
        type: 'pilihan_ganda',
        prompt:
          'Saat mempresentasikan Bab IV (Hasil dan Pembahasan) KTI dalam seminar berdurasi 8 menit, strategi manakah yang paling tepat diterapkan?',
        options: [
          'Membacakan seluruh angka dalam tabel lampiran dari baris pertama sampai baris kelima puluh secara urut.',
          'Menampilkan grafik temuan paling menonjol beserta penafsiran sebab-akibatnya dan menghubungkannya dengan rumusan masalah.',
          'Memperkecil ukuran huruf menjadi 10 pt agar seluruh naskah Bab IV termuat dalam satu salindia.',
          'Melewati bagian metode dan langsung membacakan daftar pustaka.',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Penyaji seminar perlu menyoroti grafik temuan kunci beserta makna analisisnya yang langsung menjawab rumusan masalah.',
      },
      {
        id: 'pq_b6_2',
        type: 'refleksi',
        prompt:
          'Apa perbedaan utama antara menjawab pertanyaan penguji secara defensif emosional dengan menjawab secara ilmiah objektif?',
        answerKey:
          'Pembahasan: Sikap defensif berusaha menutupi kekurangan penelitian dengan alasan yang dicari-cari atau menyalahkan penguji; sedangkan sikap ilmiah objektif berterima kasih atas masukan, merujuk bukti data/literatur dengan tenang, dan terbuka mengakui keterbatasan untuk perbaikan naskah.',
      },
      {
        id: 'pq_b6_3',
        type: 'refleksi',
        prompt:
          'Jika kalian harus mengaitkan kompetensi Debat Ilmiah (Pertemuan 3) dengan Seminar KTI (Pertemuan 6), kecakapan apa yang sama-sama terpakai di kedua forum tersebut?',
        answerKey:
          'Pembahasan: Keduanya menuntut kemampuan menyimak argumen lawan/penguji secara teliti, menyusun jawaban terstruktur berdasarkan bukti empiris, menjaga etika kesantunan berbahasa, serta menghindari sesat pikir seperti generalisasi berlebihan.',
      },
    ],
    teacherVoiceScript:
      'Selamat tiba di pertemuan keenam sekaligus evaluasi puncak Bahasa Indonesia semester ini. Hari ini kita berlatih menyajikan salindia seminar Karya Tulis Ilmiah secara visual dan ringkas serta menjawab pertanyaan penguji secara jujur, santun, dan berbasis bukti.',
  }),
];

export const BAHASA_INGGRIS_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_eng1',
    meetingNumber: 1,
    title: 'Analytical Exposition: Constructing Strong Thesis Statements & Logical Arguments',
    subTopic: 'Social Function, Generic Structure (Thesis–Arguments–Reiteration) & PEEL Paragraphing',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Analyze the social function and generic structure of an Analytical Exposition text (Thesis, Arguments, and Reiteration) within academic contexts.',
      'Formulate a clear, debatable, and focused thesis statement that introduces a writer\'s standpoint on contemporary issues.',
      'Construct cohesive supporting paragraphs using the PEEL framework (Point, Evidence, Explanation, Link) backed by credible data.',
    ],
    introBridge:
      'Welcome to Meeting 1 of Grade XI Academic English. In this opening module, we establish the foundation of persuasive academic writing through Analytical Exposition—texts designed to convince readers that a specific phenomenon or topic matters using reasoned arguments rather than emotional pressure. Mastering this structure prepares you directly for the grammatical features in Meeting 2, the comparison with Hortatory Exposition in Meeting 3, and live Parliamentary Debating in Meeting 4.',
    detailedSections: [
      {
        heading: '1. Social Function & Generic Structure of Analytical Exposition',
        body:
          'An Analytical Exposition text aims to persuade the reader or listener that a certain idea, phenomenon, or standpoint is valid and deserves serious attention. Crucially, unlike a Hortatory Exposition (which we will examine in Meeting 3), an Analytical Exposition stops at convincing the reader of *why* something is true or important—it does NOT command the reader to take specific actions ("should/must do...") in the final paragraph. Its generic structure follows three predictable stages:\n' +
          '1. Thesis: Introduces the topic, provides brief background context, and explicitly states the writer\'s position (standpoint) along with a preview of main reasons.\n' +
          '2. Arguments: Consists of two or more body paragraphs, each presenting one distinct logical reason supported by empirical evidence, research statistics, or expert testimony.\n' +
          '3. Reiteration (Conclusion): Restates the writer\'s thesis using fresh wording (paraphrase) and synthesizes the preceding arguments to leave a lasting intellectual impression.',
        formulaOrNote: 'Analytical Structure: Thesis (Standpoint) ➔ Arguments (Point + Evidence + Explanation) ➔ Reiteration (Restatement, NOT "Should/Must" Command)',
      },
      {
        heading: '2. Crafting a Debatable Thesis & The PEEL Paragraph Model',
        body:
          'A weak thesis merely announces a topic ("This essay is about renewable energy") or states an undeniable fact ("Solar panels use sunlight"). A strong academic thesis makes an arguable claim with clear scope ("Transitioning school campuses to rooftop solar microgrids significantly reduces long-term operational costs while serving as a living science laboratory for students"). Once the thesis is anchored, build each Argument paragraph via the PEEL method: Point (clear topic sentence linked to the thesis), Evidence (specific survey statistic, scientific fact, or verified example), Explanation (analytical commentary showing *how* the evidence proves your point), and Link (a closing bridge tying back to the overarching thesis).',
        bulletPoints: [
          'Avoid first-person informal fillers like "In my humble opinion, I think..." in formal academic exposition; let objective claims carry authority.',
          'Order arguments logically—either from strongest to supporting, or from local/individual impact to systemic/societal impact.',
        ],
      },
      {
        heading: '3. Evaluating Evidence Quality & Reiteration Precision',
        body:
          'Every strong exposition balances breadth with precision. Instead of vague generalizations ("many studies show..."), cite identifiable reports or mechanisms (e.g., sleep duration findings from pediatric associations or municipal waste percentages). In the Reiteration stage, resist copying your Thesis sentence verbatim; synthesize the logic of your arguments to demonstrate why your initial claim stands proven.',
      },
    ],
    formulaSummary:
      'Thesis Formula = [Specific Topic] + [Clear Arguable Claim] + [Preview of Core Reasons] | Body Paragraph = Point + Evidence + Explanation + Link (PEEL)',
    importantNote:
      'Remember the boundary between Analytical and Hortatory Exposition: if your concluding paragraph suddenly orders the government or readers to "immediately ban" or "must enact" a policy, you have shifted out of Analytical Reiteration into Hortatory Recommendation!',
    keyPoints: [
      'Analytical Exposition seeks intellectual agreement that a claim is true or significant, closing with Reiteration rather than a call-to-action command.',
      'An effective Thesis statement takes a clear, debatable stance rather than stating an obvious dictionary fact.',
      'The PEEL model ensures every Argument paragraph blends a focused claim with verifiable evidence and logical analysis.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Upgrading a Weak Topic Announcement into a Strong Thesis Statement',
        known: 'Draft sentence: "Online libraries are good and I will talk about why every high school needs them today."',
        asked: 'Rewrite this draft into a formal, debatable Analytical Exposition thesis statement with two clear supporting pillars.',
        question:
          'Identify the weaknesses in the draft sentence above and rewrite it into a strong academic thesis statement!',
        solution:
          '1. Weaknesses Identified: Uses conversational phrasing ("are good"), subjective first-person announcement ("I will talk about"), and lacks specific analytical reasoning.\n' +
          '2. Revised Academic Thesis: "Integrating curated digital libraries into senior high school curricula substantially expands equitable access to peer-reviewed scientific literature and fosters independent research literacy among students regardless of socioeconomic background."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Diagnosing Structural Gaps & Writing a Complete PEEL Argument Paragraph',
        known: 'Thesis: "Implementing daylight-maximizing architecture in modern school buildings enhances student academic concentration while lowering energy expenses."\nIncomplete Student Draft: "Natural sunlight is helpful in classrooms. Everyone likes bright rooms better than dark rooms. Electricity bills also go down when lights are off."',
        asked: 'Diagnose why the student draft fails as an analytical argument and rewrite it into a unified PEEL paragraph focusing on academic concentration.',
        question:
          'Analyze the shortcomings of the student draft above, then compose a complete PEEL paragraph supporting the cognitive concentration pillar of the thesis!',
        solution:
          '1. Structural Diagnosis: The student draft mixes two separate ideas (mood preference and electricity bills) in three lines, relies on an unsupported sweeping generalization ("everyone likes"), and contains zero physiological/empirical explanation.\n' +
          '2. Revised PEEL Paragraph:\n' +
          '   - [Point] First, ample natural daylight inside classrooms directly supports adolescent circadian regulation and sustained cognitive alertness.\n' +
          '   - [Evidence] Controlled architectural studies on secondary schools demonstrate that students learning in daylight-optimized rooms score higher in reading and mathematics assessments than peers in windowless spaces illuminated solely by fluorescent bulbs.\n' +
          '   - [Explanation] Exposure to full-spectrum morning sunlight suppresses excess daytime melatonin production and minimizes visual fatigue, enabling learners to stay focused across consecutive double-period classes.\n' +
          '   - [Link] Consequently, prioritizing daylight orientation in campus design serves as an evidence-based investment in classroom learning quality.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_eng1_1',
        type: 'pilihan_ganda',
        prompt:
          'Which sentence functions best as the Reiteration (final paragraph) of an Analytical Exposition text arguing that urban trees mitigate city heatwaves?',
        options: [
          'Therefore, the city mayor must immediately fine every building owner who refuses to plant ten trees before next month.',
          'In conclusion, expanding urban tree canopies clearly proves essential in reducing surface heat and safeguarding public respiratory comfort in dense cities.',
          'Once upon a time, our city was covered in lush green forests before concrete skyscrapers replaced them.',
          'First, let us examine how photosynthesis absorbs carbon dioxide during sunny afternoons.',
        ],
        correctIndex: 1,
        answerKey:
          'Answer: B. Option B paraphrases and reinforces the core analytical stance without issuing a Hortatory policy command (Option A) or shifting to Narrative (Option C).',
      },
      {
        id: 'pq_eng1_2',
        type: 'refleksi',
        prompt:
          'Why is presenting a statistic without an "Explanation" sentence considered an incomplete PEEL paragraph?',
        answerKey:
          'Explanation: Statistics alone do not explicitly connect themselves to your thesis; the Explanation sentence interprets what the numbers mean and demonstrates logically how they validate your topic claim.',
      },
      {
        id: 'pq_eng1_3',
        type: 'refleksi',
        prompt:
          'Transform the plain fact "Many Indonesian teenagers use smartphones every day" into a debatable Analytical Exposition thesis statement.',
        answerKey:
          'Sample Response: "Unregulated late-night smartphone usage among Indonesian adolescents poses a measurable risk to sleep architecture, emotional resilience, and next-day academic retention."',
      },
    ],
    teacherVoiceScript:
      'Hello Grade XI students of SMAN 25 Jakarta! In our first English meeting, we explore Analytical Exposition writing—learning how to craft sharp, debatable thesis statements, build evidence-driven PEEL paragraphs, and close with a synthesized reiteration.',
  }),

  defineRichChapter({
    id: 'ch_eng2',
    meetingNumber: 2,
    title: 'Language Features of Exposition: Internal Conjunctions, Passive Voice & Modality',
    subTopic: 'Causal/Contrastive Connectors, Objective Passive Constructions & Hedged Academic Modality',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: true,
    learningObjectives: [
      'Distinguish and apply internal conjunctions (additive, causal, contrastive, and temporal-ordering) accurately with standard English punctuation.',
      'Convert informal active sentences into formal Passive Voice structures to maintain an objective academic tone.',
      'Calibrate claim strength using appropriate modal verbs (can, may, should, might) and evaluative adjectives without overgeneralizing.',
    ],
    introBridge:
      'Building directly on Meeting 1 (Analytical Exposition: Thesis & PEEL Structure), having strong arguments is only half the task—how you link clauses and calibrate your academic tone determines how persuasive your essay reads. In Meeting 2, we master the signature language features of exposition: internal conjunctions, Passive Voice objectivity, and hedged modality, all of which become vital when comparing text genres in Meeting 3.',
    detailedSections: [
      {
        heading: '1. Internal Conjunctions & Punctuation Discipline (Avoiding Comma Splices)',
        body:
          'Exposition essays rely on logical transitions called Internal Conjunctions to signpost how one idea relates to another within the argument itself: Ordering/Additive (Firstly, Furthermore, In addition, Moreover), Causal (Consequently, Therefore, As a result, Due to + Noun Phrase vs Because + Clause), and Contrastive (However, Nevertheless, Whereas, Although). Pay close attention to English punctuation rules: conjunctive adverbs like "However" and "Therefore" CANNOT join two independent clauses with just a comma (that creates a comma splice error!). Always precede them with a period or semicolon and follow them with a comma: "...is rising; therefore, immediate adaptation is warranted."',
        formulaOrNote: 'Because + [Subject + Verb]  vs  Because of / Due to + [Noun Phrase] | Independent Clause ; however, Independent Clause.',
      },
      {
        heading: '2. Passive Voice & Nominalization for Academic Objectivity',
        body:
          'Academic exposition emphasizes processes, evidence, and outcomes rather than casual human actors ("people", "someone", "we"). Using Passive Voice (be + Past Participle V3) shifts focus smoothly onto the subject under investigation: instead of "People dump 60 tons of waste daily", write "Approximately 60 tons of untreated waste are discharged daily into local waterways." Combined with Mental Processes (verbs expressing evaluation/belief such as consider, demonstrate, indicate, recognize) and Simple Present Tense for general truths, Passive Voice elevates classroom essays into formal scholarly prose.',
        bulletPoints: [
          'Passive Formula across Tenses: Simple Present (is/are + V3) | Present Perfect (has/have been + V3) | Modal Passive (can/should be + V3).',
          'Use "by + agent" ONLY when the doer adds essential information; omit vague agents like "by people" or "by someone".',
        ],
      },
      {
        heading: '3. Calibrated Modality & Academic Hedging',
        body:
          'Overstating claims ("Online learning ALWAYS destroys social skills" or "This policy WILL solve 100% of pollution") makes an exposition vulnerable to instant counterexamples. Skilled writers apply Academic Hedging using measured modal verbs (may, might, could, can, tends to) and qualifiers (frequently, substantially, largely) alongside strong modals (must, ought to) reserved strictly for clear recommendations or logical necessities.',
      },
    ],
    formulaSummary:
      'Passive Voice: [Object] + is/are/has been/can be + V₃ | Causal Link: [Clause A]; consequently, [Clause B] | Hedging: may/can/tends to instead of always/never',
    importantNote:
      'Never write "Although it is expensive, but the project saves energy." In English, "Although" and "but" are NEVER used together in the same two-clause sentence—pick one subordinator or one coordinator!',
    keyPoints: [
      'Use "due to / because of" before noun phrases and "because / since" before full subject-verb clauses.',
      'Conjunctive adverbs ("however", "therefore", "moreover") require a period or semicolon before them when linking two complete sentences.',
      'Passive Voice removes vague personal pronouns ("we/people") and spotlights data, policies, or natural mechanisms.',
      'Academic hedging (may, can, substantially) protects analytical arguments from easy falsification.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Fixing Comma Splices, Double Conjunctions & Converting to Passive Voice',
        known: 'Faulty sentence 1: "Although renewable grids need high initial funding, but they reduce carbon emissions, therefore governments subsidize them."\nInformal sentence 2: "Researchers tested water samples in three rivers and they found high microplastic levels."',
        asked: 'Correct the grammar and punctuation of Sentence 1, and convert Sentence 2 into formal Passive Voice focused on the samples and findings.',
        question:
          'Repair the grammatical errors in Sentence 1 and transform Sentence 2 into formal academic Passive Voice!',
        solution:
          '1. Repairing Sentence 1:\n' +
          '   - Remove the redundant "but" after "Although".\n' +
          '   - Replace the comma before "therefore" with a semicolon (;) and add a comma after "therefore".\n' +
          '   - Corrected Sentence: "Although renewable grids require high initial funding, they reduce carbon emissions; therefore, governments subsidize their adoption."\n' +
          '2. Transforming Sentence 2 into Passive Voice:\n' +
          '   "Water samples from three rivers were tested, and elevated microplastic concentrations were identified."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Refining Overgeneralized Claims with Hedged Modality & Internal Conjunctions',
        known: 'Overstated paragraph: "Because the rapid urbanization, Jakarta traffic always makes students fail at school. People must ban all private cars tomorrow so air quality becomes 100% pure immediately."',
        asked: 'Identify four linguistic flaws (prepositional phrase grammar, absolute overgeneralization, informal noun, uncalibrated modality) and rewrite the paragraph into polished academic exposition.',
        question:
          'Critique the linguistic and logical flaws in the draft paragraph above and produce a refined academic revision!',
        solution:
          '1. Linguistic Critique:\n' +
          '   - "Because the rapid urbanization" incorrectly uses "Because" before a noun phrase instead of "Because of" or "Due to".\n' +
          '   - "always makes students fail" and "100% pure immediately" are indefensible absolute generalizations lacking hedging.\n' +
          '   - "People" is overly informal and vague for policy discourse.\n' +
          '2. Polished Academic Revision:\n' +
          '   "Due to rapid urbanization, severe traffic congestion frequently induces morning fatigue among commuters, which may undermine students\' classroom concentration. Furthermore, expanding integrated electric public transit alongside congestion pricing could substantially lower particulate emissions over time, rather than relying on abrupt, impractical bans on private vehicles."',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_eng2_1',
        type: 'pilihan_ganda',
        prompt:
          'Choose the sentence that demonstrates completely accurate English grammar, passive voice, and conjunction punctuation:',
        options: [
          'Due to the lab equipment was outdated, accurate titration readings could not be obtained.',
          'Although several sensors malfunctioned during the trial, consistent baseline data were recorded; consequently, the experiment remains valid.',
          'The solar panels are install on the roof, however, the battery storage still needs expansion.',
          'Because of heavy rainfall flooded the field, so the outdoor science exhibition was postponed.',
        ],
        correctIndex: 1,
        answerKey:
          'Answer: B. Option B correctly uses "Although" without "but", uses plural passive "data were recorded", and links the second independent clause via "; consequently,".',
      },
      {
        id: 'pq_eng2_2',
        type: 'refleksi',
        prompt:
          'Explain why transforming "Schools should install filtered water stations" into "Filtered water stations should be installed across school corridors" improves register in an objective report.',
        answerKey:
          'Explanation: The Passive Voice places the policy object ("Filtered water stations") in the thematic subject position, keeping the paragraph centered on infrastructure solutions rather than repeatedly naming "schools" as the grammatical subject.',
      },
      {
        id: 'pq_eng2_3',
        type: 'refleksi',
        prompt:
          'Combine these two ideas using a causal connector and proper punctuation without creating a comma splice: (1) Youth literacy programs improve critical media evaluation. (2) Misinformation spreads less rapidly.',
        answerKey:
          'Sample Answer: "Youth literacy programs strengthen critical media evaluation; as a result, online misinformation tends to spread less rapidly."',
      },
    ],
    teacherVoiceScript:
      'Building on our essay structure from Meeting 1, today in Meeting 2 we refine your English exposition toolkit: mastering internal conjunctions without comma splices, shifting into objective Passive Voice, and calibrating claims with academic modality.',
  }),

  defineRichChapter({
    id: 'ch_eng3',
    meetingNumber: 3,
    title: 'Hortatory vs Analytical Exposition: Evidence Integration & Persuasive Reiteration',
    subTopic: 'Distinguishing Reiteration vs Recommendation, Action Modals & Evidence Synthesis',
    type: 'video',
    duration: '24 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Compare and contrast the communicative purpose, concluding structure, and modal choices of Analytical vs Hortatory Exposition texts.',
      'Integrate external evidence seamlessly using reporting verbs (asserts, demonstrates, cautions) and balanced paraphrasing.',
      'Compose targeted, actionable Recommendation paragraphs for Hortatory Exposition while preserving cohesive Reiteration in Analytical texts.',
    ],
    introBridge:
      'Continuing from Meeting 2 (Language Features of Exposition), where we mastered modality and internal conjunctions, we now examine how those exact linguistic choices divide persuasive writing into two major genres: Analytical Exposition versus Hortatory Exposition. Knowing when to conclude with analytical Reiteration versus actionable Recommendation prepares you to frame policy motions persuasively in Meeting 4\'s Academic Debate.',
    detailedSections: [
      {
        heading: '1. Core Comparison: Analytical Exposition vs Hortatory Exposition',
        body:
          'Both genres share identical opening and middle architectures—a Thesis stating the writer\'s stance followed by evidence-backed Arguments—and both use Simple Present Tense alongside internal conjunctions. Their decisive divergence lies in the Communicative Purpose and the Final Stage:\n' +
          '• Analytical Exposition aims to persuade readers that an idea or situation is *true/important* ("Why X matters"). Its final paragraph is Reiteration, which restates the thesis in synthesized wording without telling readers what to do.\n' +
          '• Hortatory Exposition aims to persuade readers that something *should or should not be done* ("Why action X must be taken"). Its final paragraph is Recommendation, explicitly urging authorities, communities, or readers to execute specific actions using persuasive deontic modals (should, must, ought to, had better) and imperative-like policy verbs (encourage, implement, subsidize).',
        formulaOrNote: 'Analytical Ending = Reiteration ("Thus, X undeniably plays a vital role...") | Hortatory Ending = Recommendation ("Therefore, schools should adopt X by...")',
      },
      {
        heading: '2. Smooth Evidence Integration & Academic Reporting Verbs',
        body:
          'In both Analytical and Hortatory texts, dropping a raw statistic or quote abruptly without framing weakens flow ("quote-bombing"). Integrate evidence using the Sandwich Technique: introduce the source with a precise Reporting Verb reflecting attitude—neutral (reports, notes, observes), supportive (demonstrates, confirms, establishes), or cautionary (warns, highlights, challenges)—then present the paraphrased evidence, and follow immediately with analytical commentary linking it to your argument.',
        bulletPoints: [
          'High-precision reporting verbs: "According to Ministry of Health data...", "Longitudinal surveys demonstrate that...", "Environmental economists caution against...".',
          'Never leave a quote or statistic as a standalone sentence at the end of a paragraph without interpreting its implication.',
        ],
      },
      {
        heading: '3. Writing Specific Recommendations vs Vague Appeals',
        body:
          'A weak Hortatory Recommendation says vaguely: "So we should all care about the earth and be better people." An impactful Recommendation names *who* should act, *what* concrete mechanism should be implemented, and *what outcome* is expected: "Consequently, municipal education boards ought to allocate dedicated funding for campus composting units and embed waste-audit modules into annual student orientation."',
      },
    ],
    formulaSummary:
      'Genre Switch Diagnostic: Same Thesis + Same Evidence Arguments ➔ Check Final Stage: Restates Claim = Analytical (Reiteration) | Urges Policy Action ("should/must") = Hortatory (Recommendation)',
    importantNote:
      'In reading comprehension exams (including UTBK Literasi Bahasa Inggris), always examine the concluding paragraph FIRST when asked to classify whether a text is Analytical or Hortatory Exposition, and note who the intended target of action is!',
    keyPoints: [
      'Analytical Exposition ends with Reiteration to reinforce belief; Hortatory Exposition ends with Recommendation to motivate concrete action.',
      'Reporting verbs like "demonstrates", "reveals", and "cautions" clarify how strongly a cited study backs your argument.',
      'Actionable Hortatory recommendations specify the actor, concrete policy step, and intended benefit.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Classifying Text Excerpts & Converting Reiteration into Recommendation',
        known: 'Excerpt Ending A: "Based on these ecological and economic benefits, urban vertical farming undeniably represents a resilient food-production model for densely populated cities."\nGoal: Adapt Excerpt A from an Analytical Reiteration into a sharp Hortatory Recommendation.',
        asked: 'Identify the genre of Excerpt A and rewrite it into a specific Hortatory Recommendation paragraph.',
        question:
          'Classify Excerpt A above, then rewrite it so that the text functions as a Hortatory Exposition!',
        solution:
          '1. Classification: Excerpt A is an Analytical Exposition ending (Reiteration) because it affirms the validity of vertical farming without issuing any behavioral or policy command.\n' +
          '2. Adapted Hortatory Recommendation: "Therefore, municipal planners and local schools should convert underutilized rooftop spaces into subsidized hydroponic vertical gardens, while providing technical workshops so urban communities can actively reduce household reliance on long-distance food supply chains."',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Synthesizing Dual Evidence Sources into a Hortatory Policy Argument',
        known: 'Source 1 (School Nutrition Audit, 2024): 64% of sugary beverages sold around campuses exceed daily recommended added-sugar limits.\nSource 2 (Pediatric Study, 2023): Replacing sugary drinks with accessible chilled water fountains lowers afternoon student fatigue without lowering student cafeteria satisfaction.',
        asked: 'Combine both sources using reporting verbs into one cohesive Hortatory argument + Recommendation snippet without "quote-bombing".',
        question:
          'Integrate both research findings smoothly using reporting verbs to compose a persuasive Hortatory argument and concluding recommendation!',
        solution:
          '1. Integrated Body Argument: "Current campus beverage trends demand immediate nutritional intervention. A 2024 school nutrition audit reveals that 64% of sweetened drinks marketed near campuses exceed daily safe sugar thresholds, accelerating mid-afternoon energy crashes. Fortunately, pediatric trials from 2023 demonstrate that substituting sugary beverages with free chilled water dispensers curtails afternoon fatigue while maintaining student cafeteria satisfaction, proving that healthier options need not sacrifice student enjoyment."\n' +
          '2. Targeted Recommendation Closing: "Accordingly, school administrations ought to phase out high-sugar drinks in campus canteens and install filtered refill stations across every floor prior to the upcoming academic term."',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_eng3_1',
        type: 'pilihan_ganda',
        prompt:
          'Read this closing sentence: "Considering the mounting e-waste hazard, electronics manufacturers must establish accessible take-back recycling kiosks, and consumers should repair devices before upgrading." This passage belongs to...',
        options: [
          'Analytical Exposition (Reiteration)',
          'Hortatory Exposition (Recommendation)',
          'Descriptive Report (Classification)',
          'Narrative Resolution',
        ],
        correctIndex: 1,
        answerKey:
          'Answer: B (Hortatory Exposition). The presence of deontic action modals ("must establish", "should repair") urging specific actors to take action defines a Hortatory Recommendation.',
      },
      {
        id: 'pq_eng3_2',
        type: 'refleksi',
        prompt:
          'Compare how "must/ought to" functions in a Hortatory Recommendation versus how "may/demonstrates" functions inside the body Arguments of an Analytical Exposition.',
        answerKey:
          'Explanation: Inside Analytical body paragraphs, "may" and "demonstrates" calibrate factual likelihood objectively based on evidence; in a Hortatory Recommendation, "must" and "ought to" express moral or policy obligation urging the reader or institution to act.',
      },
      {
        id: 'pq_eng3_3',
        type: 'refleksi',
        prompt:
          'Why is naming a specific actor (e.g., "city transit authorities") superior to writing "everyone must do something" in a Hortatory conclusion?',
        answerKey:
          'Explanation: Naming a specific accountable actor turns a vague wish into a practical, actionable solution, showing clear understanding of how real-world policies operate.',
      },
    ],
    teacherVoiceScript:
      'Continuing from our language-feature toolkit in Meeting 2, Meeting 3 contrasts Analytical and Hortatory Exposition. Today you will learn how concluding paragraphs shift from reasoned reiteration to actionable policy recommendations, and how reporting verbs weave evidence smoothly into arguments.',
  }),

  defineRichChapter({
    id: 'ch_eng4',
    meetingNumber: 4,
    title: 'Academic Debating: Parliamentary Motion Framing, Rebuttals & Points of Information',
    subTopic: 'Asian/British Parliamentary Structure, AREL Arguments, Rebuttal Clashes & POI Etiquette',
    type: 'kuis',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Analyze motion framing, burden of proof, and speaker roles for Government (Proposition) vs Opposition teams in parliamentary debate.',
      'Construct structured spoken arguments using the AREL model (Assertion, Reasoning, Evidence, Link-back) within strict time limits.',
      'Deliver sharp, respectful Rebuttals and concise 15-second Points of Information (POIs) without committing logical fallacies.',
    ],
    introBridge:
      'Culminating our persuasion journey from Meetings 1–3—where we built Analytical theses, refined Academic English grammar/modality, and evaluated Hortatory policy recommendations—Meeting 4 brings all those skills alive in real-time spoken interaction: Academic Parliamentary Debating. Here you convert written PEEL logic into rapid AREL speeches, frame policy motions fairly, and challenge opposing speakers constructively.',
    detailedSections: [
      {
        heading: '1. Understanding Parliamentary Motions, Burden of Proof & Fair Framing',
        body:
          'Academic parliamentary debate (such as WSDC or Asian Parliamentary formats common in Indonesian SMA competitions) centers on a formal Motion beginning with "This House Would..." (THW — a policy proposal requiring a concrete action plan/mechanism) or "This House Believes That..." (THBT — a value judgment weighing principles and harms). The Government (Proposition) bears the initial Burden of Proof: Speaker 1 must define key terms fairly (no unfair "squirreling" or self-serving definitions), identify the status quo problem, and present a workable mechanism if it is a THW motion. The Opposition does not merely say "no"; they clash directly with the Government\'s core assumptions, expose unintended harms, or propose a superior alternative status-quo reform (counter-prop).',
        formulaOrNote: 'Spoken Argument Engine (AREL): Assertion (Headline Claim) ➔ Reasoning (Why/Mechanism) ➔ Evidence (Real-World Example/Data) ➔ Link-Back (Why this wins the debate)',
      },
      {
        heading: '2. Executing Effective Rebuttals & Weighing Impacts',
        body:
          'A winning debate speech never delivers a pre-written monologue ignoring the other bench. Every speaker from Opposition 1 onward must prioritize Direct Rebuttal against the strongest—not weakest—case of the opposing side. Use the "Even If" strategic layering: first prove the opponent\'s premise is empirically false; second, argue *"Even if their premise were partially true, the harm on our side outweighs it in scale, reversibility, or vulnerability of affected groups."* Signpost cleanly ("I have two points of rebuttal before moving to my constructive extension...") so adjudicators can track every clash.',
        bulletPoints: [
          'Signposting Phrases: "Moving to my first clash regarding economic feasibility...", "To directly refute the Prime Minister\'s claim that...".',
          'Whip / Reply Speeches: Summarize the 2–3 decisive thematic clashes of the whole round and prove why your bench prevailed, without adding brand-new substantive arguments.',
        ],
      },
      {
        heading: '3. Points of Information (POIs) & Parliamentary Decorum',
        body:
          'Between the first and final minute of a speech (outside protected time), opposing debaters may stand and politely offer a Point of Information ("Point of information, Sir/Madam?" or "On that point?"). The speaker holding the floor chooses whether to accept or decline respectfully ("No, thank you" or "Yes, please"). An effective POI lasts under 15 seconds and targets an immediate logical contradiction or missing mechanism—never a long speech in disguise.',
      },
    ],
    formulaSummary:
      'THW Motion = Needs Mechanism + Comparison vs Status Quo | Rebuttal Layering = [Deny Premise] + ["Even If" Impact Weighing] | POI = ≤15s Sharp Question',
    importantNote:
      'Never decline ALL Points of Information during a speech, and never accept four in a row! Accepting 1 to 2 POIs shows confidence and engagement with the opposing bench without surrendering control of your speech time.',
    keyPoints: [
      'THW policy motions require Proposition to specify a realistic mechanism (who acts, how it is funded/enforced), whereas THBT value motions weigh competing moral or practical principles.',
      'The AREL spoken framework keeps timed speeches organized and easy for adjudicators to follow.',
      'Strategic "Even If" rebuttal combined with impact weighing (scale, severity, vulnerability) defeats opposing arguments on multiple levels.',
      'Concise 15-second POIs expose contradictions cleanly without violating parliamentary courtesy.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Framing a Policy Motion & Crafting a 15-Second POI',
        known: 'Motion: "This House Would replace traditional numerical letter grades in Grades 1–9 with descriptive narrative feedback."\nProposition 1 claims: "Removing grades will completely eliminate all student stress overnight and make every student love every subject equally."',
        asked: '(a) Write a balanced Proposition Mechanism for this motion; (b) Draft one sharp <15-second POI from Opposition challenging Proposition 1\'s exaggerated claim.',
        question:
          'Outline a realistic Proposition mechanism for this debate motion and compose an incisive 15-second POI targeting the exaggeration above!',
        solution:
          '1. Realistic Proposition Mechanism:\n' +
          '   - Applies to primary and junior secondary schools (Grades 1–9), replacing raw percentages/ranks with rubric-based skill mastery descriptors (e.g., "Emerging", "Proficient", "Advanced") plus personalized teacher narrative comments, while keeping diagnostic quizzes solely for teacher feedback.\n' +
          '2. Concise Opposition POI (under 15 seconds):\n' +
          '   "Thank you. If descriptive narratives still classify students into proficiency tiers—and university-track anxiety still awaits in high school—how does merely renaming numbers into adjectives eliminate academic stress?"',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Executing Two-Layer "Even If" Rebuttal & Impact Weighing',
        known: 'Motion: "This House Would subsidize high-speed rural internet before expanding urban 5G networks."\nOpposition argues: "Urban centers generate 70% of national digital GDP; slowing urban 5G starves tech startups of revenue needed to fund rural infrastructure later."',
        asked: 'Construct a two-layer Government rebuttal using "Even If" framing and impact weighing (vulnerability & marginal utility).',
        question:
          'Formulate a structured two-layer rebuttal from the Government bench that directly answers Opposition\'s economic GDP argument!',
        solution:
          '1. Layer 1 — Challenging the Premise (Empirical Feasibility): "First, Opposition assumes urban centers lack functional broadband without immediate 5G expansion. In reality, major Indonesian cities already possess high-density 4G and fiber-optic networks sufficient for startup operations; 5G offers an incremental convenience gain rather than an existential necessity."\n' +
          '2. Layer 2 — "Even If" & Marginal Impact Weighing: "Second, even if urban startups capture slightly faster revenue growth under 5G, we weigh marginal utility and human vulnerability. Going from zero reliable internet to baseline broadband unlocks online education, telemedicine, and e-commerce access for millions of rural students for the first time—an irreversible, life-altering leap that far outweighs upgrading an already connected urban user from 4G to 5G."',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_eng4_1',
        type: 'pilihan_ganda',
        prompt:
          'In a parliamentary debate on the motion "This House Would require all public high schools to publish annual carbon footprint audits", what is the Opposition team\'s strongest strategic duty?',
        options: [
          'Agree completely with Proposition to show good manners and harmony.',
          'Attack the personal accent of the Prime Minister to distract the adjudicator.',
          'Expose administrative burdens, questionable audit accuracy, or propose more cost-effective environmental alternatives without high audit costs.',
          'Introduce completely unrelated topics about sports competitions.',
        ],
        correctIndex: 2,
        answerKey:
          'Answer: C. Strong Opposition clashes with the cost-benefit feasibility of the mechanism and offers comparative analysis against alternatives.',
      },
      {
        id: 'pq_eng4_2',
        type: 'refleksi',
        prompt:
          'Why is "squirreling" (defining a motion narrowly in an absurd, self-serving way, such as defining "public transport" to mean only school bicycles) penalized in academic debating?',
        answerKey:
          'Explanation: Squirreling violates fair-play rules because it destroys the common ground intended by the motion, unfairly trapping the Opposition with an artificial topic no reasonable person expected to debate.',
      },
      {
        id: 'pq_eng4_3',
        type: 'refleksi',
        prompt:
          'How do the written PEEL structure (Meeting 1) and Academic Hedging (Meeting 2) help you sound more credible as a speaker during a live parliamentary debate?',
        answerKey:
          'Explanation: PEEL trains speakers to back every spoken assertion with clear reasoning and real evidence (AREL), while Academic Hedging prevents speakers from making absolute ("always/never") claims that opposing debaters can easily dismantle via POIs.',
      },
    ],
    teacherVoiceScript:
      'Welcome to our culminating English Meeting 4: Academic Debating! Today we bring together thesis framing, precise grammar, and persuasive evaluation into live parliamentary debate—structuring AREL arguments, weighing rebuttal impacts, and delivering razor-sharp Points of Information.',
  }),
];
