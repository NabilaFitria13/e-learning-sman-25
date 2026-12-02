import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const AGAMA_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_ag1',
    meetingNumber: 1,
    title: 'Fiqih Muamalah: Prinsip Dasar Jual Beli Halal, Ijab Kabul & Kerelaan Pihak',
    subTopic: 'Rukun dan Syarat Sah Jual Beli (Al-Bai\'), Prinsip An-Taradhin (QS. An-Nisa: 29) & Khiyar Konsumen',
    type: 'video',
    duration: '18 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menjelaskan kaidah dasar fiqih muamalah ("pada asalnya segala bentuk muamalah diperbolehkan kecuali ada dalil yang mengharamkannya") beserta dalil QS. An-Nisa ayat 29.',
      'Menguraikan rukun dan syarat sah akad jual beli meliputi pihak berakad (aqidain), objek transaksi (ma\'qud alaih), harga jelas, dan shighat (ijab-kabul).',
      'Menerapkan konsep hak pilih (Khiyar Majelis, Khiyar Syarat, dan Khiyar Aib) untuk menjamin keadilan penjual maupun pembeli.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Pendidikan Agama Islam Kelas XI ini, kita mempelajari Fiqih Muamalah sebagai panduan syariat dalam interaksi ekonomi manusia. Berbeda dari ibadah mahdhah yang aturannya baku tertutup, muamalah memiliki ruang kreativitas akad yang luas sepanjang menjunjung kejujuran, kerelaan bersama, dan bebas kezaliman—pondasi syariat yang pada Pertemuan ke-2 akan kita uji langsung pada transaksi keuangan dan e-commerce modern (Riba, Gharar, Maisir).',
    detailedSections: [
      {
        heading: '1. Kaidah Fiqih Muamalah & Prinsip Kerelaan (An-Taradhin)',
        body:
          'Dalam Islam, hukum asal transaksi ekonomi (muamalah) adalah mubah/boleh selama tidak melanggar larangan syariat—berbeda terbalik dengan ibadah ritual yang hukum asalnya menunggu tuntunan dalil. Landasan agungnya termaktub dalam QS. An-Nisa ayat 29: larangan memakan harta sesama dengan jalan batil (penipuan, pemaksaan, korupsi, pencurian), kecuali melalui perniagaan yang berlaku atas dasar suka sama suka (*an-taradhin minkum*).\n' +
          'Kerelaan (*ridha*) bukan sekadar ucapan di mulut, melainkan persetujuan sadar yang lahir ketika kedua belah pihak sama-sama memahami spesifikasi barang, harga pasti, dan tidak ada paksaan (*ikrah*) maupun penyembunyian cacat.',
        formulaOrNote: 'Rukun Jual Beli (Al-Bai\'): (1) Aqidain [Penjual & Pembeli Baligh Berakal] + (2) Ma\'qud Alaih [Barang Halal, Milik Sah, Jelas & Bisa Diserahkan] + (3) Shighat [Ijab & Kabul]',
      },
      {
        heading: '2. Syarat Sah Objek Transaksi & Bentuk Shighat (Lisan, Tulisan, maupun Klik Digital)',
        body:
          'Agar akad jual beli sah secara fiqih, barang dan alat tukarnya wajib memenuhi syarat: (a) suci dan halal zatnya (bukan bangkai, khamr, atau barang terlarang); (b) bermanfaat secara wajar; (c) merupakan milik sah penjual atau mendapat kuasa penuh dari pemiliknya (*wakalah*); serta (d) diketahui jelas takaran, sifat, maupun harganya serta dapat diserahterimakan.\n' +
          'Adapun *shighat* (ijab penjual dan kabul pembeli) tidak harus selalu dilafalkan lisan tradisional ("Saya jual... Saya beli..."). Dalam fiqih muamalah kontemporer (*mu\'ashirah*), transaksi tertulis, struk kasir (*mu\'athah* / serah terima langsung tanpa ucapan panjang di minimarket), maupun penekanan tombol konfirmasi pemesanan disertai pembayaran di platform belanja daring yang jelas deskripsinya dinilai sah sebagai ijab-kabul modern karena telah mewakili persetujuan (*uruf* kebiasaan transaksi yang diakui).',
        bulletPoints: [
          'Kewajiban Transparansi Cacat Barang (*Tadlis*): Penjual haram menyembunyikan kerusakan mesin motor bekas atau tanggal kedaluwarsa produk pangan.',
          'Jika terjadi pemaksaan, penipuan, atau jual beli barang curian tanpa hak, akad jual beli tersebut cacat (*fasid*/batil).',
        ],
      },
      {
        heading: '3. Mekanisme Perlindungan Konsumen dalam Islam: Hak Khiyar',
        body:
          'Jauh sebelum lahirnya undang-undang perlindungan konsumen modern, fiqih Islam telah melembagakan *Khiyar* (hak memilih untuk meneruskan atau membatalkan akad jual beli demi menghindari kerugian):\n' +
          '• *Khiyar Majelis*: Hak membatalkan transaksi selama penjual dan pembeli masih berada di tempat akad sebelum berpisah.\n' +
          '• *Khiyar Syarat*: Hak tenggang waktu pengembalian yang disepakati di awal (misal garansi tukar 3 hari jika ukuran baju tidak pas).\n' +
          '• *Khiyar Aib*: Hak mutlak pembeli membatalkan akad atau meminta penggantian/kompensasi apabila baru ditemukan cacat tersembunyi pada barang setelah serah terima.',
      },
    ],
    formulaSummary:
      'Prinsip Inti Muamalah: Halal Zatnya + Sah Akadnya (Aqidain, Barang Jelas, Ijab-Kabul) + An-Taradhin (Suka Sama Suka) + Perlindungan Khiyar (Majelis, Syarat, Aib)',
    importantNote:
      'Menyembunyikan cacat barang dengan tujuan menaikkan harga (misalnya mencampur buah busuk di bagian bawah keranjang atau mereset odometer kendaraan bekas) merupakan praktik *tadlis* (penipuan) yang menghilangkan keberkahan harta dan memicu hak *Khiyar Aib* bagi pembeli!',
    keyPoints: [
      'Transaksi jual beli wajib berpijak pada kerelaan sadar (*an-taradhin*) tanpa penipuan, pemaksaan, atau penyembunyian cacat.',
      'Ijab kabul sah dilakukan secara lisan, perbuatan langsung (*mu\'athah* di kasir), maupun sistem digital yang terang deskripsi dan biayanya.',
      'Hak *Khiyar Aib* menjaga keadilan pembeli bila barang ternyata cacat tersembunyi, sementara *Khiyar Syarat* memberi kepastian garansi.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengidentifikasi Jenis Khiyar & Keabsahan Akad Jual Beli Sehari-hari',
        known: 'Situasi 1: Farhan membeli sepasang sepatu di toko dengan kesepakatan tertulis pada struk: "Boleh tukar ukuran maksimal 3 hari asalkan sol belum dipakai keluar rumah."\nSituasi 2: Di minimarket, siswa mengambil air mineral dan meletakkan uang pas di kasir lalu menerima struk tanpa mengucapkan kalimat ijab-kabul formal.',
        asked: 'Tentukan jenis khiyar pada Situasi 1 dan jelaskan hukum keabsahan transaksi pada Situasi 2 menurut fiqih muamalah.',
        question:
          'Analisis status fiqih dari kedua transaksi kehidupan sehari-hari pada Situasi 1 dan Situasi 2 di atas!',
        solution:
          '1. Situasi 1 (Kesepakatan Garansi Tukar 3 Hari): Merupakan praktik *Khiyar Syarat* yang sah dan sangat dianjurkan dalam Islam karena memberi kepastian kelonggaran waktu bagi pembeli untuk memastikan kecocokan barang tanpa merugikan penjual.\n' +
          '2. Situasi 2 (Transaksi Minimarket Tanpa Ucapan Panjang): Tetap SAH secara fiqih melalui mekanisme *Bai\' al-Mu\'athah* (jual beli melalui serah terima langsung barang dan harga yang sudah tertera jelas), karena label harga yang dipajang telah bermakna ijab dan tindakan menyerahkan uang di kasir bermakna kabul.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Fiqih Muamalah pada Kasus Jual Beli Daring & Penyembunyian Cacat',
        known: 'Sebuah toko daring memajang foto tas kulit asli berkualitas tinggi seharga Rp250.000 dengan keterangan "100% Kulit Sapi Original". Ketika paket datang, pembeli menemukan tas tersebut berbahan kulit sintetis tipis yang jahitannya terlepas di bagian dalam, sementara di deskripsi kecil paling bawah penjual mencantumkan kalimat: "Barang yang sudah dibeli tidak dapat dikembalikan dengan alasan apa pun."',
        asked: 'Analisis pelanggaran prinsip muamalah oleh penjual dan bagaimana posisi hak *Khiyar Aib* pembeli meninjau klausul baku penolakan pengembalian tersebut.',
        question:
          'Evaluasilah keabsahan klausul "tidak dapat dikembalikan dengan alasan apa pun" ketika penjual mengirim barang palsu/cacat seperti kasus di atas menurut perspektif fiqih muamalah!',
        solution:
          '1. Pelanggaran Ganda Penjual (*Tadlis* & Hilangnya *An-Taradhin*): Penjual telah melakukan *tadlis* (penipuan spesifikasi material: mengklaim kulit sapi padahal sintetis) serta mengirim barang cacat (jahitan lepas). Kerelaan pembeli (*an-taradhin*) gugur karena persetujuan awal diberikan atas gambaran tas kulit asli yang utuh.\n' +
          '2. Gugurnya Klausul Penolakan Sepihak oleh Hak *Khiyar Aib*: Dalam fiqih muamalah maupun regulasi perlindungan konsumen, klausul "tidak bisa dikembalikan" hanya berlaku wajar bagi cacat yang sudah diumumkan jujur sejak awal (*bara\'ah minal aib* atas cacat yang ditunjukkan). Jika penjual berbohong atau menyembunyikan cacat, hak *Khiyar Aib* pembeli tetap berlaku sah sehingga penjual wajib menerima pengembalian dana (*refund*) atau mengganti barang sesuai deskripsi yang dijanjikan.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ag1_1',
        type: 'pilihan_ganda',
        prompt:
          'Seorang pembeli baru menyadari terdapat retakan tersembunyi di bagian dalam casing laptop bekas dua jam setelah transaksi selesai, padahal penjual sebelumnya menjamin kondisinya mulus tanpa cacat. Hak yang dimiliki pembeli untuk membatalkan transaksi atau menuntut ganti rugi disebut...',
        options: ['Khiyar Majelis', 'Khiyar Syarat', 'Khiyar Aib', 'Bai\' Mu\'athah'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Khiyar Aib). Khiyar Aib adalah hak memilih melanjutkan atau membatalkan akad karena ditemukannya cacat tersembunyi pada objek transaksi.',
      },
      {
        id: 'pq_ag1_2',
        type: 'refleksi',
        prompt:
          'Mengapa menjual barang hasil curian atau barang yang belum jelas kepemilikannya tidak sah dalam Islam meskipun pembeli rela membelinya dengan harga murah?',
        answerKey:
          'Pembahasan: Karena salah satu syarat sah *ma\'qud alaih* (objek jual beli) adalah barang tersebut harus halal cara perolehannya dan menjadi milik sah penjual atau berada di bawah kuasa izin resmi pemiliknya. Transaksi barang curian merupakan bentuk tolong-menolong dalam kezaliman (*ta\'awun alal itsmi*).',
      },
      {
        id: 'pq_ag1_3',
        type: 'refleksi',
        prompt:
          'Bagaimana implementasi prinsip *an-taradhin* (suka sama suka) ketika kalian menjual produk kerajinan atau makanan melalui grup media sosial sekolah?',
        answerKey:
          'Pembahasan: Mengunggah foto asli produk tanpa manipulasi berlebihan, mencantumkan komposisi bahan, ukuran/berat bersih, harga total secara transparan, serta jujur menyampaikan estimasi waktu pengantaran.',
      },
    ],
    teacherVoiceScript:
      'Assalamu alaikum warahmatullahi wabarakatuh siswa SMAN 25 Jakarta. Pada pertemuan pertama Pendidikan Agama Islam ini kita membedah prinsip Fiqih Muamalah: landasan suka sama suka dalam Quran Surat An-Nisa ayat 29, syarat sah akad jual beli, serta keadilan hak khiyar bagi konsumen.',
  }),

  defineRichChapter({
    id: 'ch_ag2',
    meetingNumber: 2,
    title: 'Etika Transaksi Ekonomi Modern: Menghindari Riba, Gharar & Maisir Digital',
    subTopic: 'Klasifikasi Riba (Fadhl/Nasi\'ah), Bahaya Gharar E-Commerce, Maisir/Judi Online & Alternatif Akad Syariah',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: true,
    learningObjectives: [
      'Membedakan tiga penyakit utama transaksi terlarang (MAGHRIB): Maisir (judi/spekulasi untung-untungan), Gharar (ketidakjelasan objek/harga), dan Riba (tambahan tanpa imbalan sah dalam pinjaman/pertukaran).',
      'Mengidentifikasi praktik terselubung Riba pinjaman daring ilegal (*pinjol*), *Gharar* pada *mystery box* atau dropship fiktif, serta *Maisir* dalam skema *slot* dan taruhan digital.',
      'Menjelaskan solusi akad syariah yang adil dan produktif di masyarakat modern seperti *Murabahah*, *Mudharabah*, *Musyarakah*, dan *Qardhul Hasan*.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan 1 (Prinsip Dasar Jual Beli Halal, Ijab Kabul & Kerelaan), kini kita menerapkan pisau analisis fiqih muamalah untuk membedah tantangan transaksi ekonomi digital yang akrab di sekitar remaja SMA. Memahami batas halal-haram terkait Riba, Gharar, dan Maisir di Pertemuan ke-2 ini mengokohkan integritas akhlak yang akan diperluas ke etika sosial masyarakat majemuk pada Pertemuan ke-3 dan ke-4.',
    detailedSections: [
      {
        heading: '1. Memahami Riba dan Bahaya Pinjaman Berbunga Mencekik',
        body:
          'Secara bahasa *riba* berarti tambahan atau pertumbuhan. Dalam istilah fiqih, riba adalah pengambilan tambahan harta secara batil dalam akad utang-piutang (*Riba Nasi\'ah* / *Riba Qardh* — misalnya meminjam uang Rp1.000.000 lalu disyaratkan harus mengembalikan Rp1.300.000 plus denda bunga harian mencekik bila terlambat) maupun pertukaran barang ribawi sejenis yang tidak sama takaran dan tidak tunai (*Riba Fadhl*).\n' +
          'Hikmah pengharaman riba (QS. Al-Baqarah: 275–279) sangat rasional: pinjaman berbunga memindahkan seluruh risiko usaha kepada peminjam yang sedang kesulitan, menciptakan jurang kesenjangan antara pemilik modal pasif dan pekerja sektor riil, serta menjerat banyak pelajar dan keluarga muda dalam lingkaran utang pinjaman daring (*pinjol*) ilegal.',
        formulaOrNote: '3 Larangan Utama Ekonomi Syariah (MAGHRIB): MAisir (Judi/Zero-Sum Game) + GHarar (Ketidakjelasan Berisiko Sengketa) + RIBa (Tambahan Batil atas Utang/Tukar Sejenis)',
      },
      {
        heading: '2. Gharar & Maisir dalam Ekosistem Digital Masa Kini',
        body:
          '• **Gharar (Ketidakjelasan / Spekulasi Informasi)**: Terjadi apabila salah satu pihak tidak mengetahui secara pasti kualitas, ukuran, ketersediaan, atau harga akhir objek yang diperjualbelikan sehingga berpotensi memicu perselisihan dan kerugian sepihak. Contoh modern: menjual kotak misteri (*mystery box*) berbayar tinggi di mana pembeli sama sekali tidak tahu barang apa yang bakal diterima—bisa bernilai jauh di bawah harga beli; atau transaksi *dropship* di mana penjual tidak memiliki hak izin/kepastian stok dari pemilik barang asli.\n' +
          '• **Maisir (Perjudian / Taruhan Untung-Untungan)**: Permainan atau transaksi berisiko untung-rugi murni (*zero-sum game*): keuntungan satu pihak semata-mata berasal dari kekalahan uang pihak lain tanpa penciptaan nilai tambah barang maupun jasa—contohnya judi daring (*slot* online berkedok gim), taruhan skor pertandingan, serta fitur *gacha/lootbox* berbayar yang menukar uang riil untuk peluang acak barang bernilai uang.',
        bulletPoints: [
          'Beda Bisnis Rill vs Maisir: Dalam bisnis halal tetap ada risiko pasar, tetapi pembeli memperoleh barang/jasa riil; dalam judi/maisir pemain bertaruh uang demi hasil acak murni.',
          'Pembeli wajib memeriksa transparansi biaya admin, cicilan denda, dan kejelasan spesifikasi sebelum menekan tombol bayar.',
        ],
      },
      {
        heading: '3. Alternatif Akad Keuangan Syariah Produktif (Murabahah, Mudharabah, Musyarakah)',
        body:
          'Islam melarang riba bukan untuk mematikan pembiayaan usaha, melainkan mengarahkannya ke akad riil yang adil dan berbagi risiko: (1) *Murabahah* (jual beli barang dengan harga perolehan ditambah margin keuntungan yang disepakati jujur sejak awal—harga tidak membengkak akibat bunga waktu); (2) *Mudharabah* (kerja sama modal 100% dari pemilik dana dan keahlian kerja dari pengelola usaha dengan bagi hasil sesuai nisbah yang disepakati, sedangkan kerugian finansial tanpa kelalaian ditanggung pemilik modal); (3) *Musyarakah* (usaha patungan modal dan kerja bersama); serta (4) *Qardhul Hasan* (pinjaman kebajikan tanpa tambahan biaya bunga bagi yang membutuhkan).',
      },
    ],
    formulaSummary:
      'Riba = Tambahan mensyaratkan imbalan waktu pada utang | Gharar = Ketidakjelasan objek/harga | Maisir = Taruhan untung-rugi zero-sum | Solusi Syariah = Murabahah (Margin Jelas) & Mudharabah/Musyarakah (Bagi Hasil Riil)',
    importantNote:
      'Jangan terkecoh dengan selisih kata "bunga pinjaman" dan "margin jual beli Murabahah"! Pada akad *Murabahah*, lembaga syariah membeli barang riil terlebih dahulu lalu menjualnya kepada nasabah dengan harga total tetap sampai lunas (tidak bertambah bunga majemuk bila pasar bergejolak), berbeda dengan pinjaman uang berbunga di mana uang "beranak uang" tanpa aset dasar.',
    keyPoints: [
      'Menghindari riba menjaga masyarakat dari jeratan utang konsumtif berbunga tinggi seperti pinjol ilegal dan rentenir.',
      'Transaksi digital bebas *gharar* apabila foto asli, spesifikasi bahan, stok pasti, serta rincian biaya pengiriman tertera jujur.',
      'Akad bagi hasil (*mudharabah*/*musyarakah*) menciptakan keadilan ekonomi karena untung dibagi sesuai nisbah dan risiko tidak ditimpakan sepihak kepada pekerja.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengklasifikasikan Kasus Ekonomi Digital ke dalam Riba, Gharar, atau Maisir',
        known: 'Tiga fenomena di lingkungan remaja:\n(1) Siswa mengikuti situs taruhan skor pertandingan sepak bola berhadiah saldo e-wallet.\n(2) Penjual mempromosikan "Kotak Kejutan Rp100.000, isinya acak mulai dari gantungan kunci Rp5.000 hingga ponsel jika beruntung".\n(3) Aplikasi pinjaman cepat memberi dana Rp500.000 dengan kewajiban mengembalikan Rp650.000 dalam 7 hari.',
        asked: 'Identifikasi kategori larangan fiqih (Riba, Gharar, atau Maisir) pada ketiga kasus tersebut beserta alasan singkatnya.',
        question:
          'Klasifikasikan ketiga transaksi di atas apakah termasuk praktik Riba, Gharar, atau Maisir dan jelaskan alasannya!',
        solution:
          '1. Kasus (1) Taruhan Skor Pertandingan: Termasuk **Maisir** (perjudian), karena melibatkan pertaruhan uang atas peristiwa yang belum pasti di mana pemenang mengambil uang dari pihak yang kalah tanpa ada pertukaran barang atau jasa produktif.\n' +
          '2. Kasus (2) Kotak Kejutan Acak Berbayar Tinggi: Mengandung unsur **Gharar** berat (ketidakjelasan objek dan kesenjangan nilai yang sangat ekstrem antara Rp5.000 vs Rp100.000) serta beririsan dengan **Maisir** karena pembeli mengadu nasib berharap hadiah bernilai tinggi.\n' +
          '3. Kasus (3) Pinjaman Rp500 ribu Wajib Kembali Rp650 ribu: Termasuk **Riba Qardh/Nasi\'ah**, karena menuntut tambahan pengembalian mutlak atas akad utang-piutang uang.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Merancang Pembiayaan Usaha Kantin Pelajar Bebas Riba Menggunakan Akad Mudharabah vs Murabahah',
        known: 'Dua siswa XI MIPA (Rafi sebagai ahli resep minuman sehat tanpa modal uang, dan Nabila sebagai pemilik tabungan modal Rp1.000.000) ingin membuka stan bazar sekolah selama satu bulan. Pada skenario lain, koperasi sekolah ingin memfasilitasi siswa membeli tablet belajar seharga Rp2.400.000 yang dibayar cicil 6 bulan.',
        asked: 'Tentukan akad syariah paling tepat untuk kedua skenario tersebut, jelaskan pembagian risiko kerugian wajar pada kerja sama Rafi-Nabila, dan tunjukkan mengapa cara tersebut jauh lebih adil dibanding utang berbunga.',
        question:
          'Rancanglah skema akad syariah yang tepat untuk proyek bazar Rafi-Nabila serta pengadaan tablet siswa oleh koperasi sekolah!',
        solution:
          '1. Usaha Bazar Rafi & Nabila (Akad **Mudharabah**): Nabila bertindak sebagai *shahibul maal* (pemilik modal Rp1.000.000) dan Rafi sebagai *mudharib* (pengelola produksi). Di awal disepakati nisbah bagi hasil keuntungan bersih (misal 40% Nabila : 60% Rafi), BUKAN janji imbalan pasti seperti "harus kembali Rp1.200.000 bagaimanapun kondisinya". Jika terjadi kerugian karena hujan deras di luar kelalaian Rafi, modal uang yang susut ditanggung Nabila sementara Rafi sudah menanggung rugi tenaga dan waktunya—jauh lebih adil dibanding memaksa Rafi menanggung utang plus bunga.\n' +
          '2. Cicilan Tablet Koperasi (Akad **Murabahah**): Koperasi membeli tablet resmi seharga Rp2.400.000 secara tunai lalu menjadi pemilik sahnya, kemudian menjualnya ke siswa dengan tambahan margin transparan Rp300.000 menjadi harga jual tetap Rp2.700.000 dicicil Rp450.000/bulan selama 6 bulan. Harga tetap terkunci sejak awal tanpa bunga majemuk.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ag2_1',
        type: 'pilihan_ganda',
        prompt:
          'Seorang siswa berjualan sepatu dengan sistem *pre-order* jujur: menampilkan foto sampel asli, bahan sol, ukuran pasti, harga total Rp180.000, serta kejelasan waktu produksi 10 hari kerja (akad *Istishna\'*). Status transaksi tersebut dalam fiqih muamalah adalah...',
        options: [
          'Haram karena termasuk Riba Fadhl',
          'Tidak sah karena mengandung Maisir murni',
          'Sah dan dibolehkan karena spesifikasi, harga, serta batas waktu penyerahan jelas tanpa gharar yang merugikan',
          'Harus dibatalkan karena barang belum langsung dipegang saat akad',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Pesanan barang yang spesifikasinya terukur jelas, harga pasti, dan tanggal penyerahan disepakati di muka (akad Istishna\'/Salam) diperbolehkan dalam fiqih karena bebas dari gharar yang memicu sengketa.',
      },
      {
        id: 'pq_ag2_2',
        type: 'refleksi',
        prompt:
          'Mengapa fenomena judi online (*slot*) yang menyamar dengan tampilan permainan grafis berwarna-warni tetap sangat berbahaya bagi kesehatan finansial dan mental remaja?',
        answerKey:
          'Pembahasan: Karena sistem algoritma bandar dirancang memancing dopamin kemenangan semu di awal agar pemain kecanduan deposit terus-menerus, sehingga akhirnya menguras tabungan, memicu pinjol berbunga, merusak fokus belajar, dan melanggar larangan tegas Maisir dalam QS. Al-Maidah: 90.',
      },
      {
        id: 'pq_ag2_3',
        type: 'refleksi',
        prompt:
          'Apa perbedaan prinsip keadilan antara skema bunga pinjaman tetap pada utang usaha dengan akad bagi hasil *Mudharabah* ketika usaha mengalami penurunan omzet?',
        answerKey:
          'Pembahasan: Pada bunga utang, peminjam tetap dipaksa membayar pokok + bunga penuh meskipun usahanya sedang merugi sehingga makin terpuruk; sedangkan pada Mudharabah, bagi hasil dihitung dari keuntungan riil yang diperoleh, sehingga saat laba turun porsi pembagian ikut menyesuaikan secara proporsional.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan dasar akad halal pertemuan pertama, pada pertemuan kedua kita membongkar bahaya Riba, Gharar, dan Maisir di era ekonomi digital—mulai dari pinjol ilegal hingga taruhan daring—lalu mengenal keadilan akad produktif syariah seperti Murabahah dan Mudharabah.',
  }),

  defineRichChapter({
    id: 'ch_ag3',
    meetingNumber: 3,
    title: 'Toleransi & Moderasi Beragama dalam Masyarakat Majemuk (QS. Al-Hujurat: 13)',
    subTopic: 'Ukhuwah Islamiyah-Wathaniyah-Basyariyah & Etika Hidup Berdampingan Secara Damai',
    type: 'kuis',
    duration: '18 Menit',
    completed: false,
    learningObjectives: [
      'Menafsirkan kandungan QS. Al-Hujurat ayat 13 dan QS. Al-Kafirun mengenai hikmah penciptaan manusia yang beragam serta batas tegas antara toleransi sosial dan kemurnian akidah.',
      'Menjelaskan konsep Moderasi Beragama (*Wasathiyah*) sebagai jalan tengah yang adil, seimbang, anti-kekerasan, dan ramah terhadap keragaman budaya lokal yang tidak melanggar syariat.',
      'Menerapkan tiga dimensi persaudaraan (*Ukhuwah Islamiyah, Ukhuwah Wathaniyah, Ukhuwah Basyariyah*) di sekolah dan masyarakat majemuk Indonesia.',
    ],
    introBridge:
      'Setelah membangun etika keadilan harta dalam bermuamalah pada Pertemuan 1 dan 2, dimensi sosial ajaran Islam kini kita perluas ke tata pergaulan masyarakat Indonesia yang multikultural pada Pertemuan ke-3. Memahami moderasi beragama (*wasathiyah*) dan tiga bingkai persaudaraan (*ukhuwah*) di sini menjadi landasan utama dalam mempraktikkan akhlak karimah remaja di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Makna QS. Al-Hujurat Ayat 13 & Batas Toleransi (Lakum Dinukum Waliyadin)',
        body:
          'Dalam QS. Al-Hujurat ayat 13, Allah SWT menegaskan bahwa seluruh umat manusia berasal dari satu asal penciptaan (Adam dan Hawa) lalu dijadikan berbangsa-bangsa dan bersuku-suku bukan untuk saling merendahkan, melainkan agar saling mengenal, memahami, dan berkolaborasi dalam kebajikan (*lita\'arafu*), sementara ukuran kemuliaan sejati di sisi-Nya hanyalah ketakwaan (*inna akramakum indallahi atqakum*).\n' +
          'Al-Qur\'an juga menetapkan rambu jelas dalam bertoleransi melalui QS. Al-Baqarah: 256 (*la ikraha fid-din* — tidak ada paksaan memeluk agama) dan QS. Al-Kafirun: 6 (*lakum dinukum waliyadin*). Prinsipnya tegas: toleransi (*tasamuh*) berlaku penuh dalam interaksi sosial, kemanusiaan, gotong royong, dan hak warga negara, TANPA mencampuradukkan ritual akidah atau beribadah lintas agama (sinkretisme).',
        formulaOrNote: 'Batas Emas Toleransi: Bersatu & Tolong-Menolong dalam Sosial-Kemanusiaan (Muamalah) | Konsisten Menjaga Kemurnian Ritual & Keyakinan (Akidah)',
      },
      {
        heading: '2. Moderasi Beragama (Wasathiyah) sebagai Jalan Tengah Umat Terbaik',
        body:
          'QS. Al-Baqarah ayat 143 menyebut umat Islam sebagai *Ummatan Wasathan*—umat jalan tengah yang seimbang dan adil. Dalam konteks bernegara, Moderasi Beragama (*Wasathiyah*) bukanlah memoderasi atau memotong-motong ajaran agama, melainkan memoderasi CARA KITA BERAGAMA agar tidak jatuh ke dua kutub ekstrem: ekstrem berlebihan/kaku (*ifrath* — mudah mengkafirkan sesama muslim, menolak tradisi baik lokal, atau memakai kekerasan atas nama agama) maupun ekstrem meremehkan (*tafrith* — mengabaikan batas akidah dan syariat).\n' +
          'Empat indikator utama moderasi beragama di Indonesia meliputi: (1) Komitmen Kebangsaan (menerima Pancasila dan UUD 1945); (2) Toleransi terhadap perbedaan keyakinan; (3) Anti-Kekerasan fisik maupun verbal; serta (4) Akomodatif terhadap budaya lokal selama tidak bertentangan dengan tauhid.',
        bulletPoints: [
          'Tiga Lingkup Persaudaraan (*Tri Ukhuwah*): (a) *Ukhuwah Islamiyah* (persaudaraan sesama muslim meski beda mazhab/ormas); (b) *Ukhuwah Wathaniyah* (persaudaraan sebangsa setanah air Indonesia lintas agama); (c) *Ukhuwah Basyariyah/Insaniyah* (persaudaraan sesama umat manusia dalam tragedi kemanusiaan global).',
        ],
      },
      {
        heading: '3. Mencegah Intoleransi & Fanatisme Sempit (Ta\'ashub) di Sekolah',
        body:
          'Sikap fanatisme buta (*ta\'ashub*) kerap memicu perpecahan bahkan di ruang kelas—mulai dari mengejek dialek daerah teman, mengecualikan anggota kelompok tugas karena latar agama berbeda, hingga berdebat kasar soal perbedaan cabang fikih (*furu\'iyah*). Ajaran Islam menuntun dialog dengan hikmah dan tutur kata baik (*bil-hikmati wal-mau\'izhatil hasanah*).',
      },
    ],
    formulaSummary:
      'QS. Al-Hujurat: 13 ➔ Lita\'arafu (Saling Mengenal, Bukan Saling Merendahkan) | Wasathiyah = Adil, Seimbang, Anti-Ekstrem | Tri Ukhuwah: Islamiyah + Wathaniyah + Basyariyah',
    importantNote:
      'Bedakan makna *Tasamuh* (toleransi yang benar) dari *Sinkretisme*! Menghormati teman non-muslim menjalankan ibadahnya tanpa mengganggu serta bekerja sama membersihkan lingkungan sekolah adalah *Tasamuh* yang mulia; sedangkan mengikuti ritual ibadah agama lain bertentangan dengan prinsip kejelasan akidah dalam QS. Al-Kafirun.',
    keyPoints: [
      'Keragaman suku, bahasa, dan bangsa merupakan kehendak Allah SWT (*sunnatullah*) sebagai sarana *ta\'aruf* dan berlomba dalam kebaikan (*fastabiqul khairat*).',
      'Tiga lingkup ukhuwah (Islamiyah, Wathaniyah, Basyariyah) menjaga harmoni internal umat sekaligus persatuan nasional dan kemanusiaan universal.',
      'Sikap *wasathiyah* menolak segala bentuk kekerasan, ujaran kebencian, maupun klaim kebenaran sepihak yang merusak kedamaian publik.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memetakan Tri Ukhuwah dalam Aksi Sosial Pelajar SMA',
        known: 'Tiga kegiatan kemanusiaan siswa SMAN 25 Jakarta:\n(A) Pengurus Rohis mendiskusikan perbedaan doa qunut secara santun tanpa saling mencela.\n(B) Seluruh siswa lintas agama bersama-sama menggelar kerja bakti penghijauan dan merayakan hari kemerdekaan RI 17 Agustus.\n(C) Sekolah menggalang bantuan obat-obatan untuk korban gempa bumi di negara sahabat.',
        asked: 'Hubungkan Kegiatan (A), (B), dan (C) dengan jenis ukhuwah yang tepat (*Islamiyah, Wathaniyah,* atau *Basyariyah*).',
        question:
          'Klasifikasikan ketiga aksi sosial di atas sesuai konsep Tri Ukhuwah dan jelaskan nilai moderasinya!',
        solution:
          '1. Kegiatan (A) — **Ukhuwah Islamiyah**: Menghormati perbedaan cabang fikih (*furu\'iyah*) di antara sesama muslim agar tidak berubah menjadi permusuhan kelompok.\n' +
          '2. Kegiatan (B) — **Ukhuwah Wathaniyah**: Persaudaraan sesama anak bangsa Indonesia lintas suku dan agama dalam membangun sekolah dan menjaga keutuhan NKRI.\n' +
          '3. Kegiatan (C) — **Ukhuwah Basyariyah (Insaniyah)**: Solidaritas kemanusiaan universal terhadap sesama manusia yang tertimpa bencana tanpa memandang batas negara maupun agama.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menyelesaikan Dilema Pengaturan Jadwal Rapat & Ibadah Lintas Agama Secara Wasathiyah',
        known: 'Dalam kepanitiaan pentas seni OSIS yang terdiri dari siswa beragama Islam, Kristen, Katolik, dan Hindu, muncul usulan menggelar rapat finalisasi wajib setiap hari Jumat pukul 11.45–13.00 WIB atau Minggu pagi pukul 08.00 WIB karena hanya jam itu aula kosong.',
        asked: 'Analisis bagaimana prinsip *Tasamuh* dan *Wasathiyah* diterapkan untuk memecahkan masalah jadwal tersebut secara adil tanpa mengorbankan hak ibadah kelompok mana pun.',
        question:
          'Sebagai ketua panitia berkarakter moderat, bagaimana solusi adil kalian menghadapi konflik penjadwalan rapat OSIS tersebut?',
        solution:
          '1. Mengakui Hak Ibadah Semua Pihak: Menjadwalkan rapat tepat pukul 11.45–13.00 hari Jumat melanggar hak siswa muslim laki-laki menunaikan Salat Jumat, sedangkan menjadwalkannya Minggu pagi pukul 08.00 mengganggu waktu ibadah gereja teman-teman nasrani.\n' +
          '2. Solusi Jalan Tengah Berkeadilan: Memindahkan rapat koordinasi ke hari efektif sepulang sekolah (misal Kamis pukul 15.30–17.00 setelah jeda Ashar) atau memecah rapat secara *hybrid*/bergilir di luar waktu ibadah utama tiap agama—menunjukkan *Ukhuwah Wathaniyah* yang saling menghormati kebutuhan spiritual rekan setim.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ag3_1',
        type: 'pilihan_ganda',
        prompt:
          'Tujuan utama Allah SWT menciptakan manusia bersuku-suku dan berbangsa-bangsa sebagaimana ditegaskan melalui ungkapan *lita\'arafu* dalam QS. Al-Hujurat ayat 13 adalah...',
        options: [
          'Membuktikan bahwa satu ras tertentu lebih mulia secara lahiriah dibanding ras lain',
          'Agar manusia saling mengenal, memahami keragaman, dan bekerja sama dalam kebajikan',
          'Mewajibkan manusia meleburkan seluruh perbedaan budaya menjadi satu budaya tunggal',
          'Membenarkan persaingan permusuhan antarbangsa demi kekuasaan ekonomi',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. *Lita\'arafu* bermakna saling mengenal dan menjalin interaksi positif, karena ukuran kemuliaan di hadapan Allah hanyalah ketakwaan.',
      },
      {
        id: 'pq_ag3_2',
        type: 'refleksi',
        prompt:
          'Jelaskan perbedaan antara bersikap *Wasathiyah* (moderat dalam beragama) dengan bersikap *Tafrith* (mengabaikan prinsip syariat atas nama kebebasan)!',
        answerKey:
          'Pembahasan: *Wasathiyah* berpegang teguh pada pokok akidah dan syariat Islam sambil bersikap adil, santun, dan terbuka dalam urusan sosial kemasyarakatan; sedangkan *Tafrith* mengorbankan atau meremehkan hukum/akidah agama sendiri hingga kehilangan jati diri keislamannya.',
      },
      {
        id: 'pq_ag3_3',
        type: 'refleksi',
        prompt:
          'Mengapa semangat *Ukhuwah Islamiyah* sering kali justru diuji oleh perdebatan kecil sesama muslim di kolom komentar media sosial?',
        answerKey:
          'Pembahasan: Karena kurangnya adab perbedaan pendapat (*adabul ikhtilaf*) membuat sebagian orang mudah melabeli saudara seiman yang berbeda pendapat fikih sebagai sesat dengan kata-kata kasar, melupakan bahwa selama rukun iman dan rukun Islamnya sama, persaudaraan seiman wajib tetap dijaga.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga ini kita memperdalam pesan damai Quran Surat Al-Hujurat ayat tiga belas mengenai hikmah keragaman, moderasi beragama wasathiyah, serta menjaga keseimbangan antara toleransi sosial dan kemurnian akidah dalam bingkai Tri Ukhuwah.',
  }),

  defineRichChapter({
    id: 'ch_ag4',
    meetingNumber: 4,
    title: 'Implementasi Akhlak Karimah, Kejujuran Akademik & Kepedulian Sosial Remaja',
    subTopic: 'Integritas Shiddiq-Amanah saat Ujian CBT, Etika Digital Anti-Ghibah & Syaja\'ah Menolak Perundungan',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: false,
    learningObjectives: [
      'Menghubungkan sifat utama akhlak terpuji (*Shiddiq*, *Amanah*, dan *Syaja\'ah*) dengan tuntutan nyata integritas akademik pelajar di sekolah dan ujian CBT.',
      'Menganalisis larangan ghibah, fitnah, dan penyebaran aib (*tajassus*) dalam interaksi media sosial remaja (QS. Al-Hujurat: 12).',
      'Merancang wujud kepedulian sosial remaja (infaq produktif, empati teman sebaya, dan keberanian membela korban perundungan).',
    ],
    introBridge:
      'Menutup seluruh rangkaian Pendidikan Agama Islam dari Pertemuan 1–3—dari kejujuran harta (*muamalah*) hingga kerukunan sosial (*wasathiyah*)—seluruh pemahaman syariat akan hampa apabila tidak berbuah menjadi karakter nyata dalam keseharian pelajar. Pada Pertemuan ke-4 ini kita meneguhkan puncak ajaran Islam, yaitu Akhlak Karimah yang diuji lewat kejujuran akademik saat ujian, kesantunan jari di media sosial, serta kepedulian sosial remaja.',
    detailedSections: [
      {
        heading: '1. Kejujuran Akademik (Shiddiq & Amanah) sebagai Fondasi Keberkahan Ilmu',
        body:
          'Rasulullah SAW bersabda bahwa kejujuran (*shiddiq*) membimbing menuju kebaikan (*al-birr*) dan kebaikan membimbing ke surga, sedangkan kebohongan menyeret pada kecurangan dan kebinasaan. Bagi seorang pelajar SMA, medan ujian kejujuran yang paling nyata adalah integritas akademik: mengerjakan tugas mandiri tanpa menyalin utuh karya orang lain (plagiasi), tidak membocorkan soal ujian CBT, serta menolak memberi atau meminta contekan.\n' +
          'Budaya menyontek adalah bibit awal perilaku koruptif karena membiasakan seseorang mencuri hak capaian yang bukan hasil usahanya sendiri. Nilai rapor tinggi hasil kecurangan tidak membawa keberkahan ilmu dan pasti runtuh ketika kelak menghadapi tantangan nyata di bangku kuliah maupun dunia kerja.',
        formulaOrNote: 'Pilar Karakter Pelajar Berakhlak: Shiddiq (Jujur Proses) + Amanah (Tanggung Jawab Tugas) + Syaja\'ah (Berani Membela Kebenaran)',
      },
      {
        heading: '2. Etika Pergaulan Digital: Menjauhi Ghibah, Fitnah & Tajassus',
        body:
          'QS. Al-Hujurat ayat 12 secara tegas melarang tiga penyakit sosial yang kini berpindah masif ke layar ponsel remaja: (1) *Su\'uzhan* (berprasangka buruk tanpa bukti); (2) *Tajassus* (memata-matai atau mengorek privasi kesalahan orang lain untuk disebarkan); serta (3) *Ghibah* (membicarakan keburukan seseorang di belakangnya meski hal itu memang benar terjadi—jika tidak benar, dosanya bertambah berat menjadi *Buhtan*/fitnah!). Ayat ini mengibaratkan pelaku ghibah seperti memakan daging saudaranya sendiri yang sudah mati.\n' +
          'Sebelum menekan tombol bagikan (*share*) atau menuliskan komentar di media sosial, biasakan saringan etis: apakah informasi ini valid (*tabayyun*), membawa maslahat, dan menjaga kehormatan sesama?',
        bulletPoints: [
          'Menolak *Cyberbullying*: Mengirim stiker ejekan atau mengucilkan teman di grup kelas daring termasuk kezaliman verbal (*al-lamz* / *tanabuz bil alqab*) yang dilarang keras dalam QS. Al-Hujurat ayat 11.',
        ],
      },
      {
        heading: '3. Syaja\'ah (Keberanian Moral) & Filantropi Sosial Pelajar',
        body:
          '*Syaja\'ah* bukan keberanian berkelahi fisik atau tawuran, melainkan keteguhan jiwa mengendalikan amarah, berani mengakui kesalahan sendiri, serta berani berkata tidak terhadap ajakan curang atau aksi perundungan (*bullying*) walaupun berisiko dijauhi teman sebaya. Di sisi sosial, akhlak karimah berwujud empati aktif: menyisihkan sebagian uang saku untuk infaq membantu teman yang tertimpa musibah, menjenguk teman sakit, serta menghormati guru dan orang tua.',
      },
    ],
    formulaSummary:
      'QS. Al-Hujurat: 11–12 ➔ Jauhi Ejekan (Bullying), Su\'uzhan, Tajassus, Ghibah | Sabda Jujur: Kejujuran ➔ Kebaikan ➔ Keberkahan Ilmu | Syaja\'ah = Berani Menolak Kecurangan & Perundungan',
    importantNote:
      'Sering kali pelajar menganggap memberi contekan teman adalah bentuk "solidaritas" atau tolong-menolong! Padahal kaidah Al-Qur\'an (QS. Al-Maidah: 2) menegaskan tolong-menolong hanya diperintahkan dalam kebaikan dan takwa (*alal birri wat-taqwa*), bukan dalam dosa dan pelanggaran (*alal itsmi wal-udwan*). Menolong teman yang kesulitan seharusnya dilakukan dengan mengajari konsepnya SEBELUM ujian berlangsung.',
    keyPoints: [
      'Integritas akademik tanpa menyontek dan plagiasi merupakan latihan karakter anti-korupsi paling konkret di bangku sekolah.',
      'Menahan jari dari komentar bernada ghibah, fitnah, dan ejekan fisik di media sosial adalah wujud menjaga lisan di era digital.',
      'Keberanian sejati (*syaja\'ah*) ditunjukkan dengan menolak ajakan curang, meminta maaf saat keliru, dan melindungi korban perundungan.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Membedakan Solidaritas Sejati dari Tolong-Menolong dalam Pelanggaran',
        known: 'Menjelang Penilaian Tengah Semester (PTS) Fisika, seorang sahabat dekat mengirim pesan memohon agar kamu mengirimkan foto kunci jawaban paket soal shift pertama sebelum ia masuk ruang ujian shift kedua.',
        asked: 'Bagaimana sikap pelajar berakhlak *Shiddiq* dan *Syaja\'ah* yang tepat dalam menghadapi permintaan sahabat tersebut tanpa memutus tali persahabatan?',
        question:
          'Evaluasi dilema persahabatan tersebut berdasarkan kaidah tolong-menolong dalam Islam dan berikan solusi sikap yang tepat!',
        solution:
          '1. Evaluasi Kaidah Syariat: Membocorkan soal/kunci jawaban melanggar amanah tata tertib ujian dan masuk kategori tolong-menolong dalam pelanggaran (*ta\'awun alal itsmi*) yang justru membiasakan sahabat bergantung pada kecurangan.\n' +
          '2. Tindakan Santun & Solutif (*Syaja\'ah*): Tolak permintaan foto jawaban secara baik-baik dan jujur ("Maaf ya, aku menjaga amanah ujian agar nilai kita sama-sama berkah"), lalu tawarkan bantuan nyata yang halal seperti mengulas ringkasan rumus dan kisi-kisi contoh soal latihan bersamanya sebelum jadwal shift ujiannya dimulai.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menyikapi Grup Gosip Daring Berdasarkan Nilai QS. Al-Hujurat Ayat 11–12',
        known: 'Sebuah tangkapan layar foto memalukan salah satu siswa kelas sebelah yang sedang terjatuh di lapangan mendadak dijadikan stiker lelucon dan bahan ejekan beramai-ramai di grup media sosial angkatan.',
        asked: 'Identifikasi tiga pelanggaran akhlak sekaligus menurut QS. Al-Hujurat ayat 11–12 pada peristiwa tersebut serta rancang respons etis untuk menghentikannya.',
        question:
          'Analisislah pelanggaran etika Islam dalam penyebaran stiker ejekan tersebut dan rumuskan langkah intervensi bijak di grup kelas!',
        solution:
          '1. Tiga Pelanggaran dalam QS. Al-Hujurat 11–12:\n' +
          '   - Memperolok-olok sesama (*as-sukhriyah*) dan memberi julukan buruk (*tanabuz bil alqab*, ayat 11).\n' +
          '   - Mencari-cari atau mempublikasikan kekurangan/aib orang lain (*tajassus*).\n' +
          '   - Menggunjingkan kekurangan korban di belakangnya (*ghibah*, ayat 12).\n' +
          '2. Intervensi Berakhlak (*Syaja\'ah* Bijak): Tidak ikut tertawa atau meneruskan stiker tersebut; mengingatkan rekan di grup secara tenang tanpa mempermalukan balik ("Teman-teman, yuk hapus stiker ini ya—bayangkan kalau posisi kita atau keluarga kita yang dijadikan bahan tertawaan seperti itu"); serta menemui atau menyemangati siswa yang menjadi korban agar merasa didukung.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ag4_1',
        type: 'pilihan_ganda',
        prompt:
          'Membicarakan kelemahan atau aib nyata seseorang di hadapan teman-teman tanpa sepengetahuannya di ruang obrolan grup sehingga menjatuhkan kehormatannya termasuk perbuatan tercela yang disebut...',
        options: ['Syaja\'ah', 'Tasamuh', 'Ghibah', 'Tabayyun'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Ghibah). Membicarakan keburukan nyata orang lain di belakangnya disebut ghibah; apabila keburukan itu karangan palsu disebut fitnah/buhtan.',
      },
      {
        id: 'pq_ag4_2',
        type: 'refleksi',
        prompt:
          'Mengapa Nabi Muhammad SAW melarang kita meyakini dan menyebarkan kabar buru-buru sebelum melakukan *tabayyun* (klarifikasi kebenaran informasi)?',
        answerKey:
          'Pembahasan: Karena berita sepihak yang belum terverifikasi (hoaks atau potongan konteks) dapat menuduh orang tidak bersalah dan merusak nama baik seseorang secara permanen, sebagaimana diperingatkan dalam QS. Al-Hujurat ayat 6.',
      },
      {
        id: 'pq_ag4_3',
        type: 'refleksi',
        prompt:
          'Tuliskan satu komitmen konkret akhlak karimah yang paling menantang untuk kalian jaga selama semester ini di kelas XI MIPA dan bagaimana cara melatihnya!',
        answerKey:
          'Pembahasan: Misalnya komitmen menjaga integritas mengerjakan tugas mandiri dan ujian CBT sepenuhnya dengan kemampuan sendiri—dilatih lewat jadwal belajar rutin sejak jauh hari agar tidak panik menjelang ulangan.',
      },
    ],
    teacherVoiceScript:
      'Menutup modul Pendidikan Agama Islam pada pertemuan keempat ini, mari mengikat seluruh pemahaman ibadah dan muamalah kita dalam wujud nyata akhlak karimah remaja: kejujuran ujian tanpa menyontek, etika jari di media sosial bebas ghibah, dan keberanian membela kebaikan.',
  }),
];

export const PJOK_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_pj1',
    meetingNumber: 1,
    title: 'Kebugaran Jasmani: Pengukuran Denyut Nadi & Perhitungan Target Heart Rate (THR)',
    subTopic: 'Denyut Nadi Istirahat vs Maksimal (220 - Usia) & Zona Latihan Aerobik Karvonen',
    type: 'video',
    duration: '18 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Mempraktikkan teknik palpasi pengukuran denyut nadi secara akurat pada arteri radialis (pergelangan tangan) dan arteri karotis (leher) selama 15 atau 60 detik.',
      'Menghitung Denyut Nadi Maksimal (MHR = 220 - Usia) dan rentang Target Heart Rate (THR) berbasis persentase MHR maupun Metode Karvonen (menggunakan Heart Rate Reserve).',
      'Menganalisis pentingnya fase pemanasan dinamis, zona latihan aerobik vs anaerobik, serta pendinginan berdasarkan grafik denyut nadi pemulihan.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 PJOK Kelas XI ini, kita memulai pembelajaran kebugaran berbasis sains olahraga (sport science): mengukur respons jantung terhadap beban gerak melalui denyut nadi dan zona Target Heart Rate (THR). Kemampuan mengatur intensitas latihan secara terukur di sini menjadi kunci kendali keamanan sebelum menyusun program Latihan Sirkuit 6 Pos pada Pertemuan ke-2, menerapkan stamina dalam permainan Bola Basket di Pertemuan ke-3, serta menjaga nutrisi dan pencegahan cedera di Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Teknik Pengukuran Denyut Nadi Akurat (Palpasi Radialis & Karotis)',
        body:
          'Denyut nadi mencerminkan frekuensi pompa jantung per menit (*beats per minute* / bpm). Pelajar wajib mampu mengukur tiga kondisi nadi: (a) **Denyut Nadi Istirahat / Resting Heart Rate (RHR)** yang diukur pagi hari sesaat setelah bangun tidur dalam kondisi berbaring rileks (normal remaja sehat berkisar 60–80 bpm; atlet terlatih bisa 45–55 bpm); (b) **Denyut Nadi Latihan (Exercise HR)** tepat setelah menyelesaikan inti olahraga; dan (c) **Denyut Nadi Pemulihan (Recovery HR)** 1 menit setelah pendinginan untuk menilai seberapa cepat jantung pulih.\n' +
          'Cara mengukur: tempelkan ujung **jari telunjuk dan jari tengah** (JANGAN gunakan ibu jari, karena ibu jari memiliki denyut arteri besar sendiri yang mengacaukan hitungan!) secara lembut di pergelangan tangan sisi ibu jari (*arteri radialis*) atau di samping batang tenggorokan bawah rahang (*arteri karotis*). Hitung jumlah ketukan selama 15 detik lalu kalikan 4 (untuk pembacaan cepat sesaat setelah olahraga sebelum nadi turun), atau hitung penuh 60 detik saat istirahat.',
        formulaOrNote: 'MHR (Max Heart Rate) = 220 - Usia (bpm) | Rumus Sederhana THR = (% Intensitas) × MHR | Rumus Karvonen THR = [(MHR - RHR) × % Intensitas] + RHR',
      },
      {
        heading: '2. Pembagian Zona Latihan Kardiorespirasi & Metode Karvonen',
        body:
          'Agar olahraga membakar energi dan menguatkan jantung secara optimal tanpa memicu kelelahan ekstrem atau pingsan, intensitas latihan dikontrol dalam zona persentase MHR:\n' +
          '• **Zona 1 Pemulihan / Pemanasan (50%–60% MHR)**: cocok untuk jalan santai, pemanasan awal, dan pendinginan.\n' +
          '• **Zona 2 Aerobik Pembakaran Lemak & Daya Tahan Dasar (60%–70% MHR)**: napas masih nyaman diajak berbicara kalimat pendek; ideal untuk lari santai atau bersepeda 30–45 menit.\n' +
          '• **Zona 3 Aerobik Peningkatan Kebugaran Kardiovaskular (70%–85% MHR)**: meningkatkan kapasitas paru (VO₂ Max) dan kekuatan otot jantung.\n' +
          '• **Zona 4–5 Anaerobik & Puncak Kecepatan (85%–95% MHR)**: hanya untuk interval sprint singkat beberapa puluh detik pada atlet terlatih.\n' +
          'Untuk perhitungan lebih personal, gunakan **Metode Karvonen** yang memperhitungkan tingkat kebugaran dasar lewat cadangan denyut nadi (*Heart Rate Reserve / HRR* = MHR − RHR).',
        bulletPoints: [
          'Mengukur nadi pemulihan: Penurunan denyut nadi lebih dari 20–30 bpm dalam 1 menit pertama pasca-latihan menandakan kondisi kebugaran jantung yang baik.',
          'Tekan arteri karotis di leher sebelah sisi saja dengan lembut (jangan menekan kedua sisi leher sekaligus agar aliran darah ke otak tidak terganggu).',
        ],
      },
      {
        heading: '3. Struktur Aman Sesi Latihan: Pemanasan, Inti & Pendinginan',
        body:
          'Lonjakan mendadak dari RHR (70 bpm) langsung ke 175 bpm tanpa pemanasan membebani jantung dan otot yang masih kaku. Setiap sesi olahraga wajib mengikuti kurva aman: Pemanasan dinamis 5–10 menit (menaikkan suhu otot dan nadi perlahan ke 50–60% MHR) ➔ Latihan Inti dalam zona THR target ➔ Pendinginan (*cooling down*) berupa jalan lambat dan peregangan statis guna mencegah penumpukan darah di tungkai (*blood pooling*) serta mempercepat pembuangan asam laktat.',
      },
    ],
    formulaSummary:
      'MHR = 220 - Usia | Nadi 15 detik × 4 = bpm | Zona Aerobik Aman = 60%–80% MHR | Karvonen THR = [(MHR - RHR) × %] + RHR',
    importantNote:
      'Dilarang keras menghentikan gerakan secara mendadak (langsung duduk/berbaring diam) tepat setelah sprint atau latihan intensitas tinggi! Lakukan jalan santai 3–5 menit sebagai pendinginan agar pompa otot betis tetap membantu mengembalikan aliran darah vena ke jantung sehingga terhindar dari pusing (*post-exercise hypotension*).',
    keyPoints: [
      'Gunakan jari telunjuk dan jari tengah (bukan ibu jari) pada arteri radialis atau karotis untuk memperoleh pembacaan denyut nadi yang akurat.',
      'Zona latihan daya tahan jantung-paru berada pada rentang 60% hingga 80% MHR; melampaui 90% terus-menerus tidak dianjurkan untuk latihan kebugaran rutin pelajar.',
      'Metode Karvonen lebih akurat dibanding persen MHR polos karena memperhitungkan kebugaran dasar melalui Denyut Nadi Istirahat (RHR).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menghitung Zona Target Heart Rate (THR) Sederhana & Konversi Hitungan 15 Detik',
        known: 'Seorang siswa kelas XI berusia 17 tahun melakukan joging pagi di taman sekolah. Saat berhenti sebentar untuk mengecek nadi di pergelangan tangan selama 15 detik, terhitung sebanyak 38 denyut. Ia menargetkan latihan berada pada zona aerobik sedang-bugar (65%–75% MHR).',
        asked: '(a) Berapa denyut nadi per menit (bpm) siswa tersebut saat dicek? (b) Hitung MHR dan rentang THR (65%–75% MHR) miliknya serta evaluasi apakah ia sudah berada di dalam zona target.',
        question:
          'Hitunglah frekuensi nadi per menit siswa tersebut, tentukan rentang THR 65%–75% MHR, dan simpulkan status intensitas latihannya!',
        solution:
          '1. Konversi Hitungan 15 Detik ke bpm:\n' +
          '   HR latihan = 38 denyut × 4 = **152 bpm**.\n' +
          '2. Hitung MHR dan Rentang THR:\n' +
          '   MHR = 220 - 17 = **203 bpm**.\n' +
          '   Batas bawah (65%) = 0,65 × 203 = 131,95 ≈ **132 bpm**.\n' +
          '   Batas atas (75%) = 0,75 × 203 = 152,25 ≈ **152 bpm**.\n' +
          '3. Evaluasi: Dengan denyut nadi 152 bpm, siswa tersebut berada tepat di batas atas zona target 65%–75% MHR (132–152 bpm), artinya kecepatan larinya sudah ideal dan aman.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Perbandingan Penentuan Zona Latihan Menggunakan Metode Karvonen pada Dua Siswa Berbeda Kebugaran',
        known: 'Siswa A (rutin berlatih futsal, usia 17 tahun) memiliki RHR = 55 bpm. Siswa B (jarang berolahraga, usia 17 tahun) memiliki RHR = 85 bpm. Keduanya diberi program latihan aerobik pada intensitas 70% menggunakan Metode Karvonen.',
        asked: 'Hitung THR target masing-masing siswa dengan Metode Karvonen dan analisis mengapa rumus Karvonen lebih adil dan aman secara fisiologis bagi Siswa B dibandingkan memakai rumus 70% MHR polos.',
        question:
          'Bandingkan hasil perhitungan Target Heart Rate Metode Karvonen bagi Siswa A dan Siswa B pada intensitas 70%, lalu jelaskan keunggulan fisiologis metode ini!',
        solution:
          '1. Diketahui Usia = 17 tahun ➔ MHR keduanya sama = 220 - 17 = 203 bpm.\n' +
          '2. Hitung Metode Karvonen: THR = [(MHR − RHR) × 0,70] + RHR.\n' +
          '   - Siswa A (RHR 55 bpm): HRR = 203 − 55 = 148 bpm ➔ THR = (148 × 0,70) + 55 = 103,6 + 55 = **159 bpm**.\n' +
          '   - Siswa B (RHR 85 bpm): HRR = 203 − 85 = 118 bpm ➔ THR = (118 × 0,70) + 85 = 82,6 + 85 = **168 bpm**.\n' +
          '3. Analisis Fisiologis (HOTS): Jika memakai rumus polos (0,70 × 203 = 142 bpm), bagi Siswa A angka 142 bpm sudah cukup terasa berat karena berangkat dari RHR rendah (55 bpm), sedangkan bagi Siswa B yang nadinya sejak istirahat sudah tinggi (85 bpm), naik ke 142 bpm baru memanfaatkan sebagian kecil cadangan jantungnya. Sebaliknya, Metode Karvonen menyesuaikan beban kerja proporsional terhadap kapasitas cadangan jantung nyata (*Heart Rate Reserve*) masing-masing individu.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_pj1_1',
        type: 'pilihan_ganda',
        prompt:
          'Mengapa pengecekan denyut nadi pada pergelangan tangan dilarang menggunakan ibu jari?',
        options: [
          'Ibu jari terlalu pendek untuk menjangkau pergelangan tangan',
          'Kulit ujung ibu jari tidak peka terhadap getaran pembuluh darah',
          'Ibu jari memiliki pembuluh darah arteri berdenyut kuat sendiri yang dapat bercampur dengan hitungan nadi target',
          'Penggunaan ibu jari membuat detak jantung langsung turun drastis',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Ibu jari memiliki arteri tersendiri (*arteria princeps pollicis*) sehingga berisiko menghitung denyut nadi ibu jari pengukur alih-alih nadi di pergelangan.',
      },
      {
        id: 'pq_pj1_2',
        type: 'refleksi',
        prompt:
          'Jika seorang siswa 17 tahun baru selesai berlari dan mencatat nadi 15 detiknya sebanyak 46 kali (184 bpm), langkah penyesuaian apa yang harus segera ia lakukan?',
        answerKey:
          'Pembahasan: Nilai 184 bpm sudah menembus ~91% MHR (zona anaerobik sangat tinggi). Jika tujuannya latihan daya tahan rutin, ia wajib menurunkan kecepatan menjadi joging ringan atau jalan cepat agar nadi kembali ke rentang aerobik aman (130–160 bpm), lalu melakukan pendinginan bertahap.',
      },
      {
        id: 'pq_pj1_3',
        type: 'refleksi',
        prompt:
          'Apa makna klinis sederhana jika setelah 4 minggu berlatih rutin, Denyut Nadi Istirahat (RHR) pagi harimu turun dari 78 bpm menjadi 68 bpm?',
        answerKey:
          'Pembahasan: Penurunan RHR menandakan otot jantung (*miokardium*) bertambah kuat sehingga volume darah per satu kali pompa (*stroke volume*) meningkat—jantung bekerja lebih efisien tidak perlu berdetak terlalu sering saat istirahat.',
      },
    ],
    teacherVoiceScript:
      'Salam olahraga siswa SMAN 25 Jakarta! Pada pertemuan pertama PJOK kita mempelajari dasar kebugaran berbasis sains: mengukur denyut nadi istirahat hingga pemulihan dengan tepat serta menghitung Target Heart Rate aman baik dengan rumus dasar maupun metode Karvonen.',
  }),

  defineRichChapter({
    id: 'ch_pj2',
    meetingNumber: 2,
    title: 'Latihan Sirkuit (Circuit Training): Kekuatan Otot, Kelincahan & Daya Tahan',
    subTopic: 'Desain 6 Pos Latihan Bergantian, Prinsip FITT & Pengaturan Interval Pemulihan',
    type: 'modul_pdf',
    duration: '20 Menit',
    completed: true,
    learningObjectives: [
      'Menjelaskan prinsip kerja Latihan Sirkuit (*Circuit Training*) dalam melatih kekuatan otot, daya tahan otot, kelincahan, dan kardiorespirasi secara simultan dan hemat waktu.',
      'Menyusun urutan 6 hingga 8 pos latihan secara bergantian antar-kelompok otot (*upper body–core–lower body–cardio*) untuk mencegah kelelahan lokal dini.',
      'Mengatur dosis latihan menggunakan prinsip **FITT** (*Frequency, Intensity, Time, Type*) serta mengevaluasi denyut nadi antar-putaran sirkuit.',
    ],
    introBridge:
      'Melanjutkan pemantauan zona denyut nadi dan Target Heart Rate dari Pertemuan 1, kini kita menerjemahkan pengendalian intensitas tersebut ke dalam metode latihan paling efisien untuk pelajar: Latihan Sirkuit (*Circuit Training*). Kemampuan membangun kekuatan tungkai, kestabilan otot inti, dan kelincahan perubahan arah di Pertemuan ke-2 ini akan dimanfaatkan langsung dalam taktik permainan Bola Basket pada Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Konsep Circuit Training & Aturan Penyusunan Urutan Pos Non-Berurutan',
        body:
          'Latihan Sirkuit (diperkenalkan pertama kali oleh R.E. Morgan dan G.T. Adamson) adalah serangkaian pos latihan (biasanya 6–10 jenis gerakan berbeda) yang disusun melingkar atau berurutan dengan waktu kerja tetap (misal 30 detik) dan jeda transisi singkat (15 detik) menuju pos berikutnya. Satu rangkaian lengkap dari Pos 1 sampai pos terakhir disebut 1 putaran (*1 circuit*).\n' +
          'Kunci desain sirkuit yang cerdas adalah **Alternating Muscle Groups (Penggiliran Kelompok Otot)**: jangan pernah menaruh dua gerakan yang membebani kelompok otot yang sama secara berturut-turut! Misalnya, jika Pos 1 Push-up (dada & lengan), jangan taruh Tricep Dips di Pos 2—selipkan latihan tungkai atau kelincahan (seperti *Shuttle Run* atau *Squat*) di Pos 2 agar otot lengan sempat pulih sebagian sambil jantung tetap bekerja menjaga zona THR.',
        formulaOrNote: 'Pola Urutan 6 Pos Ideal: Pos 1 Tubuh Atas (Push-up) ➔ Pos 2 Kelincahan (Shuttle Run) ➔ Pos 3 Otot Inti (Plank/Sit-up) ➔ Pos 4 Tungkai (Squat) ➔ Pos 5 Kardio (Jumping Jack) ➔ Pos 6 Punggung (Back-up)',
      },
      {
        heading: '2. Prinsip FITT dalam Pengaturan Dosis Latihan Pelajar',
        body:
          'Agar program sirkuit membuahkan progres kebugaran tanpa menimbulkan cedera *overtraining*, pelatih dan siswa mengatur empat variabel **FITT**:\n' +
          '• **Frequency (Frekuensi)**: 3–4 kali seminggu dengan minimal satu hari jeda pemulihan otot (*rest day*) di sela hari latihan berat.\n' +
          '• **Intensity (Intensitas)**: Dikontrol menggunakan target denyut nadi (65%–80% MHR dari Pertemuan 1) dan rasio kerja-istirahat (*work-to-rest ratio*). Pemula memakai rasio 1:1 (misal 30 detik kerja : 30 detik istirahat) atau 2:1 (30 detik kerja : 15 detik transisi), sedangkan tingkat lanjut 45 detik kerja : 15 detik transisi sebanyak 2–3 sirkuit penuh.\n' +
          '• **Time (Waktu)**: Total durasi sesi inti sirkuit berkisar 20–30 menit (tidak termasuk pemanasan dan pendinginan).\n' +
          '• **Type (Tipe)**: Kombinasi latihan beban tubuh (*calisthenics*), ketahanan kardiovaskular, dan kelincahan (*agility*).',
        bulletPoints: [
          'Kualitas Teknik Mengalahkan Kecepatan Ceroboh: Pada posisi Plank, jaga garis lurus dari kepala–bahu–pinggul–tumit (jangan biarkan pinggul turun melengkung ke lantai).',
          'Pada *Squat*, dorong pinggul ke belakang seperti duduk di kursi dan jaga lutut sejajar arah jari kaki agar tempurung lutut aman.',
        ],
      },
      {
        heading: '3. Evaluasi Respons Nadi Antar-Putaran Sirkuit',
        body:
          'Tepat setelah menuntaskan Putaran 1 (6 pos), siswa beristirahat aktif selama 2 menit dan mengecek denyut nadi di detik ke-10 sampai ke-25 untuk memastikan intensitas masuk rentang THR tanpa melampaui batas aman (85% MHR). Jika nadi sudah terlalu tinggi disertai pusing, durasi kerja pada Putaran 2 dipersingkat atau waktu istirahat antarpos diperpanjang.',
      },
    ],
    formulaSummary:
      'Desain Sirkuit = 6–8 Pos Otot Bergantian (Atas–Kelincahan–Inti–Bawah–Kardio–Punggung) | Dosis FITT: Frekuensi 3–4×/mgg, Intensitas 65–80% MHR, Time 20–30 mnt | Rasio Pemula = 30 dtk Kerja : 20–30 dtk Istirahat',
    importantNote:
      'Kesalahan paling fatal saat merancang Latihan Sirkuit adalah menempatkan gerakan *Squat Jump*, *Lunges*, dan *Shuttle Run* berdekatan tanpa selingan tubuh atas/inti! Penumpukan asam laktat berlebih di paha akan merusak teknik pendaratan (*landing*) sehingga meningkatkan risiko cedera lutut.',
    keyPoints: [
      'Latihan Sirkuit mengombinasikan kekuatan otot, daya tahan, kelincahan, dan kerja kardiorespirasi dalam satu sesi terstruktur.',
      'Urutan pos wajib menyelingi otot tubuh atas, otot inti, dan otot tungkai agar kelelahan lokal dapat dicegah.',
      'Prinsip FITT memungkinkan siswa menyesuaikan tingkat kesulitan sirkuit sesuai kemampuan awal dan target denyut nadi masing-masing.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memperbaiki Urutan Pos Latihan Sirkuit yang Salah Susunannya',
        known: 'Rancangan sirkuit awal seorang siswa (6 pos):\nPos 1: Squat Jump | Pos 2: Lunges Bergantian | Pos 3: Wall Sit (menahan posisi jongkok di dinding) | Pos 4: Push-up | Pos 5: Tricep Dips di bangku | Pos 6: Plank.',
        asked: 'Identifikasi kelemahan urutan pos pada rancangan awal tersebut dan susun ulang urutannya agar memenuhi prinsip penggiliran kelompok otot (*alternating muscle groups*).',
        question:
          'Evaluasi rancangan 6 pos sirkuit di atas dan susun kembali menjadi urutan latihan sirkuit yang jauh lebih efektif serta aman bagi otot!',
        solution:
          '1. Diagnosis Kelemahan: Pos 1, 2, dan 3 berturut-turut menghajar otot paha dan lutut tanpa henti (*Squat Jump* ➔ *Lunges* ➔ *Wall Sit*), lalu Pos 4 dan 5 berturut-turut membebani lengan-trisep (*Push-up* ➔ *Tricep Dips*). Pola ini memicu kelelahan otot lokal terlalu dini sebelum manfaat kardiovaskular tercapai.\n' +
          '2. Urutan Sirkuit Perbaikan:\n' +
          '   - Pos 1: Squat Jump (otot tungkai eksplosif)\n' +
          '   - Pos 2: Push-up (otot dada & lengan atas — memberi jeda kaki pulih)\n' +
          '   - Pos 3: Plank (otot inti/core stabilisasi)\n' +
          '   - Pos 4: Lunges Bergantian (otot tungkai & keseimbangan)\n' +
          '   - Pos 5: Tricep Dips (otot lengan bagian belakang)\n' +
          '   - Pos 6: Wall Sit atau Shuttle Run ringan (daya tahan akhir sirkuit).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menyusun Modifikasi Program FITT 4 Minggu untuk Meningkatkan Daya Tahan & Kelincahan',
        known: 'Siswa kelas XI memiliki skor awal kebugaran sedang, sering kelelahan pada kuarter akhir pertandingan basket, dan belum terbiasa dengan intensitas tinggi. Saat Minggu ke-1, ia menggunakan 6 pos dengan durasi 25 detik kerja : 25 detik istirahat sebanyak 2 putaran (jeda antarputaran 2 menit), frekuensi 3 kali/minggu.',
        asked: 'Rancang progresivitas aman untuk Minggu ke-3 hingga ke-4 berdasarkan prinsip *Progressive Overload* dan FITT tanpa menaikkan seluruh variabel sekaligus secara drastis.',
        question:
          'Bagaimana cara memodifikasi komponen FITT dari Minggu ke-1 menuju Minggu ke-4 secara bertahap agar kapasitas aerobik dan kelincahan siswa meningkat tanpa risiko cedera?',
        solution:
          '1. Prinsip Progresivitas Aman: Jangan menaikkan durasi kerja, jumlah putaran, dan frekuensi sekaligus dalam satu minggu; ubah satu atau dua variabel secara terukur sambil tetap memantau nadi di rentang 70%–80% MHR.\n' +
          '2. Rencana Progres Minggu ke-3 & ke-4:\n' +
          '   - Minggu ke-2: Naikkan **Time (durasi kerja)** menjadi 30 detik kerja : 20 detik istirahat (2 putaran tetap, frekuensi 3×/mgg) agar rasio kerja meningkat menjadi 3:2.\n' +
          '   - Minggu ke-3: Tambahkan volume menjadi **3 putaran** dengan mempertahankan rasio 30 dtk kerja : 20 dtk istirahat (total ~21 menit kerja + jeda).\n' +
          '   - Minggu ke-4: Ganti salah satu pos kardio statis (**Type**) menjadi latihan kelincahan spesifik (*Shuttle Run* / *T-Drill*) dengan 35 detik kerja : 20 detik istirahat selama 3 putaran apabila nadi pemulihan sudah membaik.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_pj2_1',
        type: 'pilihan_ganda',
        prompt:
          'Dalam penyusunan 6 pos *Circuit Training*, jika Pos 1 berisi gerakan *Push-up* dan Pos 3 berisi *Plank*, maka jenis latihan paling tepat diletakkan pada Pos 2 adalah...',
        options: [
          'Pull-up untuk melatih bahu dan lengan lagi',
          'Bench Dips untuk memfokuskan kelelahan di otot trisep',
          'Shuttle Run atau Squat untuk memindahkan beban kerja ke otot tungkai dan kelincahan',
          'Peregangan pasif selama 5 menit',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Menyelipkan gerakan tungkai dan kelincahan (*Shuttle Run* atau *Squat*) di antara latihan tubuh atas/inti menjaga keseimbangan beban dan mencegah kelelahan lokal terlalu cepat.',
      },
      {
        id: 'pq_pj2_2',
        type: 'refleksi',
        prompt:
          'Mengapa gerakan *Shuttle Run* (lari bolak-balik cepat menyentuh garis) efektif melatih komponen *agility* (kelincahan) dibanding sekadar lari lurus 100 meter?',
        answerKey:
          'Pembahasan: Kelincahan (*agility*) adalah kemampuan mengubah arah dan posisi tubuh secara cepat dan terkendali tanpa kehilangan keseimbangan—hal itu dilatih saat melakukan deselerasi (pengereman mendadak), merendahkan pusat gravitasi di titik balik, lalu berakselerasi cepat ke arah berlawanan pada *Shuttle Run*.',
      },
      {
        id: 'pq_pj2_3',
        type: 'refleksi',
        prompt:
          'Jelaskan arti masing-masing huruf pada prinsip **FITT** beserta contoh angkanya untuk 1 sesi latihan kebugaran jasmani remaja!',
        answerKey:
          'Pembahasan: *Frequency* = 3 kali per minggu; *Intensity* = 65%–75% MHR (~132–152 bpm untuk usia 17 tahun); *Time* = 25–30 menit total latihan inti; *Type* = Latihan Sirkuit 6 pos kombinasi kekuatan tubuh & kardio.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan kontrol denyut nadi pada pertemuan pertama, hari ini di pertemuan kedua kita merancang Circuit Training atau Latihan Sirkuit enam pos: menyusun urutan kelompok otot secara bergantian serta mengatur dosisnya memakai prinsip FITT.',
  }),

  defineRichChapter({
    id: 'ch_pj3',
    meetingNumber: 3,
    title: 'Permainan Bola Besar (Bola Basket): Taktik Penyerangan, Pertahanan Zona & Pivot',
    subTopic: 'Teknik Passing Chest/Bounce, Lay-up, Gerakan Pivot & Pola Zone Defense 2-3',
    type: 'video',
    duration: '20 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Membedakan fungsi situasional teknik dasar passing (*Chest Pass, Bounce Pass, Overhead Pass*), gerakan *Pivot* tanpa *traveling*, dan *Lay-up Shoot*.',
      'Menerapkan prinsip serangan tim (*Pick and Roll*, *Give and Go* / *Fast Break*) untuk menciptakan ruang tembak terbuka berpeluang tinggi.',
      'Menganalisis keunggulan serta celah taktis antara pola pertahanan individu (*Man-to-Man Defense*) dan pertahanan wilayah (*Zone Defense 2-3* vs *3-2*).',
    ],
    introBridge:
      'Melanjutkan pembinaan kekuatan tungkai, kestabilan inti (*core*), dan kelincahan perubahan arah dari Latihan Sirkuit pada Pertemuan 2, semua komponen kebugaran tersebut kini kita aplikasikan langsung dalam permainan beregu berintensitas tinggi: Bola Basket. Penguasaan gerak efisien dan pengamatan ruang di Pertemuan ke-3 ini juga perlu diimbangi manajemen energi dan penanganan cedera sendi pergelangan kaki pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Teknik Kunci Individu: Passing Situasional, Pivot Legal & Lay-up',
        body:
          'Dalam permainan bola basket modern, pergerakan bola melalui operan jauh lebih cepat daripada mendribel melewati kerumunan lawan. Tiga operan utama memiliki fungsi taktis spesifik: **Chest Pass** (operan cepat lurus setinggi dada saat jalur passing terbuka), **Bounce Pass** (operan pantul menyentuh lantai ~2/3 jarak ke penerima guna melewati hadangan tangan tinggi bek di area sempit *paint*), serta **Overhead Pass** (operan di atas kepala untuk melampaui pemain pendek atau memicu *outlet pass* serangan balik cepat).\n' +
          'Begitu pemain menghentikan dribel dan memegang bola, ia wajib menerapkan **Pivot**: memutar tubuh hingga 360 derajat ke segala arah sambil mempertahankan **satu kaki poros (pivot foot) tetap menapak di satu titik lantai** untuk melindungi bola dari jangkauan lawan (*ripping*) dan membuka sudut umpan. Mengangkat atau menggeser kaki poros sebelum bola lepas dari tangan saat mulai mendribel akan berbuah pelanggaran *traveling*. Untuk penyelesaian dekat ring, gunakan **Lay-up Shoot** dua langkah ritmis (*kanan–kiri* lalu melompat vertikal dengan tangan kanan menaruh bola lembut ke kotak papan pantul).',
        formulaOrNote: 'Aturan Emas Pivot: Kaki poros terkunci ➔ Boleh memutar badan 360° | Mulai Dribel Lagi: Bola WAJIB lepas dari tangan SEBELUM kaki poros terangkat! | Tembak/Oper: Boleh angkat kaki poros asal bola dilepas sebelum mendarat',
      },
      {
        heading: '2. Taktik Penyerangan Tim: Spacing, Give-and-Go & Pick-and-Roll',
        body:
          'Kesalahan terbanyak tim pelajar adalah berkumpul mengerumuni pemegang bola sehingga ruang gerak sempit. Penyerangan efektif menuntut *spacing* (jarak antarpemain ~4–5 meter) serta kerja sama dua atau tiga pemain:\n' +
          '• **Give and Go (Pass and Cut)**: Pengumpan segera berlari cepat menusuk ruang kosong ke arah ring tepat setelah mengoper bola kepada rekan di sisi sayap untuk menerima umpan balik.\n' +
          '• **Pick and Roll (Screen)**: Satu pemain bertubuh tegap (*screener*) berdiri kokoh menutup jalur gerak penjaga pembawa bola, lalu segera berputar (*roll*) ke arah ring guna membuka dua opsi umpan mematikan.',
        bulletPoints: [
          'Prinsip *Fast Break*: Begitu tim merebut *defensive rebound*, segera lepaskan *outlet pass* ke garda pelari tercepat sebelum lawan sempat membentuk formasi pertahanan.',
        ],
      },
      {
        heading: '3. Taktik Pertahanan: Man-to-Man Defense vs Zone Defense (2-3 & 3-2)',
        body:
          'Pertahanan menentukan konsistensi kemenangan tim dan terbagi dalam dua filosofi:\n' +
          '• **Man-to-Man Defense**: Setiap pemain bertanggung jawab mengawal satu pemain lawan tertentu ke mana pun ia bergerak (syarat posisi: tetap berada di antara lawan dan ring dengan lutut ditekuk rendah *defensive stance*). Kelebihannya: menyulitkan penembak jitu lawan; kelemahannya: menguras stamina dan rentan ditembus oleh pemain lawan yang unggul kecepatan *1-on-1*.\n' +
          '• **Zone Defense (Pertahanan Daerah)**: Setiap pemain menjaga wilayah lapangan tertentu (misal **Formasi 2-3**: 2 garda menjaga area atas/perimeter dan 3 pemain tinggi menjaga area bawah ring). Zone 2-3 sangat ampuh menutup penetrasi *drive* ke dalam dan mengamankan *rebound*, namun memiliki celah di area *corner* dan tembakan tiga angka apabila pergeseran (*rotation*) pemain terlambat.',
      },
    ],
    formulaSummary:
      'Passing Cermat (Bounce Pass di area padat, Chest Pass di jalur bersih) + Pivot Kaku Poros + Spacing/Pick-and-Roll | Pertahanan: Man-to-Man (Kawal Individu) vs Zone 2-3 (Kunci Area Paint & Rebound)',
    importantNote:
      'Hati-hati dengan pelanggaran *Moving Screen* dan *Double Dribble*! Saat memasang *screen* (*pick*), kedua kaki wajib berhenti kokoh tanpa mendorong atau menggeser pinggul ke arah bek yang berlari; dan jika sudah berhenti mendribel lalu memegang bola dengan dua tangan, dilarang mendribel ulang sebelum bola disentuh lawan atau dioper!',
    keyPoints: [
      'Pemilihan antara *Chest Pass*, *Bounce Pass*, dan *Overhead Pass* ditentukan oleh tinggi postur penjaga dan kerapatan ruang di depan pengumpan.',
      'Gerakan *Pivot* melindungi bola sekaligus mencari celah operan atau tembakan tanpa melanggar aturan *traveling*.',
      'Zone Defense 2-3 efektif membatasi penetrasi dekat ring dan menghemat stamina tim, namun menuntut rotasi cepat menghadapi tim penembak jarak jauh.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memilih Teknik Operan & Mengidentifikasi Pelanggaran Pivot dalam Situasi Nyata',
        known: 'Situasi 1: Pemain A dijaga rapat oleh bek berpostur tinggi yang merentangkan kedua tangannya lebar di atas dada, sementara rekan B siap memotong masuk di sisi kanan bawah ring.\nSituasi 2: Pemain C berhenti mendribel di dekat garis tiga angka, menetapkan kaki kirinya sebagai poros, berputar dengan kaki kanan ke belakang, lalu menggeser kaki kirinya setengah langkah ke depan sebelum mulai mendribel lagi.',
        asked: 'Tentukan teknik passing terbaik untuk Situasi 1 serta evaluasi sah atau tidaknya aksi Pemain C pada Situasi 2.',
        question:
          'Analisis pilihan teknik passing terbaik pada Situasi 1 dan tentukan apakah gerakan kaki Pemain C pada Situasi 2 sah atau melanggar aturan!',
        solution:
          '1. Solusi Situasi 1: Teknik terbaik adalah **Bounce Pass** (operan pantul rendah melewati sisi samping pinggul penjaga), karena jalur operan dada (*chest pass*) tertutup bentangan tangan atas bek tinggi.\n' +
          '2. Solusi Situasi 2: Aksi Pemain C **MELANGGAR ATURAN (*Traveling*)**. Begitu kaki kiri ditetapkan sebagai poros, kaki kiri tersebut tidak boleh bergeser sedikit pun sebelum bola lepas menyentuh lantai untuk dribel baru—lagipula setelah berhenti mendribel secara penuh, pemain tidak diperbolehkan mendribel ulang sama sekali (*Double Dribble*)!',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Taktik Pertahanan Menghadapi Tim Penembak Jitu vs Tim Penetrator Cepat',
        known: 'Pada babak pertama pertandingan antarkelas, Tim Garuda menerapkan *Zone Defense 2-3* dan terus kebobolan tembakan tiga angka (*three-point*) dari dua pemain sayap lawan yang sangat akurat menembak dari sudut lapangan (*corner*) dan area *wing*. Namun tim lawan tidak memiliki pemain tengah (*center*) yang dominan di bawah ring.',
        asked: 'Analisis penyebab lemahnya Zone Defense 2-3 menghadapi lawan bertipe tersebut dan rekomendasikan perubahan taktik pertahanan yang paling efektif untuk babak kedua.',
        question:
          'Mengapa pola Zone 2-3 pada babak pertama justru menguntungkan lawan bertipe penembak tiga angka, dan penyesuaian taktik pertahanan apa yang harus diambil pelatih Tim Garuda di babak kedua?',
        solution:
          '1. Analisis Kelemahan Zone 2-3: Formasi 2-3 menumpuk 3 pemain di dekat garis akhir bawah ring dan hanya menyisakan 2 penjaga di garis atas. Hal ini menyisakan ruang tembak kosong di area sayap (*wing* sudut 45°) serta area *corner* apabila bola digerakkan cepat ke sisi luar.\n' +
          '2. Rekomendasi Perubahan Taktik Babak Kedua: Beralih dari Zone 2-3 ke **Zone Defense 3-2** (menempatkan tiga penjaga di perimeter atas-sayap untuk menekan penembak tiga angka secara langsung) ATAU beralih ke **Man-to-Man Defense** ketat (*deny pass*) karena lawan juga tidak memiliki ancaman dominan di bawah ring.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_pj3_1',
        type: 'pilihan_ganda',
        prompt:
          'Dalam situasi pertahanan *Zone Defense 2-3*, kelemahan utama yang paling sering dimanfaatkan oleh tim penyerang lawan untuk mencetak angka adalah...',
        options: [
          'Area tepat di bawah keranjang (*low post*) menjadi terlalu mudah diterobos satu lawan satu',
          'Ruang tembak jarak jauh di perimeter atas/sayap dan sudut lapangan (*corner*) rentan terbuka bila rotasi penjaga lambat',
          'Seluruh pemain bertahan kehabisan stamina jauh lebih cepat dibanding *Man-to-Man* penuh lapangan',
          'Penjaga tidak diperbolehkan mengambil *rebound* setelah bola memantul dari papan',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Karena tiga pemain ditempatkan di lini belakang dekat ring, lini perimeter atas hanya dijaga dua orang sehingga celah tembakan luar/sayap mudah dieksploitasi dengan operan silang cepat.',
      },
      {
        id: 'pq_pj3_2',
        type: 'refleksi',
        prompt:
          'Mengapa pemain yang menerima bola tanpa mendribel terlebih dahulu tetap disarankan segera melakukan *triple threat stance* sebelum memutuskan mengoper, menembak, atau mendribel?',
        answerKey:
          'Pembahasan: Posisi *triple threat* (lutut sedikit ditekuk, bola didekap kuat di samping pinggul/dada siap bergerak) membuat pemain langsung mengancam bek dengan tiga opsi sekaligus—menembak, mengoper, atau menerobos (*drive*)—sehingga lawan tidak mudah menebak gerakan dan bola aman dari sergapan.',
      },
      {
        id: 'pq_pj3_3',
        type: 'refleksi',
        prompt:
          'Bagaimana latihan kekuatan tungkai (*Squat/Lunges*) dan kelincahan (*Shuttle Run*) pada Pertemuan 2 berdampak langsung pada performa *Man-to-Man Defense* dan *Lay-up* di Bola Basket?',
        answerKey:
          'Pembahasan: Kuda-kuda pertahanan (*defensive stance*) menuntut kekuatan otot paha agar tetap rendah dan geseran langkah samping (*defensive slide*) lincah mengikuti perubahan arah lawan, sementara daya ledak otot betis-paha menentukan ketinggian lompatan *lay-up* dan *rebound*.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga PJOK kita membawa hasil latihan kekuatan dan kelincahan dari pertemuan kedua ke lapangan bola basket: memilih teknik passing situasional, menjaga kaki poros saat pivot, serta membaca celah taktik antara Man-to-Man dan Zone Defense 2-3.',
  }),

  defineRichChapter({
    id: 'ch_pj4',
    meetingNumber: 4,
    title: 'Gizi Seimbang Remaja Aktif & Penanganan Cedera Olahraga Metode RICE',
    subTopic: 'Proporsi Makronutrien Pelajar, Hidrasi Elektrolit & Protokol Pertolongan Cedera Sendi',
    type: 'kuis',
    duration: '18 Menit',
    completed: false,
    learningObjectives: [
      'Menyusun komposisi gizi seimbang bagi remaja SMA aktif sesuai pedoman **Isi Piringku** serta waktu makan optimal sebelum dan sesudah berolahraga.',
      'Menghitung kebutuhan hidrasi cairan harian dan membedakan kapan air putih cukup vs kapan minuman elektrolit dibutuhkan saat latihan panjang.',
      'Mempraktikkan langkah pertolongan pertama cedera jaringan lunak (keseleo/*sprain* atau regangan otot/*strain*) secara tepat menggunakan protokol **RICE** (*Rest, Ice, Compression, Elevation*) serta mengetahui pantangan **HARM** pada 48 jam pertama.',
    ],
    introBridge:
      'Menutup rangkaian PJOK Kelas XI—setelah mempelajari kontrol denyut nadi (Pertemuan 1), desain sirkuit kebugaran (Pertemuan 2), serta intensitas permainan basket beregu (Pertemuan 3)—semua latihan fisik tersebut berisiko gagal apabila tidak ditopang bahan bakar nutrisi pemulihan dan kesiapan menghadapi cedera lapangan. Pada Pertemuan ke-4 ini kita membedah strategi gizi seimbang remaja aktif serta protokol medis awal metode RICE.',
    detailedSections: [
      {
        heading: '1. Pedoman Gizi Seimbang Remaja Aktif ("Isi Piringku") & Hidrasi Latihan',
        body:
          'Remaja usia 16–18 tahun yang aktif belajar dan berolahraga membutuhkan energi rata-rata ~2.100–2.650 kkal/hari dengan distribusi makronutrien terarah sesuai pedoman **Isi Piringku** Kemenkes RI: ½ piring diisi Sayuran & Buah (sumber serat, kalium, antioksidan pencegah kram) serta ½ piring lainnya diisi seimbang oleh Makanan Pokok Karbohidrat Kompleks (nasi merah/putih, kentang, oat sebagai pemasok glikogen otot) dan Lauk Pauk Kaya Protein (ikan, telur, ayam tanpa kulit, tempe, tahu untuk perbaikan mikro-robekan serat otot pasca-latihan).\n' +
          'Pengaturan waktu makan penting diperhatikan: makan besar dilakukan 2–3 jam sebelum olahraga agar aliran darah pencernaan tidak berebut dengan otot; sedangkan dalam 30–60 menit setelah latihan (*recovery window*), konsumsi kombinasi karbohidrat dan protein mempercepat pengisian ulang glikogen otot. Untuk hidrasi, minum air putih cukup untuk olahraga di bawah 60 menit; minuman isotonik/elektrolit hanya relevan pada latihan berat berkeringat deras lebih dari 60–90 menit.',
        formulaOrNote: 'Proporsi Isi Piringku: 1/3 Makanan Pokok (Karbohidrat) + 1/6 Lauk Berprotein + 1/3 Sayuran + 1/6 Buah-buahan | Minimal 8 Gelas (~2 Liter) Air Putih/Hari + Tambahan Pengganti Keringat',
      },
      {
        heading: '2. Penanganan Cedera Akut Metode RICE (48 Jam Pertama)',
        body:
          'Cedera yang paling sering terjadi saat mendarat dari *rebound* basket atau berlari di *shuttle run* adalah keseleo sendi (*sprain* — robekan/regangan ligamen) dan ketegangan otot (*strain*). Dalam **48 jam pertama fase akut**, terapkan protokol **RICE** sesegera mungkin:\n' +
          '• **R — Rest (Istirahatkan)**: Segera hentikan aktivitas permainan dan jangan menumpu berat badan pada sendi yang cedera agar robekan jaringan tidak melebar.\n' +
          '• **I — Ice (Kompres Dingin)**: Tempelkan es batu yang **dibungkus handuk tipis/kain** (JANGAN tempelkan es langsung ke kulit telanjang agar tidak terjadi *frostbite*/luka bakar dingin!) selama **15–20 menit** setiap 2–3 jam. Suhu dingin menyempitkan pembuluh darah (*vasokonstriksi*), menekan perdarahan internal, membatasi pembengkakan, dan meredakan nyeri.\n' +
          '• **C — Compression (Balut Tekan Elastis)**: Lilitkan perban elastis secara merata dari sisi jauh menuju sisi dekat jantung guna membatasi penumpukan cairan bengkak—pastikan cukup kencang menyangga namun **tidak terlalu ketat** (jika jari kaki pucat, dingin, atau kesemutan, segera longgarkan!).\n' +
          '• **E — Elevation (Tinggikan)**: Posisikan tungkai/lengan yang cedera lebih tinggi dari posisi jantung (misalnya diganjal bantal saat berbaring) memanfaatkan gravitasi untuk mengurangi pembengkakan.',
        bulletPoints: [
          'Kapan Harus Segera ke IGD/Dokter?: Jika terdengar bunyi retak ("krek"), bentuk tulang tampak bengkok (*deformitas*), nyeri hebat tak tertahankan, atau kaki sama sekali tidak mampu menapak 4 langkah.',
        ],
      },
      {
        heading: '3. Pantangan Keras Fase Akut: Hindari "HARM" (48 Jam Pertama)',
        body:
          'Mitos populer di masyarakat sering kali justru memperparah cedera akut! Selama 48 jam awal bengkak, hindari prinsip **HARM**: *Heat* (kompres air panas/balsem panas—justru melebarkan pembuluh darah sehingga bengkak makin besar), *Alcohol* (memicu pelebaran pembuluh darah), *Running* (memaksa kembali bermain sebelum ligamen pulih), dan *Massage* (memijat/mengurut keras area keseleo yang sedang mengalami perdarahan kapiler di bawah kulit justru memperparah robekan serabut jaringan!).',
      },
    ],
    formulaSummary:
      'Pertolongan Cedera Akut (0–48 Jam) = RICE (Rest · Ice terbungkus 15–20 mnt · Compression tidak mencekik · Elevation > jantung) | DILARANG = HARM (Heat/Balsem · Alcohol · Running · Massage/Pijat Keras)',
    importantNote:
      'Kesalahan paling sering di lapangan olahraga sekolah adalah langsung mengoleskan balsem panas atau memijat keras pergelangan kaki siswa yang baru saja terkilir bengkak! Pada 48 jam pertama fase akut, panas dan pijatan keras memperluas perdarahan mikro (*hematoma*) sehingga masa pemulihan menjadi jauh lebih lama.',
    keyPoints: [
      'Gizi seimbang remaja aktif memadukan karbohidrat kompleks sebelum latihan, protein pemulihan pasca-latihan, serta sayur-buah sesuai Isi Piringku.',
      'Protokol RICE dalam 48 jam pertama menekan bengkak, nyeri, dan perdarahan jaringan lunak pasca-keseleo secara efektif.',
      'Es kompres wajib dibungkus kain dan dibatasi 15–20 menit per sesi, sementara balsem panas dan pijatan keras wajib dihindari di fase akut (*No HARM*).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengoreksi Kesalahan Tindakan Pertolongan Pertama Cedera Pergelangan Kaki',
        known: 'Saat bermain basket, pergelangan kaki Andi terpelintir (*ankle sprain*), terasa nyeri dan mulai membengkak. Teman-temannya menyarankan tiga hal: (1) langsung mengoleskan salep panas agar otot lemas; (2) mengurut kuat bagian mata kaki yang bengkak supaya "uratnya balik"; (3) menyuruh Andi lari-lari kecil agar kakinya tidak kaku.',
        asked: 'Jelaskan mengapa ketiga saran teman Andi tersebut keliru secara medis olahraga dan susun urutan pertolongan yang tepat memakai metode RICE.',
        question:
          'Evaluasi ketiga saran teman Andi di atas berdasarkan prinsip No-HARM dan tuliskan langkah pertolongan pertama RICE yang benar!',
        solution:
          '1. Evaluasi Saran Keliru (Melanggar Prinsip HARM): Mengoleskan salep panas (*Heat*) melebarkan pembuluh darah sehingga bengkak membesar; mengurut bagian bengkak (*Massage*) merobek kapiler darah dan ligamen yang masih rapuh; memaksa lari kecil (*Running*) memperparah cedera sendi.\n' +
          '2. Protokol Pertolongan Benar (RICE):\n' +
          '   - **Rest**: Hentikan permainan dan dudukkan/baringkan Andi agar kaki tidak menumpu beban.\n' +
          '   - **Ice**: Kompres es dibungkus handuk/plastik kain selama 15–20 menit pada area mata kaki.\n' +
          '   - **Compression**: Pasang perban elastis cukup rapat tanpa membuat jari kaki kebiruan atau kesemutan.\n' +
          '   - **Elevation**: Ganjal tungkai Andi dengan tas/bantal agar posisi pergelangan kaki lebih tinggi daripada dada/jantung.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Menganalisis Strategi Nutrisi Seharian Siswa Atlet Menjelang Turnamen Sekolah',
        known: 'Siswa kelas XI dijadwalkan bertanding pada turnamen basket antarsekolah pukul 14.00 WIB (2 pertandingan berturut-turut). Ia bingung memilih antara makan nasi padang porsi besar lengkap santan kental pukul 13.30 WIB sebelum tanding, atau melewatkan makan siang sama sekali dan hanya minum minuman manis bersoda.',
        asked: 'Analisis risiko fisiologis kedua pilihan keliru tersebut dan rancang jadwal makan serta hidrasi ideal dari pagi hingga pasca-pertandingan.',
        question:
          'Mengapa makan makanan tinggi lemak pukul 13.30 WIB maupun hanya minum soda sebelum bertanding pukul 14.00 WIB sama-sama merusak performa, dan bagaimana jadwal gizi idealnya?',
        solution:
          '1. Analisis Kedua Pilihan Keliru:\n' +
          '   - Nasi berlemak/bersantan tinggi hanya 30 menit sebelum bertanding membuat lambung bekerja lambat mencerna lemak saat pertandingan berlangsung, sehingga aliran darah terbagi antara lambung dan otot, memicu kram perut dan rasa begah.\n' +
          '   - Minuman bersoda tanpa makanan padat memicu lonjakan gula darah sesaat (*sugar spike*) lalu anjlok drastis (*sugar crash*) di tengah laga, tanpa pasokan glikogen stabil maupun protein pelindung otot.\n' +
          '2. Jadwal Gizi Ideal:\n' +
          '   - Pukul 11.00–11.30 (2,5–3 jam sebelum laga): Makan siang seimbang sesuai Isi Piringku rendah lemak jenuh (nasi + dada ayam/ikan panggang + sayur + buah pisang).\n' +
          '   - Pukul 13.15 (45 menit sebelum laga): Camilan ringan mudah cerna seperti 1 buah pisang atau roti gandum selai tipis + 250 ml air putih.\n' +
          '   - Saat Jeda & Pasca-Laga: Minum air + larutan elektrolit secukupnya bila berkeringat deras di laga kedua, lalu dalam 45 menit seusai pertandingan konsumsi makanan berkarbohidrat & protein (misal susu/yogurt + nasi lauk telur/ikan) untuk memulihkan glikogen otot.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_pj4_1',
        type: 'pilihan_ganda',
        prompt:
          'Dalam penerapan kompres es (*Ice*) pada metode RICE untuk cedera keseleo akut, aturan keselamatan yang paling tepat ialah...',
        options: [
          'Menempelkan balok es langsung menyentuh kulit selama 60 menit penuh tanpa henti',
          'Membungkus es dengan handuk atau kain tipis lalu mengompres area cedera selama 15–20 menit setiap 2–3 jam',
          'Mengganti es dengan air hangat jika bengkak sudah mulai memerah',
          'Menekan es sangat keras sambil memutar-mutar sendi yang terkilir',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Membungkus es mencegah kerusakan jaringan kulit akibat dingin ekstrem (*frostbite*) dan durasi 15–20 menit efektif meredakan peradangan serta bengkak secara aman.',
      },
      {
        id: 'pq_pj4_2',
        type: 'refleksi',
        prompt:
          'Bagaimana cara memeriksa apakah balutan perban elastis (*Compression*) yang kita pasang pada pergelangan kaki teman terlalu ketat sehingga membahayakan sirkulasi darah?',
        answerKey:
          'Pembahasan: Periksa ujung jari-jari kaki di bawah balutan: jika warna jari tampak pucat/kebiruan, terasa dingin, mati rasa, kesemutan, atau bengkak menumpuk di ujung jari, itu tanda aliran darah terhambat dan perban wajib segera dilonggarkan.',
      },
      {
        id: 'pq_pj4_3',
        type: 'refleksi',
        prompt:
          'Mengapa pelajar yang rutin berolahraga tetap membutuhkan porsi protein yang memadai setiap hari, bukan hanya karbohidrat untuk tenaga?',
        answerKey:
          'Pembahasan: Karbohidrat memang pemasok energi utama selama latihan, tetapi aktivitas fisik menimbulkan robekan mikro (*micro-tears*) pada serabut otot. Asam amino dari protein dibutuhkan untuk memperbaiki, menyusun ulang, dan menguatkan serabut otot tersebut selama fase istirahat dan tidur.',
      },
    ],
    teacherVoiceScript:
      'Menutup modul PJOK pada pertemuan keempat ini, mari melengkapi latihan fisik kita dengan pengaturan gizi seimbang Isi Piringku bagi remaja aktif serta menguasai pertolongan pertama cedera olahraga lewat protokol RICE tanpa melakukan pantangan HARM.',
  }),
];

export const SENI_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_sn1',
    meetingNumber: 1,
    title: 'Prinsip Desain Seni Rupa 2D: Keseimbangan, Irama, Proporsi & Harmoni Warna',
    subTopic: 'Unsur Visual (Titik, Garis, Bidang, Warna) & Hukum Komposisi Simetris-Asimetris',
    type: 'video',
    duration: '18 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menguraikan peran delapan unsur fisik seni rupa dua dimensi (titik, garis, bidang, bentuk, ruang, warna, tekstur, gelap-terang) dalam membangun bahasa visual.',
      'Menerapkan prinsip tata letak desain meliputi Kesatuan (*Unity*), Keseimbangan (*Balance* simetris, asimetris, radial), Irama (*Rhythm*), Proporsi, serta Pusat Perhatian (*Emphasis*).',
      'Merancang kombinasi skema lingkaran warna (monokromatik, analog, komplementer, triadik) untuk menciptakan kontras dan suasana psikologis tertentu.',
    ],
    introBridge:
      'Pada Pertemuan ke-1 Seni Budaya Kelas XI ini, kita membangun fondasi literasi visual melalui unsur dan prinsip desain seni rupa dua dimensi (2D). Menguasai tata letak komposisi dan teori harmoni warna di sini merupakan prasyarat wajib sebelum berkarya rupa terapan berbahan daur ulang pada Pertemuan ke-2, memperluas apresiasi menuju struktur nada musik Nusantara di Pertemuan ke-3, hingga mengkurasi pameran seni terpadu pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Mengorganisasikan Unsur Rupa Melalui Prinsip Komposisi Desain',
        body:
          'Sebuah poster edukasi, lukisan kanvas, maupun ilustrasi digital dapat terasa "berantakan" atau "enak dipandang" bergantung pada cara perupa menata unsur dasarnya (titik, garis, bidang, warna, tekstur, nilai gelap-terang) memakai lima prinsip utama:\n' +
          '1. **Kesatuan & Harmoni (*Unity*)**: Kedekatan letak dan keselarasan gaya sehingga semua elemen terasa milik satu karya utuh, bukan tempelan acak.\n' +
          '2. **Keseimbangan (*Balance*)**: Distribusi bobot visual bidang kiri-kanan maupun atas-bawah. *Keseimbangan Simetris* bersifat formal, tenang, dan identik seperti cermin (cocok untuk sertifikat atau logo lembaga); sedangkan *Keseimbangan Asimetris* terasa dinamis dan modern karena mengimbangi satu objek besar gelap di sisi kiri dengan beberapa objek kecil cerah atau ruang kosong (*negative space*) di sisi kanan.\n' +
          '3. **Pusat Perhatian (*Emphasis / Focal Point*)**: Satu titik utama yang pertama kali menangkap mata pemirsa melalui perbedaan ukuran ekstrem, warna paling cerah/kontras, atau isolasi ruang kosong.\n' +
          '4. **Irama (*Rhythm*) & Proporsi**: Pengulangan teratur atau progresif pola garis/bentuk yang menuntun gerak mata pemirsa menyusuri seluruh kanvas, serta perbandingan ukuran antarbagian objek secara wajar (*proporsi*).',
        formulaOrNote: 'Rumus Tata Letak Efektif: 1 Focal Point Jelas + Keseimbangan Asimetris + Ruang Kosong (Negative Space ≥ 25%) + Irama Pengarah Mata',
      },
      {
        heading: '2. Lingkaran Warna Brewster & Psikologi Harmoni Warna',
        body:
          'Berdasarkan teori warna dasar (Merah, Kuning, Biru sebagai warna primer; Jingga, Hijau, Ungu sebagai warna sekunder), perupa mengatur hubungan warna memakai empat skema utama:\n' +
          '• **Monokromatik**: Satu warna inti divariasikan tingkat terang (*tint* + putih) dan gelapnya (*shade* + hitam)—hasilnya elegan dan sangat aman untuk pemula.\n' +
          '• **Analog**: Tiga warna bersebelahan di lingkaran warna (misal kuning–kuning hijau–hijau)—menghadirkan kesan tenang, alami, dan mengalir lembut.\n' +
          '• **Komplementer (Kontras)**: Dua warna yang berseberangan tepat 180° (misal Merah vs Hijau, Biru vs Jingga, Kuning vs Ungu)—menciptakan ketajaman kontras visual tinggi dan sangat ampuh untuk menonjolkan *Center of Interest*.\n' +
          '• **Temperatur Warna**: Warna Panas (merah–jingga–kuning) memancarkan energi, gairah, dan kedekatan; Warna Dingin (biru–hijau–ungu) menghadirkan ketenangan, jarak, dan kesan ilmiah.',
        bulletPoints: [
          'Aturan 60–30–10 pada Desain Poster: 60% warna dominan/latar tenang, 30% warna sekunder pendukung, dan 10% warna aksen komplementer khusus pada judul utama atau tombol ajakan.',
        ],
      },
      {
        heading: '3. Fungsi Nilai Gelap-Terang (Value) & Ruang Negatif',
        body:
          'Bahkan sebelum memikirkan warna, kontras Gelap-Terang (*Value Contrast*) sudah menentukan keterbacaan karya! Teks berwarna kuning pucat di atas latar putih akan gagal terbaca meskipun warnanya serasi, karena tingkat terangnya hampir sama. Sementara itu, Ruang Negatif (ruang kosong tanpa ornamen) bukanlah kanvas yang "lupa diisi", melainkan ruang bernapas mata agar objek utama bersinar.',
      },
    ],
    formulaSummary:
      'Unsur Rupa (Titik, Garis, Bidang, Warna, Tekstur, Value) + Prinsip Desain (Unity, Balance Simetris/Asimetris, Emphasis, Rhythm, Proporsi) | Skema Warna 60–30–10: Dominan + Pendukung + Aksen Komplementer',
    importantNote:
      'Hindari menjejali setiap milimeter kertas poster atau kanvas dengan teks dan stiker dekoratif penuh tanpa jeda! Penambahan ruang kosong (*white/negative space*) yang terencana justru mempertegas *Focal Point* dan membuat desain terlihat profesional.',
    keyPoints: [
      'Keseimbangan Asimetris menciptakan dinamika modern dengan mengimbangi bobot objek besar melalui kelompok elemen kecil atau kontras warna.',
      'Emphasis (Center of Interest) wajib ditetapkan sejak awal sketsa agar pesan visual tidak bersaing memperebutkan perhatian pemirsa.',
      'Skema warna Komplementer (berseberangan 180°) cocok untuk aksen penarik perhatian 10%, sedangkan Analog/Monokromatik menjaga harmoni latar 60%.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menentukan Skema Warna & Keseimbangan Poster Kampanye Eco-School',
        known: 'Seorang siswa mendapat tugas merancang poster kampanye "Hemat Air & Penghijauan Sekolah" berukuran A3. Ia ingin menonjolkan suasana teduh alami sekaligus memastikan ikon keran air dan slogan utama langsung terlihat dari jarak 3 meter.',
        asked: 'Rekomendasikan kombinasi skema warna (dominan–aksen) yang tepat memakai prinsip lingkaran warna serta pilihan jenis keseimbangan terbaik.',
        question:
          'Rancanglah strategi pemilihan warna (aturan 60–30–10) dan prinsip keseimbangan desain untuk poster kampanye di atas!',
        solution:
          '1. Skema Warna (Harmoni Analog + Aksen Komplementer):\n' +
          '   - 60% Warna Dominan Dingin: Hijau daun lembut atau putih gading untuk memberi rasa teduh dan ruang bernapas mata.\n' +
          '   - 30% Warna Pendukung Analog: Biru langit dan hijau tua pada ilustrasi tetesan air serta dedaunan.\n' +
          '   - 10% Warna Aksen Komplementer: Jingga atau merah koral (lawan komplementer biru-hijau) pada angka data penghematan dan ikon fokus utama agar langsung mencolok (*Emphasis*).\n' +
          '2. Keseimbangan: Gunakan **Keseimbangan Asimetris** (misalnya ilustrasi besar di dua pertiga sisi kiri/bawah diimbangi blok judul tegas dan ruang kosong lega di kanan atas) agar terasa modern dan dinamis.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Mendiagnosis Kerusakan Keterbacaan & Hierarki Visual pada Desain Kartu Acara',
        known: 'Draf poster pentas seni memuat latar belakang foto kerumunan penuh warna terang di seluruh bidang, seluruh informasi (judul acara, daftar 10 sponsor, tanggal, lokasi, harga tiket) ditulis dalam ukuran huruf sama besar (18 pt) warna putih tanpa kotak latar, dan posisi logo diletakkan menempel tepat di pojok tepi kertas.',
        asked: 'Identifikasi tiga kesalahan prinsip desain pada draf tersebut dan berikan perbaikan konkret berbasis prinsip *Emphasis*, *Value Contrast*, dan *Unity*.',
        question:
          'Temukan tiga kegagalan prinsip desain pada draf poster pentas seni tersebut dan rumuskan solusi perbaikannya secara teknis!',
        solution:
          '1. Hilangnya Hierarki & *Emphasis*: Karena judul acara dan daftar sponsor berukuran huruf sama (18 pt), mata pemirsa bingung menentukan informasi paling penting terlebih dahulu. **Perbaikan**: Perbesar judul acara utama menjadi ~48–60 pt (fokus primer), tanggal-lokasi ~22 pt (sekunder), dan kelompokkan logo sponsor berukuran kecil rapi di pita bawah.\n' +
          '2. Kegagalan *Value Contrast* (Keterbacaan Nol): Teks putih di atas foto kerumunan berwarna terang hilang menyatu dengan latar. **Perbaikan**: Beri lapisan gradasi gelap semi-transparan (*overlay* hitam 50%–65%) di atas foto atau kurangi kontras latar di area teks agar huruf putih berdiri kontras.\n' +
          '3. Cacat Margin & *Unity*: Elemen yang menempel tepat di tepi kertas terasa sempit dan terancam terpotong cetak. **Perbaikan**: Tetapkan margin aman seragam minimal 1,5–2 cm di seluruh sisi.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sn1_1',
        type: 'pilihan_ganda',
        prompt:
          'Pasangan warna yang terletak saling berhadapan langsung sejauh 180° pada lingkaran warna (seperti Biru dengan Jingga atau Hijau dengan Merah) dan menghasilkan kontras visual tertinggi disebut skema warna...',
        options: ['Monokromatik', 'Analog', 'Komplementer', 'Akromatik'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Komplementer). Warna yang saling berseberangan pada lingkaran warna memberikan kontras paling kuat ketika disandingkan sebagai aksen penarik fokus.',
      },
      {
        id: 'pq_sn1_2',
        type: 'refleksi',
        prompt:
          'Jelaskan perbedaan antara *Keseimbangan Simetris* dan *Keseimbangan Asimetris* serta sebutkan jenis proyek yang cocok untuk masing-masing gaya tersebut!',
        answerKey:
          'Pembahasan: Keseimbangan Simetris menaruh unsur identik sejajar kiri-kanan sumbu tengah sehingga berkesan resmi, stabil, dan tradisional (cocok untuk logo resmi, piagam, atau arsitektur monumen). Keseimbangan Asimetris menata ukuran dan warna berbeda secara seimbang tanpa cerminan persis sehingga berkesan dinamis dan kreatif (cocok untuk poster konser, majalah, dan karya seni modern).',
      },
      {
        id: 'pq_sn1_3',
        type: 'refleksi',
        prompt:
          'Mengapa seorang desainer grafis tidak boleh langsung mewarnai sketsa sebelum menguji kontras gelap-terangnya (*grayscale value check*) terlebih dahulu?',
        answerKey:
          'Pembahasan: Karena kekuatan pemisahan antara objek utama (*foreground*) dengan latar belakang (*background*) serta keterbacaan teks paling ditentukan oleh perbedaan nilai gelap-terang. Jika dalam mode hitam-putih objek utama masih samar menyatu dengan latar, penambahan warna cerah pun tetap tidak akan menyelamatkan keterbacaannya.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Seni Budaya kelas sebelas! Hari ini kita mendalami tata bahasa visual karya seni rupa dua dimensi: mengatur unsur rupa lewat keseimbangan, irama, dan penekanan fokus serta memadukan harmoni lingkaran warna.',
  }),

  defineRichChapter({
    id: 'ch_sn2',
    meetingNumber: 2,
    title: 'Eksplorasi Karya Seni Rupa Terapan & Teknik Mixed Media Berbasis Daur Ulang',
    subTopic: 'Seni Murni vs Seni Terapan, Perakitan Kolase-Assemblage Limbah Anorganik & Etika Upcycling',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Membedakan tujuan penciptaan antara Seni Rupa Murni (*Fine Art*) dan Seni Rupa Terapan (*Applied Art*) berdasarkan keseimbangan nilai estetika dan fungsi pakai (*ergonomi*).',
      'Mengenal teknik *Mixed Media* dan *Assemblage* dengan memadukan dua atau lebih material limbah bersih (karton tebal, kain perca, botol PET, kaleng aluminium, koran bekas).',
      'Merancang alur proses berkarya seni *upcycling* ramah lingkungan mulai dari pembersihan bahan, sketsa desain, teknik penyambungan aman, hingga *finishing* pelindung karya.',
    ],
    introBridge:
      'Melanjutkan penguasaan prinsip keseimbangan, tekstur, dan harmoni warna dua dimensi dari Pertemuan 1, pada Pertemuan ke-2 ini kita melangkah dari teori desain menuju penciptaan fisik nyata: karya Seni Rupa Terapan dan teknik *Mixed Media* berbasis bahan daur ulang (*upcycling*). Pemahaman estetika material lokal dan keberlanjutan di sini kelak berpadu dengan apresiasi musik tradisi di Pertemuan ke-3 dan ditampilkan dalam Pameran Kolaboratif Sekolah pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Seni Rupa Murni vs Seni Terapan & Prinsip Upcycling',
        body:
          'Berdasarkan tujuannya, seni rupa terbagi menjadi: (1) **Seni Rupa Murni (*Fine Art*)**, yakni karya yang diciptakan terutama untuk dinikmati keindahan estetis dan ekspresi gagasan batinnya (seperti lukisan dinding, patung monumen, relief); serta (2) **Seni Rupa Terapan (*Applied Art*)**, yakni karya yang menggabungkan keindahan bentuk dengan **fungsi pakai praktis** bagi kehidupan manusia (seperti kap lampu hias, wadah alat tulis meja, tas belanja tenun perca, atau papan organizer dinding).\n' +
          'Dalam semangat ekonomi sirkular modern, berkarya dengan limbah tidak cukup sekadar *recycling* (menurunkan nilai guna), melainkan **Upcycling**: mengolah bahan buangan bernilai rendah (kardus bekas, pecahan keramik, kain perca konveksi, plastik kemasan bersih) menjadi produk desain fungsional yang nilai estetika, ketahanan struktur, dan daya gunanya jauh lebih tinggi.',
        formulaOrNote: '3 Syarat Karya Terapan Unggul: (1) Kegunaan/Utility Jelas + (2) Kenyamanan & Keamanan Pakai (Ergonomi) + (3) Keindahan Komposisi Estetis',
      },
      {
        heading: '2. Teknik Mixed Media, Kolase, Mozaik & Assemblage Tiga Dimensi',
        body:
          'Teknik **Mixed Media** berarti menggabungkan lebih dari satu medium atau teknik dalam satu karya tunggal (misalnya perpaduan cat akrilik, tempelan kain perca, benang goni, serta keping kayu bekas). Tiga metode perakitan paling populer meliputi:\n' +
          '• **Kolase (Collage)**: Menempelkan beragam potongan bahan berbeda (kertas majalah, daun kering diawetkan, kain perca, plastik berwarna) pada permukaan datar untuk membangun gambar maupun tekstur.\n' +
          '• **Mozaik**: Menyusun kepingan material berukuran kecil seragam (pecahan cangkang telur, tutup botol warna-warni, kepingan CD bekas) membentuk pola gambar terstruktur.\n' +
          '• **Assemblage**: Merakit benda-benda tiga dimensi temuan (*found objects* seperti tutup kaleng, gulungan karton, kawat tembaga, ranting kering) menjadi karya relief timbul atau fungsional kokoh.',
        bulletPoints: [
          'Pemilihan Perekat yang Tepat: Gunakan lem PVA/putih untuk kertas-karton, lem tembak (*hot glue*) atau lem epoksi dua komponen untuk plastik-kaleng-kayu, dan jahitan benang nilon/kawat pengikat untuk sambungan kain atau beban berat.',
          'Selalu cuci bersih, keringkan, dan amplas tepian tajam kaleng atau kaca sebelum proses perakitan demi keselamatan kerja.',
        ],
      },
      {
        heading: '3. Tahapan Eksplorasi Karya Hingga Finishing Tahan Lama',
        body:
          'Agar karya *upcycling* tidak terlihat seperti "tumpukan sampah yang dilem", perhatikan kerapian konstruksi dan tahap *finishing*: buat sketsa terukur terlebih dahulu, tutup sambungan lem yang menonjol dengan lilitan tali rami atau lapisan cat dasar (*gesso*/cat akrilik netral), lalu lapisi permukaan akhir dengan pernis (*clear coat matte/glossy*) agar warna awet, tahan lembap, dan mudah dibersihkan.',
      },
    ],
    formulaSummary:
      'Seni Terapan = Fungsi + Ergonomi + Estetika | Teknik Bahan Daur Ulang = Kolase (Beragam Tempelan), Mozaik (Kepingan Pola), Assemblage (Perakitan Objek 3D) + Finishing Pernis/Pelapis',
    importantNote:
      'Dalam karya *Seni Rupa Terapan*, keindahan visual TIDAK BOLEH mengorbankan keamanan pengguna (*ergonomi*)! Misalnya, membuat wadah pensil dari kaleng bekas tanpa melipat atau melapisi bibir kaleng yang tajam merupakan kegagalan fungsional serius walaupun cat luarnya indah.',
    keyPoints: [
      'Seni Rupa Terapan memadukan keindahan prinsip desain dengan kenyamanan serta kegunaan praktis dalam keseharian.',
      'Teknik Mixed Media memanfaatkan perbedaan tekstur alami kain, karton, plastik, dan logam untuk menciptakan kekayaan visual yang sulit dicapai kuas cat biasa.',
      'Kualitas karya *upcycling* ditentukan oleh kebersihan bahan awal, ketepatan jenis perekat tiap material, serta kerapian tahap *finishing*.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Merancang Produk Terapan Organiser Meja Belajar Teknik Mixed Media',
        known: 'Bahan tersedia di rumah: 3 kaleng biskuit/susu bekas berbagai tinggi, gulungan karton tisu tebal, sisa kain perca katun batik, tali rami goni, dan papan tripleks bekas ukuran 25 × 15 cm.',
        asked: 'Susun rencana kerja pembuatan karya seni rupa terapan "Organizer Meja Belajar" mulai dari aspek keselamatan bahan, pengikatan struktur, hingga harmonisasi desain dari Pertemuan 1.',
        question:
          'Bagaimana langkah desain dan teknis perakitan bahan-bahan bekas di atas agar menghasilkan karya seni rupa terapan yang kokoh, aman, dan indah?',
        solution:
          '1. Persiapan & Keselamatan (*Ergonomi*): Cuci bersih kaleng hingga bebas bau makanan dan keringkan total. Rekatkan selotip kain tebal atau lilitan tali rami pada bibir atas kaleng agar bagian tajam tertutup aman.\n' +
          '2. Struktur & Keseimbangan (*Desain*): Susun tiga kaleng dengan tinggi bertingkat (*irama progresif*: tinggi–sedang–rendah) di atas alas tripleks yang telah diamplas, lalu rekatkan kuat menggunakan lem epoksi atau sekrup alas pendek agar tidak terguling saat diisi gunting/penggaris.\n' +
          '3. Aplikasi *Mixed Media* & *Finishing*: Balut satu kaleng dengan kain perca motif batik sebagai *Center of Interest*, balut dua lainnya dengan tali goni serta cat akrilik warna senada (*analog* bumi hangat), lalu lapisi alas kayu dengan pernis *matte*.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Evaluasi Kritik Desain Karya Upcycling: Menguji Ketahanan Material & Kelayakan Pameran',
        known: 'Sebuah kelompok membuat tas jinjing belanja dari anyaman plastik kemasan kopi saset, tetapi hanya menyambung tiap potongan anyaman dengan selotip bening biasa serta tidak melapisi bagian dalam tas dengan kain pelapis (*furing*). Saat dicoba diisi buku paket 2 kg, sambungan tas mulai merenggang.',
        asked: 'Identifikasi kelemahan pemilihan teknik sambung material pada karya terapan tersebut dan berikan solusi rekayasa desain agar layak fungsi dan bernilai jual.',
        question:
          'Analisislah penyebab kegagalan fungsi pakai pada tas daur ulang plastik di atas dan rekomendasikan perbaikan teknik konstruksinya!',
        solution:
          '1. Diagnosis Masalah Teknis: Lem atau selotip bening konvensional tidak tahan terhadap gaya tarik (*tensile stress*) maupun perubahan suhu lembap saat menahan beban 2 kg; selain itu plastik bekas lipatan tajam rentan robek di bagian jahitan bila tanpa penguat.\n' +
          '2. Solusi Teknik Rekayasa Konstruksi:\n' +
          '   - Ganti selotip dengan teknik **jahitan mesin/tangan memakai benang nilon kuat** (atau teknik lipat saling mengunci ganda pada anyaman).\n' +
          '   - Tambahkan **kain pelapis dalam (*furing*)** dari bahan perca kanvas atau katun tebal yang menopang langsung beban buku di bagian dasar dan menyambung hingga ke tali pegangan (*handle*), sehingga struktur anyaman plastik di luar terlindungi dan tas aman menampung beban.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sn2_1',
        type: 'pilihan_ganda',
        prompt:
          'Karya seni rupa yang disusun dengan cara menempelkan kepingan-kepingan kecil material seragam—seperti pecahan cangkang telur, kepingan keramik rusak, atau tutup botol berwarna—membentuk gambar berpola pada bidang alas disebut teknik...',
        options: ['Lukis Aquarel', 'Mozaik', 'Cetak Sablon', 'Anyam Tunggal'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Mozaik). Mozaik menyusun kepingan-kepingan kecil material terpisah menjadi satu kesatuan gambar/pola dekoratif.',
      },
      {
        id: 'pq_sn2_2',
        type: 'refleksi',
        prompt:
          'Mengapa nilai ergonomi (kenyamanan dan keselamatan fisik) wajib dipertimbangkan sama pentingnya dengan keindahan warna saat merancang karya Seni Rupa Terapan?',
        answerKey:
          'Pembahasan: Karena karya terapan dirancang untuk disentuh, dipegang, dipakai, atau diduduki dalam aktivitas manusia sehari-hari. Lampu hias yang indah namun kabelnya tidak terisolasi aman atau kursi daur ulang yang ringkih gagal memenuhi tujuan utama karya terapan.',
      },
      {
        id: 'pq_sn2_3',
        type: 'refleksi',
        prompt:
          'Jelaskan perbedaan mendasar antara proses *Recycling* biasa dengan *Upcycling* dalam konteks kriya seni rupa daur ulang!',
        answerKey:
          'Pembahasan: *Recycling* biasanya melebur atau menghancurkan sampah menjadi bahan baku ulang (sering kali kualitas seratnya turun), sedangkan *Upcycling* memodifikasi langsung barang bekas melalui kreativitas desain dan keterampilan kriya sehingga produk barunya memiliki nilai seni dan daya guna yang lebih tinggi daripada benda asalnya.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan prinsip desain visual pada pertemuan pertama, hari ini di pertemuan kedua kita mengeksplorasi Seni Rupa Terapan dengan teknik Mixed Media berbasis daur ulang—memadukan kreativitas upcycling, ergonomi fungsi pakai, dan kerapian konstruksi karya.',
  }),

  defineRichChapter({
    id: 'ch_sn3',
    meetingNumber: 3,
    title: 'Apresiasi Musik Tradisional Nusantara: Tangga Nada Pentatonis Pelog dan Slendro',
    subTopic: 'Perbedaan Interval Slendro (5 Nada Merata) vs Pelog (7 Nada), Fungsi Sosial Musik Daerah & Instrumennya',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Membedakan sistem tangga nada Diatonis Barat (7 nada berjarak tetap) dengan tangga nada Pentatonis tradisional Nusantara khususnya Laras Slendro dan Laras Pelog.',
      'Menganalisis karakter suasana musikal (*rasa*) serta struktur nada Laras Slendro (1–2–3–5–6) dibandingkan Laras Pelog (1–2–3–4–5–6–7 dengan seleh 5 nada utama per pathet).',
      'Mengidentifikasi fungsi sosial-budaya musik tradisional Nusantara (sarana upacara adat, pengiring tari/wayang, media pendidikan, dan hiburan rakyat) beserta kelompok alat musiknya (*idiophone, membranophone, chordophone, aerophone*).',
    ],
    introBridge:
      'Jika pada Pertemuan 1 dan 2 kita mempelajari komposisi ruang dan irama *visual* dalam seni rupa 2D/terapan, pada Pertemuan ke-3 ini kita mengasah kepekaan terhadap irama dan harmoni *auditif* melalui khazanah Musik Tradisional Nusantara—khususnya tangga nada pentatonis Pelog dan Slendro. Kekayaan dua cabang seni ini nantinya akan berkolaborasi langsung dalam Pertunjukan & Pameran Terpadu Sekolah pada Pertemuan ke-4.',
    detailedSections: [
      {
        heading: '1. Tangga Nada Pentatonis Nusantara: Mengapa Terdengar Khas Berbeda dari Diatonis?',
        body:
          'Musik populer modern dan klasik Barat umumnya memakai **Tangga Nada Diatonis** yang terdiri dari 7 nada pokok per oktaf dengan jarak interval baku (*1 - 1 - 1/2 - 1 - 1 - 1 - 1/2*, misalnya C-D-E-F-G-A-B). Sebaliknya, banyak musik tradisional di Jawa, Sunda, Bali, maupun daerah Nusantara lainnya dibangun di atas **Tangga Nada Pentatonis** (berasal dari kata *penta* = lima nada pokok per oktaf).\n' +
          'Keunikan musik karawitan Indonesia terletak pada jarak antar-nadanya (*embat*) yang tidak dikunci mati secara matematis seragam seperti piano (*equal temperament*), melainkan diselaraskan untuk menciptakan getaran akustik khas dan suasana batin mendalam.',
        formulaOrNote: 'Diatonis (7 nada berjarak tetap 1 & 1/2) vs Pentatonis Nusantara: Laras Slendro (5 nada: 1 2 3 5 6 [ji ro lu ma nem]) & Laras Pelog (susunan 7 bilah nada: 1 2 3 4 5 6 7 [ji ro lu pat ma nem pi] — dimainkan dalam pola pilihan 5 nada per pathet)',
      },
      {
        heading: '2. Perbandingan Karakter Laras Slendro dan Laras Pelog',
        body:
          'Dalam tradisi karawitan Jawa, Sunda (Degung/Salendro), dan Bali (Gong Kebyar), terdapat dua laras utama:\n' +
          '• **Laras Slendro**: Terdiri dari 5 nada dalam satu oktaf (notasi kepatihan: **1 - 2 - 3 - 5 - 6** atau *ji, ro, lu, ma, nem*, tanpa nada 4 dan 7). Jarak interval antar-nadanya relatif hampir merata lebarnya. Oleh karena itu, Slendro memancarkan suasana **cerah, lincah, bersemangat, gagah, dan gembira**—sering dipakai mengiringi adegan perang wayang kulit, tari rakyat dinamis, serta lagu daerah riang (contoh: *Cublak-Cublak Suweng*, *Ilir-Ilir*).\n' +
          '• **Laras Pelog**: Memiliki susunan fisik hingga 7 bilah nada (**1 - 2 - 3 - 4 - 5 - 6 - 7** atau *ji, ro, lu, pat, ma, nem, pi*), namun dalam praktik tiap lagu (*gendhing*) tetap menonjolkan seleksi **5 nada inti** sesuai *pathet*-nya (misal Pathet Nem, Barang, atau Lima). Pelog memiliki perbedaan jarak interval sempit dan lebar yang sangat kontras (ada setengah langkah sangat rapat dan langkah jauh). Kontras interval inilah yang melahirkan suasana **syahdu, agung, khidmat, tenang, atau melankolis**—umum pada upacara adat keraton dan lagu reflektif (contoh: *Gundhul Pacul*, *Gambang Suling* versi Pelog).',
        bulletPoints: [
          'Klasifikasi Instrumen Tradisional Nusantara (Hornbostel-Sachs): *Idiofon* (sumber bunyi badan alat sendiri: Saron, Bonang, Angklung, Kolintang), *Membranofon* (kulit: Kendang, Tifa), *Kordofon* (senar: Sasando, Kecapi, Rebab), dan *Aerofon* (tiup: Suling Bambu, Saluang).',
        ],
      },
      {
        heading: '3. Fungsi Musik Tradisional dalam Kehidupan Masyarakat & Pelestarian Kreatif',
        body:
          'Musik tradisional bukan sekadar pengisi hiburan kosong; ia mengemban fungsi pengiring upacara ritual adat (misal Gamelan Sekaten atau Gondang Batak), pengiring gerak tari dan teater rakyat (Wayang, Randai), penanda komunikasi dan pengumpul warga (Kentongan, Bedug), serta media pendidikan nilai moral dalam tembang dolanan anak. Mengkolaborasikan alat pentatonis Nusantara bersama instrumen modern (misal Sasando/Angklung dipadukan bas elektrik dan gitar akustik) adalah wujud pelestarian kreatif generasi muda.',
      },
    ],
    formulaSummary:
      'Laras Slendro = 1-2-3-5-6 (Jarak interval relatif merata ➔ Suasana Cerah, Lincah, Gagah) | Laras Pelog = 1-2-3-4-5-6-7 (Interval kontras sempit-lebar, seleksi 5 nada/pathet ➔ Suasana Khidmat, Syahdu, Agung)',
    importantNote:
      'Perlu diluruskan miskonsepsi umum: walaupun bilah saron berlaras Pelog berjumlah 7 bilah (1 sampai 7), sistem Pelog TETAP digolongkan berakar pentatonis secara fungsional karena dalam satu lagu/pathet hanya 5 nada yang aktif menjadi kerangka melodi utama (misal Pathet Barang tidak memakai nada 1 melainkan 7)!',
    keyPoints: [
      'Laras Slendro berinterval relatif merata tanpa nada 4 dan 7 sehingga berkarakter dinamis dan ceria.',
      'Laras Pelog memadukan interval rapat dan renggang sehingga mampu memunculkan rasa khidmat, agung, maupun sendu.',
      'Instrumen Nusantara mencakup empat keluarga sumber bunyi (Idiofon, Membranofon, Kordofon, dan Aerofon) yang saling mengisi peran melodi, harmoni, dan pengatur tempo (*kendang*).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengidentifikasi Laras Lagu Daerah & Klasifikasi Sumber Bunyi Alat Musik Nusantara',
        known: 'Empat alat musik tradisional Indonesia: (1) Saron Demung Jawa, (2) Sasando Nusa Tenggara Timur, (3) Tifa Papua/Maluku, (4) Saluang Minangkabau.\nSebuah notasi kepatihan lagu daerah hanya memuat deret nada: `5 6 1 2 3 5 6 5` (tanpa angka 4 maupun 7) dengan tempo riang mengiringi permainan anak-anak.',
        asked: '(a) Tentukan klasifikasi sumber bunyi keempat alat musik tersebut; (b) Identifikasi apakah notasi lagu di atas berlaras Slendro atau Pelog beserta alasannya.',
        question:
          'Kelompokkan sumber bunyi keempat instrumen tradisional di atas dan identifikasi laras dari cuplikan notasi kepatihan tersebut!',
        solution:
          '1. Klasifikasi Instrumen:\n' +
          '   - Saron Demung = **Idiofon** (sumber bunyi berasal dari getaran bilah logam perunggu alat itu sendiri).\n' +
          '   - Sasando = **Kordofon** (sumber bunyi berasal dari getaran dawai/senar yang dipetik dengan wadah resonansi daun lontar).\n' +
          '   - Tifa = **Membranofon** (sumber bunyi dari selaput membran kulit hewan yang ditabuh).\n' +
          '   - Saluang = **Aerofon** (sumber bunyi dari getaran kolom udara yang ditiup).\n' +
          '2. Identifikasi Laras: Notasi `5 6 1 2 3 5 6 5` hanya memakai himpunan nada `{1, 2, 3, 5, 6}` tanpa kehadiran nada `4` maupun `7` dan bertempo riang—ciri khas **Laras Slendro**.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Merancang Aransemen Kolaborasi Lintas Tangga Nada (Angklung Diatonis + Saron Pelog/Slendro)',
        known: 'Sebuah kelompok seni siswa ingin memadukan permainan instrumen tradisional di panggung sekolah: mereka memiliki seperangkat Angklung modern yang sudah dilaras Diatonis (C mayor: C–D–E–F–G–A–B) dan ingin mengkolaborasikannya bersama Saron Gamelan berlaras Slendro asli dalam satu lagu bersamaan.',
        asked: 'Analisis kendala akustik (*tuning mismatch*) yang bakal terjadi jika keduanya langsung dimainkan serentak tanpa penyesuaian, dan ajukan dua solusi musikal yang realistis.',
        question:
          'Mengapa memainkan Angklung Diatonis dan Saron Slendro asli secara bersamaan menimbulkan bunyi sumbang (*out of tune*), dan bagaimana solusi aransemen kreatifnya?',
        solution:
          '1. Akar Masalah Akustik: Frekuensi (*pitch*) nada pada Saron Slendro tradisional disetem menggunakan jarak interval pentatonis non-diatonis yang tidak identik dengan frekuensi piano standar A = 440 Hz; nada `2` atau `3` Slendro sering kali terletak di "tengah-tengah" antara dua tuts piano, sehingga apabila dibunyikan bersamaan dengan Angklung Diatonis pasti beradu menghasilkan benturan frekuensi (*dissonance*/sumbang).\n' +
          '2. Dua Solusi Musikal Realistis:\n' +
          '   - **Solusi A (Pemisahan Bagian / Pergantian Seksi)**: Jangan membunyikan instrumen Slendro dan Diatonis secara harmonis bersamaan! Gunakan Saron Slendro asli sebagai intro/interlude pembuka bernuansa tradisional murni, lalu beri jeda transisi ritmis Kendang sebelum masuk ke bagian melodi utama oleh Angklung Diatonis.\n' +
          '   - **Solusi B (Pendekatan Skala Pentatonis Mayor di Angklung)**: Apabila seluruh lagu dimainkan serentak bersama gitar/keyboard, pilihlah Angklung Diatonis bernada pentatonis C–D–E–G–A saja (atau Gamelan khusus yang dilaras mendekati standar Diatonis Barat) sementara instrumen perkusi non-nada tetap (Kendang, Gong kecil/Kempul terpilih, Kenong) menjaga warna etnik Nusantara.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sn3_1',
        type: 'pilihan_ganda',
        prompt:
          'Perbedaan karakter paling menonjol antara Laras Slendro dan Laras Pelog dalam musik karawitan Nusantara ditinjau dari susunan interval nadanya adalah...',
        options: [
          'Slendro memiliki 7 bilah nada dengan kontras jarak sangat rapat dan lebar, sedangkan Pelog hanya memiliki 3 nada',
          'Slendro memiliki 5 nada berinterval relatif merata berkesan lincah/cerah, sedangkan Pelog bersusun 7 nada dengan jarak interval kontras berkesan khidmat/syahdu',
          'Slendro hanya boleh dimainkan alat tiup bambu, sedangkan Pelog hanya dimainkan alat petik berdawai',
          'Keduanya identik persis dengan tangga nada mayor dan minor Barat',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Slendro terdiri atas 5 nada berjarak relatif seimbang sehingga berwatak lincah/gagah, sedangkan Pelog tersusun atas sistem 7 nada dengan kontras interval sempit-lebar yang menghadirkan nuansa agung atau syahdu.',
      },
      {
        id: 'pq_sn3_2',
        type: 'refleksi',
        prompt:
          'Apa peran krusial instrumen **Kendang** dalam sebuah ansambel musik tradisional seperti Gamelan Jawa/Sunda maupun pertunjukan tari daerah?',
        answerKey:
          'Pembahasan: Kendang berperan sebagai pemimpin ritme (*pamurba irama*) sekaligus pemberi isyarat transisi: ia mengatur cepat-lambatnya tempo, memberi aba-aba kapan musik harus mengeras/melembut atau berhenti serempak (*suwuk*), serta menyelaraskan aksen musik dengan gerak penari atau dalang.',
      },
      {
        id: 'pq_sn3_3',
        type: 'refleksi',
        prompt:
          'Mengapa pengenalan musik tradisional di sekolah perlu menyertakan konteks fungsi budayanya, bukan sekadar menghafal nama alat musiknya?',
        answerKey:
          'Pembahasan: Karena musik tradisional adalah bagian hidup dari identitas masyarakat pendukungnya—memahami kapan sebuah gendhing atau lagu daerah dimainkan (upacara adat, penyambutan tamu, permainan rakyat) menumbuhkan empati budaya sekaligus mencegah salah penempatan lagu sakral dalam konteks hiburan sembarangan.',
      },
    ],
    teacherVoiceScript:
      'Melanjutkan eksplorasi karya terapan pertemuan kedua, hari ini di pertemuan ketiga kita mengapresiasi kekayaan bunyi Musik Tradisional Nusantara: membedah watak dan susunan interval Laras Slendro serta Laras Pelog beserta ragam instrumen dan fungsi budayanya.',
  }),

  defineRichChapter({
    id: 'ch_sn4',
    meetingNumber: 4,
    title: 'Kurasi Pameran Karya Visual & Pertunjukan Musik Kolaboratif Sekolah',
    subTopic: 'Manajemen Kepanitiaan Pameran, Tata Ruang Display & Alur Kurasi-Apresiasi Karya Terpadu',
    type: 'modul_pdf',
    duration: '18 Menit',
    completed: false,
    learningObjectives: [
      'Menjelaskan tugas dan alur kerja manajemen pameran dan pertunjukan seni terpadu (tahap perencanaan konsep/tema, pembentukan panitia kurasi-artistik-publikasi, pelaksanaan, hingga evaluasi pasca-acara).',
      'Menerapkan prinsip tata ruang (*display*) pameran visual meliputi pencahayaan, ketinggian sejajar mata (*eye-level* ~150–160 cm), alur sirkulasi pengunjung, serta penulisan label kuratorial karya (*caption* lengkap).',
      'Merancang kolaborasi pertunjukan musik tradisi-kontemporer dan pameran kriya terapan secara harmonis serta menyusun rubrik apresiasi kritis bagi pengunjung.',
    ],
    introBridge:
      'Sebagai puncak pembelajaran Seni Budaya Kelas XI—menggabungkan prinsip desain visual 2D (Pertemuan 1), produk terapan *upcycling* (Pertemuan 2), serta apresiasi musik Nusantara (Pertemuan 3)—Pertemuan ke-4 ini membekali kalian keterampilan nyata **manajemen kurasi pameran dan pertunjukan kolaboratif sekolah**. Di sinilah karya terbaik siswa dipertemukan secara terhormat dengan publik sekolah.',
    detailedSections: [
      {
        heading: '1. Konsep Kurasi Tema & Manajemen Kepanitiaan Terpadu',
        body:
          'Pameran yang baik bukanlah sekadar menaruh karya secara acak di aula! Inti sebuah pameran terletak pada **Kurasi**, yaitu proses menyeleksi, mengelompokkan, dan merangkai karya di bawah satu **Tema Payung** yang bermakna (misal *"Gema Nusantara dalam Harmoni Berkelanjutan"* yang mempertemukan kriya daur ulang dengan pentas akustik musik daerah).\n' +
          'Kepanitiaan kelas dibagi efektif menjadi dua sayap: (1) **Tim Kuratorial & Artistik** (ketua kurator penentu tata letak alur pameran, desainer pencahayaan, penata panggung akustik, serta penulis narasi katalog); dan (2) **Tim Operasional & Publikasi** (sekretaris/bendahara, desain poster digital & cetak memakai prinsip Pertemuan 1, seksi dokumentasi, seksi keamanan/pemandu tamu *guide*, dan pengelola kotak umpan balik pengunjung).',
        formulaOrNote: '4 Tahap Manajemen Event Seni: (1) Perencanaan Tema & Seleksi Karya ➔ (2) Persiapan Ruang, Tata Cahaya & Gladi Resik ➔ (3) Pelaksanaan Pameran/Pentas + Pemanduan Pengunjung ➔ (4) Evaluasi & Pembongkaran Rapi',
      },
      {
        heading: '2. Standar Tata Letak (Display) Pameran Visual & Label Karya Profesional',
        body:
          'Karya rupa hebat bisa kehilangan pesonanya jika diletakkan di sudut gelap atau terlalu tinggi. Terapkan aturan standar galeri berikut:\n' +
          '• **Pemasangan Eye-Level (Sejajar Mata)**: Titik tengah karya 2D pada panel sketsel digantung pada ketinggian **150–155 cm dari lantai**, sedangkan karya 3D terapan (*upcycling*) diletakkan di atas meja penyangga (*pedestal*) bertutup kain polos netral setinggi 80–100 cm agar nyaman diamati.\n' +
          '• **Alur Sirkulasi Satu Arah & Pencahayaan**: Atur arus jalan pengunjung masuk hingga keluar tanpa tabrakan di lorong sempit (lebar jalur minimal 1,5–2 meter) serta arahkan lampu sorot (*spotlight* hangat) bersudut 30°–45° agar tidak memantulkan silau ke mata pengamat.\n' +
          '• **Label Kuratorial (*Caption Card*)**: Wajib terpasang konsisten di kanan bawah setiap karya memuat: *Nama Perupa/Kelompok · Judul Karya · Tahun · Media & Teknik · Dimensi · Deskripsi Konsep Singkat (2–3 kalimat)*.',
        bulletPoints: [
          'Penataan Zona Suara: Pisahkan zona tenang galeri karya visual berlabel informasi dengan panggung pentas musik kolaboratif (atau atur jadwal sesi pemandu galeri sebelum pertunjukan panggung dimulai) agar suara musik tidak menenggelamkan penjelasan pemandu karya.',
        ],
      },
      {
        heading: '3. Membangun Apresiasi Interaktif & Evaluasi Pasca-Pameran',
        body:
          'Pengunjung siswa dan guru jangan dibiarkan sekadar lewat memotret! Sediakan pemandu stan (*docent*) yang mampu bercerita di balik proses kreatif karya serta lembar/QR umpan balik kuratorial (memuat pertanyaan apresiatif, bukan sekadar "bagus/tidak"). Seusai pameran ditutup, panitia mengadakan rapat evaluasi membahas efektivitas alur ruang, keamanan karya, anggaran, dan catatan perbaikan dokumentasi portofolio kelas.',
      },
    ],
    formulaSummary:
      'Kurasi = Seleksi + Alur Narasi Tema | Standar Galeri = Tinggi Tengah 150–155 cm (Eye-Level) + Pedestal 3D Netral + Cahaya 30°–45° + Label (Nama, Judul, Tahun, Media, Dimensi, Konsep)',
    importantNote:
      'Jangan menempatkan meja karya 3D *Mixed Media* berbahan ringan persis di jalur angin pintu terbuka atau tanpa jarak batas aman minimal 40–50 cm dari lalu-lalang tas ransel pengunjung! Gunakan pembatas tali tipis atau penanda garis lantai untuk menjaga keutuhan karya.',
    keyPoints: [
      'Kurator bertanggung jawab menjahit seluruh karya visual dan pertunjukan musik menjadi satu pengalaman tematik yang utuh, bukan terpecah-pecah.',
      'Ketinggian gantung *eye-level* (~150–155 cm), jarak antar-karya bernapas, serta label karya lengkap meningkatkan martabat karya pelajar setara galeri profesional.',
      'Kolaborasi seni visual dan pentas musik memerlukan penataan jadwal dan tata akustik agar kedua pengalaman seni sama-sama dinikmati optimal.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Menulis Label Kuratorial (Caption Card) Karya Terapan & Merancang Denah Sederhana',
        known: 'Sebuah kelompok kelas XI menyelesaikan karya "Lampu Meja Eco-Batik" berukuran panjang 20 cm, lebar 20 cm, tinggi 35 cm pada tahun 2026 menggunakan botol kaca bekas, lilitan tali goni, kap karton limbah berlubang motif parang, dan bohlam LED hangat 5 watt.',
        asked: 'Susunlah format Label Kuratorial lengkap untuk karya tersebut dan sebutkan cara penyajian *display*-nya di ruang aula.',
        question:
          'Tuliskan draf Label Kuratorial (*Caption*) yang profesional bagi karya lampu meja tersebut serta tentukan penataan *display*-nya di ruang pameran!',
        solution:
          '1. Contoh Label Kuratorial Standar Galeri:\n' +
          '   **Kelompok 3 — XI MIPA 1**\n' +
          '   *Lampu Meja Eco-Batik: Terang dari Limbah*, 2026\n' +
          '   Media: Botol kaca bekas, tali goni, karton daur ulang, lampu LED 5W\n' +
          '   Ukuran: 20 × 20 × 35 cm\n' +
          '   Konsep: Memadukan prinsip irama geometris motif batik parang dengan teknik *upcycling* kemasan rumah tangga sebagai penerangan meja belajar hemat energi.\n' +
          '2. Penataan *Display*: Diletakkan di atas *pedestal* setinggi 90 cm berkain hitam/abu polos pada sudut ruangan dengan pencahayaan sekitar sedikit diredupkan agar pola bayangan motif parang dari kap karton terpancar indah ke dinding belakang.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Memecahkan Konflik Tata Ruang & Akustik pada Aula Serbaguna Sekolah',
        known: 'Kelas XI hanya mendapat izin memakai satu ruangan Aula Utama ukuran 15 × 10 meter untuk menampilkan 25 karya seni rupa (poster & kriya 3D) sekaligus panggung pertunjukan musik kolaborasi Angklung–Saron–Gitar Akustik dalam durasi buka 3 jam.',
        asked: 'Rancanglah tata zonasi denah ruang (*zoning*) dan penjadwalan sesi (*rundown*) agar pameran visual dan pentas musik saling mendukung tanpa saling mengganggu kenyamanan pengunjung.',
        question:
          'Bagaimana strategi manajemen kurasi ruang dan jadwal acara agar pameran visual dan pertunjukan musik di satu aula yang sama berjalan harmonis tanpa tabrakan suara maupun kemacetan arus tamu?',
        solution:
          '1. Strategi Zonasi Ruang (*Zoning*): Tempatkan panggung pertunjukan musik di ujung sisi barat aula menghadap sejajar panjang ruangan (menjaga jarak akustik dari pintu masuk timur), sementara panel karya visual disusun berurutan membentuk huruf U (*U-shape flow*) di sisi timur dan tengah-samping sehingga pengunjung terlebih dahulu menyusuri galeri tenang dari pintu masuk sebelum berkumpul di zona duduk/berdiri depan panggung.\n' +
          '2. Strategi Pembagian Sesi Waktu (*Time-Blocking*): Bagi 3 jam acara menjadi dua siklus berulang: **45 menit pertama** khusus tur kuratorial senyap dengan musik latar instrumen petik lembut bervolume rendah (pemandu bebas menjelaskan konsep karya tanpa berteriak), diikuti **30 menit puncak pertunjukan musik kolaboratif** di panggung utama ketika seluruh perhatian hadirin diarahkan ke pentas. Pola ini memastikan baik karya rupa maupun musik memperoleh apresiasi maksimal.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_sn4_1',
        type: 'pilihan_ganda',
        prompt:
          'Standar tinggi pemasangan titik tengah karya seni rupa dua dimensi pada papan panel pameran agar nyaman diamati rata-rata pengunjung berdiri (*eye-level*) adalah sekitar...',
        options: [
          '60–80 cm dari lantai',
          '150–155 cm dari lantai',
          '230–250 cm mendekati plafon',
          'Diletakkan sejajar mata kaki di lantai tanpa penyangga',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (150–155 cm dari lantai). Ketinggian *eye-level* memastikan pengamat tidak perlu mendongak terlalu tinggi atau membungkuk saat mengapresiasi detail karya dan membaca label kuratorialnya.',
      },
      {
        id: 'pq_sn4_2',
        type: 'refleksi',
        prompt:
          'Mengapa penyertaan informasi *Media & Ukuran* serta *Deskripsi Konsep Singkat* pada label kuratorial di samping karya sangat membantu pengunjung awam?',
        answerKey:
          'Pembahasan: Pengunjung yang bukan praktisi seni sering tidak langsung mengenali bahan daur ulang yang sudah dilapisi cat atau makna simbolik di balik bentuk abstrak karya. Label kuratorial menjembatani gagasan perupa dengan pemahaman pengunjung sehingga apresiasi terjadi secara utuh.',
      },
      {
        id: 'pq_sn4_3',
        type: 'refleksi',
        prompt:
          'Apa perbedaan tugas antara seksi **Kurator** dengan seksi **Dokumentasi & Publikasi** dalam kepanitiaan pameran sekolah?',
        answerKey:
          'Pembahasan: Seksi Kurator fokus pada substansi seni: merumuskan tema, menyeleksi kelayakan karya, menentukan pengelompokan alur cerita ruang pamer, dan menyusun teks label; sedangkan Seksi Publikasi-Dokumentasi merancang materi promosi, mengundang tamu, memotret/merekam proses karya, serta mengarsipkan laporan visual pasca-acara.',
      },
    ],
    teacherVoiceScript:
      'Menutup rangkaian Seni Budaya pada pertemuan keempat ini, kita memadukan seluruh karya visual dua dimensi, kriya upcycling, dan harmoni musik Nusantara dalam manajemen kurasi pameran serta pertunjukan kolaboratif sekolah yang tertata profesional.',
  }),
];
