import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const BIOLOGI_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_bio1',
    meetingNumber: 1,
    title: 'Struktur Organel Sel Eukariotik & Mekanisme Transpor Membran',
    subTopic: 'Mosaik Cair Fosfolipid Bilayer, Fungsi Organel Khusus, Difusi-Osmosis (Pasif) vs Pompa Na⁺/K⁺ (Aktif)',
    type: 'video',
    duration: '22 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menghubungkan ultrastruktur membran plasma model mosaik cair dengan sifat selektif permeabelnya.',
      'Membedakan peran organel sel hewan dan tumbuhan (retikulum endoplasma, badan Golgi, mitokondria, lisosom, plastida, vakuola).',
      'Menganalisis mekanisme transpor pasif (difusi sederhana, difusi terfasilitasi, osmosis) beserta dampak larutan hipotonik, isotonik, dan hipertonik.',
      'Menjelaskan mekanisme transpor aktif (pompa ion Na⁺/K⁺, endositosis, eksositosis) yang memerlukan energi hidrolisis ATP.',
    ],
    introBridge:
      'Pada pertemuan ke-1 Biologi Peminatan Kelas XI MIPA ini, kita mengawali kajian biologi seluler dengan membedah arsitektur organel sel eukariotik dan mekanisme keluar-masuknya zat melintasi membran plasma. Pemahaman transpor energi membran ini menjadi bekal mutlak sebelum mempelajari mesin metabolisme penghasil ATP pada Pertemuan ke-2. Dalam kehidupan sehari-hari, prinsip osmosis dan transpor membran menjelaskan mengapa sel darah merah pecah dalam air murni, mengapa sayuran layu segar kembali saat direndam air, serta cara kerja cairan infus medis.',
    detailedSections: [
      {
        heading: '1. Arsitektur Membran Mosaik Cair & Pembagian Tugas Organel Eukariotik',
        body:
          'Menurut model Mosaik Cair (Singer & Nicolson), membran sel tersusun atas dua lapis fosfolipid (fosfolipid bilayer) yang bersifat amfipatik: bagian kepala fosfat bersifat hidrofilik (suka air) menghadap cairan intrasel dan ekstrasel, sedangkan ekor asam lemak bersifat hidrofobik (takut air) saling berhadapan di bagian dalam. Di antara fosfolipid tertanam protein integral (saluran/kanal ion dan protein pembawa), protein perifer, kolesterol (penjaga fluiditas membran), dan rantai karbohidrat (glikoprotein/glikolipid) untuk pengenalan sel.\n\nDi dalam sitoplasma, organel bekerja sebagai pabrik terorganisasi: Nukleus menyimpan DNA cetak biru protein; Retikulum Endoplasma Kasar (REK) menyintesis protein sekretori sedangkan RE Halus menyintesis lipid dan detoksifikasi; Badan Golgi memodifikasi, memilah, dan mengepak vesikula; Mitokondria menghasilkan ATP; Lisosom (khas hewan) mencerna organel usang melalui enzim hidrolitik; sementara sel tumbuhan dilengkapi Dinding Sel selulosa, Kloroplas untuk fotosintesis, dan Vakuola Sentral besar untuk menjaga tekanan turgor.',
        bulletPoints: [
          'Molekul kecil nonpolar (O₂, CO₂) mudah menembus inti hidrofobik fosfolipid, sedangkan ion bermuatan dan glukosa memerlukan protein transpor.',
          'Lisosom banyak ditemukan pada sel fagosit seperti makrofag; sel tumbuhan memiliki vakuola untuk fungsi hidrolitik serupa.',
        ],
      },
      {
        heading: '2. Transpor Pasif: Difusi, Difusi Terfasilitasi & Osmosis Tanpa ATP',
        body:
          'Transpor pasif memindahkan zat menuruni gradien konsentrasi (dari konsentrasi tinggi ke rendah) secara spontan tanpa menggunakan ATP. Terdapat tiga mekanisme utama: (1) Difusi Sederhana untuk gas O₂/CO₂; (2) Difusi Terfasilitasi melalui protein saluran (akuaporin untuk air) atau protein pembawa (untuk glukosa dan asam amino); serta (3) Osmosis, yakni perpindahan molekul pelarut (air) melintasi membran selektif permeabel dari larutan berkonsentrasi zat terlarut rendah (HIPOTONIK, potensial air tinggi) menuju larutan berkonsentrasi zat terlarut tinggi (HIPERTONIK, potensial air rendah).\n\nEfek tonisitas terhadap sel berbeda nyata antara hewan dan tumbuhan:\n• Di larutan Hipotonik: sel hewan (eritrosit) membengkak hingga pecah (Lisis/Hemolisis), sedangkan sel tumbuhan membesar menekan dinding sel menjadi kuat dan segar (Turgid) tanpa pecah.\n• Di larutan Hipertonik: sel hewan mengerut (Krenasi), sedangkan sitoplasma dan membran sel tumbuhan menyusut terlepas dari dinding sel (Plasmolisis).',
        formulaOrNote: 'Osmosis: Air mengalir Hipotonik (encer) ➔ Hipertonik (pekat) | Hewan Hipotonik = Lisis; Hipertonik = Krenasi | Tumbuhan Hipertonik = Plasmolisis',
      },
      {
        heading: '3. Transpor Aktif: Pompa Ion 3Na⁺/2K⁺ & Transpor Makromolekul',
        body:
          'Banyak proses fisiologis—seperti mempertahankan muatan listrik saraf atau penyerapan glukosa di usus—memaksa sel memindahkan ion atau molekul MELAWAN gradien konsentrasi (dari rendah ke tinggi). Proses ini disebut Transpor Aktif dan mutlak membutuhkan energi kimia hasil pemecahan ATP menjadi ADP + Pᵢ.\n\nContoh klasik adalah Pompa Natrium-Kalium (Na⁺/K⁺-ATPase): setiap 1 molekul ATP yang dihidrolisis memompa 3 ion Na⁺ ke luar sel sekaligus memasukkan 2 ion K⁺ ke dalam sel, menjaga sel saraf tetap terpolarisasi. Untuk molekul berukuran amat besar seperti bakteri atau tetes nutrisi, membran melipat membentuk vesikula melalui Endositosis (Fagositosis untuk partikel padat, Pinositosis untuk cairan) dan melepaskan sekresi hormon/enzim keluar sel melalui Eksositosis.',
        formulaOrNote: 'Pompa Na⁺/K⁺: 1 ATP ➔ 3 Na⁺ keluar sel + 2 K⁺ masuk sel (melawan gradien elektrokimia)',
      },
    ],
    formulaSummary:
      'Transpor Pasif (ΔC tinggi ➔ rendah, 0 ATP): Difusi & Osmosis (Hipotonik ➔ Hipertonik) | Transpor Aktif (rendah ➔ tinggi, butuh ATP): Pompa 3Na⁺/2K⁺, Endositosis, Eksositosis',
    importantNote:
      'Jangan keliru mengartikan arah osmosis! Zat terlarut (garam/gula) tidak selalu berpindah; yang bergerak melewati membran semipermeabel saat osmosis adalah MOLEKUL AIR (pelarut) menuju sisi dengan kadar garam/gula lebih pekat.',
    keyPoints: [
      'Membran fosfolipid bilayer bersifat selektif permeabel berkat sifat amfipatik fosfolipid dan protein transpor.',
      'Osmosis memindahkan air dari daerah hipotonik menuju daerah hipertonik tanpa memerlukan ATP.',
      'Sel tumbuhan terlindungi dinding sel sehingga tidak lisis di larutan hipotonik, melainkan menjadi turgid.',
      'Pompa Na⁺/K⁺ mengeluarkan 3 Na⁺ dan memasukkan 2 K⁺ menggunakan energi 1 ATP untuk mempertahankan potensial membran.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Identifikasi Alur Sintesis Protein Sekretori & Arah Osmosis Kentang',
        known: 'Potongan umbi kentang (konsentrasi cairan sel ≈ sukrosa 0,3 M) direndam dalam dua gelas: Gelas A berisi akuades (0 M), Gelas B berisi sirup sukrosa 1,0 M.',
        asked: 'Perubahan massa dan tekstur kentang di kedua gelas serta alasan fisiologisnya.',
        question:
          'Dua potong silinder umbi kentang yang memiliki konsentrasi cairan sel setara sukrosa 0,3 M masing-masing dimasukkan ke Gelas A (air suling 0 M) dan Gelas B (larutan sukrosa pekat 1,0 M) selama 60 menit. Prediksikan perubahan berat dan kekakuan (turgor) kedua potongan kentang tersebut beserta mekanisme transportasinya!',
        solution:
          '1. Gelas A (Air suling 0 M bersifat HIPOTONIK terhadap cairan sel kentang 0,3 M):\n' +
          '   • Air berosmosis dari gelas ke dalam vakuola sel kentang menuruni gradien potensial air.\n' +
          '   • Hasil: Massa kentang BERTAMBAH dan teksturnya menjadi sangat keras/kaku (keadaan turgid) tanpa pecah karena ditahan dinding sel selulosa.\n' +
          '2. Gelas B (Sukrosa 1,0 M bersifat HIPERTONIK terhadap sel kentang 0,3 M):\n' +
          '   • Air keluar dari sel kentang menuju larutan sukrosa pekat.\n' +
          '   • Hasil: Massa kentang BERKURANG, tekstur lembek/layu, dan membran sel menyusut lepas dari dinding sel (mengalami plasmolisis).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Kasus Racun Sianida terhadap Pompa Na⁺/K⁺ & Infus Hipertonik Medis',
        known: 'Eksperimen pemberian inhibitor respirasi (sianida/ouabain) pada akson sel saraf yang sedang aktif memompa Na⁺/K⁺, serta kesalahan pemberian infus air murni pada pasien.',
        asked: 'Mengapa racun penghambat ATP menghentikan transpor aktif Na⁺/K⁺ tetapi TIDAK langsung menghentikan difusi sederhana gas O₂, serta bahaya infus akuades.',
        question:
          'Seorang peneliti meneteskan zat penghambat sintesis ATP mitokondria ke dalam kultur sel saraf hidup. Amati dan jelaskan: (a) Mengapa pompa ion Na⁺/K⁺ langsung berhenti bekerja sementara difusi gas O₂ tetap berlangsung normal? (b) Mengapa penyuntikan cairan infus di rumah sakit wajib memakai larutan NaCl 0,9% isotonik dan bukan akuades murni?',
        solution:
          '1. Analisis (a) Efek penghambat ATP:\n' +
          '   • Pompa Na⁺/K⁺ merupakan transpor aktif yang mengandalkan perubahan konformasi protein setelah fosforilasi gugus fosfat dari hidrolisis ATP. Tanpa ATP, pompa berhenti memompa melawan gradien sehingga gradien ion saraf perlahan runtuh.\n' +
          '   • Sebaliknya, difusi O₂ merupakan transpor pasif yang digerakkan murni oleh energi kinetik termal dan perbedaan gradien konsentrasi (tekanan parsial) sehingga tidak bergantung pada pasokan ATP seluler.\n' +
          '2. Analisis (b) Infus NaCl 0,9% vs Akuades:\n' +
          '   • Plasma darah memiliki tekanan osmotik setara NaCl 0,9% (isotonik). Jika pasien disuntik akuades (hipotonik), air segera masuk besar-besaran secara osmosis ke dalam sel darah merah yang tidak memiliki dinding sel, memicu pembengkakan hingga pecahnya membran eritrosit (hemolisis fatal).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bio1_1',
        type: 'pilihan_ganda',
        prompt:
          'Ketika sel darah merah (eritrosit) manusia dimasukkan ke dalam larutan garam NaCl 3% (hipertonik terhadap plasma darah 0,9%), peristiwa apakah yang akan teramati di bawah mikroskop?',
        options: [
          'Sel membengkak dan mengalami hemolisis',
          'Sel mengalami plasmolisis hingga dinding sel terlepas',
          'Sel mengkerut dan tampak berduri (krenasi) karena air keluar secara osmosis',
          'Tidak terjadi perpindahan air maupun perubahan bentuk sel',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C. Dalam larutan hipertonik 3%, air mengalir keluar dari sitoplasma eritrosit sehingga sel hewan mengerut (krenasi). Plasmolisis hanya terjadi pada sel berdinding sel (tumbuhan).',
      },
      {
        id: 'pq_bio1_2',
        type: 'refleksi',
        prompt:
          'Mengapa sel kelenjar pankreas yang aktif menyekresikan enzim pencernaan (protein) memiliki jumlah Retikulum Endoplasma Kasar, Badan Golgi, dan Mitokondria yang sangat melimpah?',
        answerKey:
          'Pembahasan: Ribosom pada RE Kasar menerjemahkan mRNA menjadi polipeptida enzim; Badan Golgi memodifikasi serta mengemas enzim ke dalam vesikula sekretori untuk eksositosis; dan Mitokondria memasok ATP untuk sintesis maupun pelepasan vesikula.',
      },
      {
        id: 'pq_bio1_3',
        type: 'refleksi',
        prompt:
          'Apa perbedaan mendasar antara difusi terfasilitasi melalui protein pembawa dengan transpor aktif menggunakan protein pembawa?',
        answerKey:
          'Pembahasan: Difusi terfasilitasi memindahkan zat searah gradien konsentrasi (tinggi ke rendah) tanpa energi ATP, sedangkan transpor aktif memompa zat melawan gradien konsentrasi (rendah ke tinggi) dengan mengonsumsi energi ATP.',
      },
    ],
    teacherVoiceScript:
      'Selamat datang pada pertemuan pertama Biologi Peminatan kelas 11. Hari ini kita membahas struktur membran mosaik cair, fungsi organel sel eukariotik, serta perbedaan krusial antara transpor pasif osmosis-difusi dengan transpor aktif yang memerlukan energi ATP.',
  }),

  defineRichChapter({
    id: 'ch_bio2',
    meetingNumber: 2,
    title: 'Metabolisme Sel: Enzim, Glikolisis & Siklus Krebs dalam Respirasi Aerob',
    subTopic: 'Sifat & Inhibisi Enzim (Kompetitif vs Non-Kompetitif), Tahap Glikolisis, Dekarboksilasi Oksidatif & Siklus Krebs',
    type: 'modul_pdf',
    duration: '28 Menit',
    completed: true,
    learningObjectives: [
      'Menjelaskan cara kerja enzim sebagai biokatalisator menurut teori Lock and Key serta Induced Fit dan faktor-faktor yang memengaruhinya.',
      'Membedakan mekanisme hambatan inhibitor kompetitif dan inhibitor non-kompetitif terhadap laju reaksi enzim.',
      'Merinci substrat masuk, lokasi seluler, dan produk neto tahap Glikolisis dan Dekarboksilasi Oksidatif (DO).',
      'Menghitung hasil energi langsung (ATP) maupun koenzim pembawa elektron (NADH, FADH₂) serta CO₂ dari dua putaran Siklus Krebs untuk 1 molekul glukosa.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Struktur Organel Sel Eukariotik & Mekanisme Transpor Membran", setelah memahami bagaimana glukosa masuk ke dalam sel dan pentingnya pasokan ATP bagi organel serta transpor aktif, pertemuan ke-2 ini membedah cara sel memanen energi ATP tersebut dari pemecahan glukosa melalui sistem Enzim dan tiga tahap awal Respirasi Aerob. Pemahaman kinetika enzim ini sangat relevan dalam dunia kedokteran dan bioteknologi, seperti cara kerja obat penawar keracunan metanol, antibiotik penghambat enzim bakteri, hingga suhu demam berbahaya yang dapat mendenaturasi enzim tubuh.',
    detailedSections: [
      {
        heading: '1. Enzim sebagai Biokatalisator & Mekanisme Inhibisi',
        body:
          'Enzim adalah protein katalis biologis yang mempercepat laju reaksi biokimia hingga jutaan kali lipat dengan cara MENURUNKAN energi aktivasi (Ea), tanpa ikut habis bereaksi maupun mengubah perubahan entalpi akhir. Enzim tersusun atas bagian protein termolabil (Apoenzim) dan komponen non-protein (Kofaktor ion logam atau Koenzim vitamin seperti NAD⁺/FAD) yang membentuk Holoenzim utuh.\n\nTerdapat dua model ikatan substrat pada Sisi Aktif enzim: model Lock and Key (bentuk sisi aktif kaku pas dengan substrat) dan model Induced Fit (sisi aktif bersifat fleksibel menyesuaikan diri saat substrat terikat). Aktivitas enzim sangat peka terhadap suhu (di atas suhu optimum ~37–40°C ikatan hidrogen putus memicu denaturasi permanen), pH optimum (pepsin lambung di pH ~2, amilase di pH ~7, tripsin di pH ~8), serta keberadaan inhibitor: Inhibitor Kompetitif mirip struktur substrat sehingga bersaing menduduki Sisi Aktif (dapat diatasi dengan memperbanyak substrat), sedangkan Inhibitor Non-Kompetitif menempel pada Sisi Alosterik lalu mengubah bentuk sisi aktif (tidak dapat diatasi meski substrat ditambah).',
        formulaOrNote: 'Holoenzim = Apoenzim (Protein) + Kofaktor/Koenzim | Enzim menurunkan Ea | Inhibitor Kompetitif (Sisi Aktif) vs Non-Kompetitif (Alosterik)',
      },
      {
        heading: '2. Tahap 1 & 2 Respirasi Aerob: Glikolisis dan Dekarboksilasi Oksidatif',
        body:
          'Respirasi aerob adalah pemecahan sempurna 1 molekul glukosa (C₆H₁₂O₆) secara bertahap dengan akseptor elektron akhir oksigen menghasilkan total energi terbesar. Dua tahap pertamanya berjalan berurutan sebagai berikut:\n• Tahap 1 — Glikolisis (berlangsung di SITOSOL/sitoplasma, tidak membutuhkan oksigen secara langsung): Memecah 1 molekul Glukosa (6 karbon) melalui 10 langkah enzimatik (memakai 2 ATP di awal lalu menghasilkan 4 ATP secara fosforilasi tingkat substrat). Hasil bersih (neto) untuk 1 glukosa adalah: 2 Asam Piruvat (3C) + 2 ATP (neto) + 2 NADH.\n• Tahap 2 — Dekarboksilasi Oksidatif / Reaksi Antara (berlangsung di MATRIKS MITOKONDRIA): Setiap piruvat (3C) melepaskan 1 gugus karboksil sebagai CO₂, teroksidasi membentuk NADH, dan berikatan dengan Koenzim A membentuk Asetil-KoA (2C). Karena 1 glukosa menghasilkan 2 piruvat, maka hasil neto DO per glukosa adalah: 2 Asetil-KoA + 2 CO₂ + 2 NADH.',
        formulaOrNote: 'Glikolisis (Sitosol): 1 Glukosa ➔ 2 Piruvat + 2 ATP + 2 NADH | DO (Matriks): 2 Piruvat ➔ 2 Asetil-KoA + 2 CO₂ + 2 NADH',
      },
      {
        heading: '3. Tahap 3 Respirasi Aerob: Siklus Krebs (Siklus Asam Sitrat)',
        body:
          'Dua molekul Asetil-KoA (2C) selanjutnya masuk ke Tahap 3: Siklus Krebs yang berlangsung di MATRIKS MITOKONDRIA. Setiap Asetil-KoA (2C) berkondensasi dengan senyawa penerima berkarbon empat, Asam Oksaloasetat (4C), membentuk Asam Sitrat (6C). Melalui serangkaian reaksi dekarboksilasi dan oksidasi siklik, 2 atom karbon dilepas sebagai 2 CO₂ hingga oksaloasetat (4C) teregenerasi kembali untuk siklus berikutnya.\n\nSatu kali putaran siklus (untuk 1 Asetil-KoA) menghasilkan 3 NADH, 1 FADH₂, 1 ATP (via GTP), dan 2 CO₂. Oleh karena 1 molekul glukosa menyumbang 2 Asetil-KoA (mengalami DUA KALI putaran Siklus Krebs), total hasil neto Siklus Krebs per 1 glukosa adalah: 6 NADH + 2 FADH₂ + 2 ATP + 4 CO₂. Perhatikan seluruh 6 atom karbon glukosa awal kini telah tuntas dilepas sebagai 2 CO₂ (dari DO) + 4 CO₂ (dari Siklus Krebs) = 6 CO₂!',
        bulletPoints: [
          'Hingga akhir Siklus Krebs, sel baru memperoleh 4 ATP langsung (2 dari Glikolisis + 2 dari Siklus Krebs), tetapi telah menimbun 10 NADH dan 2 FADH₂ yang kaya elektron berenergi tinggi untuk dipanen di tahap ke-4 (Pertemuan 3).',
          'Tahapan glikolisis terjadi di sitosol, sedangkan DO dan Siklus Krebs keduanya berlangsung di matriks mitokondria.',
        ],
      },
    ],
    formulaSummary:
      'Glikolisis: 2 Piruvat + 2 ATP + 2 NADH | DO: 2 Asetil-KoA + 2 CO₂ + 2 NADH | Siklus Krebs (2 putaran): 6 NADH + 2 FADH₂ + 2 ATP + 4 CO₂',
    importantNote:
      'Kesalahan hitungan klasik pada ujian: Mengisi tabel Siklus Krebs hanya dengan hasil SATU putaran (3 NADH, 1 FADH₂, 1 ATP, 2 CO₂) padahal pertanyaan menanyakan per 1 molekul GLUKOSA! Selalu kalikan dua hasil Siklus Krebs dan DO ketika basis awalnya adalah 1 molekul glukosa.',
    keyPoints: [
      'Enzim bekerja menurunkan energi aktivasi reaksi dan mengalami denaturasi permanen pada suhu ekstrem atau pH tidak sesuai.',
      'Inhibitor kompetitif bersaing di sisi aktif (bisa diatasi dengan menambah substrat), sedangkan non-kompetitif mengubah konformasi dari sisi alosterik.',
      'Glikolisis di sitosol menghasilkan neto 2 Piruvat, 2 ATP, dan 2 NADH tanpa memerlukan oksigen.',
      'Di matriks mitokondria, DO dan Siklus Krebs melepaskan total 6 CO₂ serta menghasilkan 2 ATP, 8 NADH, dan 2 FADH₂ tambahan.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Audit Produksi ATP Langsung, Koenzim Tereduksi & CO₂ dari 3 Molekul Glukosa',
        known: 'Jumlah substrat awal = 3 molekul glukosa menjalani Glikolisis, DO, dan Siklus Krebs secara sempurna.',
        asked: 'Total ATP langsung (tingkat substrat), NADH, FADH₂, dan molekul CO₂ yang dihasilkan hingga akhir Siklus Krebs.',
        question:
          'Jika sebanyak 3 molekul glukosa mengalami pemecahan aerob melalui tahap Glikolisis, Dekarboksilasi Oksidatif, dan Siklus Krebs, hitunglah jumlah total ATP langsung, NADH, FADH₂, serta gas CO₂ yang terbentuk sebelum memasuki rantai transpor elektron!',
        solution:
          '1. Hitung per 1 molekul glukosa terlebih dahulu:\n' +
          '   • Glikolisis: 2 ATP, 2 NADH, 0 CO₂.\n' +
          '   • Dekarboksilasi Oksidatif: 0 ATP, 2 NADH, 2 CO₂.\n' +
          '   • Siklus Krebs (2 putaran): 2 ATP, 6 NADH, 2 FADH₂, 4 CO₂.\n' +
          '   • Subtotal per 1 glukosa: 4 ATP langsung, 10 NADH, 2 FADH₂, dan 6 CO₂.\n' +
          '2. Kalikan 3 untuk 3 molekul glukosa:\n' +
          '   • ATP langsung = 3 × 4 = 12 ATP.\n' +
          '   • NADH = 3 × 10 = 30 NADH.\n' +
          '   • FADH₂ = 3 × 2 = 6 FADH₂.\n' +
          '   • Gas CO₂ = 3 × 6 = 18 molekul CO₂.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Interpretasi Kurva Kinetika Enzim Katalase pada Variasi Inhibitor & Suhu',
        known: 'Percobaan enzim katalase memecah H₂O₂ menjadi H₂O + O₂. Wadah 1 (kontrol 37°C, pH 7), Wadah 2 (ditambah zat X lalu ditambah H₂O₂ berlebih sehingga laju kembali normal), Wadah 3 (dipanaskan 80°C lalu didinginkan kembali ke 37°C).',
        asked: 'Identifikasi jenis inhibitor zat X dan prediksi gelembung O₂ pada Wadah 3.',
        question:
          'Dalam praktikum enzim katalase ekstrak hati ayam dengan substrat H₂O₂: pada Wadah 2, penambahan zat X menurunkan produksi gelembung O₂, tetapi laju reaksi pulih mendekati normal setelah konsentrasi H₂O₂ dinaikkan 4 kali lipat. Sementara pada Wadah 3, ekstrak hati dididihkan hingga 80°C lalu didinginkan kembali ke 37°C sebelum ditetesi H₂O₂. Analisislah jenis zat X serta prediksikan hasil percobaan pada Wadah 3!',
        solution:
          '1. Analisis Wadah 2 (Zat X): Penambahan substrat H₂O₂ berlebih berhasil memulihkan laju reaksi katalitik. Ini membuktikan zat X adalah INHIBITOR KOMPETITIF yang bersaing menduduki sisi aktif enzim secara reversibel sehingga kalah bersaing saat substrat jauh lebih banyak.\n' +
          '2. Analisis Wadah 3 (Pemanasan 80°C lalu didinginkan): Pada suhu 80°C, struktur tersier protein apoenzim katalase mengalami kerusakan ikatan kovalen lemah/hidrogen (DENATURASI IRREVERSIBEL). Mendinginkan kembali larutan ke 37°C TIDAK mengembalikan bentuk sisi aktif enzim yang telah menggumpal/rusak, sehingga tidak akan terbentuk gelembung O₂ sama sekali.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bio2_1',
        type: 'pilihan_ganda',
        prompt:
          'Tahapan respirasi aerob yang berlangsung di dalam matriks mitokondria dan menghasilkan 6 NADH, 2 FADH₂, 2 ATP, serta 4 CO₂ untuk setiap satu molekul glukosa adalah...',
        options: [
          'Glikolisis',
          'Dekarboksilasi Oksidatif',
          'Siklus Krebs (Asam Sitrat)',
          'Rantai Transpor Elektron',
        ],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (Siklus Krebs). Satu molekul glukosa menghasilkan 2 Asetil-KoA yang memutar Siklus Krebs dua kali sehingga dihasilkan total 6 NADH, 2 FADH₂, 2 ATP, dan 4 CO₂ di matriks mitokondria.',
      },
      {
        id: 'pq_bio2_2',
        type: 'refleksi',
        prompt:
          'Mengapa asam piruvat tidak bisa langsung masuk ke Siklus Krebs dan harus diubah dulu melalui Dekarboksilasi Oksidatif?',
        answerKey:
          'Pembahasan: Siklus Krebs hanya menerima substrat berkarbon dua (gugus asetil pada Asetil-KoA) untuk berkondensasi dengan oksaloasetat (4C) menjadi sitrat (6C). Oleh karena itu, piruvat (3C) harus melepaskan 1 atom karbonnya sebagai CO₂ dan mengikat Koenzim-A terlebih dahulu.',
      },
      {
        id: 'pq_bio2_3',
        type: 'refleksi',
        prompt:
          'Bagaimana cara membedakan inhibitor kompetitif dan inhibitor sianida (non-kompetitif) menggunakan percobaan penambahan kadar substrat secara bertahap?',
        answerKey:
          'Pembahasan: Pada inhibitor kompetitif, penambahan substrat berlebih akan meningkatkan peluang substrat menduduki sisi aktif sehingga laju reaksi maksimal (V_maks) tetap bisa tercapai. Pada inhibitor non-kompetitif, sisi aktif sudah berubah bentuk dari sisi alosterik sehingga berapapun substrat ditambahkan, V_maks tetap menurun.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua Biologi Peminatan, kita membedah peran enzim sebagai biokatalisator dan tiga tahap awal respirasi aerob: Glikolisis di sitosol, Dekarboksilasi Oksidatif, serta dua putaran Siklus Krebs di matriks mitokondria.',
  }),

  defineRichChapter({
    id: 'ch_bio3',
    meetingNumber: 3,
    title: 'Fosforilasi Oksidatif, Fermentasi Anaerob & Anabolisme Fotosintesis',
    subTopic: 'Rantai Transpor Elektron & Kemiosmosis ATP Sintase, Fermentasi Alkohol vs Asam Laktat & Reaksi Terang-Gelap Fotosintesis',
    type: 'video',
    duration: '26 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menjelaskan mekanisme Rantai Transpor Elektron (STE), gradien proton H⁺, peran oksigen sebagai akseptor akhir, dan perhitungan total 36–38 ATP respirasi aerob.',
      'Membedakan jalur fermentasi alkohol (ragi) dan fermentasi asam laktat (otot manusia) beserta perbedaan efisiensi ATP terhadap respirasi aerob.',
      'Merinci proses Reaksi Terang fotosintesis di tilakoid (fotosistem II & I, fotolisis air, produk ATP, NADPH, O₂).',
      'Menjelaskan tiga fase Siklus Calvin (Reaksi Gelap) di stroma kloroplas: Fiksasi CO₂ oleh RuBisCO, Reduksi, dan Regenerasi RuBP.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Metabolisme Sel: Enzim, Glikolisis & Siklus Krebs dalam Respirasi Aerob", pada pertemuan ke-3 ini kita menyelesaikan panen energi terbesar dari 10 NADH dan 2 FADH₂ melalui Fosforilasi Oksidatif, membandingkannya dengan jalur darurat tanpa oksigen (Fermentasi), lalu membalik alurnya menuju Anabolisme Fotosintesis pada tumbuhan hijau. Pengetahuan ini menjelaskan mengapa otot terasa pegal dan kram setelah lari cepat (akumulasi asam laktat), cara ragi mengembangkan adonan roti, serta bagaimana tumbuhan memproduksi glukosa dan oksigen penopang kehidupan bumi.',
    detailedSections: [
      {
        heading: '1. Fosforilasi Oksidatif (STE & Kemiosmosis) vs Fermentasi Anaerob',
        body:
          'Pada tahap ke-4 respirasi aerob yang berlangsung di KRISTA (membran dalam mitokondria), seluruh 10 NADH dan 2 FADH₂ dari Pertemuan 2 menyerahkan elektron berenergi tinggi ke kompleks protein sitokrom Rantai Transpor Elektron. Energi aliran elektron digunakan memompa ion H⁺ dari matriks ke ruang antar-membran, menciptakan gradien proton yang mendorong aliran balik H⁺ melewati turbin enzim ATP Sintase (proses Kemiosmosis). Di ujung rantai, OKSIGEN (O₂) bertindak sebagai akseptor elektron dan proton terakhir membentuk molekul air (H₂O).\n\nDengan konversi teoretis 1 NADH ≈ 3 ATP dan 1 FADH₂ ≈ 2 ATP, STE memanen 10(3) + 2(2) = 34 ATP (atau ~32 ATP jika memperhitungkan biaya transfer NADH sitosol pada sel eukariotik), sehingga total bersih respirasi aerob mencapai 36–38 ATP per 1 glukosa. Sebaliknya, ketika sel kekurangan O₂, jalur berhenti di glikolisis dengan regenerasi NAD⁺ melalui Fermentasi di sitosol yang hanya menghasilkan 2 ATP:\n• Fermentasi Alkohol (pada ragi Saccharomyces): Piruvat ➔ Asetaldehida (+ CO₂) ➔ Etanol.\n• Fermentasi Asam Laktat (pada sel otot/bakteri yogurt): Piruvat langsung direduksi oleh NADH menjadi Asam Laktat (tanpa melepas CO₂).',
        formulaOrNote: 'STE (Krista): 10 NADH + 2 FADH₂ + O₂ ➔ 32–34 ATP + H₂O | Total Aerob: 36–38 ATP | Anaerob/Fermentasi: hanya 2 ATP',
      },
      {
        heading: '2. Reaksi Terang Fotosintesis di Membran Tilakoid Kloroplas',
        body:
          'Berkebalikan dengan katabolisme yang memecah glukosa, Anabolisme (Fotosintesis) menyusun molekul kompleks glukosa dari CO₂ dan H₂O menggunakan energi foton matahari: 6 CO₂ + 6 H₂O —(cahaya/klorofil)→ C₆H₁₂O₆ + 6 O₂. Fotosintesis terbagi dua reaksi berkesinambungan: Reaksi Terang di membran tilakoid (grana) dan Reaksi Gelap di stroma.\n\nPada Reaksi Terang jalur non-siklik: foton cahaya mengeksitasi elektron pada Fotosistem II (P680) sehingga terjadi Fotolisis Air (2 H₂O → 4 H⁺ + 4 e⁻ + O₂↑). Elektron mengalir melalui rantai pembawa ke Fotosistem I (P700), menghasilkan energi kimia sementara berupa ATP (fotofosforilasi) dan koenzim tereduksi NADPH, serta membebaskan gas OKSIGEN sebagai produk samping dari pemecahan air!',
        formulaOrNote: 'Reaksi Terang (Tilakoid): Cahaya + H₂O + ADP + NADP⁺ ➔ ATP + NADPH + O₂↑',
      },
      {
        heading: '3. Reaksi Gelap (Siklus Calvin) di Stroma Kloroplas',
        body:
          'ATP dan NADPH hasil Reaksi Terang langsung dialirkan menuju cairan Stroma untuk menggerakkan Siklus Calvin (dapat berlangsung tanpa cahaya langsung selama pasokan ATP dan NADPH masih ada). Siklus Calvin berjalan dalam tiga fase utama:\n1. Fiksasi Karbon: Enzim RuBisCO mengikat gas CO₂ ke molekul berkarbon lima RuBP membentuk senyawa 6C labil yang segera terpecah menjadi dua molekul 3-fosfogliserat (PGA).\n2. Reduksi: ATP memberi energi fosfat dan NADPH mendonorkan elektron untuk mereduksi PGA menjadi gliseraldehida-3-fosfat (PGAL / G3P); untuk membentuk 1 molekul glukosa (6C), dibutuhkan 6 putaran fiksasi CO₂ yang menyisakan 2 molekul PGAL sebagai bahan baku glukosa.\n3. Regenerasi RuBP: Sebagian besar PGAL disusun ulang kembali menjadi RuBP menggunakan ATP tambahan agar siklus pengikatan karbon dapat berulang terus.',
        formulaOrNote: 'Siklus Calvin (Stroma): 6 CO₂ + 18 ATP + 12 NADPH ➔ 1 Glukosa (C₆H₁₂O₆) + Regenerasi RuBP',
      },
    ],
    formulaSummary:
      'Aerob Total: C₆H₁₂O₆ + 6O₂ ➔ 6CO₂ + 6H₂O + 36–38 ATP | Fermentasi Laktat/Alkohol: 2 ATP | Fotosintesis: 6CO₂ + 6H₂O ➔ C₆H₁₂O₆ + 6O₂',
    importantNote:
      'Pertanyaan ujian yang sangat sering menipu: "Dari manakah asal gas Oksigen (O₂) yang dilepaskan tumbuhan saat berfotosintesis?" Jawabannya BUKAN dari pemecahan CO₂, melainkan mutlak berasal dari FOTOLISIS MOLEKUL AIR (H₂O) pada Reaksi Terang di tilakoid!',
    keyPoints: [
      'Rantai Transpor Elektron di krista mitokondria menghasilkan 32–34 ATP dan membutuhkan O₂ sebagai akseptor elektron terakhir membentuk H₂O.',
      'Fermentasi anaerob hanya memanen 2 ATP dari glikolisis; fermentasi alkohol melepas CO₂ sedangkan fermentasi asam laktat tidak melepas CO₂.',
      'Reaksi Terang di tilakoid memecah air menjadi O₂ sekaligus memproduksi ATP dan NADPH untuk menggerakkan Siklus Calvin.',
      'Reaksi Gelap (Siklus Calvin) di stroma mengikat CO₂ melalui enzim RuBisCO melalui fase Fiksasi, Reduksi, dan Regenerasi RuBP.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Perbandingan Produksi ATP Aerob vs Anaerob & Sumber Produk Fotosintesis',
        known: 'Seorang atlet membakar 2 mol glukosa secara aerob sempurna (38 ATP/mol pada model klasik) dibandingkan dengan kerja otot anaerob menghasilkan 2 ATP/mol.',
        asked: 'Selisih energi ATP dan produk samping kimia pada kedua kondisi.',
        question:
          'Bandingkan jumlah ATP dan produk akhir yang dihasilkan dari pemecahan 2 molekul glukosa oleh sel otot melalui respirasi aerob sempurna (asumsi 38 ATP per glukosa) dengan kondisi kekurangan oksigen (fermentasi asam laktat)!',
        solution:
          '1. Kondisi Aerob Sempurna (2 glukosa): Total energi = 2 × 38 = 76 ATP (rincian: 4 ATP Glikolisis + 4 ATP Siklus Krebs + 68 ATP dari STE untuk 20 NADH dan 4 FADH₂), serta menghasilkan 12 CO₂ dan 12 H₂O.\n' +
          '2. Kondisi Anaerob Fermentasi Asam Laktat (2 glukosa): Siklus Krebs dan STE terhenti karena ketiadaan akseptor O₂. Sel hanya mendapat ATP dari Glikolisis = 2 × 2 = 4 ATP, dan piruvat diubah menjadi 4 molekul asam laktat tanpa membebaskan gas CO₂.\n' +
          '3. Kesimpulan: Efisiensi respirasi aerob 19 kali lebih tinggi (selisih 72 ATP lebih banyak per 2 glukosa) dibanding fermentasi.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Dampak Penutupan Stomata Siang Terik & Racun Pembuka Membran Mitokondria',
        known: 'Kasus A: Tumbuhan C3 menutup rapat stomatanya di tengah siang terik. Kasus B: Zat DNP (dinitrofenol) membuat membran dalam mitokondria bocor terhadap ion proton H⁺.',
        asked: 'Dampak spesifik pada laju Siklus Calvin (Kasus A) dan perbandingan konsumsi O₂ terhadap sintesis ATP STE (Kasus B).',
        question:
          'Analisislah dua fenomena biokimia berikut: (a) Mengapa penutupan stomata tumbuhan saat kekeringan siang hari membuat Siklus Calvin terhenti meskipun cahaya matahari sangat melimpah? (b) Jika senyawa kimia DNP membuat membran dalam mitokondria (krista) bocor sehingga ion H⁺ langsung merembes masuk ke matriks tanpa melewati enzim ATP Sintase, apa yang terjadi pada sintesis ATP dan suhu tubuh sel?',
        solution:
          '1. Analisis (a) Penutupan Stomata:\n' +
          '   • Cahaya terik tetap memacu Reaksi Terang menghasilkan ATP dan NADPH, namun menutupnya stomata menghalangi masuknya gas CO₂ ke ruang antar-sel daun.\n' +
          '   • Ketiadaan CO₂ menghentikan fase Fiksasi Karbon oleh enzim RuBisCO di stroma (bahkan memicu fotorespirasi yang boros energi), sehingga Siklus Calvin gagal menyintesis PGAL/glukosa.\n' +
          '2. Analisis (b) Kebocoran Proton oleh DNP:\n' +
          '   • Aliran elektron STE masih berjalan dan konsumsi O₂ tetap tinggi, namun gradien proton H⁺ runtuh sebelum melewati turbin ATP Sintase.\n' +
          '   • Akibatnya produksi ATP kemiosmosis anjlok drastis, sementara seluruh energi bebas dari oksidasi NADH/FADH₂ terbuang langsung sebagai PANAS (meningkatkan suhu tubuh secara berbahaya).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bio3_1',
        type: 'pilihan_ganda',
        prompt:
          'Pada eksperimen Ingenhousz menggunakan tumbuhan air Hydrilla yang disinari cahaya matahari langsung, gelembung gas yang terkumpul di ujung corong kaca berasal dari proses...',
        options: [
          'Fiksasi CO₂ pada Siklus Calvin di stroma',
          'Fotolisis molekul H₂O oleh Fotosistem II di membran tilakoid',
          'Reduksi asam fosfogliserat (PGA) menjadi PGAL',
          'Regenerasi RuBP menggunakan molekul NADPH',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Gelembung gas tersebut adalah oksigen (O₂) yang dihasilkan oleh fotolisis air (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) selama Reaksi Terang berlangsung di membran tilakoid.',
      },
      {
        id: 'pq_bio3_2',
        type: 'refleksi',
        prompt:
          'Apa fungsi utama pengubahan asam piruvat menjadi asam laktat atau etanol pada proses fermentasi apabila langkah itu sendiri tidak menghasilkan ATP tambahan?',
        answerKey:
          'Pembahasan: Langkah reduksi piruvat bertujuan mengoksidasi kembali NADH menjadi NAD⁺. Tanpa regenerasi pasokan NAD⁺ bebas, tahap glikolisis juga akan ikut macet dan sel gagal memperoleh 2 ATP daruratnya.',
      },
      {
        id: 'pq_bio3_3',
        type: 'refleksi',
        prompt:
          'Mengapa Reaksi Gelap disebut tidak bergantung cahaya secara langsung, namun tetap akan berhenti bila tumbuhan disimpan di ruang gelap berminggu-minggu?',
        answerKey:
          'Pembahasan: Enzim Siklus Calvin tidak menyerap foton, tetapi mutlak membutuhkan suplai ATP dan NADPH yang hanya diproduksi oleh Reaksi Terang yang digerakkan energi cahaya.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Biologi Peminatan, kita menuntaskan metabolisme seluler mulai dari panen 34 ATP di rantai transpor elektron, jalur darurat fermentasi, hingga kebalikannya yaitu anabolisme fotosintesis melalui reaksi terang di tilakoid dan Siklus Calvin di stroma.',
  }),

  defineRichChapter({
    id: 'ch_bio4',
    meetingNumber: 4,
    title: 'Pola Hereditas Mendel: Hukum Segregasi, Persilangan Dihibrid & Penyimpangan Semu',
    subTopic: 'Hukum Mendel I & II, Perhitungan Gamet 2ⁿ, Persilangan Dihibrid (9:3:3:1) & Kriptomeri-Epistasis-Polimeri',
    type: 'kuis',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Menghitung jumlah variasi dan susunan jenis gamet yang dibentuk individu heterozigot menggunakan rumus 2ⁿ.',
      'Menerapkan Hukum Mendel I (Segregasi Bebas) pada persilangan monohibrid dan uji silang (test cross).',
      'Menerapkan Hukum Mendel II (Asortasi Bebas) untuk memprediksi rasio genotip dan fenotip (9:3:3:1) pada persilangan dihibrid.',
      'Membedakan pola penyimpangan semu Hukum Mendel—Atavisme (9:3:3:1), Kriptomeri (9:3:4), Epistasis-Hipostasis (12:3:1), Komplementer (9:7), dan Polimeri (15:1).',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Fosforilasi Oksidatif, Fermentasi Anaerob & Anabolisme Fotosintesis", setelah memahami bagaimana sel mengolah energi untuk hidup dan membelah, pada pertemuan ke-4 ini kita masuk ke bidang Genetika: bagaimana sifat-sifat biologis diwariskan dari induk kepada keturunannya menurut Hukum Gregor Mendel dan interaksi antargen (Penyimpangan Semu). Prinsip pemuliaan genetika ini dimanfaatkan langsung dalam perakitan varietas padi unggul tahan hama, persilangan anggrek hias bernilai ekonomi tinggi, hingga konseling genetika penyakit bawaan keluarga.',
    detailedSections: [
      {
        heading: '1. Hukum Mendel I & II serta Penentuan Jenis Gamet',
        body:
          'Gregor Mendel merumuskan dua hukum pewarisan sifat dari eksperimen kacang kapri (Pisum sativum):\n• Hukum Mendel I (Hukum Segregasi Bebas): Pada pembentukan gamet (meiosis), sepasang alel yang mengendalikan suatu sifat (misal Aa) berpisah secara bebas sehingga setiap gamet hanya menerima satu alel (A atau a). Persilangan monohibrid sesama F₁ heterozigot (Aa × Aa) menghasilkan rasio genotip AA : Aa : aa = 1 : 2 : 1 dan rasio fenotip dominan : resesif = 3 : 1.\n• Hukum Mendel II (Hukum Asortasi Bebas / Pengelompokan Bebas): Saat pembentukan gamet untuk dua atau lebih sifat berbeda yang terletak pada kromosom berlainan, alel-alel memisah dan berpasangan secara bebas. Jumlah kombinasi gamet dihitung cepat dengan rumus 2ⁿ, dengan n = banyaknya pasangan gen heterozigot! Misalnya individu AaBbCC memiliki 2 pasang heterozigot (Aa dan Bb) sehingga menghasilkan 2² = 4 macam gamet: ABC, AbC, aBC, abC.',
        formulaOrNote: 'Jumlah Macam Gamet = 2ⁿ (n = jumlah alel heterozigot) | Dihibrid F₁ × F₁ (AaBb × AaBb) ➔ F₂ = 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb',
      },
      {
        heading: '2. Konsep Penyimpangan Semu Hukum Mendel (Interaksi Gen Non-Alelik)',
        body:
          'Pada beberapa sifat di alam, dua pasang gen non-alelik bekerja sama mengendalikan SATU sifat fenotip yang sama (interaksi epistasis/komplementer). Walaupun rasio F₂ tampak berubah dari 9:3:3:1, jika angka-angkanya dijumlahkan tetap bernilai 16 kombinasi sehingga tetap tunduk pada Hukum Mendel II (disebut "Penyimpangan Semu"):\n1. Kriptomeri (bunga Linaria maroccana, A_B_ ungu : A_bb merah : aaB_/aabb putih) ➔ Rasio F₂ = 9 : 3 : 4. Gen B (basa) tersembunyi bila tidak bertemu antosianin dominan A.\n2. Epistasis & Hipostasis Dominan (kulit gandum/labu, A menutupi B) ➔ Rasio F₂ = 12 : 3 : 1. Kehadiran minimal satu gen A sudah memunculkan fenotip A terlepas dari status gen B.\n3. Komplementer (saling melengkapi, misal pembentuk pigmen atau bisu-tuli) ➔ Rasio F₂ = 9 : 7 (fenotip normal muncul hanya jika dominan A dan B hadir bersamaan: A_B_).\n4. Polimeri (banyak gen ganda bersifat kumulatif, misal warna merah gandum atau warna kulit) ➔ Rasio F₂ = 15 (memiliki minimal satu alel dominan) : 1 (semua resesif aabb).',
        formulaOrNote: '9:3:4 = Kriptomeri | 12:3:1 = Epistasis Dominan | 9:7 = Komplementer | 15:1 = Polimeri | 9:3:3:1 (4 fenotip baru) = Atavisme',
      },
      {
        heading: '3. Teknik Cepat Menyelesaikan Persilangan Tanpa Bagan Punnett 16 Kotak',
        body:
          'Untuk genotip induk kompleks (misal AaBbCc × AabbCc), menggambar kotak Punnett amat lambat dan rawan salah tulis. Gunakan metode Probabilitas Perkalian Cabang per Lokus: pecah persilangan menjadi masing-masing lokus monohibrid yang independen (Aa × Aa; Bb × bb; Cc × Cc), tentukan peluang fenotip atau genotip tiap lokus, lalu KALIKAN peluang masing-masing lokus tersebut. Uji silang (Test Cross) dilakukan dengan menyilangkan individu berfenotip dominan yang belum diketahui genotipnya dengan individu homozigot resesif (aabb) untuk memastikan apakah induk tersebut galur murni atau heterozigot.',
      },
    ],
    formulaSummary:
      'Gamet = 2ⁿ | Dihibrid = 9:3:3:1 | Kriptomeri = 9:3:4 | Epistasis Dominan = 12:3:1 | Komplementer = 9:7 | Polimeri = 15:1',
    importantNote:
      'Jangan menghafal huruf gen secara kaku! Kriptomeri dan Epistasis bisa memakai huruf berbeda tergantung soal (misal M/m dan P/p atau H/h dan K/k). Selalu perhatikan keterangan interaksi mana yang menutup atau saling melengkapi pada soal terlebih dahulu.',
    keyPoints: [
      'Jumlah macam gamet bergantung pada jumlah lokus heterozigot melalui rumus 2ⁿ.',
      'Persilangan dihibrid sesama F₁ (AaBb × AaBb) menghasilkan 16 kombinasi dengan pola dasar 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb.',
      'Penyimpangan semu tetap berjumlah total 16 satuan kombinasi F₂ karena alel masih berpisah bebas sesuai Hukum Mendel II.',
      'Metode perkalian peluang per lokus monohibrid jauh lebih cepat dan akurat untuk soal persilangan 3 sifat beda (trihibrid).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Persilangan Kriptomeri Bunga Linaria maroccana',
        known: 'Gen A = antosianin, a = tanpa pigmen; Gen B = sitoplasma basa, b = sitoplasma asam. Warna: A_B_ (Ungu), A_bb (Merah), aa__ (Putih). Induk disilangkan: AaBb (Ungu) × Aabb (Merah).',
        asked: 'Perbandingan persentase fenotip keturunan yang dihasilkan (Ungu : Merah : Putih).',
        question:
          'Bunga Linaria maroccana berwarna ungu (AaBb) disilangkan dengan bunga berwarna merah (Aabb). Jika diketahui gen A menghasilkan antosianin dan gen B menyebabkan suasana basa sehingga bunga berwarna ungu (sedangkan tanpa B menjadi merah, dan tanpa A tetap putih), tentukan rasio persentase keturunan berwarna Ungu, Merah, dan Putih!',
        solution:
          '1. Pecah persilangan per lokus independen:\n' +
          '   • Lokus A: Aa × Aa ➔ ¾ A_ dan ¼ aa.\n' +
          '   • Lokus B: Bb × bb ➔ ½ Bb dan ½ bb.\n' +
          '2. Kalikan peluang tiap fenotip:\n' +
          '   • Ungu (A_B_) = ¾ × ½ = 3/8 = 37,5%.\n' +
          '   • Merah (A_bb) = ¾ × ½ = 3/8 = 37,5%.\n' +
          '   • Putih (aaB_ + aabb = aa__) = ¼ × 1 = 2/8 = 25%.\n' +
          '3. Rasio fenotip akhir = Ungu : Merah : Putih = 3 : 3 : 2 (37,5% : 37,5% : 25%).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Epistasis Dominan pada Jumlah Panen Tanaman Gandum & Uji Silang',
        known: 'Gen H (hitam) epistasis terhadap gen K (kuning); hhk = putih. Disilangkan HhKk × HhKk menghasilkan total 640 biji gandum.',
        asked: 'Taksiran jumlah biji masing-masing berwarna Hitam, Kuning, dan Putih, serta fenotip hasil test cross HhKk × hhkk.',
        question:
          'Pada persilangan gandum berkulit hitam (HhKk) dengan sesamanya (HhKk), diketahui alel H (hitam) bersifat epistasis dominan terhadap alel K (kuning), sedangkan homozigot resesif hhkk berwarna putih. Apabila dari persilangan tersebut diperoleh 640 butir biji keturunan, berapakah perkiraan jumlah biji yang berkulit kuning? Lalu bagaimana rasio fenotip jika HhKk diuji silang dengan gandum putih hhkk?',
        solution:
          '1. Pola interaksi Epistasis Dominan (HhKk × HhKk) menghasilkan F₂:\n' +
          '   • 9 H_K_ + 3 H_kk = 12 Hitam (asal ada H, warna K tertutup).\n' +
          '   • 3 hhK_ = 3 Kuning (H tidak ada, sehingga K tampil).\n' +
          '   • 1 hhkk = 1 Putih.\n' +
          '2. Jumlah biji kuning dari 640 butir = (3 / 16) × 640 = 120 butir biji kuning.\n' +
          '3. Analisis Test Cross (HhKk × hhkk):\n' +
          '   • Gamet HhKk: HK, Hk, hK, hk; Gamet hhkk: hanya hk.\n' +
          '   • Kombinasi anak: 1 HhKk (Hitam) : 1 Hhkk (Hitam) : 1 hhKk (Kuning) : 1 hhkk (Putih).\n' +
          '   • Rasio fenotip uji silang = 2 Hitam : 1 Kuning : 1 Putih (50% Hitam : 25% Kuning : 25% Putih).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bio4_1',
        type: 'pilihan_ganda',
        prompt:
          'Persilangan antara dua tanaman bisu-tuli bergenotip CcPp × CcPp (interaksi komplementer: individu dapat mendengar normal hanya jika memiliki minimal satu gen C dan satu gen P sekaligus) akan menghasilkan peluang keturunan berfenotip normal sebesar...',
        options: ['1/16', '3/16', '7/16', '9/16'],
        correctIndex: 3,
        answerKey:
          'Jawaban: D (9/16). Interaksi komplementer CcPp × CcPp menghasilkan rasio Normal (C_P_) : Bisu-tuli (C_pp + ccP_ + ccpp) = 9 : 7, sehingga peluang anak normal adalah 9/16.',
      },
      {
        id: 'pq_bio4_2',
        type: 'refleksi',
        prompt:
          'Berapa macam gamet yang dapat dibentuk oleh individu bergenotip AaBBCcDdEE? Tuliskan alasannya!',
        answerKey:
          'Pembahasan: Terdapat 3 pasangan gen heterozigot (Aa, Cc, dan Dd), sementara BB dan EE homozigot. Maka jumlah variasi gametnya adalah 2³ = 8 macam gamet.',
      },
      {
        id: 'pq_bio4_3',
        type: 'refleksi',
        prompt:
          'Apa perbedaan paling mencolok antara peristiwa Epistasis Dominan (12:3:1) dengan Polimeri (15:1) dalam mengendalikan ekspresi fenotip?',
        answerKey:
          'Pembahasan: Pada Epistasis Dominan satu gen dominan menutupi ekspresi gen non-alelik lain yang berbeda sifat warna (menghasilkan 3 kelas fenotip 12:3:1); sedangkan pada Polimeri kedua pasang gen memiliki pengaruh sifat yang sama dan kumulatif sehingga hanya resesif ganda (1/16) yang tampil berbeda.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Biologi Peminatan, kita membedah pola pewarisan sifat Hukum Mendel satu dan dua, cara menghitung variasi gamet dua pangkat n, serta membedakan ragam penyimpangan semu seperti kriptomeri, epistasis, komplementer, dan polimeri.',
  }),
];
