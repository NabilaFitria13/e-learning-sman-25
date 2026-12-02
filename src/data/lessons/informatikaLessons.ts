import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const INFORMATIKA_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_inf1',
    meetingNumber: 1,
    title: 'Berpikir Komputasional: Dekomposisi Masalah, Pengenalan Pola & Abstraksi Algoritma',
    subTopic: '4 Pilar Computational Thinking, Penelusuran Algoritma (Dry Run) & Efisiensi Pseudocode-Flowchart',
    type: 'video',
    duration: '22 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menjelaskan dan menerapkan empat pilar Berpikir Komputasional (Dekomposisi, Pengenalan Pola, Abstraksi, Desain Algoritma) pada kasus nyata.',
      'Merancang alur algoritma terstruktur menggunakan Flowchart maupun Pseudocode dengan percabangan (IF-ELSE) dan perulangan (LOOP).',
      'Melakukan penelusuran manual (tracing / dry run) nilai variabel langkah demi langkah untuk membuktikan kebenaran logika algoritma.',
      'Membandingkan efisiensi dua rancangan algoritma berbeda (misal Linear Search vs Binary Search) berdasarkan jumlah langkah komputasi.',
    ],
    introBridge:
      'Pada pertemuan ke-1 Informatika Kelas XI MIPA ini, kita membangun fondasi utama informatika modern: Berpikir Komputasional (Computational Thinking). Berpikir komputasional bukan sekadar belajar mengetik kode bahasa pemrograman, melainkan melatih kerangka berpikir terstruktur untuk merumuskan masalah kompleks agar solusinya dapat dieksekusi oleh manusia maupun komputer—fondasi sebelum merancang Struktur Data pada Pertemuan ke-2 dan Analisis Dataset pada Pertemuan ke-3.',
    detailedSections: [
      {
        heading: '1. Empat Pilar Utama Berpikir Komputasional (Computational Thinking)',
        body:
          'Ketika menghadapi masalah berskala besar—misalnya merancang sistem antrean dan penilaian CBT otomatis untuk 700 siswa sekolah—seorang analis tidak langsung menulis kode acak, melainkan memecah persoalan memakai empat pilar Berpikir Komputasional:\n1. Dekomposisi: Memecah masalah besar yang rumit menjadi sub-masalah kecil yang lebih mudah dikelola (misalnya sistem CBT dipecah menjadi modul autentikasi, pengacakan soal, timer, pencatatan jawaban, dan penilaian otomatis).\n2. Pengenalan Pola (Pattern Recognition): Mencari kesamaan, tren berulang, atau keteraturan antar-submasalah (misal pola hitung skor tiap soal pilihan ganda identik sehingga cukup satu fungsi loop).\n3. Abstraksi: Menyaring informasi penting dan membuang detail yang tidak relevan terhadap solusi (misal saat menghitung jarak rute terpendek bus sekolah, warna cat bus tidak penting, yang penting hanyalah titik halte dan jarak jalan).\n4. Desain Algoritma: Menyusun langkah-langkah instruksi eksplisit, terbatas, dan bebas ambiguitas dari kondisi awal hingga tujuan akhir.',
        formulaOrNote: '4 Pilar CT: Dekomposisi (Pecah Masalah) ➔ Pengenalan Pola (Cari Keteraturan) ➔ Abstraksi (Saring Inti) ➔ Algoritma (Langkah Tegas)',
      },
      {
        heading: '2. Representasi Algoritma: Flowchart, Pseudocode & Dry Run Tracing',
        body:
          'Algoritma dituangkan ke dalam dua bentuk universal: Flowchart (diagram alir visual: oval Terminator mulai/selesai, jajaran genjang Input/Output, persegi panjang Proses, belah ketupat Keputusan/Decision Ya-Tidak) dan Pseudocode (kode semu berbahasa manusia-teknis seperti IF..THEN..ELSE, FOR..TO, WHILE). Untuk memastikan algoritma bebas kesalahan logika (logical bug) maupun perulangan tak terhingga (infinite loop), programer wajib melakukan Tracing (Dry Run) dengan membuat tabel berisi seluruh nama variabel, lalu mensimulasikan perubahan nilainya baris demi baris memakai data uji normal maupun kasus batas (edge case seperti nilai 0 atau data kosong).',
        bulletPoints: [
          'Setiap algoritma yang baik harus memiliki sifat Finiteness (pasti berhenti dalam jumlah langkah berhingga) dan Definiteness (setiap instruksi jelas maknanya).',
          'Kondisi penghentian (termination condition) pada perulangan WHILE wajib selalu mendekati batas berhenti di setiap iterasi.',
        ],
      },
      {
        heading: '3. Analisis Efisiensi Langkah & Kompleksitas Waktu Dasar (Big-O)',
        body:
          'Dua algoritma bisa sama-sama memberi hasil benar, tetapi berbeda jauh dalam kecepatan saat jumlah data n membesar. Contoh klasik adalah pencarian data: Pencarian Linear (Linear Search) memeriksa elemen dari indeks pertama satu per satu sehingga pada data berisi 1.024 item kasus terburuk membutuhkan 1.024 langkah (kompleksitas O(n)). Sebaliknya, apabila data sudah terurut, Pencarian Biner (Binary Search) selalu memeriksa elemen tengah lalu membuang separuh ruang pencarian di tiap langkah, sehingga untuk 1.024 item hanya butuh maksimal log₂(1.024) = 10 langkah (kompleksitas O(log n))!',
        formulaOrNote: 'Linear Search: O(n) | Binary Search (Syarat data TERURUT): O(log₂ n) langkah maksimal',
      },
    ],
    formulaSummary:
      'Dekomposisi ➔ Pola ➔ Abstraksi ➔ Algoritma | Efisiensi: Linear Search = O(n) vs Binary Search (Terurut) = O(log₂ n)',
    importantNote:
      'Syarat mutlak sebelum memakai algoritma Binary Search adalah daftar data WAJIB sudah dalam keadaan TERURUT (ascending/descending)! Mengaplikasikan Binary Search pada array acak akan gagal menemukan data yang sebenarnya ada.',
    keyPoints: [
      'Berpikir komputasional berlaku lintas bidang (sains, bisnis, maupun pemrograman) melalui Dekomposisi, Pola, Abstraksi, dan Algoritma.',
      'Abstraksi memastikan model masalah hanya menyimpan atribut relevan dan membuang gangguan yang tidak memengaruhi hasil.',
      'Tracing tabel variabel (dry run) mendeteksi kesalahan logika dan infinite loop sebelum kode dijalankan di komputer.',
      'Algoritma Binary Search (O(log n)) jauh lebih skalabel dibanding Linear Search (O(n)) untuk dataset besar yang sudah terurut.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Tracing Nilai Variabel Algoritma Pseudocode Mencari Bilangan Terbesar & Rata-rata',
        known: 'Pseudocode:\n1. maks ← A[1]; jumlah ← 0\n2. FOR i = 1 TO 4:\n   IF A[i] > maks THEN maks ← A[i]\n   IF A[i] MOD 2 == 0 THEN jumlah ← jumlah + A[i]\n3. OUTPUT maks, jumlah\nMasukan larik A = [7, 12, 5, 18].',
        asked: 'Jejak perubahan variabel (maks, jumlah) di setiap iterasi i = 1..4 dan keluaran akhirnya.',
        question:
          'Lakukan penelusuran (tracing) langkah demi langkah pada pseudocode di atas untuk masukan larik A = [7, 12, 5, 18], lalu tentukan keluaran akhir nilai maks dan jumlah!',
        solution:
          '1. Inisialisasi awal: maks = 7, jumlah = 0.\n' +
          '2. Iterasi i = 1 (A[1] = 7): apakah 7 > 7? Salah; apakah 7 genap (7 MOD 2 == 0)? Salah ➔ maks = 7, jumlah = 0.\n' +
          '3. Iterasi i = 2 (A[2] = 12): 12 > 7 (Benar ➔ maks = 12); 12 genap (Benar ➔ jumlah = 0 + 12 = 12).\n' +
          '4. Iterasi i = 3 (A[3] = 5): 5 > 12 (Salah); 5 genap (Salah) ➔ maks = 12, jumlah = 12.\n' +
          '5. Iterasi i = 4 (A[4] = 18): 18 > 12 (Benar ➔ maks = 18); 18 genap (Benar ➔ jumlah = 12 + 18 = 30).\n' +
          '6. Keluaran akhir: maks = 18 dan jumlah (penjumlahan bilangan genap saja) = 30.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Kasus Pencarian NISN pada Sistem Sekolah dengan Linear vs Binary Search',
        known: 'Basis data terurut berisi N = 4.096 data NISN siswa. Kasus uji mencari NISN target yang tidak ada di daftar (skenario terburuk).',
        asked: 'Perbandingan jumlah operasi perbandingan maksimum pada Linear Search vs Binary Search, serta perancangan pilar abstraksi-dekomposisi sistem penjadwalan.',
        question:
          'Sistem portal sekolah menyimpan 4.096 NISN siswa secara terurut menaik. Bandingkan jumlah pemeriksaan (perbandingan indeks) paling banyak yang dibutuhkan oleh algoritma Linear Search dan Binary Search apabila sebuah nomor NISN tidak ditemukan di dalam daftar (skenario kasus terburuk)! Mengapa pemakaian Binary Search bisa menjadi lebih lambat jika daftar harus diurutkan ulang setiap kali ada 1 siswa baru mendaftar?',
        solution:
          '1. Linear Search pada N = 4.096: harus menyusuri seluruh elemen dari indeks 1 hingga 4.096 sebelum yakin tidak ada ➔ maksimal 4.096 langkah perbandingan.\n' +
          '2. Binary Search pada N = 4.096: membelah ruang pencarian menjadi separuhnya di tiap iterasi (4096 ➔ 2048 ➔ 1024 ➔ ... ➔ 1). Karena 2¹² = 4.096, jumlah perbandingan maksimumnya hanya ⌈log₂(4.096)⌉ + 1 ≈ 12 hingga 13 langkah! (Hampir 300× lebih cepat!).\n' +
          '3. Analisis Trade-off (HOTS): Jika setiap satu kali pendaftaran siswa baru sistem melakukan pengurutan ulang dari awal memakai algoritma lambat O(N²), biaya komputasi mengurutkannya justru melebihi penghematan pencarian, kecuali penyisipan dilakukan terurut atau pencarian dilakukan jauh lebih sering dibanding pembaruan data.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_inf1_1',
        type: 'pilihan_ganda',
        prompt:
          'Ketika merancang aplikasi pemetaan rute tercepat ke sekolah dengan hanya menyimpan simpul persimpangan jalan dan jarak antar-simpang sambil mengabaikan warna gedung di sepanjang jalan, pilar berpikir komputasional apakah yang sedang diterapkan?',
        options: ['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Iterasi Rekursif'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Abstraksi). Abstraksi berarti menyaring hanya atribut relevan terhadap penyelesaian masalah dan mengabaikan detail yang tidak dibutuhkan.',
      },
      {
        id: 'pq_inf1_2',
        type: 'refleksi',
        prompt:
          'Berikan satu contoh kesalahan logika (infinite loop) sederhana yang mungkin terjadi pada perulangan WHILE dan cara mencegahnya!',
        answerKey:
          'Pembahasan: Contohnya menulis "i ← 1; WHILE i ≤ 5 DO PRINT i" tanpa menaikkan nilai i (i ← i + 1) di dalam blok loop, sehingga syarat i ≤ 5 selalu benar selamanya. Pencegahannya adalah memastikan variabel kontrol berubah menuju kondisi berhenti di tiap iterasi.',
      },
      {
        id: 'pq_inf1_3',
        type: 'refleksi',
        prompt:
          'Mengapa jumlah data yang digandakan dari 1.000 menjadi 2.000 hanya menambah 1 langkah ekstra pada algoritma Binary Search?',
        answerKey:
          'Pembahasan: Karena langkah pertama Binary Search langsung memotong separuh data (dari 2.000 menjadi 1.000), sehingga sisa kerjanya identik dengan kasus awal 1.000 data.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Informatika kelas 11. Hari ini kita membedah empat pilar Berpikir Komputasional—Dekomposisi, Pengenalan Pola, Abstraksi, dan Desain Algoritma—lengkap dengan cara melakukan tracing tabel variabel dan membandingkan efisiensi pencarian linear versus biner.',
  }),

  defineRichChapter({
    id: 'ch_inf2',
    meetingNumber: 2,
    title: 'Struktur Data Lanjut: Array, Stack, Queue & Graph dalam Pemodelan Masalah',
    subTopic: 'Operasi Array Indeks O(1), Stack LIFO (Push/Pop), Queue FIFO (Enqueue/Dequeue) & Pemodelan Jaringan Graph',
    type: 'modul_pdf',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Membedakan karakteristik akses indeks dan efisiensi penyimpanan pada Array satu/dua dimensi.',
      'Mensimulasikan operasi Push, Pop, dan Peek pada struktur data Stack yang menganut prinsip LIFO (Last-In, First-Out).',
      'Mensimulasikan operasi Enqueue dan Dequeue pada struktur data Queue yang menganut prinsip FIFO (First-In, First-Out).',
      'Memodelkan permasalahan konektivitas dunia nyata (rute jalan, jejaring pertemanan, topologi) ke dalam struktur Graph G = (Vertex, Edge).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Berpikir Komputasional: Dekomposisi Masalah, Pengenalan Pola & Abstraksi Algoritma", sebuah algoritma yang baik tidak dapat bekerja optimal tanpa cara pengorganisasian data yang tepat di memori komputer. Pada pertemuan ke-2 ini kita mengkaji empat Struktur Data penting: Array, Stack, Queue, dan Graph. Pemilihan struktur data yang tepat mendasari fitur tombol Undo/Redo pengolah kata, antrean cetak printer jaringan, penjadwalan proses sistem operasi, hingga sistem navigasi rute tercepat di aplikasi peta digital.',
    detailedSections: [
      {
        heading: '1. Array (Larik) vs Stack (Tumpukan LIFO)',
        body:
          'Array adalah struktur data linear yang menyimpan sekumpulan elemen bertipe seragam pada blok memori yang bersebelahan. Keunggulan utama Array adalah akses acak langsung melalui nomor indeks dalam waktu konstan O(1) (misal Nilai[4]); namun menyisipkan atau menghapus elemen di tengah array memerlukan penggeseran elemen lain.\n\nStack (Tumpukan) membatasi operasi masuk dan keluar hanya pada SATU ujung atas (Top), sehingga menganut aturan LIFO (Last-In, First-Out — yang terakhir masuk akan pertama kali keluar, persis seperti tumpukan piring). Operasi dasar Stack: (a) Push(x) meletakkan elemen x ke posisi Top; (b) Pop() mengambil dan menghapus elemen teratas Top (memicu Stack Underflow bila tumpukan kosong!); dan (c) Peek()/Top() hanya membaca elemen teratas tanpa menghapusnya. Stack dipakai luas untuk fitur Undo/Redo editor, validasi tanda kurung ekspresi matematika ((a+b)*c), serta penyimpanan alamat kembali pemanggilan fungsi (Call Stack).',
        formulaOrNote: 'Array: Akses indeks O(1) | Stack (LIFO): Push (masuk atas), Pop (keluar atas), Peek (lihat atas)',
      },
      {
        heading: '2. Queue (Antrean FIFO) & Aplikasinya pada Penjadwalan',
        body:
          'Berbeda dengan Stack, Queue (Antrean) memiliki dua ujung terpisah: ujung belakang (Rear/Tail) untuk masuknya data baru, dan ujung depan (Front/Head) untuk keluarnya data terlama. Oleh sebab itu Queue menerapkan prinsip FIFO (First-In, First-Out — siapa masuk lebih dulu dilayani dan keluar lebih dulu, seperti antrean loket tiket atau antrean dokumen menuju printer).\nOperasi utama Queue: (a) Enqueue(x) menambahkan elemen ke posisi Rear; dan (b) Dequeue() mengeluarkan elemen dari posisi Front. Dalam sistem komputasi berkecepatan tinggi, antrean jaringan (buffer paket router) serta algoritma penelusuran tingkat demi tingkat (Breadth-First Search / BFS) bertumpu pada struktur data Queue.',
        formulaOrNote: 'Queue (FIFO): Enqueue (masuk Rear/belakang) ➔ Dequeue (keluar Front/depan)',
      },
      {
        heading: '3. Struktur Non-Linear: Graph G = (V, E) untuk Pemodelan Jaringan',
        body:
          'Apabila hubungan antardata tidak berbaris lurus (seperti rute transportasi antarkota atau jaringan pertemanan media sosial), digunakan struktur non-linear Graph yang dilambangkan G = (V, E): V (Vertex/Simpul) menyatakan objek atau lokasi, sedangkan E (Edge/Sisi) menyatakan garis hubungan yang menghubungkan sepasang simpul.\nGraph dikelompokkan berdasarkan dua ciri utama: (1) Undirected Graph (sisi dua arah simetris, misal pertemanan) vs Directed Graph / Digraph (sisi berarah panah satu arah, misal jalan satu arah atau akun mengikuti/follow); serta (2) Weighted Graph (setiap sisi memiliki angka bobot seperti jarak kilometer, biaya tol, atau waktu tempuh) vs Unweighted Graph. Representasi Graph di memori umumnya berupa Adjacency Matrix atau Adjacency List.',
        bulletPoints: [
          'Tree (Pohon) adalah bentuk khusus Graph terhubung yang TIDAK memiliki siklus (acyclic) dan memiliki struktur akar-cabang hierarkis (seperti folder direktori komputer).',
          'Memilih struktur data yang tepat (misal Stack untuk pembalikan urutan vs Queue untuk layanan adil) menyederhanakan kode program secara drastis.',
        ],
      },
    ],
    formulaSummary:
      'Array (O(1) indeks) | Stack (LIFO: Push/Pop di Top) | Queue (FIFO: Enqueue di Rear, Dequeue di Front) | Graph G = (V, E)',
    importantNote:
      'Hati-hati pada dua kondisi batas (error) umum: mengakses Stack atau Queue yang sedang kosong (Empty) saat menjalankan Pop/Dequeue menyebabkan kesalahan Underflow, sedangkan memasukkan data melebihi kapasitas tetap menyebabkan Overflow!',
    keyPoints: [
      'Stack menerapkan aturan LIFO (Last-In, First-Out) dengan operasi Push dan Pop pada ujung Top yang sama.',
      'Queue menerapkan aturan FIFO (First-In, First-Out) dengan Enqueue di Rear dan Dequeue di Front.',
      'Stack ideal untuk Undo/Redo, evaluasi notasi postfix, dan penelusuran jalur mundur (backtracking).',
      'Graph G = (V, E) memodelkan jejaring hubungan kompleks berarah maupun berbobot seperti peta rute jalan.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Simulasi Berurutan Operasi Push/Pop pada Stack & Enqueue/Dequeue pada Queue',
        known: 'Operasi pada Stack kosong S: Push("A"), Push("B"), Pop(), Push("C"), Push("D"), Pop().\nOperasi pada Queue kosong Q: Enqueue(10), Enqueue(20), Dequeue(), Enqueue(30), Enqueue(40), Dequeue().',
        asked: 'Isi akhir Stack S (dari dasar ke puncak) dan isi akhir Queue Q (dari depan ke belakang).',
        question:
          'Simulasikan langkah demi langkah isi struktur data Stack S setelah rangkaian instruksi: Push("A"), Push("B"), Pop(), Push("C"), Push("D"), Pop(); serta isi akhir Queue Q setelah: Enqueue(10), Enqueue(20), Dequeue(), Enqueue(30), Enqueue(40), Dequeue()!',
        solution:
          '1. Simulasi Stack S (LIFO):\n' +
          '   • Push("A") ➔ [A]\n' +
          '   • Push("B") ➔ [A, B]\n' +
          '   • Pop() membuang B ➔ [A]\n' +
          '   • Push("C") ➔ [A, C]\n' +
          '   • Push("D") ➔ [A, C, D]\n' +
          '   • Pop() membuang D ➔ Isi akhir Stack S = [A, C] (Top = "C").\n' +
          '2. Simulasi Queue Q (FIFO):\n' +
          '   • Enqueue(10) ➔ [10]; Enqueue(20) ➔ [10, 20]\n' +
          '   • Dequeue() membuang 10 (paling depan) ➔ [20]\n' +
          '   • Enqueue(30) ➔ [20, 30]; Enqueue(40) ➔ [20, 30, 40]\n' +
          '   • Dequeue() membuang 20 ➔ Isi akhir Queue Q = [30, 40] (Front = 30, Rear = 40).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Pemilihan Struktur Data & Analisis Jarak Terpendek pada Weighted Graph Rute Sekolah',
        known: 'Lima pos pengumpulan tugas di sekolah dimodelkan sebagai simpul Graph tak berarah berbobot waktu (menit): A–B (4), A–C (2), B–C (1), B–D (5), C–D (8), C–E (10), D–E (2).',
        asked: 'Jalur tercepat (total bobot waktu minimum) dari simpul A ke simpul E beserta analisis algoritma pemeriksa kurung valid.',
        question:
          'Sebuah jaringan lorong antar-gedung sekolah dimodelkan sebagai Weighted Graph dengan waktu tempuh (menit): A–B = 4, A–C = 2, B–C = 1, B–D = 5, C–D = 8, C–E = 10, D–E = 2. Tentukan jalur tercepat dari Gedung A menuju Gedung E serta total waktu minimumnya! Selain itu, struktur data apakah yang paling tepat digunakan untuk mengecek apakah ekspresi kurung "{[(a+b)*c]}" sudah seimbang?',
        solution:
          '1. Pencarian rute terpendek dari A ke E:\n' +
          '   • Jalur 1: A → C → E = 2 + 10 = 12 menit.\n' +
          '   • Jalur 2: A → B → D → E = 4 + 5 + 2 = 11 menit.\n' +
          '   • Jalur 3 (lewat jalan pintas C–B berbalik ke B!): A → C → B → D → E = 2 + 1 + 5 + 2 = 10 menit!\n' +
          '   • Jalur tercepat adalah A → C → B → D → E dengan total waktu minimum 10 menit.\n' +
          '2. Analisis pemeriksa kurung seimbang "{[(a+b)*c]}":\n' +
          '   • Struktur data paling tepat adalah STACK (LIFO), karena kurung buka terakhir yang dibuka ("(") HARUS ditutup paling awal (")") sebelum kurung "[" dan "{" yang dibuka lebih dahulu!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_inf2_1',
        type: 'pilihan_ganda',
        prompt:
          'Fitur tombol "Undo" pada aplikasi pengolah dokumen serta penyimpanan riwayat halaman tombol "Back" di browser web mengimplementasikan perilaku struktur data...',
        options: ['Queue (FIFO)', 'Stack (LIFO)', 'Circular Array', 'Undirected Graph'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Stack LIFO). Aksi penyuntingan atau halaman yang terakhir dikunjungi selalu berada di puncak riwayat sehingga dibatalkan atau dikembalikan paling pertama.',
      },
      {
        id: 'pq_inf2_2',
        type: 'refleksi',
        prompt:
          'Jika seorang pengguna memencet Undo 3 kali lalu melakukan satu pengeditan baru, apa yang terjadi pada tumpukan riwayat Redo di mayoritas aplikasi editor?',
        answerKey:
          'Pembahasan: Tumpukan Redo (Stack kedua) dikosongkan/dihapus karena pengguna telah mencabangkan lini sejarah pengeditan baru setelah melakukan Undo.',
      },
      {
        id: 'pq_inf2_3',
        type: 'refleksi',
        prompt:
          'Mengapa aplikasi navigasi jalan raya wajib memakai Directed Weighted Graph dan tidak cukup menggunakan Undirected Unweighted Graph?',
        answerKey:
          'Pembahasan: Karena banyak jalan raya di kota besar bersifat satu arah (memerlukan panah Directed) dan setiap ruas jalan memiliki jarak tempuh atau waktu kemacetan yang berbeda-beda (memerlukan bobot Weighted).',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua Informatika, kita membedah struktur data utama: akses instan Array, prinsip LIFO pada Stack, prinsip FIFO pada Queue, serta pemodelan jejaring rute dan relasi kompleks memakai Graph.',
  }),

  defineRichChapter({
    id: 'ch_inf3',
    meetingNumber: 3,
    title: 'Analisis Data & Pemodelan Numerik: Pengolahan Dataset, Visualisasi & Validasi',
    subTopic: 'Siklus Data Cleaning, Normalisasi Format CSV, Agregasi Pivot & Pemilihan Diagram (Line, Bar, Scatter, Histogram)',
    type: 'video',
    duration: '24 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Menjalankan tahapan pembersihan dataset (Data Cleaning): menangani nilai hilang (missing values), duplikasi baris, inkonsistensi teks, dan outlier ekstrem.',
      'Melakukan transformasi serta agregasi ringkasan data (Sum, Average, Count, Pivot Table) untuk mengekstrak pola dari data mentah.',
      'Memilih jenis grafik visualisasi yang tepat sesuai tipe variabel data (Line Chart, Bar Chart, Scatter Plot, dan Histogram).',
      'Memvalidasi keandalan kesimpulan data serta menghindari jebakan bias korelasi vs kausalitas (sebab-akibat).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Struktur Data Lanjut: Array, Stack, Queue & Graph dalam Pemodelan Masalah", setelah mengetahui bagaimana data disimpan secara efisien di memori, pada pertemuan ke-3 ini kita mengolah kumpulan data skala besar (dataset percobaan fisika, survei lingkungan P5, maupun rekap nilai akademik) melalui pipeline Analisis Data. Keterampilan membersihkan data kotor dan memvisualisasikannya secara jujur merupakan inti pekerjaan Data Analyst serta mendukung laporan riset ilmiah seluruh mata pelajaran MIPA.',
    detailedSections: [
      {
        heading: '1. Pipeline Pengolahan Data & Pentingnya Data Cleaning',
        body:
          'Prinsip utama ilmu data adalah "Garbage In, Garbage Out": grafik tercanggih pun akan menyesatkan apabila dihitung dari dataset mentah yang kotor. Sebelum melakukan analisis statistik atau membuat grafik, setiap file CSV/spreadsheet wajib melalui tahap Data Cleaning:\n1. Penghapusan Duplikasi: Membuang entri ganda identik akibat klik formulir dua kali.\n2. Standardisasi Format Teks & Tanggal: Menyeragamkan penulisan yang merujuk entitas sama (misal "XI MIPA 1", "11 mipa 1", dan "XI-MIPA-1" dibersihkan menjadi satu bentuk baku "XI MIPA 1", serta format tanggal seragam YYYY-MM-DD).\n3. Penanganan Missing Values & Outlier: Nilai kosong pada kolom numerik tidak boleh langsung diisi nol tanpa alasan (karena angka 0 merusak rata-rata!), melainkan diperiksa apakah perlu dihapus barisnya atau diimputasi dengan median/mean yang wajar. Nilai pencilan ekstrem (outlier, misal tinggi badan siswa tercatat 1.750 cm akibat lupa titik desimal) diperbaiki atau ditandai.',
        formulaOrNote: 'Pipeline Data: Pengumpulan Mentah ➔ Data Cleaning (Duplikat, Standar, Missing, Outlier) ➔ Agregasi Pivot ➔ Visualisasi',
      },
      {
        heading: '2. Panduan Tepat Pemilihan Grafik Visualisasi Data',
        body:
          'Memilih jenis grafik yang keliru dapat membingungkan pembaca atau merusak makna data. Gunakan matriks kecocokan berikut:\n• Bar Chart (Diagram Batang): Membandingkan nilai antar-kategori diskrit terpisah (misal rata-rata nilai antar-kelas atau jumlah sampah plastik vs organik di kantin).\n• Line Chart (Diagram Garis): Menampilkan tren perubahan berkelanjutan sepanjang deret waktu (time-series), seperti perkembangan tinggi kecambah selama 14 hari.\n• Histogram: Menampilkan distribusi frekuensi data numerik kontinu yang dikelompokkan dalam interval kelas berdempetan (berbeda dari Bar Chart yang memiliki celah antar-kategori).\n• Scatter Plot (Diagram Pencar): Menguji pola hubungan/korelasi antara DUA variabel numerik kontinu (misal hubungan antara suhu larutan °C pada sumbu-X terhadap waktu habis reaksi kimia pada sumbu-Y, lengkap dengan garis tren regresi).',
        formulaOrNote: 'Kategori ➔ Bar | Tren Waktu ➔ Line | Distribusi Interval ➔ Histogram | Korelasi 2 Numerik ➔ Scatter Plot',
      },
      {
        heading: '3. Validasi Simpulan & Jebakan Korelasi vs Kausalitas',
        body:
          'Setelah grafik terbentuk, analis wajib melakukan validasi kritis terhadap dua hal: Pertama, Integritas Sumbu Grafik—hindari memotong sumbu vertikal secara manipulatif (truncated Y-axis) yang membesar-besarkan selisih kecil seolah tampak raksasa. Kedua, jangan menyamakan KORELASI dengan KAUSALITAS (sebab-akibat)! Misalnya data menunjukkan penjualan es krim dan kasus tenggelam di pantai sama-sama meningkat tajam pada bulan Juli—bukan es krim yang menyebabkan orang tenggelam, melainkan ada variabel ketiga tersembunyi (confounding variable), yakni musim kemarau/liburan panas!',
      },
    ],
    formulaSummary:
      'Data Cleaning (Standar & Validasi) ➔ Agregasi Pivot (SUM/AVG/COUNT) ➔ Visualisasi Tepat ➔ Uji Korelasi ≠ Kausalitas',
    importantNote:
      'Jangan pernah menggunakan Pie Chart untuk kategori lebih dari 5–6 bagian yang nilainya mirip, dan jangan mengisi sel data pengukuran yang kosong (missing/null) dengan angka 0 secara sembarangan karena akan menyeret turun nilai rata-rata eksperimen!',
    keyPoints: [
      'Data Cleaning wajib menstandarkan penulisan kategori, menghapus duplikat, dan memeriksa missing values serta outlier.',
      'Gunakan Line Chart untuk tren waktu, Bar Chart untuk perbandingan kategori, Histogram untuk sebaran interval, dan Scatter Plot untuk korelasi dua variabel numerik.',
      'Tabel Pivot meringkas ribuan baris transaksi mentah menjadi matriks rekapitulasi terstruktur dalam hitungan detik.',
      'Dua variabel yang bergerak bersama pada Scatter Plot (berkorelasi) belum tentu memiliki hubungan sebab-akibat langsung.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Memilih Grafik Visualisasi & Mengaudit Kesalahan Dataset Eksperimen',
        known: 'Dataset praktikum Kimia berisi 40 pasangan pengukuran numerik: kolom Suhu Larutan (25°C s.d. 65°C) dan kolom Waktu Reaksi (detik). Di dalam CSV terdapat dua baris identik ganda dan satu entri waktu tercatat "-12 detik".',
        asked: 'Langkah pembersihan data yang diperlukan dan jenis grafik visualisasi paling tepat.',
        question:
          'Seorang siswa mencatat 40 data hasil eksperimen laju reaksi berupa kolom Suhu (°C) dan Waktu Reaksi (detik) ke dalam spreadsheet. Sebelum membuat grafik, ia menemukan dua baris data kembar identik serta satu sel waktu bertuliskan "-12". Jelaskan tindakan Data Cleaning yang tepat dan jenis grafik terbaik untuk menganalisis hubungan suhu terhadap waktu reaksi!',
        solution:
          '1. Tindakan Data Cleaning:\n' +
          '   • Hapus satu dari dua baris kembar identik (deduplikasi) agar bobot titik ukur tersebut tidak dihitung ganda.\n' +
          '   • Audit nilai "-12 detik": waktu tidak mungkin bernilai negatif! Periksa kembali logbook praktikum; jika salah ketik tanda minus hapus tandanya menjadi 12 detik, atau tandai sebagai invalid/missing jika alat error.\n' +
          '2. Pemilihan Grafik: Gunakan SCATTER PLOT (Diagram Pencar) dengan Suhu (°C) sebagai sumbu-X dan Waktu Reaksi (detik) sebagai sumbu-Y, karena kedua variabel bertipe numerik kontinu sehingga tren penurunan waktu reaksi (korelasi negatif/eksponensial) terlihat akurat.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Mengoreksi Bias Rata-rata akibat Inkonsistensi Label & Missing Values',
        known: 'Tabel rekap sampah harian sekolah: Senin "Organik" = 14 kg; Selasa "organik " = 16 kg; Rabu "Organik" = null (tidak ditimbang karena libur); Kamis "Organik" = 15 kg.',
        asked: 'Dampak kesalahan jika dilakukan SUMIF/AVERAGEIF langsung tanpa cleaning, dan rata-rata sebenarnya saat hari aktif penimbangan.',
        question:
          'Pada logbook proyek Eco-School terdapat 4 baris pencatatan sampah: Senin ("Organik", 14 kg), Selasa ("organik ", 16 kg — huruf kecil dengan spasi ekstra), Rabu ("Organik", 0 — diisi 0 padahal sekolah libur sehingga tidak ditimbang), dan Kamis ("Organik", 15 kg). Analisis kesalahan hasil fungsi AVERAGE jika data mentah itu langsung dirata-rata, lalu hitung rata-rata timbulan harian sebenarnya!',
        solution:
          '1. Identifikasi masalah kotor pada dataset mentah:\n' +
          '   • Inkonsistensi penulisan "organik " (huruf kecil + trailing space) terhitung sebagai kategori berbeda jika program peka spasi/kapital.\n' +
          '   • Pengisian angka 0 pada hari Rabu padahal data seharusnya kosong (tidak terjadi penimbangan karena libur) mendistorsi pembagi hari.\n' +
          '2. Perbandingan perhitungan:\n' +
          '   • Hitung kotor tanpa cleaning (jika dianggap "Organik" = 14, 0, 15): 16 kg hari Selasa terlewat dan hari Rabu dihitung 0 ➔ (14 + 0 + 15) / 3 = 9,67 kg (KELIRU BESAR!).\n' +
          '   • Setelah Data Cleaning (Trim/standarkan menjadi "Organik" dan hapus baris hari libur Rabu dari perhitungan aktif): rata-rata timbulan hari aktif = (14 + 16 + 15) / 3 = 45 / 3 = 15,0 kg/hari.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_inf3_1',
        type: 'pilihan_ganda',
        prompt:
          'Dalam sebuah file CSV data siswa terdapat penulisan kelas yang tidak seragam ("XI MIPA 1", "11 mipa 1", "XI-MIPA-1"). Tahap apakah yang wajib dijalankan sebelum membuat tabel pivot rekapitulasi nilai per kelas?',
        options: [
          'Data Visualization',
          'Data Standardization / Cleaning',
          'Data Encryption',
          'Model Deployment',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (Data Standardization / Cleaning) agar ketiga penulisan teks tersebut diseragamkan dan tidak dihitung sebagai tiga rombel terpisah.',
      },
      {
        id: 'pq_inf3_2',
        type: 'refleksi',
        prompt:
          'Apa perbedaan paling mendasar antara Bar Chart (Diagram Batang) dan Histogram walaupun keduanya sama-sama berbentuk batang persegi panjang?',
        answerKey:
          'Pembahasan: Bar Chart membandingkan kategori diskrit yang saling terpisah (sehingga terdapat celah di antara batang-batangnya), sedangkan Histogram memvisualisasikan distribusi frekuensi rentang interval angka kontinu sehingga batang-batangnya saling berdempetan.',
      },
      {
        id: 'pq_inf3_3',
        type: 'refleksi',
        prompt:
          'Mengapa peneliti dilarang otomatis menyimpulkan "A menyebabkan B" hanya karena grafik Scatter Plot menunjukkan garis naik sangat rapi dengan korelasi r = 0,95 antara A dan B?',
        answerKey:
          'Pembahasan: Korelasi tinggi hanya menunjukkan dua variabel bergerak bersama secara matematis; hubungan bisa terjadi secara kebetulan, berarah terbalik (B menyebabkan A), atau sama-sama disebabkan oleh faktor ketiga tersembunyi.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Informatika, kita mengolah dataset dari tahap pembersihan data atau data cleaning, standardisasi format, hingga memilih jenis diagram paling tepat seperti diagram pencar untuk menguji korelasi dua variabel numerik.',
  }),

  defineRichChapter({
    id: 'ch_inf4',
    meetingNumber: 4,
    title: 'Keamanan Siber, Kriptografi Dasar & Etika Kecerdasan Buatan di Era Digital',
    subTopic: 'Triad CIA (Confidentiality, Integrity, Availability), Enkripsi Simetris-Asimetris, 2FA & Etika Pemanfaatan AI',
    type: 'kuis',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Menjelaskan tiga pilar utama keamanan informasi (Triad CIA: Confidentiality, Integrity, Availability) beserta ancaman yang menyasarnya.',
      'Membedakan konsep enkripsi klasik (Caesar Cipher), Enkripsi Simetris, Enkripsi Asimetris (Public/Private Key), dan fungsi Hash.',
      'Mengidentifikasi serangan rekayasa sosial (phishing) serta menerapkan pertahanan berlapis (password kuat dan Autentikasi Dua Faktor / 2FA).',
      'Menerapkan prinsip integritas akademik, verifikasi fakta, perlindungan privasi, dan etika hak cipta saat memanfaatkan Kecerdasan Buatan (AI).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Analisis Data & Pemodelan Numerik: Pengolahan Dataset, Visualisasi & Validasi", setelah mengolah data berskala besar, tanggung jawab penting berikutnya adalah melindungi keutuhan dan kerahasiaan data tersebut serta bersikap etis dalam ekosistem kecerdasan buatan. Pengetahuan keamanan siber dan verifikasi fakta AI ini krusial agar setiap pelajar aman dari peretasan akun sekolah, kebocoran data pribadi, maupun kesalahan informasi otomatis (halusinasi AI).',
    detailedSections: [
      {
        heading: '1. Triad Keamanan Informasi (CIA) & Ancaman Siber Sehari-hari',
        body:
          'Seluruh arsitektur pertahanan keamanan siber bertumpu pada tiga pilar yang dikenal sebagai Triad CIA:\n• Confidentiality (Kerahasiaan): Memastikan data sensitif hanya dapat dibaca pihak yang berwenang melalui enkripsi dan kontrol izin akses (ancaman: pencurian akun, penyadapan Wi-Fi publik).\n• Integrity (Keutuhan): Menjamin data tidak dimodifikasi, dirusak, atau dipalsukan selama penyimpanan maupun pengiriman (ancaman: manipulasi nilai rapor atau perubahan file tanpa izin; dicegah dengan checksum/hashing).\n• Availability (Ketersediaan): Memastikan sistem dan data selalu dapat diakses tepat waktu saat dibutuhkan pengguna sah (ancaman: serangan DDoS yang membanjiri server hingga lumpuh, atau ransomware yang mengunci akses file).\n\nSerangan paling sering terhadap pelajar bukan peretasan rumit, melainkan Social Engineering seperti Phishing (tautan palsu menyerupai laman login resmi bank/sekolah untuk memancing korban mengetikkan kata sandi secara sukarela). Perlindungan paling efektif adalah memeriksa domain URL resmi (HTTPS) dan mengaktifkan Autentikasi Dua Faktor (2FA / OTP / Authenticator App).',
        formulaOrNote: 'Triad CIA: Confidentiality (Enkripsi & Akses) · Integrity (Anti-Manipulasi / Hash) · Availability (Uptime & Anti-DDoS)',
      },
      {
        heading: '2. Prinsip Kriptografi: Enkripsi Simetris, Asimetris & Hashing',
        body:
          'Kriptografi mengubah teks asli yang terbaca (Plaintext) menjadi teks acak tersandi (Ciphertext) menggunakan algoritma kunci. Contoh historis paling sederhana adalah Caesar Cipher dengan pergeseran alfabet tetap (misal +3: A➔D, B➔E).\nPada sistem modern, terdapat dua kategori utama enkripsi dua arah (dapat didekripsi kembali) dan satu proses satu arah:\n1. Enkripsi Simetris (misal AES): Memakai SATU kunci rahasia yang sama untuk mengenkripsi dan mendekripsi; sangat cepat untuk file besar, tetapi berisiko saat membagikan kunci ke penerima.\n2. Enkripsi Asimetris (misal RSA): Menggunakan sepasang kunci matematis berbeda—Kunci Publik (dibagikan terbuka untuk mengenkripsi pesan atau memverifikasi tanda tangan digital) dan Kunci Privat (disimpan rahasia mutlak oleh pemilik untuk mendekripsi pesan). Teknologi inilah fondasi gembok HTTPS internet!\n3. Hashing (misal SHA-256): Fungsi SATU ARAH yang mengubah kata sandi menjadi sidik jari heksadesimal tetap dan tidak bisa dikembalikan ke teks aslinya—ideal untuk menyimpan kata sandi di server.',
        formulaOrNote: 'Simetris (1 Kunci Rahasia Bersama) vs Asimetris (Kunci Publik ➔ Enkripsi; Kunci Privat ➔ Dekripsi) | Hash = Satu Arah',
      },
      {
        heading: '3. Etika Digital & Pemanfaatan Bertanggung Jawab Kecerdasan Buatan (AI)',
        body:
          'Perkembangan Kecerdasan Buatan generatif membantu ringkasan maupun penelusuran ide, namun menuntut literasi etis yang ketat: (1) Jangan pernah mengunggah data pribadi (NIK, NISN, alamat rumah, sandi, maupun dokumen rahasia sekolah) ke layanan publik tak terpercaya; (2) Pahami fenomena "halusinasi AI"—sistem prediktif teks dapat menghasilkan kutipan jurnal atau rumus keliru dengan nada sangat meyakinkan, sehingga pelajar WAJIB memverifikasi setiap fakta ke sumber primer kredibel; dan (3) Jaga integritas akademik bebas plagiarisme serta hormati hak cipta karya kreatif orang lain.',
      },
    ],
    formulaSummary:
      'CIA: Confidentiality, Integrity, Availability | Caesar Shift +k | Simetris (1 Kunci) | Asimetris (Public/Private Key) | Hash (1 Arah) + 2FA',
    importantNote:
      'Bedakan Enkripsi dengan Hashing! Enkripsi bersifat dua arah (Ciphertext bisa dibuka kembali menjadi Plaintext dengan kunci yang tepat), sedangkan Hashing bersifat SATU ARAH (kata sandi di-hash saat login lalu hasil hash-nya dicocokkan dengan hash tersimpan di basis data).',
    keyPoints: [
      'Triad CIA melindungi kerahasiaan (enkripsi), keutuhan data (hash), dan ketersediaan layanan (backup/anti-DDoS).',
      'Enkripsi asimetris memisahkan Kunci Publik (untuk mengunci) dan Kunci Privat (untuk membuka) sehingga aman di jaringan terbuka.',
      'Autentikasi Dua Faktor (2FA) mencegah peretas masuk meski kata sandi pengguna sudah bocor akibat phishing.',
      'Penggunaan AI yang etis mewajibkan perlindungan privasi data pribadi, transparansi sitasi, dan verifikasi fakta terhadap halusinasi.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Enkripsi & Dekripsi Pesan Menggunakan Caesar Cipher Geser +3',
        known: 'Plaintext: "MIPA"; aturan Caesar Cipher maju +3 langkah pada alfabet A=0..Z=25.',
        asked: 'Ciphertext hasil enkripsi dan cara mendekripsi kembali pesan sandi "VPD".',
        question:
          'Dengan metode Caesar Cipher pergeseran maju +3 huruf (A➔D, B➔E, ..., X➔A, Y➔B, Z➔C), ubahlah kata "MIPA" menjadi ciphertext, lalu dekripsikan pesan rahasia "VPD" menjadi kata aslinya!',
        solution:
          '1. Enkripsi "MIPA" (geser maju +3):\n' +
          '   • M (+3: N, O, P) = P\n' +
          '   • I (+3: J, K, L) = L\n' +
          '   • P (+3: Q, R, S) = S\n' +
          '   • A (+3: B, C, D) = D\n' +
          '   • Ciphertext = "PLSD".\n' +
          '2. Dekripsi "VPD" (geser mundur -3):\n' +
          '   • V (-3: U, T, S) = S\n' +
          '   • P (-3: O, N, M) = M\n' +
          '   • D (-3: C, B, A) = A\n' +
          '   • Plaintext asli = "SMA".',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Audit Skenario Keamanan Kunci Asimetris & Identifikasi Pilar Triad CIA pada Insiden Sekolah',
        known: 'Kasus 1: Budi ingin mengirim laporan riset rahasia ke Guru Pembimbing Ani menggunakan kriptografi asimetris tanpa pernah bertemu langsung untuk bertukar kunci.\nKasus 2: Situs portal ujian sekolah mendadak tidak dapat dibuka karena dibanjiri 2 juta permintaan palsu per detik dari botnet.',
        asked: 'Kunci siapa yang dipakai Budi untuk mengenkripsi serta kunci siapa yang dipakai Ani membuka file, dan pilar CIA manakah yang diserang pada Kasus 2?',
        question:
          'Analisislah dua skenario keamanan siber berikut: (a) Budi ingin mengirim dokumen rahasia kepada Ibu Ani lewat internet memakai enkripsi asimetris. Kunci manakah yang harus digunakan Budi saat mengunci file, dan kunci manakah yang digunakan Ibu Ani saat membukanya? Mengapa bukan sebaliknya? (b) Ketika portal ujian dibanjiri jutaan permintaan akses palsu (DDoS) hingga siswa sah gagal login, pilar Triad CIA manakah yang langsung dilumpuhkan?',
        solution:
          '1. Analisis Kasus 1 (Kriptografi Asimetris):\n' +
          '   • Budi WAJIB mengenkripsi dokumen memakai KUNCI PUBLIK milik Ibu Ani (yang memang terbuka untuk umum).\n' +
          '   • Setelah tiba, hanya KUNCI PRIVAT milik Ibu Ani yang secara matematis mampu mendekripsi pesan tersebut.\n' +
          '   • Mengapa tidak memakai Kunci Privat Budi untuk mengunci kerahasiaan? Karena siapa pun yang memiliki Kunci Publik Budi (yang bebas diakses publik) dapat langsung membuka pesan tersebut—tidak lagi rahasia!\n' +
          '2. Analisis Kasus 2 (Serangan DDoS):\n' +
          '   • Serangan membanjiri server hingga macet melumpuhkan pilar AVAILABILITY (Ketersediaan Layanan), karena pengguna sah terhalang mengakses sistem ujian meskipun data nilai di dalamnya belum tentu dicuri atau diubah.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_inf4_1',
        type: 'pilihan_ganda',
        prompt:
          'Manakah di antara tindakan berikut yang paling efektif melindungi akun e-learning sekolah apabila kata sandi pengguna terlanjur bocor akibat tautan phishing?',
        options: [
          'Menggunakan huruf kecil semua pada sandi agar mudah diingat',
          'Mengaktifkan Autentikasi Dua Faktor (2FA / kode OTP aplikasi)',
          'Menonaktifkan verifikasi sertifikat HTTPS pada browser',
          'Memakai tanggal lahir sebagai kata sandi utama',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Autentikasi Dua Faktor (2FA) menuntut faktor kepemilikan perangkat kedua (OTP/authenticator) selain kata sandi sehingga pelaku pencurian sandi tetap tertolak.',
      },
      {
        id: 'pq_inf4_2',
        type: 'refleksi',
        prompt:
          'Mengapa situs web modern tidak menyimpan kata sandi pengguna dalam bentuk teks biasa maupun enkripsi dua arah di database, melainkan menyimpan nilai Hash?',
        answerKey:
          'Pembahasan: Karena fungsi Hash bersifat satu arah; bahkan jika database server diretas dan bocor, peretas tetap tidak dapat membalikkan nilai hash menjadi kata sandi teks asli pengguna secara langsung.',
      },
      {
        id: 'pq_inf4_3',
        type: 'refleksi',
        prompt:
          'Sebutkan dua langkah wajib yang harus dilakukan pelajar sebelum mencantumkan informasi atau referensi yang diperoleh dari chatbot AI ke dalam Karya Tulis Ilmiah!',
        answerKey:
          'Pembahasan: (1) Memverifikasi ulang kebenaran data dan keberadaan judul/tahun jurnal rujukan pada portal akademik resmi (mencegah halusinasi AI); dan (2) Menulis ulang dengan pemahaman sendiri serta mencantumkan sumber primer asli secara jujur.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Informatika, kita menutup rangkaian materi semester dengan Triad Keamanan Informasi CIA, cara kerja kriptografi simetris dan asimetris, pertahanan dua faktor terhadap phishing, serta etika memverifikasi informasi di era kecerdasan buatan.',
  }),
];
