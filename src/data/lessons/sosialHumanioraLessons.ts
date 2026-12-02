import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const SEJARAH_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_sej1',
    meetingNumber: 1,
    title: 'Politik Etis & Lahirnya Kaum Terpelajar: Kebangkitan Nasional Budi Utomo 1908',
    subTopic: 'Trilogi Van Deventer, Pergeseran Perlawanan Fisik-Kedaerahan ke Organisasi Modern & Peran STOVIA',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menganalisis latar belakang lahirnya Politik Etis (1901) serta dampak kontradiktif penyimpangannya bagi rakyat Hindia Belanda.',
      'Membedakan strategi perjuangan sebelum tahun 1908 (bersifat fisik, kedaerahan, sporadis, bergantung pemimpin kharismatik) dengan strategi sesudah 1908 (organisasi modern, terdidik, sistematis).',
      'Menjelaskan proses pendirian Budi Utomo tanggal 20 Mei 1908 oleh dr. Sutomo dan mahasiswa STOVIA beserta peran dr. Wahidin Sudirohusodo.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Sejarah Indonesia Kelas XI ini, kita memasuki babak paling menentukan dalam pembentukan bangsa modern: Kebangkitan Nasional tahun 1908. Di sini kita menelusuri bagaimana kebijakan Politik Etis kolonial justru melahirkan golongan terpelajar pribumi yang menyadari ketertindasan bangsanya—fondasi historis yang pada Pertemuan ke-2 berkembang menjadi organisasi massa radikal-kooperatif seperti Sarekat Islam dan PNI, hingga mencapai konsolidasi pemuda pada Pertemuan ke-3 dan ke-4.',
    detailedSections: [
      {
        heading: '1. Politik Etis (Trilogi Van Deventer) & Ironi Sejarah Kolonial',
        body:
          'Memasuki akhir abad ke-19, kritik kaum humanis Belanda (seperti C.Th. van Deventer melalui artikel "Een Eereschuld" / Utang Kehormatan tahun 1899 dan Pieter Brooshooft) menyoroti penderitaan rakyat pribumi akibat Tanam Paksa dan eksploitasi ekonomi liberal. Melalui Pidato Ratu Wilhelmina tahun 1901, pemerintah kolonial menerapkan Politik Etis dengan tiga program utama (Trilogi Van Deventer): Irigasi (pembangunan saluran pengairan), Edukasi (pembukaan sekolah bagi bumiputra seperti HIS, MULO, OSVIA, dan STOVIA), serta Emigrasi/Transmigrasi (pemindahan penduduk Jawa ke Sumatra).\n' +
          'Namun dalam praktiknya, program ini diselewengkan demi kepentingan kapitalis kolonial: irigasi dialirkan terutama untuk mengairi perkebunan tebu dan tembakau milik swasta Eropa, emigrasi menyediakan kuli murah di perkebunan Sumatra Timur, dan edukasi dibatasi untuk mencetak pegawai rendahan berupah murah. Meskipun begitu, program Edukasi memunculkan efek bumerang tak terduga: lahirnya kaum cendekiawan muda yang menguasai bahasa asing, memahami gagasan demokrasi-nasionalisme, dan menyadari ketidakadilan kolonialisme.',
        formulaOrNote: 'Pergeseran Paradigma 1908: Sebelum 1908 (Fisik, Kedaerahan, Kharismatik) ➔ Sesudah 1908 (Organisasi Modern, Intelektual, Terstruktur, Berkesinambungan)',
      },
      {
        heading: '2. Berdirinya Budi Utomo (20 Mei 1908) & Dinamika Internalnya',
        body:
          'Gagasan awal penghimpunan dana beasiswa (Studiefonds) bagi pelajar Jawa dipropagandakan oleh dr. Wahidin Sudirohusodo ke berbagai daerah, lalu mendapat sambutan hangat dari para mahasiswa sekolah kedokteran bumiputra STOVIA di Batavia—khususnya Sutomo, Gunawan Mangunkusumo, dan Suraji. Pada tanggal 20 Mei 1908, mereka resmi mendirikan organisasi modern pertama beranggaran dasar tertulis, kepengurusan tetap, dan program kerja terstruktur bernama Budi Utomo.\n' +
          'Pada Kongres Pertama di Yogyakarta (Oktober 1908), muncul dua kecenderungan gagasan: golongan muda (seperti dr. Cipto Mangunkusumo) menghendaki Budi Utomo berjuang di ranah politik menyeluruh lintas suku, sedangkan golongan tua-priyayi (R.T. Tirtokusumo sebagai ketua terpilih) lebih mengutamakan bidang sosial-budaya dan pendidikan bagi masyarakat Jawa-Madura. Walau jangkauannya masih berorientasi etnis Jawa-Madura dan berhaluan kooperatif, 20 Mei diperingati sebagai Hari Kebangkitan Nasional karena menjadi pelopor berdirinya organisasi pergerakan lain.',
        bulletPoints: [
          'Ciri organisasi modern pasca-1908: memiliki Anggaran Dasar/Anggaran Rumah Tangga (AD/ART), keanggotaan tercatat, rapat anggota/kongres, serta tidak bubar ketika satu tokoh wafat atau ditangkap.',
          'Semangat kebangkitan di Asia (kemenangan Jepang atas Rusia 1905 dan gerakan Sun Yat-sen di Tiongkok) turut membakar kepercayaan diri pelajar Hindia Belanda.',
        ],
      },
      {
        heading: '3. Konteks Kesinambungan Menuju Pergerakan Nasional Menyeluruh',
        body:
          'Jika Budi Utomo menjadi pemantik awal di kalangan pelajar dan priyayi Jawa, kesadaran bahwa persatuan harus melampaui sekat etnis maupun kelas sosial segera memicu lahirnya organisasi berbasis ekonomi kerakyatan, agama, hingga partai politik nasionalis penuh yang akan kita kupas tuntas pada Pertemuan ke-2.',
      },
    ],
    formulaSummary:
      'Trilogi Politik Etis (1901): Irigasi · Edukasi · Emigrasi | Tonggak 20 Mei 1908: Budi Utomo (Sutomo, STOVIA, gagasan dr. Wahidin) = Pelopor Organisasi Modern Pergerakan Nasional',
    importantNote:
      'Hindari kesalahpahaman bahwa Budi Utomo langsung menuntut Indonesia Merdeka secara politik sejak 1908! Pada fase awal, fokus utama Budi Utomo adalah memajukan pengajaran, kebudayaan, dan kesejahteraan sosial; perjuangan politik "Indonesia Merdeka" secara eksplisit dipelopori oleh Indische Partij (1912) dan PNI (1927).',
    keyPoints: [
      'Penyimpangan Politik Etis menguntungkan perkebunan swasta Belanda, namun celah Edukasi tetap melahirkan golongan intelektual kritis bumiputra.',
      'Perbedaan utama perjuangan sesudah 1908 terletak pada bentuk organisasi modern berbadan hukum/tertulis yang digerakkan kaum terpelajar.',
      'dr. Wahidin Sudirohusodo bertindak sebagai penggagas awal dana beasiswa, sedangkan dr. Sutomo dan mahasiswa STOVIA mendirikan organisasi Budi Utomo.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Membandingkan Karakteristik Perjuangan Sebelum dan Sesudah Tahun 1908',
        known: 'Dua periode sejarah perlawanan terhadap kolonialisme Belanda: (1) Abad ke-19 (Perang Diponegoro, Perang Padri, Perang Aceh); (2) Awal Abad ke-20 pasca-1908 (Budi Utomo dkk.).',
        asked: 'Jelaskan tiga pembeda paling mendasar antara corak perjuangan kedua periode tersebut beserta penyebab kegagalan fase pra-1908.',
        question:
          'Bandingkan corak perjuangan bangsa Indonesia sebelum dan sesudah tahun 1908 ditinjau dari aspek bentuk perlawanan, cakupan wilayah, dan keberlanjutan kepemimpinan!',
        solution:
          '1. Bentuk Perlawanan: Sebelum 1908 mengandalkan kontak senjata fisik; sesudah 1908 mengandalkan organisasi modern, pers, kongres, dan diplomasi politik.\n' +
          '2. Cakupan Wilayah: Sebelum 1908 bersifat kedaerahan dan terpisah sehingga mudah diadu domba Belanda (devide et impera); sesudah 1908 perlahan mengarah pada solidaritas nasional lintas pulau.\n' +
          '3. Keberlanjutan Kepemimpinan: Sebelum 1908 bergantung pada figur kharismatik tunggal (raja/ulama) sehingga melemah ketika pemimpin tertangkap; sesudah 1908 dikelola kaum terpelajar melalui sistem kepengurusan organisasi yang dapat berganti pemimpin secara teratur.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis "Ironi Edukasi" Politik Etis sebagai Bumerang Kolonialisme',
        known: 'Pemerintah kolonial membuka sekolah-sekolah Barat dengan tujuan utama mencetak tenaga administrasi pribumi bergaji rendah dan mantri kesehatan untuk menghemat anggaran ekspatriat Eropa.',
        asked: 'Analisis mengapa investasi pendidikan kolonial tersebut justru berbalik mengancam kekuasaan Hindia Belanda sendiri.',
        question:
          'Mengapa program Edukasi dalam Politik Etis sering disebut sejarawan sebagai "senjata makan tuan" atau bumerang bagi pemerintah kolonial Hindia Belanda?',
        solution:
          '1. Terbukanya Akses Wacana Global: Penguasaan bahasa Belanda dan Inggris membuat pelajar bumiputra di STOVIA dan HBS membaca pemikiran pencerahan Eropa mengenai hak asasi manusia, kedaulatan rakyat, serta kesuksesan kemerdekaan bangsa lain.\n' +
          '2. Kesadaran Kesenjangan Rasial (Diskriminasi): Di dalam sistem pendidikan dan birokrasi kolonial, kaum terpelajar merasakan langsung perbedaan gaji, jabatan, dan status hukum kelas satu (Eropa) vs kelas tiga (Inlander), sehingga memicu kritik terhadap penindasan kolonial.\n' +
          '3. Terbentuknya Jaringan Lintas Daerah: Sekolah-sekolah di Batavia, Bandung, dan Surabaya mempertemukan pemuda terpelajar dari Jawa, Sumatra, Sulawesi, dan Maluku sehingga mencairkan sekat kesukuan dan menyemai cita-cita kebangsaan Indonesia.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej1_1',
        type: 'pilihan_ganda',
        prompt:
          'Meskipun berawal dari gagasan kalangan pelajar dan masih berorientasi memajukan masyarakat Jawa-Madura, tanggal berdirinya Budi Utomo (20 Mei 1908) ditetapkan sebagai Hari Kebangkitan Nasional karena...',
        options: [
          'Budi Utomo langsung menyatakan proklamasi kemerdekaan Indonesia di Batavia',
          'Budi Utomo merupakan organisasi modern pertama di Indonesia dengan sistem kepengurusan dan program terstruktur yang menginspirasi lahirnya pergerakan lainnya',
          'Seluruh anggotanya langsung melakukan perang gerilya melawan Gubernur Jenderal Belanda',
          'Belanda segera membubarkan seluruh perkebunan swasta setelah kongres Budi Utomo',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Budi Utomo menjadi pelopor cara berjuang baru berbasis organisasi modern yang terencana, bukan perlawanan senjata kedaerahan.',
      },
      {
        id: 'pq_sej1_2',
        type: 'refleksi',
        prompt:
          'Jelaskan bentuk penyimpangan nyata pada program Irigasi dan Emigrasi dalam pelaksanaan Politik Etis di Hindia Belanda!',
        answerKey:
          'Pembahasan: Irigasi lebih diutamakan mengairi lahan perkebunan ekspor swasta Eropa (tebu, tembakau) daripada sawah rakyat kecil, sedangkan emigrasi dijalankan untuk memasok tenaga kerja murah (kuli kontrak) ke perkebunan di Sumatra.',
      },
      {
        id: 'pq_sej1_3',
        type: 'refleksi',
        prompt:
          'Mengapa dr. Cipto Mangunkusumo memilih keluar dari kepengurusan awal Budi Utomo setelah Kongres I Yogyakarta (Oktober 1908)?',
        answerKey:
          'Pembahasan: Karena Cipto Mangunkusumo menginginkan Budi Utomo bergerak aktif di bidang politik untuk memperjuangkan nasib seluruh rakyat Hindia tanpa batas suku, sedangkan mayoritas pimpinan priyayi saat itu memilih jalur sosial-budaya kooperatif yang terbatas di Jawa-Madura.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Sejarah Indonesia kelas sebelas. Hari ini kita menelusuri awal Kebangkitan Nasional: bagaimana penyimpangan Politik Etis justru melahirkan kaum terpelajar STOVIA yang memelopori organisasi modern Budi Utomo pada dua puluh Mei seribu sembilan ratus delapan.',
  }),

  defineRichChapter({
    id: 'ch_sej2',
    meetingNumber: 2,
    title: 'Organisasi Pergerakan Radikal-Kooperatif: Sarekat Islam, Indische Partij & PNI',
    subTopic: 'Basis Massa Kerakyatan SI, Nasionalisme Inklusif Tiga Serangkai & Strategi Non-Kooperatif',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: true,
    learningObjectives: [
      'Menjelaskan transformasi Sarekat Dagang Islam (1911) menjadi Sarekat Islam (1912) sebagai organisasi massa lintas lapisan masyarakat pertama.',
      'Menganalisis konsep nasionalisme inklusif "Hindia untuk Orang Hindia" yang diusung Indische Partij oleh Tiga Serangkai.',
      'Membandingkan strategi Kooperatif (melalui Volksraad) dengan strategi Non-Kooperatif radikal (PI dan PNI pimpinan Soekarno).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 1 (Kebangkitan Nasional Budi Utomo 1908), keterbatasan Budi Utomo yang cenderung elitis-priyayi dan non-politik segera dilampaui oleh gelombang organisasi baru yang merangkul pedagang kecil, buruh, hingga kelompok Indo-Belanda dan pelajar di negeri Belanda. Pada Pertemuan ke-2 ini kita membedah pergeseran ideologi dari Sarekat Islam, Indische Partij, Perhimpunan Indonesia, hingga Partai Nasional Indonesia (PNI) yang membuka jalan bagi persatuan nasional di Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Sarekat Islam (SI): Organisasi Massa Kerakyatan & Perpecahan Ideologis',
        body:
          'Berawal dari Sarekat Dagang Islam (SDI) yang didirikan Haji Samanhudi di Surakarta (1911) untuk membela pedagang batik pribumi dari persaingan pedagang perantara bermodal besar serta penindasan kolonial, pada tahun 1912 di bawah kepemimpinan H.O.S. Tjokroaminoto nama organisasi diubah menjadi Sarekat Islam (SI) agar cakupannya merangkul seluruh umat dan rakyat pekerja di luar kalangan pedagang saja. Keanggotaannya meledak pesat menembus ratusan ribu hingga jutaan anggota di berbagai pulau.\n' +
          'Namun, infiltrasi tokoh berhaluan sosialis-komunis dari ISDV (seperti Semaun dan Darsono) ke cabang SI Semarang memicu ketegangan. Untuk menyelamatkan asas organisasi, ditetapkan Disiplin Partai (1921) yang melarang keanggotaan ganda, sehingga SI terbelah menjadi SI Putih (berhaluan Islam-nasionalis pimpinan Tjokroaminoto dan Agus Salim) dan SI Merah (berhaluan sosialis-komunis yang kelak menjadi Sarekat Rakyat).',
        formulaOrNote: 'Spektrum Strategi Pergerakan: Kooperatif (mau duduk di Dewan Rakyat/Volksraad, misal Budi Utomo, Parindra) vs Non-Kooperatif (menolak bekerja sama dengan institusi kolonial, percaya kekuatan sendiri: IP, PI, PNI)',
      },
      {
        heading: '2. Indische Partij (1912) & Pelopor Kemerdekaan Politik Terbuka',
        body:
          'Didirikan di Bandung pada 25 Desember 1912 oleh Tiga Serangkai—Ernest Douwes Dekker (Danudirja Setiabudi), dr. Cipto Mangunkusumo, dan Suwardi Suryaningrat (Ki Hajar Dewantara)—Indische Partij tercatat sebagai partai politik pertama di Hindia Belanda yang secara terang-terangan mencantumkan cita-cita "Hindia bebas dari penjajahan Belanda". Nasionalisme yang mereka bangun bersifat inklusif (Indische Nationalisme): siapapun yang lahir, tinggal, dan mencintai tanah Hindia sebagai tanah airnya (pribumi, Indo, Tionghoa, maupun Arab peranakan) adalah saudara sebangsa.\n' +
          'Kritik tajam Suwardi Suryaningrat lewat pamflet legendaris "Als Ik Eens Nederlander Was" (Seandainya Aku Seorang Belanda) tahun 1913 yang menyindir ketidakadilan perayaan 100 tahun kemerdekaan Belanda dari Prancis berujung pada pelarangan Indische Partij sebagai organisasi terlarang dan pengasingan Tiga Serangkai ke Belanda.',
      },
      {
        heading: '3. Perhimpunan Indonesia & PNI (1927): Konsep Marhaenisme & Non-Kooperasi',
        body:
          'Di negeri Belanda, para mahasiswa Indonesia (Mohammad Hatta, Ali Sastroamidjojo, Nazir Datuk Pamuntjak) mengubah nama Indische Vereeniging menjadi Perhimpunan Indonesia (1925) dengan Manifesto Politik berisi empat prinsip: persatuan nasional, solidaritas, non-kooperasi, dan swadaya (self-reliance). Di tanah air, pasca-kegagalan pemberontakan PKI 1926/1927 yang memicu penindasan ketat kolonial, Ir. Soekarno bersama tokoh-tokoh Algemeene Studieclub mendirikan Partai Nasional Indonesia (PNI) pada 4 Juli 1927. PNI berideologi Marhaenisme (pembelaan terhadap rakyat kecil pemilik alat produksi sempit yang dimiskinkan struktur kolonial) dan tegas memakai strategi non-kooperatif serta aksi massa (machtsvorming). Pidato pembelaan Soekarno "Indonesia Menggugat" (1930) menjadi salah satu dokumen anti-kolonial paling terkenal dalam sejarah pergerakan.',
      },
    ],
    formulaSummary:
      'SI (Tjokroaminoto): Massa Terbesar & Disiplin Partai ➔ Indische Partij (Tiga Serangkai): Nasionalisme Inklusif & Politik Kemerdekaan Pertama ➔ PI (Hatta) & PNI (Soekarno): Non-Kooperatif & Indonesia Menggugat',
    importantNote:
      'Non-kooperatif dalam konteks PNI dan Perhimpunan Indonesia bukan berarti pasif berdiam diri, melainkan menolak masuk ke dewan boneka kolonial (Volksraad) sambil secara aktif membangun kesadaran dan kekuatan massa rakyat (machtsvorming) agar tidak menggantungkan kemerdekaan pada kemurahan hati penjajah.',
    keyPoints: [
      'Sarekat Islam menjadi organisasi massa lintas daerah pertama dengan jumlah anggota terluas di awal abad ke-20.',
      'Indische Partij memperkenalkan gagasan kemerdekaan politik lintas etnis yang melampaui batas kesukuan.',
      'Manifesto Perhimpunan Indonesia dan PNI menajamkan kata "Indonesia" sebagai identitas politik pemersatu sekaligus strategi non-kooperasi.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengklasifikasikan Orientasi Gerakan SI, Indische Partij, dan PNI',
        known: 'Tiga tokoh kunci pergerakan: H.O.S. Tjokroaminoto, Suwardi Suryaningrat, dan Ir. Soekarno.',
        asked: 'Petakan organisasi utama, corak strategi (kooperatif/non-kooperatif), serta kontribusi khas masing-masing organisasi tersebut.',
        question:
          'Bandingkan peran historis Sarekat Islam, Indische Partij, dan PNI dalam memperluas kesadaran nasionalisme Indonesia!',
        solution:
          '1. Sarekat Islam (H.O.S. Tjokroaminoto): Memperluas basis gerakan dari kalangan elite terpelajar menuju massa rakyat jelata (pedagang, petani, buruh) berlandaskan solidaritas keumatan dan keadilan ekonomi.\n' +
          '2. Indische Partij (Tiga Serangkai termasuk Suwardi Suryaningrat): Merumuskan tujuan kemerdekaan politik terbuka sejak 1912 dan memperkenalkan nasionalisme inklusif lintas ras/golongan.\n' +
          '3. PNI (Ir. Soekarno): Mengkonsolidasikan ideologi Marhaenisme serta strategi non-kooperasi dan rapat umum akbar pasca-1927 guna menggerakkan kesadaran kemerdekaan nasional.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Alasan Pergeseran Strategi Kooperatif vs Non-Kooperatif Era 1920-an–1930-an',
        known: 'Pada dekade 1920-an, PNI memilih Non-Kooperatif dan mengalami penangkapan tokoh serta pembubaran partai (1931). Memasuki akhir 1930-an, partai-partai seperti Parindra dan Gerindo kembali menempuh jalur Kooperatif duduk di Volksraad (misalnya Petisi Soetardjo 1936 dan tuntutan GAPI "Indonesia Berparlemen").',
        asked: 'Analisis mengapa pergantian taktik dari Non-Kooperatif ke Kooperatif tersebut bukan bentuk pengkhianatan cita-cita kemerdekaan, melainkan adaptasi terhadap situasi represif kolonial.',
        question:
          'Mengapa pada akhir tahun 1930-an sebagian tokoh nasionalis berhaluan keras beralih menggunakan taktik kooperatif di dalam Volksraad? Jelaskan analisis historisnya!',
        solution:
          '1. Tekanan Represif Pemerintah Kolonial (Politik Tangan Besi Gubernur Jenderal De Jonge): Setelah pembubaran PNI serta penangkapan dan pembuangan Soekarno, Hatta, dan Sjahrir ke Ende, Boven Digoel, dan Banda Neira, ruang gerak organisasi non-kooperatif dibungkam total melalui Undang-Undang Larangan Rapat (Vergaderverbod).\n' +
          '2. Pemanfaatan Ruang Legal sebagai Taktik: Organisasi seperti Parindra dan Gerindo (termasuk melalui GAPI 1939) masuk ke Volksraad bukan untuk tunduk pada Belanda, melainkan memanfaatkan mimbar parlemen yang memiliki imunitas hukum terbatas untuk terus menyuarakan tuntutan "Indonesia Berparlemen" dan menyelamatkan kelangsungan gerakan nasional di hadapan ancaman Perang Dunia II.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej2_1',
        type: 'pilihan_ganda',
        prompt:
          'Alasan utama H.O.S. Tjokroaminoto dan Haji Agus Salim memberlakukan Disiplin Partai dalam tubuh Sarekat Islam pada tahun 1921 adalah...',
        options: [
          'Membatasi jumlah anggota agar hanya berasal dari kalangan bangsawan keraton saja',
          'Mencegah perpecahan arah perjuangan dan infiltrasi paham komunis ISDV yang bertentangan dengan asas dasar Sarekat Islam',
          'Mengubah Sarekat Islam menjadi perusahaan dagang milik pemerintah kolonial',
          'Menggabungkan Sarekat Islam secara langsung dengan Indische Partij',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Disiplin Partai melarang keanggotaan rangkap dengan partai berideologi berbeda guna menjaga kemurnian garis perjuangan SI.',
      },
      {
        id: 'pq_sej2_2',
        type: 'refleksi',
        prompt:
          'Apa inti kritik tajam Suwardi Suryaningrat dalam tulisan terkenalnya "Als Ik Eens Nederlander Was" (Seandainya Aku Seorang Belanda) tahun 1913?',
        answerKey:
          'Pembahasan: Suwardi menyindir kemunafikan pemerintah kolonial yang memungut uang rakyat terjajah Hindia Belanda untuk membiayai perayaan 100 tahun kemerdekaan Belanda dari penjajahan Prancis—padahal Belanda sendiri sedang merampas kemerdekaan bangsa Indonesia.',
      },
      {
        id: 'pq_sej2_3',
        type: 'refleksi',
        prompt:
          'Mengapa Manifesto Politik Perhimpunan Indonesia tahun 1925 di negeri Belanda memiliki pengaruh besar terhadap arah perjuangan organisasi-organisasi di tanah air?',
        answerKey:
          'Pembahasan: Karena para mahasiswa anggota PI saat pulang ke Indonesia (seperti anggota PPI dan pendiri PNI/PNI Baru) membawa pulang konsep persatuan nasional, nama "Indonesia" sebagai simbol politik, dan garis perjuangan swadaya non-kooperatif.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan tonggak Budi Utomo, pada pertemuan kedua ini kita membedah dinamika Sarekat Islam sebagai gerakan massa pertama, keberanian politik Indische Partij, serta konsolidasi strategi non-kooperatif oleh Perhimpunan Indonesia dan Partai Nasional Indonesia.',
  }),

  defineRichChapter({
    id: 'ch_sej3',
    meetingNumber: 3,
    title: 'Peran Pers Nasional (Medan Prijaji) & Konsolidasi Kongres Pemuda I–II',
    subTopic: 'Jurnalisme Advokasi Tirto Adhi Soerjo, Fusi Organisasi Pemuda Daerah & Jalan Menuju 1928',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menjelaskan peran strategis Tirto Adhi Soerjo dan surat kabar Medan Prijaji sebagai pelopor pers nasional berbahasa Melayu.',
      'Menganalisis fungsi media cetak pergerakan (seperti De Expres, Oetoesan Hindia, Indonesia Merdeka) dalam menyebarkan kesadaran kebangsaan meski diadang sensor pers kolonial.',
      'Melacak proses penyatuan organisasi pemuda kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Ambon, dll.) melalui Kongres Pemuda I (1926) menuju Kongres Pemuda II (1928).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 2 (Organisasi Pergerakan Radikal-Kooperatif), gagasan Sarekat Islam, Indische Partij, dan PNI tidak akan mampu menyebar dari Sabang sampai Merauke tanpa dua infrastruktur utama: jaringan media cetak pers nasional dan jembatan persatuan generasi muda terpelajar lintas pulau. Pada Pertemuan ke-3 ini kita mengkaji bagaimana pers advokasi serta fusi organisasi kedaerahan dalam Kongres Pemuda I dan II menyiapkan lahirnya ikrar bersejarah Sumpah Pemuda pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Tirto Adhi Soerjo & Medan Prijaji: Lahirnya Pers Nasional Berbahasa Melayu',
        body:
          'Sebelum awal abad ke-20, surat kabar di Hindia Belanda umumnya dikelola modal Eropa atau Tionghoa dan melayani kepentingan niaga maupun pejabat kolonial. Perubahan besar digerakkan oleh R.M. Tirto Adhi Soerjo (yang kelak menginspirasi tokoh Minke dalam tetralogi Pramoedya Ananta Toer) saat mendirikan surat kabar mingguan Medan Prijaji di Bandung pada tahun 1907. Media ini istimewa karena 100% didanai, dipimpin, ditulis, dan dicetak oleh orang pribumi menggunakan bahasa Melayu (lingua franca Nusantara), dengan semboyan pembelaan bagi kaum terjajah dan "memberi nasihat hukum gratis" melawan kesewenang-wenangan pejabat kolonial.\n' +
          'Jejak Tirto melahirkan ekosistem pers pergerakan yang amat vokal: Oetoesan Hindia (Sarekat Islam), De Expres (Indische Partij), Fikiran Ra\'jat (PNI), hingga Sin Po (yang pertama kali mempopulerkan kata "Indonesia" dan menyebarkan teks lagu Indonesia Raya). Pemerintah kolonial membalasnya dengan hukum pembredelan ketat bernama Persbreidel Ordonnantie (1931).',
        formulaOrNote: 'Fungsi Tri-Guna Pers Pergerakan: (1) Corong Penyebar Ideologi Anti-Kolonial | (2) Alat Advokasi Ketidakadilan Agraria/Buruh | (3) Pendorong Standardisasi Bahasa Melayu ➔ Bahasa Persatuan',
      },
      {
        heading: '2. Dari Perkumpulan Pemuda Kedaerahan Menuju Kongres Pemuda I (1926)',
        body:
          'Seiring menjamurnya sekolah menengah, para pelajar mendirikan perkumpulan pemuda berbasis kedaerahan seperti Tri Koro Dharmo (1915, berubah menjadi Jong Java), Jong Sumatranen Bond (1917), Jong Minahasa, Jong Ambon, dan Jong Celebes. Meski awalnya bertujuan menjaga budaya daerah, pengaruh Perhimpunan Indonesia mendorong mereka menyadari bahwa kemerdekaan mustahil diraih secara terpecah-pecah.\n' +
          'Kesadaran ini diwujudkan dalam Kongres Pemuda I pada 30 April–2 Mei 1926 di Batavia yang diketuai M. Tabrani. Kongres I berhasil mencapai kesepakatan penting mengenai urgensi cita-cita persatuan Indonesia, meskipun masih tersisa perdebatan krusial mengenai bahasa persatuan: Muhammad Yamin mengusulkan Bahasa Melayu, sedangkan M. Tabrani bersikeras menamainya Bahasa Indonesia.',
        bulletPoints: [
          'Berdirinya Perhimpunan Pelajar-Pelajar Indonesia (PPPI) pada September 1926 menjadi motor penggerak fusi antarorganisasi pemuda kedaerahan tanpa memandang asal suku dan agama.',
          'Kelompok pemuda lain seperti Pemuda Indonesia (1927) dan Jong Islamieten Bond turut aktif menyiapkan forum penyatuan lanjutan.',
        ],
      },
      {
        heading: '3. Membangun Momentum Menuju Rapat Kongres Pemuda II (Oktober 1928)',
        body:
          'Setelah diskusi intensif selama dua tahun dan desakan fusi dari PPPI (diketuai Sugondo Djojopuspito), panitia gabungan pemuda lintas daerah menyiapkan Kongres Pemuda II yang berlangsung dalam tiga kali rapat di tiga gedung berbeda di Batavia pada 27–28 Oktober 1928. Bagaimana jalannya tiga rapat kunci tersebut serta makna historis ikrarnya akan kita bedah tuntas pada Pertemuan ke-4.',
      },
    ],
    formulaSummary:
      'Medan Prijaji (1907, Tirto Adhi Soerjo) = Pelopor Pers Nasional Pribumi | Kongres Pemuda I (1926, M. Tabrani) = Kesadaran Fusi Persatuan Pemuda ➔ PPPI ➔ Jalan ke Kongres Pemuda II',
    importantNote:
      'Bedakan dua peran penting berikut: Tirto Adhi Soerjo mendirikan Medan Prijaji (1907) sebagai surat kabar nasional pribumi PERTAMA sebelum Budi Utomo berdiri (1908), sehingga ia mendapat gelar resmi Bapak Pers Nasional Indonesia.',
    keyPoints: [
      'Medan Prijaji menjadi pelopor pers berbahasa Melayu yang menyuarakan pembelaan hukum dan kritik terhadap kesewenang-wenangan birokrasi kolonial.',
      'Pemakaian Bahasa Melayu dalam pers pergerakan mempercepat kesepahaman komunikasi politik lintas suku di Hindia Belanda.',
      'Kongres Pemuda I (1926) belum melahirkan ikrar tunggal, tetapi meruntuhkan sekat kedaerahan dan melahirkan gagasan fusi lewat PPPI.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengidentifikasi Kontribusi Pers Nasional & Makna Kongres Pemuda I',
        known: 'Pada awal abad ke-20, banyak organisasi pergerakan menerbitkan surat kabar mereka sendiri (seperti Oetoesan Hindia oleh SI dan Fikiran Ra\'jat oleh PNI) meskipun terancam pembredelan kolonial.',
        asked: 'Jelaskan dua peran utama surat kabar pergerakan bagi konsolidasi kesadaran nasional dan jelaskan hasil kunci Kongres Pemuda I tahun 1926!',
        question:
          'Mengapa organisasi pergerakan nasional pada masa kolonial hampir selalu menerbitkan surat kabar sendiri, dan apa capaian utama Kongres Pemuda I (1926)?',
        solution:
          '1. Peran Surat Kabar Pergerakan:\n' +
          '   - Sebagai media diseminasi gagasan politik dan berita perjuangan antarwilayah kepulauan sehingga rakyat di Sumatra dapat mengetahui aksi buruh atau rapat di Jawa dalam hitungan hari.\n' +
          '   - Sebagai alat advokasi membongkar pemerasan pajak/tanah sekaligus menumbuhkan kebiasaan membaca bahasa Melayu sebagai bahasa pemersatu.\n' +
          '2. Capaian Kongres Pemuda I (1926): Berhasil menanamkan kesadaran bersama antarorganisasi pemuda kedaerahan bahwa kemerdekaan hanya dapat dicapai lewat persatuan nasional, serta memicu berdirinya PPPI untuk mematangkan penyatuan resmi di Kongres Pemuda II.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Debat Bahasa Persatuan (Yamin vs Tabrani) & Ancaman Persbreidel Ordonnantie',
        known: 'Pada Kongres Pemuda I (1926), Muhammad Yamin mengusulkan "Bahasa Melayu" sebagai bahasa persatuan berdasarkan keluasannya secara historis-linguistik, sedangkan M. Tabrani mengusulkan nama "Bahasa Indonesia". Sementara itu pada 1931 pemerintah kolonial menerbitkan Persbreidel Ordonnantie untuk membungkam pers.',
        asked: 'Analisis mengapa perbedaan pandangan Yamin vs Tabrani bersifat strategis-politis (bukan sekadar tata bahasa), dan bagaimana pers menyiasati sensor Persbreidel.',
        question:
          'Analisislah signifikansi politis usulan nama "Bahasa Indonesia" oleh M. Tabrani dalam Kongres Pemuda I, serta mengapa pemerintah kolonial sampai menerbitkan Persbreidel Ordonnantie 1931!',
        solution:
          '1. Signifikansi Politis Usulan M. Tabrani: Secara linguistik akar tata bahasanya memang bersumber dari Bahasa Melayu, namun Tabrani menyadari bahwa jika tetap disebut "Bahasa Melayu", kelompok pemuda dari Jawa, Sulawesi, atau Maluku bisa menganggapnya sekadar bahasa etnis tertentu. Menggantinya menjadi "Bahasa Indonesia" menandai kontrak politik baru bahwa satu tanah air dan satu bangsa baru menuntut satu nama bahasa nasional milik bersama—gagasan yang akhirnya disepakati bulat pada Kongres Pemuda II (1928).\n' +
          '2. Alasan Diterbitkannya Persbreidel Ordonnantie: Pemerintah kolonial menyadari pena jurnalis sering kali lebih berbahaya bagi stabilitas kolonial daripada senapan, karena tulisan surat kabar mampu menyatukan sentimen anti-penjajahan secara cepat di benak jutaan pembaca tanpa perlu pertemuan fisik massal.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej3_1',
        type: 'pilihan_ganda',
        prompt:
          'Tokoh jurnalis pergerakan yang mendirikan surat kabar Medan Prijaji pada tahun 1907 sebagai media pers nasional pertama yang dikelola penuh oleh kaum pribumi dan mendapat gelar Bapak Pers Nasional adalah...',
        options: [
          'H.O.S. Tjokroaminoto',
          'R.M. Tirto Adhi Soerjo',
          'Muhammad Yamin',
          'W.R. Supratman',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (R.M. Tirto Adhi Soerjo). Ia merintis Medan Prijaji di Bandung tahun 1907 sebagai koran berbahasa Melayu yang membela kepentingan kaum pribumi.',
      },
      {
        id: 'pq_sej3_2',
        type: 'refleksi',
        prompt:
          'Mengapa organisasi pemuda awal seperti Tri Koro Dharmo dan Jong Sumatranen Bond pada mulanya masih bersifat kedaerahan sebelum akhirnya melebur menuju cita-cita persatuan?',
        answerKey:
          'Pembahasan: Pada awalnya organisasi pelajar dibentuk berdasarkan asal daerah untuk saling membantu biaya sekolah dan melestarikan budaya daerah masing-masing. Namun interaksi antar-pelajar di kota besar serta pengaruh Manifesto Perhimpunan Indonesia membuka kesadaran bahwa perlawanan terhadap kolonialisme menuntut persatuan nasional.',
      },
      {
        id: 'pq_sej3_3',
        type: 'refleksi',
        prompt:
          'Jelaskan dampak diberlakukannya aturan Persbreidel Ordonnantie (1931) terhadap strategi penerbitan surat kabar pergerakan!',
        answerKey:
          'Pembahasan: Aturan ini memberi wewenang Gubernur Jenderal menghentikan penerbitan koran tanpa proses pengadilan jika dianggap mengganggu ketertiban kolonial. Akibatnya banyak koran ditutup sementara atau redakturnya dipenjara, namun jurnalis menyiasatinya dengan memakai bahasa metaforis/sindiran halus dan mengganti nama koran bila dibredel.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan dinamika partai pergerakan pada pertemuan kedua, hari ini kita membahas dua kekuatan penyambung kesadaran kebangsaan: peloporan pers nasional Medan Prijaji oleh Tirto Adhi Soerjo serta fusi organisasi pemuda daerah melalui Kongres Pemuda Pertama menuju seribu sembilan ratus dua puluh delapan.',
  }),

  defineRichChapter({
    id: 'ch_sej4',
    meetingNumber: 4,
    title: 'Ikrar Sumpah Pemuda 1928 & Penguatan Identitas Kebangsaan Indonesia',
    subTopic: 'Kronologi Tiga Rapat Kongres Pemuda II, Deklarasi Tri-Sumpah, Indonesia Raya & Fusi Indonesia Muda',
    type: 'video',
    duration: '22 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Merinci kronologi lengkap Kongres Pemuda II tanggal 27–28 Oktober 1928 di tiga lokasi Batavia beserta tokoh ketua (Sugondo Djojopuspito) dan pembicaranya.',
      'Menganalisis makna historis tiga butir ikrar Sumpah Pemuda (Satu Nusa, Satu Bangsa, Menjunjung Bahasa Persatuan) sebagai konsensus politik-kebudayaan.',
      'Menjelaskan peran simbolik lagu "Indonesia Raya" ciptaan W.R. Supratman serta tindak lanjut fusi organisasi pemuda menjadi Indonesia Muda (1930).',
    ],
    introBridge:
      'Melanjutkan langsung dari Pertemuan 3 (Peran Pers Nasional & Konsolidasi Kongres Pemuda I), upaya dua tahun panitia Perhimpunan Pelajar-Pelajar Indonesia (PPPI) akhirnya berujung pada peristiwa puncak persatuan generasi muda Nusantara: Kongres Pemuda II pada 27–28 Oktober 1928. Pemahaman terhadap isi ikrar, lokasi otentik, serta konsensus kebudayaan dalam pertemuan ini akan diuji keaslian sumbernya pada Pertemuan ke-5.',
    detailedSections: [
      {
        heading: '1. Tiga Rapat Bersejarah Kongres Pemuda II (27–28 Oktober 1928)',
        body:
          'Kongres Pemuda II dipimpin oleh Ketua Sugondo Djojopuspito (PPPI), Wakil Ketua Djoko Marsaid (Jong Java), Sekretaris Muhammad Yamin (Jong Sumatranen Bond), dan Bendahara Amir Sjarifoeddin (Jong Bataks Bond), serta diikuti sekitar 750 peserta lintas daerah dan etnis. Rapat terbagi dalam tiga sidang berturut-turut:\n' +
          '• Rapat Pertama (Sabtu malam, 27 Okt 1928, Gedung Katholieke Jongelingen Bond / Lapangan Banteng): Muhammad Yamin memaparkan lima faktor pengikat persatuan Indonesia—sejarah, bahasa, hukum adat, pendidikan, dan kemauan.\n' +
          '• Rapat Kedua (Minggu pagi, 28 Okt 1928, Gedung Oost-Java Bioscoop): Poernomowoelan dan Sarmidi Mangoensarkoro membahas peran pendidikan nasional yang demokratis serta keseimbangan pendidikan di sekolah dan di rumah.\n' +
          '• Rapat Ketiga (Minggu sore, 28 Okt 1928, Gedung Indonesische Clubgebouw, Jalan Kramat Raya 106 milik Sie Kong Lian): Sunario menjelaskan urgensi nasionalisme dan demokrasi sejalan dengan gerakan kepanduan (Ramelan). Di gedung inilah Wage Rudolf Supratman menggesek biola memperdengarkan lagu "Indonesia Raya" untuk pertama kali secara instrumental sebelum pembacaan rumusan ikrar yang ditulis Muhammad Yamin.',
        formulaOrNote: '3 Lokasi Otentik 27–28 Okt 1928: Rapat I (KJB) ➔ Rapat II (Oost-Java Bioscoop) ➔ Rapat III & Pembacaan Ikrar (Indonesische Clubgebouw Kramat 106)',
      },
      {
        heading: '2. Makna Otentik Tiga Butir Sumpah Pemuda & Penggunaan Kata "Menjunjung"',
        body:
          'Perhatikan teks asli Putusan Kongres Pemuda-Pemuda Indonesia (yang kelak populer disebut Sumpah Pemuda):\n' +
          '1. "Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah Indonesia."\n' +
          '2. "Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia."\n' +
          '3. "Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia."\n' +
          'Ketelitian bahasa sangat menakjubkan di butir ketiga! Berbeda dari butir pertama dan kedua yang menggunakan kata "mengaku... yang satu" (karena hanya ada satu wilayah dan satu bangsa Indonesia), butir ketiga menggunakan kata "MENJUNJUNG bahasa persatuan, bahasa Indonesia" (bukan "berbahasa yang satu"). Artinya, Sumpah Pemuda mengakui sekaligus menghormati keragaman ratusan bahasa daerah (Jawa, Sunda, Minang, Bugis, dll.) agar tetap lestari, sambil menempatkan Bahasa Indonesia di posisi paling mulia sebagai bahasa komunikasi bersama lintas suku.',
        bulletPoints: [
          'Lagu "Indonesia Raya" mula-mula dimainkan hanya dengan biola (tanpa syair dinyanyikan langsung di hadapan polisi rahasia Belanda / PID) agar kongres tidak langsung dibubarkan, sebelum naskah syairnya disebarluaskan oleh koran Sin Po.',
          'Rumah Kramat Raya 106 saat ini dilestarikan sebagai Museum Sumpah Pemuda.',
        ],
      },
      {
        heading: '3. Dampak Nyata Pasca-1928: Fusi Indonesia Muda & Gema Kemerdekaan',
        body:
          'Ikrar 28 Oktober 1928 tidak berhenti sebagai slogan seremonial. Tindak lanjutnya terwujud pada tahun 1930 ketika berbagai perkumpulan kedaerahan (Jong Java, Pemuda Sumatra, Pemuda Indonesia, dll.) membubarkan diri secara sukarela untuk melebur ke dalam satu wadah tunggal bernama Indonesia Muda (IM). Di ranah organisasi perempuan, dua bulan setelah Sumpah Pemuda terselenggara Kongres Perempuan Indonesia I (22 Desember 1928 di Yogyakarta) yang mengukuhkan persatuan perjuangan kaum ibu dan perempuan terdidik Indonesia.',
      },
    ],
    formulaSummary:
      'Ketua Kongres: Sugondo Djojopuspito | Perumus Ikrar: Muh. Yamin | Komponis Biola Indonesia Raya: W.R. Supratman | Fusi Pasca-Kongres: Indonesia Muda (1930) & Kongres Perempuan I (Des 1928)',
    importantNote:
      'Cermati perbedaan diksi butir ke-3 Sumpah Pemuda: teks aslinya adalah "MENJUNJUNG bahasa persatuan, bahasa Indonesia", BUKAN "mengaku berbahasa yang satu"! Pilihan kata itu membuktikan visi Kebhinekaan para pemuda 1928 sejak awal menjaga kelestarian bahasa ibu di daerah.',
    keyPoints: [
      'Kongres Pemuda II menyatukan utusan organisasi pemuda kedaerahan dan kepanduan dalam tiga sidang intensif di Batavia (27–28 Oktober 1928).',
      'Karya W.R. Supratman "Indonesia Raya" diperdengarkan secara instrumental dengan biola agar terhindar dari pelarangan polisi kolonial di lokasi rapat.',
      'Pemilihan frasa "menjunjung bahasa persatuan" menghargai bahasa daerah sekaligus mengukuhkan Bahasa Indonesia sebagai alat komunikasi nasional.',
      'Pembentukan Indonesia Muda (1930) membuktikan konsistensi nyata fusi organisasi kepemudaan meninggalkan sekat etnis.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengoreksi Miskonsepsi Umum tentang Teks & Peristiwa Sumpah Pemuda 1928',
        known: 'Pernyataan keliru yang kerap beredar di media sosial:\n(a) "Seluruh peserta Kongres Pemuda II serempak menyanyikan lagu Indonesia Raya dipimpin Muhammad Yamin."\n(b) "Butir ketiga Sumpah Pemuda berbunyi: Kami putra dan putri Indonesia mengaku berbahasa yang satu, bahasa Indonesia."',
        asked: 'Perbaiki kedua pernyataan tersebut berdasarkan fakta sejarah otentik Kongres Pemuda II.',
        question:
          'Temukan kesalahan fakta sejarah pada kedua pernyataan di atas dan tuliskan rekonstruksi sejarah yang benar!',
        solution:
          '1. Koreksi Pernyataan (a): Lagu "Indonesia Raya" diciptakan dan diperdengarkan pertama kali oleh W.R. Supratman (bukan Muhammad Yamin) secara instrumental hanya dengan gesekan biola tanpa dinyanyikan bersama secara keras, demi menghindari pembubaran oleh aparat polisi Hindia Belanda (PID) yang mengawasi rapat.\n' +
          '2. Koreksi Pernyataan (b): Teks resmi Putusan Kongres Pemuda II butir ketiga berbunyi "Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia"—menggunakan kata "menjunjung bahasa persatuan" agar bahasa-bahasa daerah tetap dihormati.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Keterkaitan Kongres Pemuda II dengan Kongres Perempuan I (Desember 1928)',
        known: 'Pada 28 Oktober 1928 ikrar Sumpah Pemuda dideklarasikan di Batavia; hanya berselang 55 hari kemudian, 22–25 Desember 1928, diselenggarakan Kongres Perempuan Indonesia I di Yogyakarta yang melahirkan federasi PPII (Perikatan Perkumpulan Perempuan Indonesia).',
        asked: 'Analisis bagaimana semangat persatuan lintas daerah Kongres Pemuda II menular langsung ke gerakan emansipasi perempuan serta peran strategis persatuan itu bagi ketahanan pergerakan nasional.',
        question:
          'Mengapa kedekatan waktu antara Sumpah Pemuda (Oktober 1928) dan Kongres Perempuan Indonesia I (Desember 1928) menunjukkan percepatan kematangan nasionalisme Indonesia?',
        solution:
          '1. Transformasi Isu Kedaerahan Menjadi Agenda Bangsa: Sama seperti organisasi pemuda sebelumnya terpisah menurut etnis dan agama, organisasi perempuan awal (Poetri Mardika, Aisyiyah, Wanita Taman Siswa, dkk.) sebelumnya bergerak sendiri-sendiri. Kongres Perempuan I mencontoh semangat persatuan Oktober 1928 dengan membentuk federasi lintas organisasi bernama PPII.\n' +
          '2. Perluasan Subjek Kebangsaan: Jika Sumpah Pemuda secara eksplisit menyebut "putra dan putri Indonesia", Kongres Perempuan I membuktikan bahwa kaum perempuan bukan sekadar objek pasif rumah tangga, melainkan mitra setara dalam memperjuangkan pendidikan gadis, perlindungan hukum perkawinan, dan kesadaran anti-kolonial hingga diperingati sebagai Hari Ibu (22 Desember).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej4_1',
        type: 'pilihan_ganda',
        prompt:
          'Mengapa W.R. Supratman hanya memainkan melodi "Indonesia Raya" menggunakan gesekan biola tanpa menyanyikan liriknya "Merdeka, Merdeka" saat penutupan Kongres Pemuda II pada 28 Oktober 1928?',
        options: [
          'Lirik lagu belum selesai ditulis oleh W.R. Supratman',
          'Mengantisipasi pembubaran rapat oleh aparat intelijen kolonial Belanda (PID) yang hadir mengawasi isi pembicaraan kongres',
          'Tidak ada peserta kongres yang mengerti Bahasa Melayu',
          'Gedung Kramat 106 tidak memiliki pengeras suara untuk bernyanyi',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Kata "Merdeka" dalam lirik lagu sangat sensitif di mata pengawas polisi kolonial (PID); memainkannya secara instrumental memungkinkan pesan patriotik tersampaikan tanpa memicu pembubaran paksa kongres.',
      },
      {
        id: 'pq_sej4_2',
        type: 'refleksi',
        prompt:
          'Apa relevansi nyata sikap pemuda tahun 1928 yang menanggalkan ego kelompok (melebur ke Indonesia Muda) bagi kehidupan bermasyarakat pelajar Indonesia di era media sosial saat ini?',
        answerKey:
          'Pembahasan: Pelajar masa kini dapat meneladani sikap tersebut dengan menolak politik identitas atau ujaran kebencian berbau SARA di ruang digital, serta menempatkan persatuan dan kolaborasi lintas budaya di atas sentimen kelompok sempit.',
      },
      {
        id: 'pq_sej4_3',
        type: 'refleksi',
        prompt:
          'Sebutkan lima faktor pengikat persatuan bangsa Indonesia yang dipaparkan Muhammad Yamin pada Rapat Pertama Kongres Pemuda II!',
        answerKey:
          'Pembahasan: Lima faktor pengikat menurut Muhammad Yamin ialah persamaan sejarah, bahasa, hukum adat, pendidikan, dan kemauan bersama untuk bersatu.',
      },
    ],
    teacherVoiceScript:
      'Memasuki pertemuan keempat ini kita menyaksikan puncak persatuan generasi muda di tahun seribu sembilan ratus dua puluh delapan: kronologi tiga rapat Kongres Pemuda Kedua di Batavia, makna otentik diksi menjunjung bahasa persatuan, hingga gema pertama lagu Indonesia Raya.',
  }),

  defineRichChapter({
    id: 'ch_sej5',
    meetingNumber: 5,
    title: 'Analisis Sumber Primer Sejarah Pergerakan Nasional',
    subTopic: 'Klasifikasi Sumber Primer-Sekunder, Kritik Ekstern-Intern (Heuristik–Historiografi) & Pembacaan Arsip Kolonial',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Membedakan Sumber Primer (sejaman dan saksi langsung) dari Sumber Sekunder dalam kajian sejarah Pergerakan Nasional.',
      'Menerapkan empat tahap metode penelitian sejarah: Heuristik (pengumpulan sumber), Verifikasi/Kritik (Ekstern dan Intern), Interpretasi, dan Historiografi.',
      'Membaca secara kritis bias perspektif pengarang pada arsip polisi kolonial (PID/Memorie van Overgave) dibandingkan koran/pledoi tokoh pergerakan.',
    ],
    introBridge:
      'Setelah mempelajari rangkaian fakta Kebangkitan Nasional hingga Sumpah Pemuda pada Pertemuan 1–4, seorang pembelajar sejarah tingkat SMA tidak boleh sekadar menghafal tahun dan nama tokoh, melainkan harus mampu membuktikan *bagaimana* para sejarawan mengetahui kebenaran peristiwa tersebut. Pada Pertemuan ke-5 ini kita mempraktikkan metode ilmu sejarah melalui bedah Sumber Primer Pergerakan Nasional—yang sekaligus menyiapkan ketajaman analisis untuk Asesmen Formatif pada Pertemuan ke-6.',
    detailedSections: [
      {
        heading: '1. Sumber Primer vs Sekunder dalam Sejarah Pergerakan Nasional',
        body:
          'Sumber Primer adalah peninggalan sejarah yang berasal dari masa ketika peristiwa itu terjadi dan ditulis atau dibuat oleh saksi mata maupun pelaku langsung peristiwa. Contoh nyata untuk era 1908–1930-an meliputi: naskah asli Putusan Kongres Pemuda II (1928), surat kabar sezaman (Medan Prijaji, Sin Po edisi 1928, Soeloeh Indonesia Moeda), pidato pembelaan asli ("Indonesia Menggugat" karya Soekarno 1930 atau "Indonesia Vrij" karya Hatta 1928), arsip laporan rahasia agen PID (Politieke Inlichtingen Dienst) di Arsip Nasional (ANRI), serta rekaman foto asli Gedung Kramat 106 tahun 1928.\n' +
          'Sebaliknya, Sumber Sekunder adalah karya hasil tafsiran peneliti atau penulis yang tidak menyaksikan langsung peristiwa tersebut dan terbit setelahnya—misalnya buku teks Sejarah SMA kelas XI, disertasi sejarah modern tahun 2015, atau film dokumenter yang diproduksi pada tahun 2000-an.',
        formulaOrNote: '4 Tahap Metode Sejarah: (1) Heuristik [Cari Sumber] ➔ (2) Verifikasi [Kritik Ekstern: Fisik Asli? + Kritik Intern: Isi Jujur/Bias?] ➔ (3) Interpretasi [Analisis & Sintesis Fakta] ➔ (4) Historiografi [Penulisan Sejarah]',
      },
      {
        heading: '2. Kritik Ekstern & Kritik Intern: Membaca Bias Arsip Kolonial',
        body:
          'Menemukan dokumen lama tidak otomatis membuatnya langsung dipercaya mentah-mentah! Sejarawan wajib melakukan Verifikasi (Kritik Sumber) dua arah:\n' +
          '• Kritik Ekstern menguji keaslian fisik (autentisitas) dokumen: jenis kertas, gaya ejaan sezaman (misalnya ejaan Van Ophuijsen memakai "oe", "tj", "dj", "j" pada dokumen pra-1947!), jenis huruf mesin tik, stempel, dan tanda tangan.\n' +
          '• Kritik Intern menguji kredibilitas isi dokumen: apakah penulis memiliki kepentingan politik membesar-besarkan atau mengecilkan fakta? Misalnya, laporan intelijen Belanda (PID) sering melabeli rapat akbar PNI sebagai "upaya penghasutan ekstrimis", sementara surat kabar partai pergerakan menyebutnya "kebangkitan suara rakyat". Sejarawan melakukan komparasi silang (koroborasi) antara arsip kolonial dan tulisan pribumi untuk memperoleh fakta objektif.',
        bulletPoints: [
          'Ciri Ejaan Van Ophuijsen (1901–1947) pada sumber primer pergerakan: "oe" (Boedi Oetomo), "dj" (Djakarta), "tj" (Tjipto), "j" (Soerjaningrat).',
          'Foto lama cetak ulang dari buku terbitan 1995 merupakan reproduksi sumber primer, sedangkan narasi pengarang buku tahun 1995 adalah sumber sekunder.',
        ],
      },
      {
        heading: '3. Dari Interpretasi Fakta ke Penulisan Historiografi yang Berimbang',
        body:
          'Tahap Interpretasi menuntut analisis hubungan sebab-akibat antarfakta secara logis tanpa memaksakan prasangka masa kini (anachronism), sedangkan Historiografi menuangkannya ke dalam narasi kronologis-analitis yang jujur menyertakan catatan rujukan arsip.',
      },
    ],
    formulaSummary:
      'Sumber Primer = Sejaman & Saksi Langsung | Verifikasi = Kritik Ekstern (Fisik/Ejaan/Kertas Asli) + Kritik Intern (Kredibilitas/Bias Pelapor + Koroborasi Lintas Sumber)',
    importantNote:
      'Apabila sebuah "arsip surat tahun 1928" ditemukan memakai ejaan baru "Jakarta" atau "Cipto" (alih-alih "Djakarta"/"Tjipto" atau kertas HVS modern), dokumen tersebut PASTI gugur pada tahap Kritik Ekstern sebagai salinan modern atau dokumen palsu!',
    keyPoints: [
      'Keberadaan sumber primer seperti surat kabar sezaman, notulensi kongres, dan pledoi pengadilan merupakan bukti utama rekonstruksi sejarah pergerakan.',
      'Kritik Ekstern menilai keaslian material dan ejaan zaman; Kritik Intern menguji kejujuran isi serta bias sudut pandang penulis dokumen.',
      'Menggabungkan arsip kolonial Belanda dan pers pergerakan nasional (koroborasi) menghasilkan rekonstruksi sejarah yang objektif dan seimbang.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memilah Sumber Primer vs Sekunder & Melakukan Uji Kritik Ekstern Sederhana',
        known: 'Daftar 3 sumber penelitian tentang Budi Utomo:\n(1) Edisi asli surat kabar Retno Dhoemilah bulan Juni 1908 yang memuat berita berdirinya Boedi Oetomo.\n(2) Buku biografi "dr. Sutomo: Pejuang Pergerakan" terbitan tahun 2012 karya dosen sejarah.\n(3) Sebuah lembaran surat bertanggal "10 Mei 1908" yang ditulis menggunakan jenis huruf komputer Calibri dan ejaan "Untuk kemajuan Indonesia merdeka...".',
        asked: 'Klasifikasikan mana sumber primer dan sekunder, lalu evaluasi hasil Kritik Ekstern terhadap sumber nomor (3).',
        question:
          'Tentukan klasifikasi Sumber (1), (2), dan (3) di atas serta berikan penilaian Kritik Ekstern terhadap keaslian sumber nomor (3)!',
        solution:
          '1. Klasifikasi:\n' +
          '   - Sumber (1) adalah Sumber Primer karena terbit sejaman (Juni 1908) saat peristiwa berlangsung.\n' +
          '   - Sumber (2) adalah Sumber Sekunder karena ditulis jauh setelah peristiwa (2012) berdasarkan studi pustaka.\n' +
          '2. Uji Kritik Ekstern Sumber (3): Dinyatakan TIDAK OTENTIK (anakronistik/palsu sebagai artefak 1908). Alasannya: huruf komputer Calibri baru diciptakan abad ke-21, sedangkan tahun 1908 masih memakai tulisan tangan pena atau mesin tik manual; selain itu ejaan tahun 1908 wajib memakai Van Ophuijsen ("oentoek", "kemadjoean"), bukan EYD modern ("untuk", "kemajuan").',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Melakukan Kritik Intern & Koroborasi pada Dua Arsip Berlawanan',
        known: 'Arsip A (Laporan Polisi Rahasia Kolonial / PID tahun 1929): "Rapat umum PNI di Bandung kemarin diikuti kaum penghasut yang menyebarkan kebencian terhadap ketertiban umum sehingga membahayakan keamanan Hindia."\nArsip B (Koran Persatoean Indonesia tahun 1929): "Rapat akbar berjalan tertib dan penuh semangat persatuan rakyat mendengarkan pidato penjelasan hak menentukan nasib sendiri."',
        asked: 'Terapkan Kritik Intern untuk menjelaskan perbedaan diksi kedua arsip dan susun simpulan fakta sejarah objektif hasil koroborasi keduanya.',
        question:
          'Bagaimana seorang sejarawan melakukan Kritik Intern terhadap perbedaan tajam antara Arsip A (PID) dan Arsip B (Koran Pergerakan) tersebut?',
        solution:
          '1. Identifikasi Sudut Pandang & Bias:\n' +
          '   - Arsip A ditulis oleh aparat keamanan kolonial yang berkepentingan menjaga status quo penjajahan; setiap tuntutan kemerdekaan otomatis dicap sebagai "penghasutan" untuk menjadi dasar hukum penangkapan.\n' +
          '   - Arsip B ditulis oleh media pendukung partai pergerakan yang ingin membesarkan semangat pembaca dan menampilkan citra positif gerakan.\n' +
          '2. Fakta Objektif Hasil Koroborasi: Kedua sumber sama-sama mengonfirmasi fakta dasar bahwa rapat umum PNI di Bandung pada waktu tersebut benar terjadi dengan jumlah peserta besar serta membahas materi kemerdekaan/kritik kolonial—sementara label emosional ("penghasut" vs "tertib penuh semangat") disaring sebagai subjektivitas perspektif masing-masing pihak.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej5_1',
        type: 'pilihan_ganda',
        prompt:
          'Seorang siswa SMA sedang menyusun makalah sejarah tentang Kongres Pemuda II 1928. Manakah di antara referensi berikut yang termasuk kategori Sumber Primer?',
        options: [
          'Artikel ensiklopedia daring tahun 2024 tentang riwayat Muhammad Yamin',
          'Foto asli suasana rapat di Gedung Kramat 106 dan koran Sin Po terbitan November 1928 yang memuat teks lagu Indonesia Raya',
          'Buku pelajaran Sejarah Indonesia Kurikulum Merdeka kelas XI terbitan Kemendikbud',
          'Film dokumenter rekonstruksi Sumpah Pemuda yang diproduksi televisi swasta tahun 2018',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Foto dokumenter tahun 1928 dan koran Sin Po terbitan November 1928 berasal langsung dari kurun waktu peristiwa berlangsung.',
      },
      {
        id: 'pq_sej5_2',
        type: 'refleksi',
        prompt:
          'Jelaskan perbedaan fokus pengujian antara Kritik Ekstern dan Kritik Intern dalam metode verifikasi sejarah!',
        answerKey:
          'Pembahasan: Kritik Ekstern menguji keaslian fisik sumber dari luar (kertas, tinta, stempel, ejaan sezaman, kesesuaian tanggal), sedangkan Kritik Intern menguji keterpercayaan isi dokumen dari dalam (kejujuran pelapor, posisi saksi, dan potensi bias kepentingan).',
      },
      {
        id: 'pq_sej5_3',
        type: 'refleksi',
        prompt:
          'Mengapa arsip laporan rahasia polisi kolonial Belanda (PID) tetap sangat berharga bagi sejarawan Indonesia meskipun ditulis oleh pihak penjajah?',
        answerKey:
          'Pembahasan: Karena agen intelijen Belanda mencatat secara rinci tanggal rapat, daftar nama pembicara, jumlah hadirin, hingga kutipan isi pidato aktivis yang terkadang arsip pribadinya sudah hilang—selama sejarawan tetap kritis menyaring bias sudut pandang kolonialnya.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kelima ini kita melatih keterampilan sejarawan sesungguhnya: memilah sumber primer dan sekunder, mempraktikkan kritik ekstern serta kritik intern atas arsip kolonial versus koran pergerakan, dan menyaring bias sejarah secara objektif.',
  }),

  defineRichChapter({
    id: 'ch_sej6',
    meetingNumber: 6,
    title: 'Asesmen Formatif Kebangkitan Nasional & Sumpah Pemuda',
    subTopic: 'Sintesis Kronologi 1901–1930, Analisis Hubungan Kausalitas Sejarah & Refleksi Identitas Kebangsaan',
    type: 'kuis',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Menghubungkan secara utuh hubungan sebab-akibat historis dari Politik Etis (1901), Budi Utomo (1908), SI–IP–PNI, Pers Nasional, hingga Sumpah Pemuda (1928).',
      'Menganalisis kesinambungan dan perubahan (continuity and change) strategi pergerakan nasional menghadapi represi kolonial.',
      'Merefleksikan nilai integritas, persatuan lintas keberagaman, dan peran generasi muda terpelajar bagi masa depan Indonesia.',
    ],
    introBridge:
      'Sebagai penutup dan konsolidasi seluruh materi dari Pertemuan 1 hingga Pertemuan 5, Pertemuan ke-6 ini merangkai benang merah kronologis dan kausalitas era Kebangkitan Nasional hingga Sumpah Pemuda. Di sini kita menguji kemampuan berpikir sejarah tingkat tinggi (diakronik, sinkronik, kausalitas, dan pembacaan sumber primer) sebelum melanjutkan babak sejarah berikutnya mengenai Pendudukan Jepang dan Proklamasi.',
    detailedSections: [
      {
        heading: '1. Peta Jalan Kausalitas 1901–1930: Bagaimana Sebuah Bangsa Lahir dari Ide',
        body:
          'Sejarah Pergerakan Nasional bukan sekadar daftar tanggal terpisah, melainkan rantai sebab-akibat yang saling mendorong:\n' +
          '1. Politik Etis (1901): Program Edukasi kolonial menciptakan golongan terpelajar bumiputra lintas suku di sekolah-sekolah kota besar.\n' +
          '2. Peloporan Organisasi & Pers (1907–1908): Medan Prijaji (1907) membuka advokasi pers berbahasa Melayu dan Budi Utomo (20 Mei 1908) merintis pola organisasi modern.\n' +
          '3. Ekspansi Massa & Ideologi Kemerdekaan (1911–1927): Sarekat Islam membawa jutaan rakyat jelata masuk ke politik; Indische Partij memelopori nasionalisme inklusif; Perhimpunan Indonesia (1925) dan PNI (1927) merumuskan identitas politik "Indonesia" beserta taktik non-kooperasi.\n' +
          '4. Konsolidasi Pemuda Lintas Daerah (1926–1930): Kongres Pemuda I (1926) dan Sumpah Pemuda (28 Oktober 1928) meleburkan sekat suku menjadi satu tanah air, satu bangsa, dan menjunjung Bahasa Indonesia, yang dikonkretkan lewat fusi Indonesia Muda (1930).',
        formulaOrNote: 'Rantai Kausalitas: Edukasi Politik Etis ➔ Kaum Terpelajar & Pers Nasional ➔ Organisasi Modern & Politik Kemerdekaan ➔ Fusi Pemuda 1928',
      },
      {
        heading: '2. Konsep Berpikir Diakronik vs Sinkronik dalam Pergerakan Nasional',
        body:
          'Untuk menjawab soal analisis asesmen secara tajam, gunakan dua kacamata ilmu sejarah sekaligus: Berpikir Diakronik (memanjang dalam waktu, menelusuri evolusi perubahan taktik dari Budi Utomo 1908 ke PNI 1927 lalu GAPI 1939), dan Berpikir Sinkronik (melebar dalam ruang pada satu momen tertentu, misalnya membedah kondisi ekonomi petani, pengawasan polisi PID, geliat sastra Balai Pustaka vs pers bebas, dan suasana sosial Batavia tepat pada Oktober 1928).',
        bulletPoints: [
          'Aspek Kesinambungan (Continuity): Cita-cita membebaskan rakyat dari diskriminasi kolonial dan membangun harga diri bangsa terus bertahan di semua fase.',
          'Aspek Perubahan (Change): Bergeser dari orientasi kedaerahan ke nasional Indonesia, serta taktiknya lentur berubah antara non-kooperatif dan kooperatif sesuai tingkat represi penguasa kolonial.',
        ],
      },
      {
        heading: '3. Relevansi Nilai Sumpah Pemuda bagi Pelajar MIPA Abad ke-21',
        body:
          'Kaum terpelajar awal abad ke-20 (mahasiswa STOVIA, calon guru, insinyur, ahli hukum) menjadikan ilmu pengetahuan dan literasi modern bukan sebagai alat kesombongan elitis, melainkan sarana membebaskan dan memajukan masyarakat luas. Bagi pelajar SMA MIPA masa kini, semangat tersebut terwujud dalam integritas akademik, kolaborasi riset lintas budaya, kemampuan menyaring hoaks lewat kritik sumber, dan kontribusi sains-teknologi bagi kesejahteraan bangsa.',
      },
    ],
    formulaSummary:
      'Timeline Kunci: 1901 (Politik Etis) ➔ 1907 (Medan Prijaji) ➔ 20 Mei 1908 (Budi Utomo) ➔ 1912 (SI & IP) ➔ 1925 (Manifesto PI) ➔ 1927 (PNI) ➔ 28 Okt 1928 (Sumpah Pemuda)',
    importantNote:
      'Dalam soal asesmen kronologi, perhatikan dua tonggak yang kerap tertukar: Piagam/Manifesto Politik Perhimpunan Indonesia di Belanda terbit lebih dulu (1925) daripada berdirinya PNI (1927) dan Kongres Pemuda II (1928)!',
    keyPoints: [
      'Lahirnya bangsa Indonesia sebagai kesatuan politik ("imagined community") lebih dulu terbentuk lewat konsensus gagasan dan persatuan 1928 sebelum kemerdekaan fisik diraih tahun 1945.',
      'Cara berpikir diakronik menjaga ketepatan urutan sebab-akibat, sedangkan cara berpikir sinkronik memperkaya analisis kondisi sosial di tiap periode.',
      'Kritik sumber melatih siswa menguji kesahihan narasi sejarah di tengah arus informasi modern.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengurutkan Kronologi & Menautkan Tokoh dengan Peristiwa Kunci',
        known: 'Lima peristiwa sejarah acak: (A) Berdirinya PNI oleh Soekarno; (B) Berdirinya Budi Utomo; (C) Kongres Pemuda I; (D) Lahirnya Sumpah Pemuda; (E) Diterbitkannya koran Medan Prijaji.',
        asked: 'Urutkan kelima peristiwa secara kronologis paling awal ke akhir dan sebutkan satu kontribusi utama masing-masing.',
        question:
          'Susunlah urutan kronologis yang tepat bagi kelima peristiwa di atas dan tuliskan signifikansi singkat tiap tonggak sejarah tersebut!',
        solution:
          'Urutan Kronologis Tepat: (E) 1907 ➔ (B) 1908 ➔ (C) 1926 ➔ (A) 1927 ➔ (D) 1928.\n' +
          '1. (E) Medan Prijaji (1907): Pelopor pers nasional pribumi berbahasa Melayu oleh Tirto Adhi Soerjo.\n' +
          '2. (B) Budi Utomo (20 Mei 1908): Pelopor organisasi modern berbasis kaum terpelajar STOVIA.\n' +
          '3. (C) Kongres Pemuda I (1926): Forum penyamaan visi persatuan antar-organisasi pemuda daerah.\n' +
          '4. (A) PNI (4 Juli 1927): Partai politik nasionalis bermasa non-kooperatif pengusung Marhaenisme.\n' +
          '5. (D) Sumpah Pemuda (28 Oktober 1928): Deklarasi satu tanah air, satu bangsa, dan menjunjung Bahasa Indonesia.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis HOTS Mengapa Sumpah Pemuda 1928 Mendahului Proklamasi 1945',
        known: 'Negara Republik Indonesia baru merdeka secara resmi pada 17 Agustus 1945, namun kesepakatan "berbangsa yang satu" dan "bahasa persatuan" telah dideklarasikan 17 tahun lebih awal pada 28 Oktober 1928.',
        asked: 'Analisis peran determinan Sumpah Pemuda 1928 sehingga Proklamasi 1945 tidak terpecah menjadi puluhan negara kecil berdasarkan suku atau agama.',
        question:
          'Mengapa sejarawan menyatakan bahwa tanpa konsensus Sumpah Pemuda 1928, proklamasi kemerdekaan tahun 1945 berisiko besar melahirkan perpecahan negara-negara kedaerahan?',
        solution:
          '1. Terbentuknya Identitas Nasional Sebelum Negara Berdiri (Nation before State): Sumpah Pemuda 1928 berhasil memecahkan persoalan paling rumit bagi negara kepulauan multietnis: menetapkan "Indonesia" sebagai identitas politik bersama di atas identitas kesukuan serta memilih Bahasa Indonesia (bukan bahasa mayoritas etnis tertentu) sebagai bahasa pengikat.\n' +
          '2. Modal Sosial bagi Generasi 1945: Ketika peluang kekosongan kekuasaan muncul tahun 1945, para tokoh dari Sumatra, Jawa, Sulawesi, Kalimantan, hingga Maluku telah memiliki satu bahasa komunikasi yang sama dan kesadaran kolektif satu bangsa yang teruji selama 17 tahun—sehingga proklamasi di Jalan Pegangsaan Timur 56 langsung diakui sebagai proklamasi satu bangsa Indonesia yang utuh.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sej6_1',
        type: 'pilihan_ganda',
        prompt:
          'Manakah rangkaian pernyataan sebab-akibat historis yang paling tepat dalam memahami proses kebangkitan kesadaran nasional Indonesia?',
        options: [
          'Sumpah Pemuda 1928 memicu pemerintah Belanda memulai kebijakan Politik Etis tahun 1901.',
          'Program Edukasi Politik Etis melahirkan kaum terpelajar pribumi yang kemudian menggerakkan pers nasional, organisasi modern, hingga konsensus Sumpah Pemuda 1928.',
          'Pembubaran PNI menyebabkan berdirinya surat kabar Medan Prijaji pada tahun 1907.',
          'Kongres Pemuda II menolak penggunaan Bahasa Melayu dan mewajibkan Bahasa Belanda dalam rapat organisasi.',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Rantai kausalitas kronologis berawal dari Politik Etis (1901) yang menghasilkan kaum terpelajar sebagai motor pers, organisasi pergerakan, hingga ikrar 1928.',
      },
      {
        id: 'pq_sej6_2',
        type: 'refleksi',
        prompt:
          'Tunjukkan satu unsur KESINAMBUNGAN dan satu unsur PERUBAHAN ketika membandingkan Budi Utomo (1908) dengan Partai Nasional Indonesia (1927)!',
        answerKey:
          'Pembahasan: Kesinambungan: keduanya sama-sama dipelopori kaum terpelajar memakai bentuk organisasi modern untuk memajukan martabat bangsa. Perubahan: Budi Utomo fokus pada bidang sosial-budaya Jawa-Madura dengan sikap kooperatif, sedangkan PNI berhaluan politik kemerdekaan Indonesia seutuhnya secara non-kooperatif.',
      },
      {
        id: 'pq_sej6_3',
        type: 'refleksi',
        prompt:
          'Bagaimana cara membuktikan kepada generasi masa kini bahwa kaum terpelajar bukan hanya "penikmat ilmu di menara gading", berkaca dari peran mahasiswa STOVIA dan PPPI?',
        answerKey:
          'Pembahasan: Mahasiswa STOVIA dan PPPI menggunakan posisi mereka yang beruntung mengenyam pendidikan tinggi untuk memikirkan nasib rakyat luas, menggalang dana beasiswa, dan merajut persatuan nasional; teladan ini relevan bagi pelajar sekarang melalui aksi literasi, riset solusi lingkungan/sosial, serta pengabdian masyarakat.',
      },
    ],
    teacherVoiceScript:
      'Selamat tiba pada pertemuan keenam sekaligus asesmen formatif Sejarah Indonesia. Mari merangkai seluruh benang merah kausalitas dari Politik Etis seribu sembilan ratus satu hingga ikrar Sumpah Pemuda seribu sembilan ratus dua puluh delapan secara utuh dan kritis.',
  }),
];

export const PPKN_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_p1',
    meetingNumber: 1,
    title: 'Konstitusi & UUD NRI Tahun 1945 sebagai Hukum Dasar Tertinggi',
    subTopic: 'Sifat Konstitusi Tertulis-Tidak Tertulis, Pembukaan sebagai Pokok Kaidah Fundamental & Batas Amandemen',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Membedakan pengertian konstitusi dalam arti luas (tertulis dan konvensi ketatanegaraan) dengan Undang-Undang Dasar sebagai konstitusi tertulis.',
      'Menjelaskan kedudukan Pembukaan UUD NRI Tahun 1945 sebagai Staatsfundamentalnorm (pokok kaidah negara yang fundamental) beserta empat pokok pikirannya.',
      'Menganalisis alasan yuridis-politis mengenai bagian UUD NRI Tahun 1945 yang boleh diamandemen (Pasal-pasal) dan bagian yang tidak boleh diubah (Pembukaan & bentuk negara kesatuan NKRI).',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Pendidikan Pancasila/PPKn Kelas XI ini, kita meletakkan fondasi hukum ketatanegaraan Republik Indonesia: memahami UUD NRI Tahun 1945 sebagai konstitusi dan hukum dasar tertinggi. Pemahaman atas kedudukan Pembukaan dan pasal-pasal UUD 1945 di sini menjadi norma acuan tertinggi bagi pembahasan Hierarki Peraturan Perundang-undangan pada Pertemuan ke-2, jaminan konstitusional HAM pada Pertemuan ke-3, dan etika warga negara digital di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Hakikat Konstitusi Tertulis, Konvensi Ketatanegaraan & Supremasi Konstitusi',
        body:
          'Secara etimologis dari kata *constituer* (membentuk), konstitusi adalah hukum dasar yang menjadi pegangan dalam penyelenggaraan suatu negara. Dalam arti luas, konstitusi Indonesia terdiri atas dua komponen: (a) Konstitusi Tertulis (UUD NRI Tahun 1945) yang disahkan PPKI pada 18 Agustus 1945 dan telah mengalami 4 kali amandemen (1999–2002); serta (b) Konstitusi Tidak Tertulis atau Konvensi Ketatanegaraan, yakni kebiasaan praktik ketatanegaraan yang dihormati berulang tanpa bertentangan dengan UUD—contoh paling dikenal adalah Pidato Kenegaraan Presiden di hadapan Sidang Tahunan DPR/MPR setiap tanggal 16 Agustus menjelang Hari Kemerdekaan.\n' +
          'Sebagai hukum dasar tertinggi (*the supreme law of the land*), UUD NRI Tahun 1945 menganut prinsip konstitusionalisme: kekuasaan negara dibatasi oleh hukum, hak dasar warga negara dijamin, serta tidak ada satu pun undang-undang atau kebijakan pejabat yang boleh bertentangan dengan UUD.',
        formulaOrNote: '2 Komponen Konstitusi: UUD NRI 1945 (Tertulis: Pembukaan + Pasal-Pasal) + Konvensi Ketatanegaraan (Praktik Baik Tidak Tertulis yang Konsisten)',
      },
      {
        heading: '2. Kedudukan Istimewa Pembukaan UUD 1945 & Empat Pokok Pikiran',
        body:
          'Pembukaan UUD NRI Tahun 1945 memiliki kedudukan tetap yang lebih tinggi secara prinsipil dibanding pasal-pasal di dalamnya karena memuat Proklamasi politik-moral bangsa dan dasar negara Pancasila (Alinea IV), sehingga dalam ilmu hukum tata negara disebut *Staatsfundamentalnorm*. Pembukaan merangkum empat Pokok Pikiran yang menjiwai seluruh pasal: (1) Pokok Pikiran Persatuan (Sila ke-3: negara melindungi segenap bangsa di atas paham golongan); (2) Pokok Pikiran Keadilan Sosial (Sila ke-5); (3) Pokok Pikiran Kedaulatan Rakyat (Sila ke-4); serta (4) Pokok Pikiran Ketuhanan Yang Maha Esa menurut dasar kemanusiaan yang adil dan beradab (Sila ke-1 dan ke-2).',
        bulletPoints: [
          'Alinea I menegaskan hak kemerdekaan segala bangsa dan penolakan atas segala bentuk penjajahan di atas dunia.',
          'Alinea IV merumuskan 4 tujuan nasional negara (melindungi, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ikut melaksanakan ketertiban dunia) sekaligus lima sila Pancasila.',
        ],
      },
      {
        heading: '3. Kesepakatan Dasar Amandemen UUD NRI 1945 (1999–2002)',
        body:
          'Reformasi ketatanegaraan menghasilkan empat kali perubahan (amandemen) terhadap UUD 1945 oleh MPR untuk mempertegas pembatasan masa jabatan presiden, memperkuat DPR/DPD, menegakkan pemilu langsung, serta membentuk Mahkamah Konstitusi (MK) sebagai pengawal konstitusi. Namun, MPR menyepakati lima rambu tidak tertulis yang haram dilanggar: (1) Tidak mengubah Pembukaan UUD 1945; (2) Tetap mempertahankan Negara Kesatuan Republik Indonesia (Pasal 37 ayat 5 mengunci bentuk NKRI tidak dapat diubah); (3) Mempertegas sistem pemerintahan presidensial; (4) Memasukkan hal-hal normatif dari Penjelasan UUD lama ke dalam pasal-pasal; serta (5) Perubahan dilakukan secara adendum (naskah asli dipertahankan dan naskah perubahan dilampirkan berurutan).',
      },
    ],
    formulaSummary:
      'Struktur UUD 1945 Pasca-Amandemen: Pembukaan (4 Alinea, Tetap/Tidak Diubah) + Pasal-Pasal (21 Bab, 73 Pasal, 3 Pasal Aturan Peralihan, 2 Pasal Aturan Tambahan) | Pengawal Konstitusi: Mahkamah Konstitusi (MK)',
    importantNote:
      'Mengubah Pembukaan UUD NRI Tahun 1945 sama maknanya secara hukum dengan membubarkan Negara Proklamasi 17 Agustus 1945! Oleh sebab itu, Pasal 37 ayat (1)–(4) hanya mengizinkan usulan perubahan terhadap Pasal-Pasal UUD, bukan Pembukaan maupun bentuk Negara Kesatuan (Pasal 37 ayat 5).',
    keyPoints: [
      'Konstitusi mencakup hukum dasar tertulis (UUD 1945) dan konvensi ketatanegaraan tidak tertulis yang tidak menyimpangi UUD.',
      'Pembukaan UUD 1945 memuat tujuan negara dan dasar negara Pancasila sebagai Staatsfundamentalnorm.',
      'Amandemen 1999–2002 menggunakan sistem adendum, membatasi kekuasaan presiden maksimal 2 periode, dan memperkaya jaminan HAM.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Membedakan Pokok Pikiran Pembukaan UUD 1945 & Contoh Konvensi Ketatanegaraan',
        known: 'Dua pertanyaan dasar ketatanegaraan: (a) Mengapa Pidato Kenegaraan Presiden tanggal 16 Agustus tiap tahun di depan DPR/MPR tetap dijalankan meski tidak tercantum satu pasal pun di dalam UUD 1945? (b) Sila Pancasila ke berapakah yang menjadi inti Pokok Pikiran Ketiga dalam Pembukaan UUD 1945?',
        asked: 'Berikan jawaban yuridis singkat dan akurat untuk kedua pertanyaan tersebut.',
        question:
          'Jelaskan dasar keberlakuan Pidato Kenegaraan 16 Agustus di Indonesia dan identifikasi isi Pokok Pikiran Ketiga Pembukaan UUD NRI Tahun 1945!',
        solution:
          '1. Dasar Pidato 16 Agustus: Merupakan Konvensi Ketatanegaraan (konstitusi tidak tertulis), yakni kebiasaan ketatanegaraan yang terus-menerus dipraktikkan sebagai laporan capaian pemerintah menjelang HUT Kemerdekaan dan selaras dengan asas transparansi publik dalam UUD 1945.\n' +
          '2. Pokok Pikiran Ketiga Pembukaan UUD 1945: Mengandung asas Kedaulatan Rakyat yang berdasar atas kerakyatan dan permusyawaratan/perwakilan—sejalan dengan Sila Keempat Pancasila dan diturunkan ke dalam Pasal 1 ayat (2) UUD 1945.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Alasan Pembatasan Amandemen Terhadap NKRI & Peran Mahkamah Konstitusi',
        known: 'Dalam Pasal 37 ayat (5) UUD NRI Tahun 1945 dinyatakan: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan." Sementara itu, apabila sebuah Undang-Undang buatan DPR dan Presiden dianggap merugikan hak konstitusional warga yang dijamin UUD 1945, warga dapat mengajukan permohonan pengujian.',
        asked: 'Analisis mengapa Pasal 37 ayat (5) mengunci bentuk NKRI meskipun UUD memberi mekanisme perubahan pasal, serta jelaskan lembaga mana yang berwenang menguji Undang-Undang terhadap UUD 1945.',
        question:
          'Mengapa pembentuk amandemen UUD 1945 memasukkan larangan mutlak perubahan bentuk NKRI pada Pasal 37 ayat (5), dan bagaimana mekanisme hukum bila sebuah UU bertentangan dengan UUD 1945?',
        solution:
          '1. Rasionalitas Pasal 37 ayat (5): Meskipun konstitusi harus adaptif melalui amandemen agar tidak tertinggal oleh perkembangan zaman, perubahan tidak boleh menghancurkan jati diri eksistensial negara (eternity clause). Bentuk NKRI merupakan konsensus final para pendiri bangsa tahun 1945 untuk menjaga integrasi ribuan pulau agar tidak terpecah akibat sentimen kedaerahan atau disintegrasi politik.\n' +
          '2. Mekanisme Pengujian UU (Judicial Review): Sesuai Pasal 24C ayat (1) UUD NRI 1945, warga negara, masyarakat adat, atau badan hukum dapat mengajukan permohonan uji materiil maupun formil ke Mahkamah Konstitusi (MK). Jika terbukti melanggar UUD 1945, MK berwenang menyatakan pasal UU tersebut bertentangan dengan UUD dan tidak memiliki kekuatan hukum mengikat.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p1_1',
        type: 'pilihan_ganda',
        prompt:
          'Kesepakatan dasar MPR dalam melaksanakan empat kali amandemen UUD NRI Tahun 1945 (1999–2002) secara konsisten menegaskan hal-hal berikut, KECUALI...',
        options: [
          'Tidak mengubah Pembukaan UUD NRI Tahun 1945',
          'Tetap mempertahankan bentuk Negara Kesatuan Republik Indonesia',
          'Mempertegas sistem pemerintahan presidensial dengan pemilihan presiden langsung oleh rakyat',
          'Mengganti seluruh naskah asli UUD 1945 dengan sistem pemerintahan parlementer penuh',
        ],
        correctIndex: 3,
        answerKey:
          'Jawaban: D. Amandemen UUD 1945 justru mempertegas sistem presidensial (bukan menggantinya dengan sistem parlementer) serta mempertahankan naskah asli melalui metode adendum.',
      },
      {
        id: 'pq_p1_2',
        type: 'refleksi',
        prompt:
          'Mengapa Pembukaan UUD NRI Tahun 1945 tetap dinyatakan tidak boleh diubah oleh siapa pun termasuk MPR?',
        answerKey:
          'Pembahasan: Karena Pembukaan UUD 1945 memuat alasan kemerdekaan, tujuan nasional, serta Pancasila sebagai dasar negara (Staatsfundamentalnorm); mengubah Pembukaan berarti meniadakan dasar dan eksistensi Negara Republik Indonesia yang diproklamasikan pada 17 Agustus 1945.',
      },
      {
        id: 'pq_p1_3',
        type: 'refleksi',
        prompt:
          'Jelaskan perbedaan mekanisme perubahan "adendum" pada amandemen UUD 1945 dibandingkan mengganti total naskah konstitusi lama!',
        answerKey:
          'Pembahasan: Dengan sistem adendum, naskah asli UUD 1945 tahun 1945 tetap utuh terpelihara sebagai bagian sejarah, lalu naskah perubahan pertama sampai keempat dilampirkan di belakang sehingga mudah dilacak perkembangan pasal-pasalnya.',
      },
    ],
    teacherVoiceScript:
      'Assalamu alaikum dan salam Pancasila siswa SMAN 25 Jakarta. Pada pertemuan pertama PPKn kelas sebelas, kita mendalami kedudukan UUD NRI Tahun 1945 sebagai hukum dasar tertinggi, kekhususan Pembukaan sebagai pokok kaidah fundamental, dan rambu amandemen konstitusi.',
  }),

  defineRichChapter({
    id: 'ch_p2',
    meetingNumber: 2,
    title: 'Hierarki Peraturan Perundang-undangan Indonesia (UU No. 12 Tahun 2011)',
    subTopic: 'Tata Urutan 7 Jenis Peraturan, Asas Lex Superior/Specialis/Posterior & Lembaga Pengujinya',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: true,
    learningObjectives: [
      'Menghafal dan menjelaskan tata urutan tujuh tingkat Peraturan Perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011 (jo. UU No. 13 Tahun 2022).',
      'Menerapkan tiga asas penyelesaian konflik antarperaturan: Lex Superior Derogat Legi Inferiori, Lex Specialis Derogat Legi Generali, dan Lex Posterior Derogat Legi Priori.',
      'Membedakan kewenangan uji materiil (Judicial Review) antara Mahkamah Konstitusi (MK) dan Mahkamah Agung (MA).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 1 (Konstitusi & UUD NRI Tahun 1945 sebagai Hukum Dasar Tertinggi), UUD 1945 hanya memuat norma-norma pokok yang bersifat umum sehingga perlu dijabarkan ke dalam peraturan pelaksana yang lebih operasional di tingkat pusat hingga daerah. Pada Pertemuan ke-2 ini kita membedah arsitektur piramida hukum Indonesia berdasarkan UU No. 12 Tahun 2011 beserta asas penyelesaian konflik normanya—kerangka penting yang melindungi penegakan HAM pada Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Tata Urutan 7 Tingkatan Peraturan Menurut Pasal 7 UU No. 12 Tahun 2011',
        body:
          'Mengacu pada teori piramida hukum (Stufenbau Theorie dari Hans Kelsen), norma hukum yang lebih rendah bersumber dari dan tidak boleh bertentangan dengan norma hukum di atasnya. Pasal 7 ayat (1) UU No. 12 Tahun 2011 (yang telah diubah terakhir melalui UU No. 13 Tahun 2022) menetapkan tujuh urutan hierarki resmi dari tertinggi ke terendah:\n' +
          '1. Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI 1945).\n' +
          '2. Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR — yang masih berlaku sesuai Tap MPR No. I/MPR/2003).\n' +
          '3. Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu — dibuat Presiden dalam hal ihwal kegentingan memaksa dan harus diajukan ke DPR pada masa sidang berikutnya).\n' +
          '4. Peraturan Pemerintah (PP — ditetapkan Presiden untuk menjalankan UU sebagaimana mestinya).\n' +
          '5. Peraturan Presiden (Perpres — dibuat Presiden untuk menyelenggarakan kekuasaan pemerintahan atau melaksanakan PP).\n' +
          '6. Peraturan Daerah Provinsi (Perda Provinsi — dibuat DPRD Provinsi bersama Gubernur).\n' +
          '7. Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota — dibuat DPRD Kab/Kota bersama Bupati/Wali Kota).',
        formulaOrNote: 'Piramida 7 Tingkat (Atas ke Bawah): UUD 1945 ➔ Tap MPR ➔ UU/Perppu ➔ PP ➔ Perpres ➔ Perda Provinsi ➔ Perda Kab/Kota',
      },
      {
        heading: '2. Tiga Asas Penyelesaian Konflik Antarperaturan Perundang-undangan',
        body:
          'Ketika ditemukan dua aturan yang tampak tumpang tindih atau bertentangan, hakim dan perancang hukum menerapkan tiga asas penyelesaian utama:\n' +
          '1. Lex Superior Derogat Legi Inferiori: Peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah (misalnya jika Perda melarang sesuatu yang dijamin UU, maka Perda tersebut batal demi hukum).\n' +
          '2. Lex Specialis Derogat Legi Generali: Peraturan yang bersifat khusus mengesampingkan peraturan yang bersifat umum pada tingkatan yang SEJAJAR (misalnya UU Tindak Pidana Korupsi sebagai hukum khusus mengesampingkan aturan pidana umum KUHP bagi kasus korupsi).\n' +
          '3. Lex Posterior Derogat Legi Priori: Peraturan yang lebih baru mengesampingkan peraturan yang lebih lama pada tingkatan yang SEJAJAR mengenai objek yang sama (misalnya UU Pendidikan terbaru menggantikan UU Pendidikan lama).',
        bulletPoints: [
          'Catatan Penting Asas: Lex Specialis dan Lex Posterior HANYA berlaku jika kedua peraturan berada pada tingkatan hierarki yang SAMA/SEDERAJAT!',
          'Selain 7 jenis di Pasal 7, terdapat peraturan lain yang diakui (Pasal 8) seperti Peraturan Menteri, Peraturan BI, Peraturan KPU, dan Peraturan Desa—yang mengikat sepanjang diperintahkan peraturan lebih tinggi.',
        ],
      },
      {
        heading: '3. Pembagian Kewenangan Uji Materiil: Mahkamah Konstitusi vs Mahkamah Agung',
        body:
          'Untuk menjaga konsistensi piramida hukum, UUD NRI Tahun 1945 membagi jalur pengujian yudisial secara tegas dua pintu: (a) Mahkamah Konstitusi (MK) berwenang menguji Undang-Undang (tingkat 3) terhadap UUD NRI Tahun 1945 (tingkat 1); sedangkan (b) Mahkamah Agung (MA) berwenang menguji seluruh Peraturan Perundang-undangan DI BAWAH Undang-Undang (PP, Perpres, Permen, Perda Provinsi, Perda Kab/Kota) terhadap Undang-Undang.',
      },
    ],
    formulaSummary:
      'Uji UU vs UUD 1945 ➔ Mahkamah Konstitusi (MK) | Uji PP/Perpres/Perda vs UU ➔ Mahkamah Agung (MA) | Konflik Beda Tingkat = Lex Superior | Konflik Setingkat = Lex Specialis / Lex Posterior',
    importantNote:
      'Hati-hati saat menghadapi kasus konflik antara Peraturan Menteri (Permen) atau Perda dengan Undang-Undang (UU): Jangan mengajukan gugatan ke MK! Gugatan uji peraturan DI BAWAH UU terhadap UU adalah kewenangan Mahkamah Agung (MA), sedangkan MK khusus menguji UU terhadap UUD 1945.',
    keyPoints: [
      'UU dan Perppu berada pada tingkatan hierarki yang sama (tingkat ketiga), namun Perppu wajib mendapat persetujuan DPR pada persidangan berikutnya atau harus dicabut.',
      'Lex Superior berlaku lintas tingkatan (tinggi mengalahkan rendah), sedangkan Lex Specialis dan Lex Posterior hanya berlaku di tingkat hierarki yang sederajat.',
      'MK mengawal kesesuaian UU terhadap UUD 1945, sementara MA menjaga keselarasan PP, Perpres, dan Perda terhadap UU.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menerapkan Asas Konflik Hukum & Menentukan Lembaga Penguji yang Tepat',
        known: 'Kasus A: Sebuah Peraturan Daerah (Perda) Kota Z mengenakan retribusi izin masuk ruang terbuka hijau publik yang ternyata secara tegas digratiskan oleh Undang-Undang Tata Ruang Nasional.\nKasus B: Seorang pemilik kendaraan listrik menggunakan ketentuan khusus pajak nol persen dalam UU Energi Terbarukan yang bertentangan dengan tarif pajak kendaraan umum di UU Perpajakan Umum sebelumnya.',
        asked: 'Tentukan asas hukum yang berlaku pada Kasus A dan Kasus B, serta ke lembaga peradilan mana warga Kota Z mengajukan pembatalan Perda tersebut.',
        question:
          'Selesaikan Kasus A dan Kasus B di atas dengan asas perundang-undangan yang tepat serta tunjukkan lembaga peradilan pengujinya!',
        solution:
          '1. Penyelesaian Kasus A:\n' +
          '   - Asas: Lex Superior Derogat Legi Inferiori (UU tingkat 3 lebih tinggi kedudukannya daripada Perda Kab/Kota tingkat 7, sehingga UU mengesampingkan Perda).\n' +
          '   - Lembaga Penguji: Mahkamah Agung (MA), karena objek yang diuji adalah peraturan di bawah UU (Perda) terhadap Undang-Undang.\n' +
          '2. Penyelesaian Kasus B:\n' +
          '   - Asas: Lex Specialis Derogat Legi Generali (dan/atau Lex Posterior karena sama-sama berbentuk UU / sederajat, aturan khusus dan terbaru mengenai kendaraan listrik mengesampingkan ketentuan pajak umum sebelumnya).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Kedudukan Perppu & Kesalahan Hierarki Peraturan Menteri vs Perda',
        known: 'Dalam kondisi darurat bencana ekonomi, Presiden menerbitkan Perppu untuk mempercepat bantuan sosial. Pada bulan yang sama, muncul perselisihan aturan antara Peraturan Menteri Pertanian dengan Peraturan Daerah Provinsi mengenai tata niaga komoditas tertentu.',
        asked: '(a) Jelaskan proses hukum agar Perppu tersebut sah berlaku permanen; (b) Mengapa Peraturan Menteri tidak tercantum di daftar 7 tingkatan Pasal 7 ayat (1) UU 12/2011 tetapi tetap mengikat secara hukum?',
        question:
          'Analisislah mekanisme pengawasan DPR terhadap Perppu serta dasar kekuatan hukum mengikat Peraturan Menteri menurut UU No. 12 Tahun 2011!',
        solution:
          '1. Mekanisme Pengawasan Perppu (Pasal 22 UUD 1945): Walaupun Presiden berhak menetapkan Perppu dalam keadaan kegentingan memaksa tanpa menunggu pembahasan panjang dengan DPR terlebih dahulu, Perppu tidak berlaku selamanya secara sepihak. Pada masa sidang DPR berikutnya, DPR wajib menyetujui atau menolak Perppu tersebut. Jika disetujui, Perppu ditetapkan menjadi Undang-Undang; jika ditolak, Perppu harus segera dicabut.\n' +
          '2. Status Hukum Peraturan Menteri (Pasal 8 ayat 1–2 UU 12/2011): Peraturan Menteri memang tidak masuk daftar tujuh tingkatan Pasal 7, namun Pasal 8 mengakuinya sebagai peraturan yang memiliki kekuatan hukum mengikat sepanjang diperintahkan oleh Peraturan Perundang-undangan yang lebih tinggi (UU, PP, Perpres) atau dibentuk berdasarkan kewenangan tugas pokok kementerian—sehingga Perda Provinsi tetap wajib selaras dengan materi muatan UU dan PP yang menjadi rujukan Peraturan Menteri tersebut.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p2_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah asosiasi pedagang pasar menemukan bahwa beberapa pasal dalam Peraturan Pemerintah (PP) terbaru membatasi hak usaha kecil yang sebenarnya telah dijamin secara jelas di dalam Undang-Undang UMKM. Langkah hukum yang paling tepat ditempuh oleh asosiasi tersebut adalah mengajukan uji materiil ke...',
        options: [
          'Mahkamah Konstitusi (MK)',
          'Mahkamah Agung (MA)',
          'Dewan Perwakilan Daerah (DPD)',
          'Komisi Yudisial (KY)',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Mahkamah Agung). PP merupakan peraturan di bawah Undang-Undang, sehingga pengujiannya terhadap UU menjadi wewenang Mahkamah Agung.',
      },
      {
        id: 'pq_p2_2',
        type: 'refleksi',
        prompt:
          'Mengapa asas "Lex Specialis Derogat Legi Generali" tidak boleh dipakai untuk membela sebuah Peraturan Bupati agar mengalahkan Undang-Undang?',
        answerKey:
          'Pembahasan: Karena asas Lex Specialis hanya berlaku apabila kedua peraturan berada pada tingkatan hierarki yang sederajat. Antara Peraturan Bupati dan Undang-Undang berlaku asas Lex Superior Derogat Legi Inferiori, sehingga Undang-Undang mutlak mengalahkan peraturan di bawahnya.',
      },
      {
        id: 'pq_p2_3',
        type: 'refleksi',
        prompt:
          'Berikan satu contoh konkret penerapan asas Lex Posterior Derogat Legi Priori dalam peraturan kehidupan bermasyarakat atau pendidikan di Indonesia!',
        answerKey:
          'Pembahasan: Contohnya pemberlakuan UU No. 1 Tahun 2023 tentang KUHP Nasional menggantikan ketentuan pidana lama dalam Wetboek van Strafrecht (WvS) warisan kolonial Belanda yang selevel undang-undang.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan kedudukan UUD 1945 sebagai hukum dasar tertinggi, pada pertemuan kedua ini kita memetakan tujuh tingkat hierarki peraturan perundang-undangan menurut UU Nomor 12 Tahun 2011, tiga asas penyelesaian konflik hukum, serta perbedaan wewenang Mahkamah Konstitusi dan Mahkamah Agung.',
  }),

  defineRichChapter({
    id: 'ch_p3',
    meetingNumber: 3,
    title: 'Perlindungan, Pemajuan & Penegakan Hak Asasi Manusia (HAM) di Indonesia',
    subTopic: 'Jaminan Konstitusional Pasal 28A–28J UUD 1945, UU No. 39/1999 & Pengadilan HAM Pelanggaran Berat',
    type: 'video',
    duration: '22 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menguraikan sifat hakiki Hak Asasi Manusia (kodrati, universal, tidak dapat dicabut, tidak dapat dibagi) beserta keseimbangan hak dan kewajiban asasi dalam Pancasila.',
      'Mengkategorikan jaminan konstitusional HAM pada Pasal 28A–28J UUD NRI Tahun 1945 dan membedakan hak mutlak yang tidak boleh dikurangi (non-derogable rights, Pasal 28I ayat 1) dengan hak yang dapat dibatasi UU (Pasal 28J ayat 2).',
      'Menjelaskan instrumen penegakan HAM di Indonesia meliputi Komnas HAM, UU No. 39 Tahun 1999, serta UU No. 26 Tahun 2000 tentang Pengadilan HAM (kasus Genosida dan Kejahatan terhadap Kemanusiaan).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 2 (Hierarki Peraturan Perundang-undangan), jaminan martabat kemanusiaan di Indonesia tidak hanya bertumpu pada kesadaran moral semata, melainkan dikokohkan langsung di puncak piramida hukum melalui Bab XA Pasal 28A–28J UUD NRI Tahun 1945 serta UU No. 39 Tahun 1999 dan UU No. 26 Tahun 2000. Pada Pertemuan ke-3 ini kita mengkaji arsitektur perlindungan dan penegakan HAM di Indonesia—yang menjadi batasan etis pula dalam interaksi warga digital di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Hakikat HAM, Keseimbangan Pasal 28J & Non-Derogable Rights',
        body:
          'Menurut UU No. 39 Tahun 1999, Hak Asasi Manusia adalah seperangkat hak yang melekat pada hakikat dan keberadaan manusia sebagai makhluk Tuhan Yang Maha Esa dan wajib dihormati, dijunjung tinggi, serta dilindungi oleh negara, hukum, pemerintah, dan setiap orang. Dalam perspektif Pancasila, kebebasan HAM tidak bersifat individualistik liar tanpa batas; Pasal 28J ayat (1) menegaskan setiap orang wajib menghormati hak asasi orang lain, dan Pasal 28J ayat (2) memungkinkan pembatasan pelaksanaan kebebasan tertentu melalui Undang-Undang semata-mata untuk menjamin pengakuan serta penghormatan atas hak orang lain dan ketertiban umum.\n' +
          'Meskipun demikian, Pasal 28I ayat (1) menetapkan tujuh Non-Derogable Rights (hak asasi yang TIDAK DAPAT DIKURANGI dalam keadaan apa pun, bahkan dalam keadaan darurat perang): hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut (asas non-retroaktif).',
        formulaOrNote: 'Pasal 28I ayat (1) [7 Non-Derogable Rights: Mutlak!] vs Pasal 28J ayat (2) [Pembatasan Kebebasan melalui UU demi Tertib Umum & Hak Orang Lain]',
      },
      {
        heading: '2. Pelanggaran HAM Biasa vs Pelanggaran HAM Berat (UU No. 26 Tahun 2000)',
        body:
          'Tidak semua tindak kejahatan atau ketidakadilan otomatis ditangani oleh Pengadilan HAM! Hukum Indonesia membedakan tegas:\n' +
          '• Pelanggaran HAM Biasa (tindak pidana kriminal biasa seperti pencurian, perkelahian, penganiayaan individu, atau perundungan) tetap disidik oleh Kepolisian dan diadili di Pengadilan Negeri menggunakan KUHP/UU Perlindungan Anak.\n' +
          '• Pelanggaran HAM Berat menurut Pasal 7 UU No. 26 Tahun 2000 hanya mencakup dua kategori kejahatan luar biasa (extraordinary crime): (1) Kejahatan Genosida (perbuatan dengan maksud menghancurkan atau memusnahkan seluruh/sebagian kelompok bangsa, ras, etnis, atau agama); dan (2) Kejahatan terhadap Kemanusiaan (serangan meluas atau sistematis yang ditujukan secara langsung terhadap penduduk sipil, misalnya pembunuhan massal, pemusnahan, perbudakan, pengusiran paksa, atau penghilangan orang secara paksa).',
        bulletPoints: [
          'Alur Penanganan Pelanggaran HAM Berat: Penyelidikan oleh Komnas HAM ➔ Penyidikan & Penuntutan oleh Jaksa Agung ➔ Pemeriksaan & Putusan oleh Pengadilan HAM (atau Pengadilan HAM Ad Hoc untuk peristiwa sebelum tahun 2000 atas usul DPR kepada Presiden).',
          'Asas Non-Retroaktif memiliki pengecualian khusus pada kasus pelanggaran HAM berat masa lalu melalui mekanisme Pengadilan HAM Ad Hoc.',
        ],
      },
      {
        heading: '3. Kewajiban Negara (Respect, Protect, Fulfill) & Peran Pelajar',
        body:
          'Negara memegang tiga kewajiban utama terhadap HAM: Menghormati (*to respect* — aparat negara tidak boleh merampas hak warga secara sewenang-wenang), Melindungi (*to protect* — mencegah pihak ketiga/warga melanggar hak warga lain, seperti memberantas perundungan dan kekerasan), serta Memenuhi (*to fulfill* — menyediakan akses sekolah, air bersih, layanan kesehatan, dan peradilan adil). Bagi siswa SMA, penegakan HAM dimulai dari lingkungan terdekat: menolak perundungan (*bullying*), menghargai hak berpendapat tanpa persekusi, serta menegakkan inklusivitas bagi teman penyandang disabilitas.',
      },
    ],
    formulaSummary:
      '7 Hak Mutlak (Ps. 28I ayat 1): Hidup, Bebas Siksa, Hati Nurani, Agama, Bebas Perbudakan, Pribadi di Depan Hukum, Bebas Hukum Surut | HAM Berat (UU 26/2000): Genosida & Kejahatan Kemanusiaan (Komnas HAM ➔ Jaksa Agung ➔ Pengadilan HAM)',
    importantNote:
      'Ingat alur kewenangan penegakan pelanggaran HAM berat: Komnas HAM bertindak sebagai PENYELIDIK awal mengumpulkan bukti permulaan, sedangkan kewenangan PENYIDIKAN lanjutan dan PENUNTUTAN resmi berada di tangan Jaksa Agung sebelum disidangkan di Pengadilan HAM!',
    keyPoints: [
      'Pelaksanaan kebebasan HAM di Indonesia dibatasi secara adil oleh kewajiban menghormati hak orang lain sesuai Pasal 28J UUD NRI 1945.',
      'Ketujuh Non-Derogable Rights dalam Pasal 28I ayat (1) wajib dilindungi negara bahkan di tengah situasi krisis atau darurat.',
      'Pengadilan HAM khusus memeriksa dua kejahatan berat (Genosida & Kejahatan terhadap Kemanusiaan), bukan perkara kriminal perorangan sehari-hari.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memilah Wewenang Perkara Pengadilan Negeri Biasa vs Pengadilan HAM Berat',
        known: 'Dua kasus berbeda:\nKasus 1: Seorang siswa melakukan perundungan fisik dan pemerasan uang saku terhadap adik kelasnya di area kantin sekolah.\nKasus 2: Pengusiran paksa dan penghilangan nyawa secara terencana dan sistematis terhadap ribuan penduduk sipil suatu kelompok etnis tertentu oleh aparat bersenjata.',
        asked: 'Identifikasi masing-masing kasus apakah masuk kategori Pelanggaran HAM Biasa atau Pelanggaran HAM Berat beserta lembaga penyidik dan pengadilannya.',
        question:
          'Tentukan kategori hukum, lembaga penyidik/penyelidik, dan lembaga pengadilan yang berwenang menangani Kasus 1 dan Kasus 2!',
        solution:
          '1. Kasus 1 (Perundungan di Sekolah): Merupakan Tindak Pidana / Pelanggaran HAM Biasa (pelanggaran hak anak atas rasa aman, tidak bersifat serangan meluas terhadap penduduk sipil secara sistematis). Penanganannya tetap dilakukan oleh pihak sekolah/Kepolisian (Unit PPA) dan apabila diproses pidana disidangkan di Pengadilan Negeri (Sistem Peradilan Pidana Anak).\n' +
          '2. Kasus 2 (Pengusiran & Pembunuhan Sistematis Etnis Sipil): Memenuhi unsur Kejahatan terhadap Kemanusiaan dan/atau Genosida (Pelanggaran HAM Berat menurut UU No. 26 Tahun 2000). Penyelidikan dilakukan oleh Komnas HAM, dilanjutkan penyidikan & penuntutan oleh Jaksa Agung, dan diadili di Pengadilan HAM.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Benturan Kebebasan Berekspresi vs Pembatasan Konstitusional Pasal 28J',
        known: 'Seorang pengguna media sosial menyebarkan informasi alamat rumah, nomor ponsel pribadi, dan foto keluarga seseorang (doxing) sambil mengajak pengikutnya melakukan intimidasi dengan alasan "saya berhak bebas berbicara sesuai Pasal 28E UUD 1945".',
        asked: 'Analisis mengapa dalih "kebebasan berekspresi" tersebut gugur berdasarkan konstruksi Pasal 28J ayat (1)–(2) UUD NRI 1945 serta tidak termasuk Non-Derogable Rights.',
        question:
          'Evaluasi klaim kebebasan berpendapat pelaku doxing tersebut ditinjau dari keseimbangan hak asasi dalam Pasal 28E, Pasal 28G, dan Pasal 28J UUD NRI Tahun 1945!',
        solution:
          '1. Hak Korban yang Dilanggar (Pasal 28G ayat 1): Setiap warga negara berhak atas perlindungan diri pribadi, keluarga, kehormatan, martabat, dan rasa aman dari ancaman ketakutan. Tindakan doxing dan hasutan intimidasi merampas hak rasa aman tersebut.\n' +
          '2. Batas Konstitusional Kebebasan (Pasal 28J ayat 1 & 2): Kebebasan menyatakan pendapat (Pasal 28E) bukanlah hak mutlak tanpa batas seperti 7 Non-Derogable Rights; pelaksanaannya dibatasi oleh kewajiban menghormati hak orang lain (Pasal 28J ayat 1) dan dapat dikenai sanksi melalui Undang-Undang seperti UU ITE (Pasal 28J ayat 2) guna menjaga ketertiban umum serta melindungi keselamatan warga.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p3_1',
        type: 'pilihan_ganda',
        prompt:
          'Menurut Pasal 28I ayat (1) UUD NRI Tahun 1945, hak asasi manusia berikut bersifat mutlak dan tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights), KECUALI...',
        options: [
          'Hak untuk tidak disiksa dan tidak diperbudak',
          'Hak kemerdekaan pikiran, hati nurani, dan beragama',
          'Hak untuk tidak dituntut atas dasar hukum yang berlaku surut',
          'Hak mengadakan unjuk rasa di jalan raya tanpa pemberitahuan lalu lintas',
        ],
        correctIndex: 3,
        answerKey:
          'Jawaban: D. Kebebasan berkumpul/menyampaikan pendapat di muka umum (Pasal 28E) dapat diatur tata cara dan batas keamanannya oleh Undang-Undang demi ketertiban umum sesuai Pasal 28J ayat (2).',
      },
      {
        id: 'pq_p3_2',
        type: 'refleksi',
        prompt:
          'Berikan satu contoh nyata pelaksanaan tiga kewajiban negara terhadap HAM (menghormati, melindungi, dan memenuhi) di bidang pendidikan menengah!',
        answerKey:
          'Pembahasan: Menghormati = pemerintah tidak melarang siswa mengkritisi kebijakan publik secara santun; Melindungi = sekolah dan dinas menindak tegas perundungan/kekerasan di lingkungan belajar; Memenuhi = negara membangun gedung SMA negeri, menyalurkan BOS, dan menyediakan program KIP.',
      },
      {
        id: 'pq_p3_3',
        type: 'refleksi',
        prompt:
          'Mengapa asas Non-Retroaktif melindungi kepastian hukum warga negara, dan mengapa hukum internasional maupun UU No. 26 Tahun 2000 memberi pengecualian terbatas melalui Pengadilan HAM Ad Hoc?',
        answerKey:
          'Pembahasan: Asas Non-Retroaktif mencegah penguasa mengkriminalisasi perbuatan warga secara sewenang-wenang dengan hukum yang baru dibuat belakangan. Namun untuk kejahatan luar biasa seperti genosida sebelum UU 26/2000 lahir, rasa keadilan kemanusiaan universal menuntut pelaku kejahatan berat tetap dapat diadili melalui Pengadilan HAM Ad Hoc atas persetujuan DPR.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga PPKn ini kita mendalami arsitektur perlindungan dan penegakan HAM di Indonesia: membedakan tujuh hak mutlak dalam Pasal 28I dari kebebasan yang dibatasi Pasal 28J, serta memahami penanganan pelanggaran HAM berat oleh Komnas HAM dan Pengadilan HAM.',
  }),

  defineRichChapter({
    id: 'ch_p4',
    meetingNumber: 4,
    title: 'Harmoni Keberagaman & Etika Warga Negara Digital dalam Bingkai NKRI',
    subTopic: 'Bhinneka Tunggal Ika, Moderasi Konflik Sosial, Saring Sebelum Sharing & Kewarganegaraan Digital',
    type: 'kuis',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Menganalisis akar penyebab disintegrasi sosial dalam masyarakat majemuk (etnosentrisme, stereotip, hoaks SARA, kesenjangan) serta strategi pencegahannya berdasarkan Bhinneka Tunggal Ika.',
      'Menerapkan prinsip kewarganegaraan digital yang beretika (berpikir kritis verifikasi informasi, menghormati privasi/hak cipta, menghindari ujaran kebencian) sesuai nilai Pancasila.',
      'Merancang langkah resolusi konflik damai berbasis dialog deliberatif dan musyawarah mufakat di lingkungan sekolah maupun komunitas digital.',
    ],
    introBridge:
      'Menutup rangkaian materi PPKn Kelas XI—melanjutkan landasan UUD 1945 (Pertemuan 1), hierarki peraturan (Pertemuan 2), dan batasan hukum HAM (Pertemuan 3)—seluruh prinsip ketatanegaraan tersebut kini diuji dalam realitas paling dekat dengan kehidupan remaja modern: menjaga persatuan Bhinneka Tunggal Ika dan beradab sebagai warga negara digital (digital citizenship) yang tangguh melawan polarisasi hoaks.',
    detailedSections: [
      {
        heading: '1. Merawat Harmoni dalam Masyarakat Majemuk & Mengatasi Etnosentrisme',
        body:
          'Indonesia adalah negara kepulauan dengan lebih dari seribu kelompok suku, ratusan bahasa daerah, enam agama resmi, serta berbagai penghayat kepercayaan. Keberagaman ini merupakan kekayaan sosio-kultural sekaligus menuntut kewaspadaan terhadap empat bibit konflik horizontal: (1) Etnosentrisme (menganggap budaya atau kelompok sendiri paling unggul dan merendahkan yang lain); (2) Stereotip & Prasangka (melabeli seluruh anggota kelompok secara negatif akibat perilaku satu oknum); (3) Eksklusivisme ruang hidup (menutup diri dari interaksi lintas latar belakang); serta (4) Politisasi identitas dan hoaks bermuatan SARA.\n' +
          'Semboyan *Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa* (dari Kakawin Sutasoma karya Mpu Tantular) mengajarkan bukan penyeragaman yang memaksa semua orang menjadi sama, melainkan kesediaan mencari titik temu kebajikan bersama di tengah perbedaan identitas.',
        formulaOrNote: 'Pilar Harmoni Majemuk: Kesetaraan Warga (Tanpa Diskriminasi) + Dialog Lintas Komunitas + Penegakan Hukum Adil Tanpa Pandang Bulu',
      },
      {
        heading: '2. Etika Warga Negara Digital (Digital Citizenship) Berlandaskan Pancasila',
        body:
          'Ruang siber saat ini menjadi ruang publik baru tempat warga negara bertukar gagasan, mengawasi layanan pemerintah, hingga bertransaksi ekonomi. Namun, ilusi anonimitas (perasaan aman di balik layar) sering memicu disinhibisi daring: perundungan siber (*cyberbullying*), ujaran kebencian (*hate speech*), pembunuhan karakter melalui penyebaran potongan video tanpa konteks, hingga pelanggaran hak cipta digital.\n' +
          'Sebagai warga negara digital berkarakter Pancasila, terapkan prinsip *THINK* dan Saring Sebelum Sharing sebelum meneruskan unggahan viral: *Is it True* (apakah terverifikasi media kredibel?), *Helpful* (bermanfaat bagi publik?), *Inspiring/Necessary*, *Kind* (beradab dan tidak merendahkan martabat manusia lain?); serta jaga jejak digital (*digital footprint*) karena unggahan hari ini terekam jangka panjang dan berdampak hukum maupun karier masa depan.',
        bulletPoints: [
          'Kewajiban Hukum Digital: UU ITE (termasuk pembaruannya pada UU No. 1 Tahun 2024) melindungi warga dari pencemaran nama baik yang beritikad buruk, penyebaran berita bohong yang memicu kerusuhan fisik, peretasan, dan penyebaran data pribadi tanpa izin.',
          'Hak & Tanggung Jawab Keseimbangan: Mengkritik kebijakan publik atau layanan instansi dengan data akurat merupakan hak warga yang sah dan dilindungi konstitusi—berbeda dengan memaki pribadi atau memalsukan bukti.',
        ],
      },
      {
        heading: '3. Resolusi Konflik Damai di Lingkungan Sekolah & Ruang Siber',
        body:
          'Saat terjadi kesalahpahaman antarkelompok pelajar baik di dunia nyata maupun grup percakapan kelas, hindari budaya "cancel/main hakim sendiri massal" maupun memviralkan masalah pribadi secara emosional. Terapkan tangga resolusi damai: (a) verifikasi fakta dari kedua pihak secara langsung (*tabayyun*/klarifikasi objektif); (b) pisahkan masalah substantif dari serangan personal; (c) gunakan mediator netral (guru BK/pembina OSIS) untuk musyawarah mufakat yang menjaga martabat semua pihak.',
      },
    ],
    formulaSummary:
      'Etika Digital Pancasila: Verifikasi Fakta (Saring Sebelum Sharing) + Kritik Gagasan Tanpa Serang Pribadi + Jaga Privasi Data + Lawan Hoaks SARA dengan Bukti Tenang',
    importantNote:
      'Menyampaikan kritik terhadap kebijakan publik atau layanan fasilitas umum berdasarkan fakta nyata bukanlah ujaran kebencian! Perbedaan kunci terletak pada sasaran dan niatnya: kritik membangun menguji kebijakan/kinerja publik secara rasional, sedangkan ujaran kebencian bertujuan memicu permusuhan terhadap identitas SARA individu/kelompok.',
    keyPoints: [
      'Bhinneka Tunggal Ika menghormati keunikan identitas daerah/keyakinan sekaligus mengikatnya dalam kesetaraan kewarganegaraan NKRI.',
      'Etnosentrisme dan efek ruang gema (echo chamber) algoritma media sosial memperbesar prasangka jika tidak diimbangi literasi verifikasi.',
      'Jejak digital bersifat permanen; etika bermedia sosial melindungi diri sendiri maupun hak privasi dan rasa aman warga negara lain.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Membedakan Kritik Kebijakan yang Sah dari Ujaran Kebencian & Hoaks',
        known: 'Unggahan A: "Lampu penerangan jalan di koridor menuju halte sekolah sudah padam tiga minggu; mohon Dinas Perhubungan segera memperbaiki demi keselamatan pelajar pulang sore. Berikut lampiran foto dan titik koordinatnya."\nUnggahan B: Meneruskan tangkapan layar tanpa tanggal yang menuduh sekelompok siswa dari daerah tertentu sengaja merusak fasilitas publik dengan kata-kata kasar menghina suku.',
        asked: 'Identifikasi status etis dan hukum kedua unggahan tersebut ditinjau dari prinsip kewarganegaraan digital Pancasila.',
        question:
          'Bandingkan Unggahan A dan Unggahan B dari sudut pandang kebebasan berpendapat yang sah dan etika warga negara digital!',
        solution:
          '1. Unggahan A (Kritik Konstruktif Sah): Mengamalkan kewarganegaraan digital yang sehat—berorientasi pada keselamatan umum, faktual dilengkapi lokasi dan foto bukti, santun, serta ditujukan langsung kepada lembaga berwenang yang relevan.\n' +
          '2. Unggahan B (Pelanggaran Etika & Hukum Digital): Menggabungkan penyebaran informasi belum terverifikasi dengan penghinaan identitas suku (SARA), berpotensi memicu perpecahan horizontal serta melanggar ketentuan larangan ujaran kebencian dalam UU ITE.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Merancang Langkah Intervensi Ketika Grup Kelas Terjebak Hoaks Provokatif',
        known: 'Situasi Nyata: Menjelang pertandingan olahraga antarsekolah, sebuah video berdurasi 10 detik tanpa kejelasan tanggal beredar di grup obrolan siswa dengan narasi provokatif bahwa siswa sekolah tetangga mengejek sekolah kalian, sehingga beberapa teman mulai mengajak membalas lewat komentar serbuan di media sosial.',
        asked: 'Susun tiga langkah intervensi strategis dan komunikatif seorang pelajar berintegritas Pancasila untuk meredam eskalasi tanpa memicu pertengkaran baru di grup.',
        question:
          'Sebagai pelajar berkesadaran kewarganegaraan digital, langkah konkret apa yang harus kalian lakukan saat menghadapi situasi provokasi video terpotong tersebut?',
        solution:
          '1. Tahan Arus Penyebaran & Verifikasi Teknis (Tabayyun Digital): Segera ingatkan teman-teman dengan nada tenang agar tidak meneruskan video atau menyerbu akun pihak lain sebelum mengecek kebenaran waktu, lokasi, serta konteks utuh rekaman tersebut (reverse image search / konfirmasi langsung pengurus OSIS antarsekolah).\n' +
          '2. Paparkan Fakta Pembingkaian (Counter-Narrative Damai): Jika video ternyata kejadian lama atau potongan di luar konteks, bagikan klarifikasi faktualnya disertai pengingat risiko jejak digital dan sanksi hukum/tata tertib apabila terjadi perundungan siber kolektif.\n' +
          '3. Libatkan Jalur Komunikasi Resmi: Laporkan potensi gesekan kepada pembina OSIS/guru kesiswaan kedua sekolah agar kedua pengurus siswa menggelar dialog persahabatan sebelum pertandingan dimulai.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_p4_1',
        type: 'pilihan_ganda',
        prompt:
          'Sikap memandang kebudayaan kelompok sendiri sebagai satu-satunya tolok ukur kebenaran sambil merendahkan kebiasaan masyarakat suku lain disebut...',
        options: ['Multikulturalisme', 'Etnosentrisme', 'Nasionalisme Inklusif', 'Kosmopolitanisme'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Etnosentrisme). Sikap merasa kelompok budaya sendiri paling unggul menjadi salah satu penghambat utama harmoni dalam masyarakat majemuk.',
      },
      {
        id: 'pq_p4_2',
        type: 'refleksi',
        prompt:
          'Bagaimana cara algoritma media sosial dapat memperkuat prasangka atau polarisasi (efek echo chamber), dan bagaimana pelajar mengatasinya?',
        answerKey:
          'Pembahasan: Algoritma cenderung menyuguhkan terus-menerus jenis konten emosional yang paling sering kita tonton atau komentari, sehingga membutakan sudut pandang lain. Pelajar dapat mengatasinya dengan aktif membaca media jurnalisme resmi yang terverifikasi Dewan Pers serta mendengarkan pandangan pembanding secara objektif.',
      },
      {
        id: 'pq_p4_3',
        type: 'refleksi',
        prompt:
          'Mengapa prinsip Sila Keempat Pancasila (musyawarah perwakilan) sangat relevan dipakai menyelesaikan perbedaan pendapat di kelas daripada langsung melakukan serangan komentar di media sosial?',
        answerKey:
          'Pembahasan: Karena musyawarah tatap muka memungkinkan klarifikasi intonasi, saling mendengar alasan masing-masing secara utuh, serta mencari jalan tengah mufakat yang menjaga persaudaraan tanpa meninggalkan luka jejak digital permanen.',
      },
    ],
    teacherVoiceScript:
      'Selamat memasuki pertemuan keempat sekaligus penutup modul PPKn kelas sebelas. Mari kita wujudkan nilai konstitusi dan HAM dengan merawat harmoni Bhinneka Tunggal Ika serta menjadi warga negara digital yang kritis, santun, dan tangguh menghadapi provokasi hoaks.',
  }),
];
