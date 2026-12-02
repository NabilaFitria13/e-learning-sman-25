import { CourseChapter } from '../../types';
import { defineRichChapter } from './lessonBuilder';

export const FISIKA_LESSONS: CourseChapter[] = [
  defineRichChapter({
    id: 'ch_f1',
    meetingNumber: 1,
    title: 'Dinamika Gerak: Diagram Benda Bebas (Free Body Diagram)',
    subTopic: 'Identifikasi Gaya Berat, Gaya Normal, Tegangan Tali, Gaya Gesek & Penguraian Vektor Bidang Miring',
    type: 'video',
    duration: '20 Menit',
    completed: true,
    videoUrl: '/videos/lesson_video_1.mp4',
    learningObjectives: [
      'Mengidentifikasi seluruh gaya kontak (N, T, f) dan gaya tak sentuh (gaya berat w) yang bekerja pada suatu sistem partikel.',
      'Menggambar Diagram Benda Bebas (Free Body Diagram) secara terisolasi dan konsisten dengan sumbu gerak benda.',
      'Menguraikan vektor gaya berat pada bidang miring bersudut θ menjadi komponen sejajar bidang (mg sin θ) dan tegak lurus bidang (mg cos θ).',
      'Membedakan gaya gesek statis (f_s) dengan gaya gesek kinetis (f_k) serta menentukan syarat ambang gerak benda.',
    ],
    introBridge:
      'Pada pertemuan ke-1 Fisika Peminatan Kelas XI MIPA ini, kita membangun fondasi utama dinamika mekanika klasik: Diagram Benda Bebas (Free Body Diagram / FBD). Sebelum menghitung percepatan, tegangan tali, atau energi sistem pada pertemuan-pertemuan selanjutnya, peserta didik wajib terampil memetakan gaya secara visual dan matematis. Keterampilan ini merupakan inti kerja insinyur sipil saat menghitung kekuatan jembatan, desain sabuk pengaman kendaraan, hingga analisis kestabilan lereng jalan raya agar kendaraan tidak tergelincir.',
    detailedSections: [
      {
        heading: '1. Konsep Isolasi Sistem & Jenis Gaya Mekanika Utama',
        body:
          'Diagram Benda Bebas adalah representasi skematis sebuah benda yang diisolasi (dipisahkan) dari seluruh lingkungan sekitarnya, lalu setiap interaksi luar digambarkan sebagai anak panah vektor gaya yang berpangkal di pusat massa benda. Kesalahan paling sering dalam dinamika terjadi bukan karena salah berhitung aljabar, melainkan karena terlewat menggambar satu vektor gaya atau tertukar antara gaya aksi dengan gaya reaksi (Hukum III Newton bekerja pada dua benda berbeda, sehingga hanya gaya YANG BEKERJA PADA benda tinjauan yang digambar di FBD benda tersebut).\n\nEmpat gaya fundamental pada mekanika SMA meliputi: (1) Gaya Berat (w = m·g), yaitu tarikan gravitasi bumi yang selalu berarah vertikal tegak lurus menuju pusat bumi, bukan mengikuti kemiringan bidang; (2) Gaya Normal (N), gaya tekan permukaan yang selalu tegak lurus bidang sentuh menjauhi permukaan; (3) Gaya Tegangan Tali (T), gaya tarik sepanjang tali fleksibel yang selalu menjauhi titik ikat benda; dan (4) Gaya Gesek (f), gaya kontak sejajar permukaan yang melawan kecenderungan arah gerak relatif benda.',
        bulletPoints: [
          'w (Gaya Berat, satuan Newton / N) = m (kg) × g (m/s²), arah selalu vertikal ke bawah.',
          'N (Gaya Normal, N): bukan selalu sama dengan w; besar N menyesuaikan keseimbangan gaya tegak lurus permukaan.',
          'T (Tegangan Tali, N): pada katrol licin tak bermassa, besar T sepanjang satu utas tali bernilai seragam.',
          'f_s ≤ μ_s·N menahan benda tetap diam; f_k = μ_k·N bekerja saat benda sudah meluncur (umumnya μ_k < μ_s).',
        ],
      },
      {
        heading: '2. Teknik Rotasi Sumbu Koordinat & Penguraian Vektor Bidang Miring',
        body:
          'Saat menganalisis benda di atas bidang miring bersudut elevasi θ terhadap lantai horizontal, mempertahankan sumbu koordinat mendatar-vertikal sangat merepotkan karena percepatan benda terjadi menyusuri kemiringan. Oleh karena itu, sumbu koordinat Kartesius diputar sebesar sudut θ sehingga sumbu-x sejajar dengan permukaan bidang miring (searah kemungkinan gerak), sedangkan sumbu-y tegak lurus bidang miring (segaris dengan gaya normal N).\n\nPada koordinat baru ini, gaya normal N sudah berada tepat di sumbu-y positif, namun gaya berat w membentuk sudut θ terhadap sumbu-y negatif. Melalui kesebangunan segitiga siku-siku antara sudut kemiringan bidang dan sudut apit vektor w terhadap garis normal, gaya berat w diuraikan menjadi dua komponen ortogonal: w_x = m·g·sin θ (sejajar bidang, menarik benda menuruni lereng) dan w_y = m·g·cos θ (menekan permukaan bidang secara tegak lurus).',
        formulaOrNote: 'w_x = m·g·sin θ (sejajar bidang) | w_y = m·g·cos θ (tegak lurus bidang) | ΣF_y = 0 ➔ N = m·g·cos θ (tanpa gaya luar vertikal)',
      },
      {
        heading: '3. Prosedur Analisis Kasus & Identifikasi Gaya Gesek Statis Maksimum',
        body:
          'Untuk memastikan gambar FBD langsung siap diturunkan menjadi persamaan gerak Hukum Newton, ikuti tiga langkah baku: (a) Tentukan benda tinjauan dan gambar konturnya secara terpisah; (b) Gambar seluruh vektor gaya beserta arah dan simbol variabelnya; (c) Tentukan arah kecenderungan gerak untuk menetapkan arah gaya gesek yang berlawanan. Apabila terdapat gaya dorong atau tarik eksternal membentuk sudut α terhadap bidang, uraikan pula gaya tersebut ke sumbu-x dan sumbu-y sebelum menjumlahkan ΣF_y = 0 untuk menghitung N. Ingat bahwa gaya gesek statis bersifat menyesuaikan diri (f_s = F_tarik) hingga mencapai batas maksimum f_s,maks = μ_s·N.',
      },
    ],
    formulaSummary:
      'w = m·g (N) | w_x = m·g·sin θ | w_y = m·g·cos θ | N = m·g·cos θ ± F_y | f_s,maks = μ_s·N | f_k = μ_k·N (m: kg, g: m/s², μ: tak berdimensi)',
    importantNote:
      'Perhatian: Gaya Normal (N) dan Gaya Berat (w) BUKAN pasangan aksi-reaksi karena keduanya bekerja pada benda yang sama! Selain itu, selalu gunakan sin θ untuk komponen sejajar lereng dan cos θ untuk komponen tekan bidang saat θ diukur terhadap lantai horizontal.',
    keyPoints: [
      'FBD mengisolasi satu benda dan hanya memuat gaya-gaya yang bekerja langsung pada benda tersebut.',
      'Pada bidang miring sudut θ terhadap horizontal: w_x = m·g·sin θ dan w_y = m·g·cos θ.',
      'Jika ada gaya tarik ke atas atau tekan ke bawah, nilai Gaya Normal N berubah sehingga memengaruhi gaya gesek maksimal.',
      'Benda tepat akan bergerak ketika komponen gaya penggerak menyamai gaya gesek statis maksimum μ_s·N.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Penguraian Vektor Gaya pada Bidang Miring Licin',
        known: 'Massa balok m = 4 kg; sudut kemiringan bidang licin θ = 30°; percepatan gravitasi g = 10 m/s².',
        asked: 'Besar gaya berat total (w), komponen gaya berat sejajar bidang (w_x), dan gaya normal (N).',
        question:
          'Sebuah balok bermassa 4 kg diletakkan di atas bidang miring licin dengan sudut kemiringan 30° terhadap lantai horizontal (g = 10 m/s²). Tentukan besar gaya berat total, komponen gaya berat yang menarik balok menuruni bidang, serta gaya normal yang dikerjakan bidang terhadap balok!',
        solution:
          '1. Hitung gaya berat total: w = m·g = 4 kg × 10 m/s² = 40 N berarah vertikal ke bawah.\n' +
          '2. Uraikan gaya berat terhadap sumbu miring (θ = 30°):\n' +
          '   • Komponen sejajar bidang: w_x = m·g·sin 30° = 40 × 0,5 = 20 N (mengarah turun sepanjang bidang).\n' +
          '   • Komponen tegak lurus bidang: w_y = m·g·cos 30° = 40 × (½√3) = 20√3 N ≈ 34,64 N.\n' +
          '3. Karena balok tidak menembus bidang ataupun melayang, ΣF_y = 0 ➔ N - w_y = 0 ➔ N = 20√3 N ≈ 34,64 N.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Evaluasi Ambang Gerak Balok dengan Gaya Tarik Bersudut pada Bidang Miring Kasar',
        known: 'm = 5 kg; θ = 37° (sin 37° = 0,6; cos 37° = 0,8); μ_s = 0,4; g = 10 m/s²; gaya tekan tegak lurus permukaan ke arah bidang F_tekan = 10 N.',
        asked: 'Apakah balok tetap diam atau mulai meluncur menuruni bidang miring? Buktikan secara kuantitatif.',
        question:
          'Sebuah peti bermassa 5 kg berada di bidang miring kasar bersudut 37° (sin 37° = 0,6; cos 37° = 0,8; μ_s = 0,4; g = 10 m/s²). Seseorang menekan peti secara tegak lurus terhadap permukaan bidang miring dengan gaya F_tekan = 10 N agar peti tidak tergelincir. Buktikan melalui analisis FBD apakah peti mampu bertahan diam atau tetap meluncur turun!',
        solution:
          '1. Hitung gaya berat penggerak turun lereng: w_x = m·g·sin 37° = 5 × 10 × 0,6 = 30 N.\n' +
          '2. Hitung gaya normal total akibat beban w_y dan gaya tekan luar (keduanya menekan bidang): ΣF_y = 0 ➔ N = w_y + F_tekan = (m·g·cos 37°) + 10 = (5 × 10 × 0,8) + 10 = 40 + 10 = 50 N.\n' +
          '3. Hitung gaya gesek statis maksimum penahan gerak: f_s,maks = μ_s · N = 0,4 × 50 N = 20 N (arah ke atas lereng).\n' +
          '4. Bandingkan gaya penggerak vs penahan: w_x (30 N) > f_s,maks (20 N). Karena komponen berat sejajar bidang masih lebih besar dari gesekan statis maksimum, peti TETAP MELUNCUR menuruni bidang miring.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f1_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah peti 5 kg berada di bidang miring bersudut 37° (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Jika peti ditarik ke atas sejajar bidang oleh tali bertegangan T, gaya-gaya manakah yang bekerja pada sumbu tegak lurus bidang miring?',
        options: [
          'Gaya berat m·g·sin 37° = 30 N dan gaya gesek kinetis',
          'Gaya normal N ke atas bidang dan komponen berat m·g·cos 37° = 40 N ke bawah bidang',
          'Gaya tegangan tali T dan gaya berat m·g = 50 N',
          'Hanya gaya tegangan tali T dan gaya gesek statis',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pada sumbu tegak lurus bidang miring (sumbu-y), hanya terdapat Gaya Normal (N) dan komponen gaya berat m·g·cos 37° = 5 × 10 × 0,8 = 40 N karena tali bekerja sejajar bidang (sumbu-x).',
      },
      {
        id: 'pq_f1_2',
        type: 'refleksi',
        prompt:
          'Mengapa nilai Gaya Normal (N) pada bidang miring bersudut θ selalu lebih kecil dibandingkan gaya beratnya (m·g) ketika tidak ada gaya vertikal tambahan?',
        answerKey:
          'Pembahasan: Karena bidang miring hanya menahan sebagian beban gravitasi melalui komponen tegak lurus w_y = m·g·cos θ. Untuk 0° < θ < 90°, nilai cos θ selalu kurang dari 1, sehingga N = m·g·cos θ < m·g.',
      },
      {
        id: 'pq_f1_3',
        type: 'refleksi',
        prompt:
          'Jika sebuah balok diam di atas lantai datar didorong gaya mendatar 15 N dan f_s,maks = 25 N, berapakah besar gaya gesek yang sebenarnya bekerja saat itu?',
        answerKey:
          'Pembahasan: Gaya gesek yang bekerja adalah 15 N (bukan 25 N). Selama benda belum bergerak, gaya gesek statis menyesuaikan diri sama persis dengan gaya dorong agar ΣF = 0.',
      },
    ],
    teacherVoiceScript:
      'Selamat pagi siswa kelas 11 MIPA. Pada pertemuan pertama Fisika Peminatan, kita membedah Diagram Benda Bebas atau Free Body Diagram. Sebelum menghitung percepatan apa pun, gambar seluruh vektor gaya dengan akurat: gaya berat mg ke pusat bumi, gaya normal tegak lurus permukaan, tegangan tali, dan gaya gesek. Pada bidang miring sudut teta, uraikan gaya berat menjadi mg sin teta sejajar lereng dan mg cos teta tegak lurus lereng.',
  }),

  defineRichChapter({
    id: 'ch_f2',
    meetingNumber: 2,
    title: 'Dinamika Gerak: Analisis Gerak Benda pada Bidang Miring Kasar & Sistem Katrol',
    subTopic: 'Penerapan FBD dengan Hukum II Newton (ΣF = m·a), Koefisien Gesek Kinetis & Tegangan Tali Katrol',
    type: 'modul_pdf',
    duration: '25 Menit',
    completed: true,
    learningObjectives: [
      'Menerjemahkan Diagram Benda Bebas dari Pertemuan ke-1 ke dalam persamaan kuantitatif Hukum II Newton (ΣF = m·a).',
      'Menghitung percepatan benda pada bidang miring kasar dengan memperhitungkan gaya gesek kinetis f_k = μ_k·N.',
      'Menentukan arah gerak, percepatan sistem, serta gaya tegangan tali (T) pada sistem dua benda yang terhubung melalui katrol licin.',
      'Menemukan sudut kritis tan θ = μ_s sebagai syarat benda tepat mulai bergerak pada bidang miring.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-1: "Dinamika Gerak: Diagram Benda Bebas (Free Body Diagram)", pada pertemuan ke-2 ini kita mengubah sketsa vektor gaya menjadi persamaan gerak kuantitatif menggunakan Hukum II Newton (ΣF = m·a). Pemahaman interaksi gaya gesek dan sistem katrol ini diaplikasikan langsung dalam perancangan sistem lift gedung bertingkat, derek konstruksi (crane), serta sistem konveyor tambang pada kemiringan tertentu.',
    detailedSections: [
      {
        heading: '1. Formulasi Hukum II Newton pada Bidang Miring Kasar',
        body:
          'Setelah seluruh vektor gaya diuraikan ke sumbu-x (sejajar bidang) dan sumbu-y (tegak lurus bidang) seperti yang dipelajari pada Pertemuan 1, kita terapkan Hukum II Newton. Jika suatu benda meluncur menuruni bidang miring kasar dengan koefisien gesek kinetis μ_k, gaya gesek kinetis f_k = μ_k·N mengarah ke atas lereng melawan arah gerak turun. Dengan memilih arah gerak turun sebagai arah positif, resultan gaya sepanjang bidang adalah ΣF_x = w_x - f_k = m·g·sin θ - μ_k·m·g·cos θ.\n\nSesuai Hukum II Newton ΣF_x = m·a, kita memperoleh m·g·(sin θ - μ_k·cos θ) = m·a. Menariknya, faktor massa m pada kedua ruas saling meniadakan sehingga percepatan luncur bebas massa dirumuskan sebagai a = g·(sin θ - μ_k·cos θ). Sebaliknya, jika benda didorong atau ditembakkan ke atas lereng, komponen w_x maupun f_k sama-sama mengarah ke bawah lereng melawan gerak sehingga benda mengalami perlambatan a = -g·(sin θ + μ_k·cos θ).',
        formulaOrNote: 'Turun lereng: a = g·(sin θ - μ_k·cos θ) | Naik lereng (perlambatan): a = -g·(sin θ + μ_k·cos θ) | Sudut kritis mulai bergerak: tan θ_kritis = μ_s',
        bulletPoints: [
          'Percepatan gerak turun lereng pada bidang miring kasar tanpa gaya luar tidak bergantung pada massa benda.',
          'Jika sudut kemiringan bidang dinaikkan perlahan hingga benda tepat akan meluncur, berlaku mg sin θ = μ_s·mg cos θ ➔ tan θ = μ_s.',
        ],
      },
      {
        heading: '2. Analisis Sistem Terhubung Katrol Licin (Atwood & Bidang Miring)',
        body:
          'Dalam kasus dua balok (m_A dan m_B) yang dihubungkan seutas tali tak elastis melalui katrol licin bermassa diabaikan, kendala kinematis memastikan kedua benda menempuh perpindahan sama besar dalam selang waktu yang sama, sehingga besar percepatan (a) dan besar gaya tegangan tali (T) di kedua sisi katrol bernilai sama. Langkah pertama adalah memprediksi arah gerak sistem dengan membandingkan gaya penggerak potensial di masing-masing sisi katrol (misalnya w_Ax terhadap w_B).\n\nApabila gaya penggerak sisi A lebih besar dari gaya penahan sisi B dan gaya gesek statis maksimum, sistem bergerak dengan percepatan tunggal:\nΣF_sistem = (m_A + m_B)·a ➔ a = (ΣF_searah gerak - ΣF_melawan gerak) / (m_A + m_B). Untuk menentukan besar gaya tegangan tali T, tinjau kembali Diagram Benda Bebas salah satu benda secara terpisah (misal balok B yang bergerak vertikal: T - w_B = m_B·a jika naik, atau w_B - T = m_B·a jika turun).',
        formulaOrNote: 'a_sistem = (F_penggerak - F_penahan - f_k) / (m_A + m_B) | T ditentukan dari FBD satu benda: ΣF_benda = m_benda·a',
      },
      {
        heading: '3. Verifikasi Konsistensi Arah & Kasus Benda Diam pada Sistem Katrol',
        body:
          'Waspadai kasus jebakan ketika selisih gaya penggerak antara dua sisi katrol lebih kecil daripada gaya gesek statis maksimum pada benda yang berada di atas meja atau bidang miring. Dalam situasi tersebut, percepatan sistem bernilai a = 0 (sistem tetap diam), dan tegangan tali tepat sama dengan beban pengimbang T = w_gantung, sementara gaya gesek statis cukup menahan selisih gaya yang ada (bukan bernilai f_s,maks). Selalu lakukan uji ambang gerak terlebih dahulu sebelum memakai μ_k!',
      },
    ],
    formulaSummary:
      'ΣF = m·a | a_turun = g(sin θ - μ_k·cos θ) | a_katrol = (w_Ax - f_k - w_B)/(m_A + m_B) | T - m_B·g = m_B·a (jika B naik) (a: m/s², T: N, m: kg)',
    importantNote:
      'Kesalahan klasik: Menghitung tegangan tali T dengan menganggap T = m_B·g saat sistem sedang dipercepat! Ingat, T = m_B·g hanya berlaku jika sistem diam atau bergerak dengan kecepatan konstan (a = 0). Jika B dipercepat ke atas, T > w_B; jika B dipercepat ke bawah, T < w_B.',
    keyPoints: [
      'Gunakan Diagram Benda Bebas setiap benda untuk menurunkan persamaan ΣF_x = m·a pada arah gerak.',
      'Pada bidang miring kasar ke bawah: a = g·(sin θ - μ_k·cos θ); saat bergerak ke atas: a = -g·(sin θ + μ_k·cos θ).',
      'Percepatan sistem katrol dihitung dengan membagi gaya penggerak neto oleh massa total (m_A + m_B).',
      'Selalu uji apakah sistem benar-benar bergerak menggunakan f_s,maks = μ_s·N sebelum menghitung percepatan dengan μ_k.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Percepatan & Tegangan Tali pada Bidang Miring Kasar dengan Katrol',
        known: 'm_A = 6 kg di bidang miring θ = 37° (sin 37° = 0,6; cos 37° = 0,8); μ_k = 0,25; m_B = 2 kg tergantung vertikal; g = 10 m/s².',
        asked: 'Percepatan sistem (a) dan besar gaya tegangan tali (T).',
        question:
          'Balok A bermassa 6 kg berada di bidang miring kasar sudut 37° (sin 37° = 0,6; cos 37° = 0,8) dengan koefisien gesek kinetis μ_k = 0,25. Balok A dihubungkan tali melalui katrol licin ke balok B bermassa 2 kg yang tergantung vertikal. Jika sistem dilepaskan dari keadaan diam dan balok A meluncur turun (g = 10 m/s²), hitung percepatan sistem dan tegangan talinya!',
        solution:
          '1. Gaya penggerak pada A menuruni lereng: w_Ax = m_A·g·sin 37° = 6 × 10 × 0,6 = 36 N.\n' +
          '2. Gaya normal dan gesek kinetis pada A: N_A = m_A·g·cos 37° = 6 × 10 × 0,8 = 48 N ➔ f_k = μ_k·N_A = 0,25 × 48 = 12 N (mengarah ke atas lereng melawan luncuran).\n' +
          '3. Gaya berat penahan B: w_B = m_B·g = 2 × 10 = 20 N.\n' +
          '4. Percepatan sistem: a = (w_Ax - f_k - w_B) / (m_A + m_B) = (36 - 12 - 20) / (6 + 2) = 4 / 8 = 0,5 m/s².\n' +
          '5. Tinjau balok B yang bergerak naik: T - w_B = m_B·a ➔ T = 20 + (2 × 0,5) = 21 N.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Uji Kestabilan Sistem Katrol & Prediksi Arah Gerak Menggunakan Koefisien Gesek Statis',
        known: 'Balok A (m_A = 5 kg) di meja datar kasar (μ_s = 0,5; μ_k = 0,3) terhubung katrol ke balok B di ujung meja (m_B). Skenario 1: m_B = 2 kg; Skenario 2: m_B = 4 kg; g = 10 m/s².',
        asked: 'Perbandingan besar gaya gesek yang bekerja, percepatan sistem, dan tegangan tali pada kedua skenario.',
        question:
          'Sebuah balok A (5 kg) diletakkan di atas meja horizontal kasar (μ_s = 0,5; μ_k = 0,3) dan dihubungkan tali melalui katrol licin di tepi meja dengan beban gantung B (g = 10 m/s²). Bandingkan keadaan gerak, gaya gesek, serta tegangan tali apabila: (a) m_B = 2 kg, dan (b) m_B = 4 kg!',
        solution:
          '1. Hitung gaya gesek statis maksimum A di meja datar: N_A = m_A·g = 50 N ➔ f_s,maks = μ_s·N_A = 0,5 × 50 = 25 N; f_k = μ_k·N_A = 0,3 × 50 = 15 N.\n' +
          '2. Skenario (a) m_B = 2 kg: Gaya penarik w_B = 20 N. Karena w_B (20 N) < f_s,maks (25 N), sistem TETAP DIAM (a = 0 m/s²). Tegangan tali T = w_B = 20 N, dan gaya gesek statis yang bekerja f_s = 20 N.\n' +
          '3. Skenario (b) m_B = 4 kg: w_B = 40 N > f_s,maks (25 N), sehingga sistem BERGERAK dan berlaku gesek kinetis f_k = 15 N.\n' +
          '   • Percepatan: a = (w_B - f_k) / (m_A + m_B) = (40 - 15) / (5 + 4) = 25 / 9 ≈ 2,78 m/s².\n' +
          '   • Tegangan tali (tinjau B turun): w_B - T = m_B·a ➔ T = 40 - 4(25/9) = 260/9 ≈ 28,89 N.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f2_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah balok bermassa 2 kg meluncur turun pada bidang miring kasar sudut 53° (sin 53° = 0,8; cos 53° = 0,6) dengan μ_k = 0,5 dan g = 10 m/s². Berapakah percepatan luncur balok tersebut?',
        options: ['3,0 m/s²', '4,0 m/s²', '5,0 m/s²', '8,0 m/s²'],
        correctIndex: 2,
        answerKey:
          'Jawaban: C (5,0 m/s²). a = g·(sin 53° - μ_k·cos 53°) = 10 × (0,8 - 0,5 × 0,6) = 10 × (0,8 - 0,3) = 5,0 m/s².',
      },
      {
        id: 'pq_f2_2',
        type: 'refleksi',
        prompt:
          'Mengapa dua benda bermassa berbeda (misal 2 kg dan 10 kg) dari bahan yang sama akan menuruni bidang miring kasar bersudut sama dengan percepatan identik?',
        answerKey:
          'Pembahasan: Baik gaya penggerak (mg sin θ) maupun gaya gesek kinetis (μ_k·mg cos θ) berbanding lurus dengan massa m, sehingga saat dibagi massa inersia m menurut Hukum II Newton (a = ΣF/m), faktor m saling meniadakan.',
      },
      {
        id: 'pq_f2_3',
        type: 'refleksi',
        prompt:
          'Pada sistem katrol vertikal sederhana (pesawat Atwood) dengan m₁ > m₂ yang sedang bergerak, apakah tegangan tali T lebih besar dari berat m₂·g? Jelaskan alasannya!',
        answerKey:
          'Pembahasan: Ya, T > m₂·g karena benda m₂ mengalami percepatan ke atas (T - m₂·g = m₂·a > 0), sedangkan T < m₁·g agar benda m₁ dapat dipercepat ke bawah.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kedua ini kita melanjutkan Diagram Benda Bebas menjadi perhitungan kuantitatif Hukum Kedua Newton pada bidang miring kasar dan sistem katrol. Perhatikan bagaimana koefisien gesek statis menentukan apakah benda mulai bergerak, lalu bagaimana percepatan dan tegangan tali dihitung dari pembagian gaya neto terhadap massa total sistem.',
  }),

  defineRichChapter({
    id: 'ch_f3',
    meetingNumber: 3,
    title: 'Usaha dan Energi: Konsep Usaha oleh Gaya Konstan & Teorema Usaha-Energi Kinetik',
    subTopic: 'Perkalian Titik Gaya-Perpindahan, Usaha Positif/Negatif/Nol & Perubahan Energi Kinetik',
    type: 'video',
    duration: '25 Menit',
    completed: false,
    videoUrl: '/videos/lesson_video_2.mp4',
    learningObjectives: [
      'Menghitung usaha oleh gaya konstan yang membentuk sudut α terhadap vektor perpindahan (W = F·s·cos α).',
      'Mengidentifikasi kasus usaha positif, usaha negatif, dan usaha nol dari diagram gaya benda.',
      'Menghitung usaha total sebagai jumlah skalar usaha tiap gaya maupun usaha dari gaya resultan.',
      'Menerapkan Teorema Usaha-Energi Kinetik (W_total = ΔEk = ½m·v₂² - ½m·v₁²) untuk menentukan kelajuan atau jarak pengereman.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-2: "Dinamika Gerak: Analisis Gerak Benda pada Bidang Miring Kasar & Sistem Katrol", pada pertemuan ke-3 ini kita beralih dari pendekatan vektor gaya-percepatan ke pendekatan skalar Usaha dan Energi. Metode usaha-energi sangat ampuh menganalisis perubahan kelajuan benda saat menempuh lintasan lengkung atau pengereman kendaraan tanpa harus menghitung waktu tempuh terlebih dahulu—konsep kunci di balik perancangan sistem rem ABS mobil dan analisis tabrakan.',
    detailedSections: [
      {
        heading: '1. Definisi Usaha oleh Gaya Konstan & Makna Sudut Apit α',
        body:
          'Dalam bahasa sehari-hari, mendorong tembok sekuat tenaga terasa melelahkan, tetapi dalam fisika usaha yang dilakukan bernilai nol apabila tembok tidak mengalami perpindahan. Secara formal, Usaha (Work, simbol W, satuan SI: Joule = N·m = kg·m²/s²) oleh gaya konstan F terhadap benda yang berpindah sejauh s didefinisikan sebagai perkalian skalar (dot product) vektor gaya dan vektor perpindahan: W = F · s · cos α, di mana α adalah sudut apit antara arah vektor F dan arah perpindahan s.\n\nNilai cos α mengklasifikasikan usaha menjadi tiga kasus penting: (a) Usaha Positif (0° ≤ α < 90°, misalnya gaya tarik searah gerak) menambah energi gerak benda; (b) Usaha Nol (α = 90° atau s = 0, misalnya gaya normal N pada lintasan datar/miring atau gaya sentripetal pada gerak melingkar) tidak mengubah besar kelajuan benda; dan (c) Usaha Negatif (90° < α ≤ 180°, misalnya gaya gesek kinetis f_k yang berlawanan perpindahan α = 180° sehingga W_f = -f_k·s) mengurangi energi gerak benda dan mengubahnya menjadi kalor.',
        formulaOrNote: 'W = F·s·cos α | W_gesek = -f_k·s | W_total = ΣW_i = (ΣF_searah)·s (1 Joule = 1 N·m)',
      },
      {
        heading: '2. Usaha Grafik Gaya vs Posisi & Usaha oleh Berbagai Gaya pada Bidang Miring',
        body:
          'Apabila gaya tidak konstan melainkan berubah terhadap posisi F(x), besar usaha pada selang perpindahan x₁ hingga x₂ sama dengan luas daerah di bawah kurva grafik F terhadap x (misalnya luas trapesium atau segitiga, atau pada gaya pegas W = ½k·Δx²). Sementara pada lintasan bidang miring sepanjang s dengan ketinggian vertikal h = s·sin θ, usaha gaya berat saat benda turun sejauh s adalah W_w = (m·g·sin θ)·s = +m·g·h, usaha gaya normal W_N = 0 karena N selalu tegak lurus lintasan, dan usaha gaya gesek adalah W_f = -μ_k·(m·g·cos θ)·s.',
        bulletPoints: [
          'Usaha merupakan besaran skalar sehingga penjumlahan usaha total tinggal menjumlahkan secara aljabar: W_total = W_1 + W_2 + ... (perhatikan tanda positif dan negatifnya).',
          'Luas daerah di bawah kurva F–x di atas sumbu-x bernilai positif, sedangkan di bawah sumbu-x bernilai negatif.',
        ],
      },
      {
        heading: '3. Penurunan & Aplikasi Teorema Usaha-Energi Kinetik',
        body:
          'Dari Hukum II Newton (ΣF = m·a) dan persamaan kinematika v₂² = v₁² + 2·a·s, diperoleh a·s = ½(v₂² - v₁²). Mengalikan kedua ruas dengan massa m menghasilkan ΣF · s = ½·m·v₂² - ½·m·v₁². Karena ruas kiri adalah usaha total W_total dan ½·m·v² merupakan Energi Kinetik (Ek), kita mendapatkan Teorema Usaha-Energi Kinetik: W_total = ΔEk = Ek₂ - Ek₁.\n\nTeorema ini menyatakan bahwa usaha neto oleh seluruh gaya yang bekerja pada partikel tepat sama dengan perubahan energi kinetiknya. Apabila jarak pengereman mobil diuji pada kelajuan dua kali lipat (2v₁), energi kinetiknya menjadi empat kali lipat (4Ek₁), sehingga dengan gaya rem konstan jarak hentinya menjadi empat kali lebih jauh.',
        formulaOrNote: 'Ek = ½·m·v² (Joule) | W_total = ΔEk = ½·m·(v₂² - v₁²)',
      },
    ],
    formulaSummary:
      'W = F·s·cos α | Ek = ½·m·v² | W_total = W_F + W_w + W_f = ΔEk = ½·m·(v₂² - v₁²) (W, Ek: Joule; F: N; s: m; m: kg; v: m/s)',
    importantNote:
      'Ingat selalu bahwa W_total adalah usaha oleh RESULTAN gaya (termasuk gaya gesek dan komponen gaya berat jika ada), bukan hanya gaya dorong! Dan ketika kelajuan kendaraan naik 2× lipat, jarak pengereman minimum meningkat 2² = 4× lipat karena Ek sebanding dengan v².',
    keyPoints: [
      'Usaha bersifat skalar: W = F·s·cos α bernilai nol jika gaya tegak lurus perpindahan (seperti gaya normal N).',
      'Gaya gesek selalu menghasilkan usaha negatif W_f = -f_k·s karena sudutnya 180° terhadap arah perpindahan.',
      'Pada grafik F–s, besar usaha sama dengan luas area antara kurva dan sumbu perpindahan s.',
      'Teorema Usaha-Energi Kinetik (W_total = ΔEk) memudahkan pencarian kecepatan akhir maupun gaya pengereman rata-rata.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Usaha Gaya Tarik, Gaya Gesek & Kelajuan Akhir Benda',
        known: 'm = 4 kg; v₁ = 0 m/s; μ_k = 0,25; g = 10 m/s²; F = 30 N mendatar; perpindahan s = 5 m.',
        asked: 'Usaha gaya tarik (W_F), usaha gaya gesek (W_f), usaha total (W_total), dan kelajuan akhir (v₂).',
        question:
          'Sebuah kotak bermassa 4 kg mula-mula diam di atas lantai datar kasar (μ_k = 0,25; g = 10 m/s²). Kotak ditarik gaya mendatar konstan F = 30 N sejauh 5 meter. Hitunglah usaha gaya tarik, usaha gaya gesek, usaha total, serta kelajuan kotak setelah menempuh jarak 5 meter!',
        solution:
          '1. Gaya normal N = m·g = 4 × 10 = 40 N, sehingga gaya gesek kinetis f_k = μ_k·N = 0,25 × 40 = 10 N.\n' +
          '2. Usaha gaya tarik (α = 0°): W_F = F · s · cos 0° = 30 × 5 × 1 = +150 J.\n' +
          '3. Usaha gaya gesek (α = 180°): W_f = -f_k · s = -10 × 5 = -50 J (sedangkan W_w = 0 dan W_N = 0 karena tegak lurus perpindahan).\n' +
          '4. Usaha total: W_total = W_F + W_f = 150 - 50 = 100 J.\n' +
          '5. Teorema Usaha-Energi: W_total = ½·m·(v₂² - v₁²) ➔ 100 = ½(4)(v₂² - 0) ➔ 2v₂² = 100 ➔ v₂ = √50 = 5√2 m/s ≈ 7,07 m/s.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Analisis Gaya Tarik Bersudut & Jarak Henti setelah Gaya Dilepas',
        known: 'm = 5 kg; ditarik gaya F = 50 N membentuk sudut 37° ke atas terhadap horizontal (sin 37° = 0,6; cos 37° = 0,8); μ_k = 0,4; g = 10 m/s²; ditarik sejauh s₁ = 4 m dari diam, lalu gaya F dilepaskan.',
        asked: 'Kelajuan maksimum saat F dilepaskan dan jarak tempuh tambahan s₂ hingga berhenti.',
        question:
          'Sebuah peti 5 kg diam di lantai datar kasar (μ_k = 0,4; g = 10 m/s²) ditarik oleh tali bertegangan F = 50 N yang membentuk sudut 37° di atas garis mendatar sejauh 4 meter. Tepat pada jarak 4 meter tali putus sehingga peti meluncur bebas hingga berhenti. Hitunglah jarak tambahan yang ditempuh peti setelah tali putus!',
        solution:
          '1. Tahap 1 (saat tali menarik sejauh s₁ = 4 m):\n' +
          '   • Komponen gaya tarik: F_x = 50·cos 37° = 40 N; F_y = 50·sin 37° = 30 N (ke atas).\n' +
          '   • Gaya normal berkurang karena F_y mengangkat peti: N₁ = m·g - F_y = 50 - 30 = 20 N.\n' +
          '   • Gaya gesek Tahap 1: f_k1 = μ_k·N₁ = 0,4 × 20 = 8 N.\n' +
          '   • Usaha total Tahap 1: W₁ = (F_x - f_k1)·s₁ = (40 - 8) × 4 = 128 J ➔ Ek_puncak = 128 J.\n' +
          '2. Tahap 2 (tali putus hingga peti berhenti, Ek_akhir = 0):\n' +
          '   • Gaya normal kembali normal: N₂ = m·g = 50 N ➔ f_k2 = 0,4 × 50 = 20 N.\n' +
          '   • Teorema Usaha-Energi Tahap 2: W₂ = Ek_akhir - Ek_puncak ➔ -f_k2 · s₂ = 0 - 128 ➔ -20 · s₂ = -128 ➔ s₂ = 6,4 meter.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f3_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah mobil bermassa 1.000 kg melaju dengan kecepatan 20 m/s lalu direm hingga berhenti sempurna dalam jarak 40 meter. Berapakah besar gaya pengereman rata-rata yang bekerja pada mobil?',
        options: ['2.500 N', '5.000 N', '10.000 N', '20.000 N'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (5.000 N). W_rem = ΔEk ➔ -F_rem · 40 = 0 - ½(1.000)(20²) = -200.000 J ➔ F_rem = 200.000 / 40 = 5.000 N.',
      },
      {
        id: 'pq_f3_2',
        type: 'refleksi',
        prompt:
          'Seorang siswa mengangkat tas bermassa 3 kg ke atas meja setinggi 1 m lalu membawanya berjalan mendatar sejauh 10 m dengan kecepatan tetap. Pada tahap manakah gaya berat melakukan usaha?',
        answerKey:
          'Pembahasan: Gaya berat hanya melakukan usaha saat tas diangkat naik (arah gerak vertikal berlawanan arah gravitasi, W_w = -mgh = -30 J). Saat berjalan mendatar, gaya berat tegak lurus arah perpindahan sehingga usahanya nol.',
      },
      {
        id: 'pq_f3_3',
        type: 'refleksi',
        prompt:
          'Mengapa batas kecepatan kendaraan di zona sekolah sangat menentukan jarak aman pengereman mendadak?',
        answerKey:
          'Pembahasan: Energi kinetik berbanding lurus dengan kuadrat kecepatan (v²). Jika kelajuan naik dua kali lipat dari 20 km/jam ke 40 km/jam, jarak pengereman yang diperlukan meningkat empat kali lipat.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan ketiga Fisika Peminatan, kita membahas Usaha oleh gaya konstan dan Teorema Usaha-Energi Kinetik. Ingat bahwa gaya yang tegak lurus perpindahan seperti gaya normal menghasilkan usaha nol, sedangkan usaha total seluruh gaya sama persis dengan perubahan energi kinetik benda.',
  }),

  defineRichChapter({
    id: 'ch_f4',
    meetingNumber: 4,
    title: 'Usaha dan Energi: Hukum Kekekalan Energi Mekanik & Daya Sistem Konservatif',
    subTopic: 'Energi Potensial Gravitasi, Gaya Konservatif vs Non-Konservatif, Kekekalan Em & Daya Sesaat/Rata-rata',
    type: 'modul_pdf',
    duration: '22 Menit',
    completed: false,
    learningObjectives: [
      'Membedakan gaya konservatif (gaya gravitasi, gaya pegas) dan gaya non-konservatif (gaya gesek, gaya tarik luar).',
      'Menghitung perubahan Energi Potensial Gravitasi (Ep = m·g·h) dan Energi Mekanik (Em = Ep + Ek) pada berbagai titik lintasan.',
      'Menerapkan Hukum Kekekalan Energi Mekanik pada lintasan licin serta persamaan modifikasi W_non-konservatif = ΔEm pada lintasan kasar.',
      'Menghitung Daya rata-rata (P = W/t) dan Daya sesaat (P = F·v) beserta efisiensi sistem penggerak mekanis.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-3: "Usaha dan Energi: Konsep Usaha oleh Gaya Konstan & Teorema Usaha-Energi Kinetik", pada pertemuan ke-4 ini kita memisahkan usaha gaya berat ke dalam konsep Energi Potensial Gravitasi agar lahir Hukum Kekekalan Energi Mekanik. Prinsip kekekalan energi dan perhitungan daya merupakan dasar rekayasa Pembangkit Listrik Tenaga Air (PLTA), lintasan roller coaster tanpa mesin, hingga pemilihan daya pompa air maupun motor listrik.',
    detailedSections: [
      {
        heading: '1. Gaya Konservatif, Energi Potensial Gravitasi & Hukum Kekekalan Energi Mekanik',
        body:
          'Gaya diklasifikasikan sebagai gaya konservatif apabila usaha yang dilakukannya hanya bergantung pada posisi awal dan posisi akhir benda, tidak bergantung pada bentuk lintasan (misalnya gaya gravitasi dan gaya pegas). Usaha oleh gaya gravitasi ketika benda berpindah dari ketinggian h₁ ke h₂ adalah W_w = m·g·(h₁ - h₂) = -(Ep₂ - Ep₁), dengan Energi Potensial Gravitasi Ep = m·g·h terhadap bidang acuan h = 0.\n\nApabila tidak ada gaya non-konservatif (seperti gesekan) yang melakukan usaha, maka W_total hanya berasal dari gaya gravitasi sehingga ΔEk = -ΔEp ➔ Ek₂ - Ek₁ = Ep₁ - Ep₂. Memindahkan suku-suku bertitik sama menghasilkan Hukum Kekekalan Energi Mekanik: Em₁ = Em₂, yaitu m·g·h₁ + ½m·v₁² = m·g·h₂ + ½m·v₂². Bentuk lintasan bisa lurus, parabola, maupun melengkung asalkan licin!',
        formulaOrNote: 'Ep = m·g·h | Em = Ep + Ek | Lintasan Licin: m·g·h₁ + ½m·v₁² = m·g·h₂ + ½m·v₂²',
      },
      {
        heading: '2. Modifikasi Kekekalan Energi pada Lintasan Kasar (Gaya Non-Konservatif)',
        body:
          'Jika pada lintasan bekerja gaya non-konservatif seperti gaya gesek kinetis f_k atau gaya dorong eksternal F_luar, Energi Mekanik sistem tidak lagi kekal melainkan berubah tepat sebesar usaha gaya non-konservatif tersebut: W_non-konservatif = ΔEm = Em₂ - Em₁ = (Ep₂ + Ek₂) - (Ep₁ + Ek₁). Karena gaya gesek melakukan usaha negatif (W_gesek = -f_k·s), energi mekanik di titik akhir pasti lebih kecil daripada energi mekanik di titik awal (Em₂ < Em₁), di mana selisih energi berubah menjadi energi termal (panas) akibat gesekan permukaan.',
        formulaOrNote: 'Lintasan Kasar / Ada Gaya Luar: Em₁ + W_luar - f_k·s = Em₂  atau  W_nk = Em₂ - Em₁',
        bulletPoints: [
          'Bidang acuan h = 0 boleh dipilih pada titik terendah lintasan untuk menyederhanakan perhitungan Ep = 0.',
          'Pada puncak lintasan parabola atau ayunan maksimum, kecepatan sesaat v = 0 (Ek = 0) untuk ayunan, tetapi pada gerak parabola puncak v_x ≠ 0!',
        ],
      },
      {
        heading: '3. Konsep Daya Mekanik & Efisiensi Konversi Energi',
        body:
          'Dua mesin bisa melakukan usaha W yang sama besar (misal menaikkan 500 liter air ke menara setinggi 10 m), tetapi mesin yang lebih cepat memiliki Daya (Power, simbol P, satuan Watt = Joule/sekon) lebih besar. Daya rata-rata didefinisikan sebagai laju perubahan energi atau usaha tiap satuan waktu: P = W / t = ΔE / t. Untuk benda yang bergerak dengan kecepatan sesaat v di bawah pengaruh gaya searah F, daya sesaat bernilai P = F · v.\n\nPada perangkat nyata (PLTA atau pompa air), energi listrik yang dihasilkan selalu lebih kecil daripada energi masukan karena adanya efisiensi η: P_keluaran = η × P_masukan = η · (m·g·h / t).',
        formulaOrNote: 'P = W / t = F · v (Watt = J/s; 1 hp ≈ 746 W) | P_PLTA = η · ρ · Q · g · h',
      },
    ],
    formulaSummary:
      'Em = m·g·h + ½m·v² | Em₁ = Em₂ (licin) | Em₂ - Em₁ = -f_k·s + W_luar (kasar) | P = W/t = F·v | P_out = η·(ρ·V·g·h)/t (P: Watt, ρ: kg/m³)',
    importantNote:
      'Jangan keliru mencampur metode W_total = ΔEk dengan Em₁ = Em₂: pada W_total = ΔEk, gaya berat W_w harus dihitung sebagai usaha eksternal; sedangkan pada Em₁ = Em₂, gaya berat sudah otomatis terwakili di dalam suku Energi Potensial m·g·h sehingga tidak boleh dihitung dua kali!',
    keyPoints: [
      'Gaya konservatif (gravitasi, pegas) menyimpan energi secara reversibel sebagai Energi Potensial.',
      'Kekekalan Energi Mekanik (m·g·h₁ + ½m·v₁² = m·g·h₂ + ½m·v₂²) berlaku mutlak bila hanya gaya konservatif yang melakukan usaha.',
      'Adanya gesekan menyebabkan pengurangan energi mekanik sebesar W_gesek = -f_k·s.',
      'Daya mengukur kecepatan transfer energi: P = W/t = F·v dalam satuan Watt (J/s).',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Kekekalan Energi Mekanik pada Lintasan Lengkung Licin & Daya Pompa',
        known: 'm = 2 kg dilepas dari puncak lintasan lengkung licin h₁ = 5 m (v₁ = 0); tinggi titik B adalah h₂ = 1,8 m; g = 10 m/s².',
        asked: 'Kelajuan benda di titik B (v₂).',
        question:
          'Sebuah bola bermassa 2 kg dilepaskan tanpa kecepatan awal dari puncak perosotan lengkung yang sangat licin pada ketinggian 5 meter dari lantai. Tentukan kelajuan bola ketika melewati titik B yang berada pada ketinggian 1,8 meter dari lantai (g = 10 m/s²)!',
        solution:
          '1. Karena lintasan licin, berlaku Kekekalan Energi Mekanik: Em₁ = Em₂.\n' +
          '2. m·g·h₁ + ½·m·v₁² = m·g·h₂ + ½·m·v₂².\n' +
          '3. Coret m pada kedua ruas: (10 × 5) + 0 = (10 × 1,8) + ½·v₂².\n' +
          '4. 50 = 18 + ½·v₂² ➔ ½·v₂² = 32 ➔ v₂² = 64 ➔ v₂ = 8 m/s.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Transisi Lintasan Lengkung Licin ke Bidang Datar Kasar & Analisis Daya PLTA',
        known: 'm = 3 kg dilepas dari h₁ = 6 m di lintasan lengkung licin, lalu masuk ke lantai datar kasar (μ_k = 0,3; g = 10 m/s²) hingga berhenti di titik C.',
        asked: 'Jarak tempuh benda pada lantai datar kasar sampai berhenti, dan berapa energi mekanik yang hilang menjadi kalor.',
        question:
          'Sebuah balok 3 kg meluncur dari keadaan diam menuruni lintasan lengkung licin setinggi 6 meter, lalu tepat di dasar lintasan memasuki lantai mendatar kasar dengan koefisien gesek kinetis μ_k = 0,3 (g = 10 m/s²). Hitunglah berapa meter balok menempuh lantai datar kasar sebelum berhenti dan berapa Joule energi yang hilang akibat gesekan!',
        solution:
          '1. Tentukan Energi Mekanik awal di puncak (h₁ = 6 m, v₁ = 0): Em₁ = m·g·h₁ + 0 = 3 × 10 × 6 = 180 J.\n' +
          '2. Selama menuruni lengkungan licin hingga dasar, Em kekal sebesar 180 J (seluruhnya berubah menjadi Ek di dasar).\n' +
          '3. Pada lantai datar kasar (h₂ = 0) hingga berhenti (v₂ = 0), Em₂ = 0. Gaya gesek kinetis di lantai datar: f_k = μ_k·m·g = 0,3 × 3 × 10 = 9 N.\n' +
          '4. Gunakan W_non-konservatif = Em₂ - Em₁ ➔ -f_k · s = 0 - 180 ➔ -9 · s = -180 ➔ s = 20 meter.\n' +
          '5. Energi mekanik yang terdisipasi menjadi kalor gesekan adalah |W_gesek| = 180 Joule.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f4_1',
        type: 'pilihan_ganda',
        prompt:
          'Sebuah PLTA mikro memanfaatkan debit air 2 m³/s (ρ = 1.000 kg/m³) dari ketinggian jatuh air 15 meter (g = 10 m/s²) dengan efisiensi turbin-generator 80%. Berapakah daya listrik keluaran yang dihasilkan?',
        options: ['120 kW', '240 kW', '300 kW', '375 kW'],
        correctIndex: 1,
        answerKey:
          'Jawaban: B (240 kW). P_keluaran = η · ρ · Q · g · h = 0,8 × 1.000 × 2 × 10 × 15 = 240.000 Watt = 240 kW.',
      },
      {
        id: 'pq_f4_2',
        type: 'refleksi',
        prompt:
          'Sebuah batu bermassa m diluncurkan lurus dengan kelajuan awal sama v₀ melalui tiga lintasan licin berbeda: turun lurus, melengkung cekung, dan melengkung cembung menuju ketinggian yang sama. Lintasan mana yang menghasilkan kelajuan akhir paling besar?',
        answerKey:
          'Pembahasan: Ketiga lintasan menghasilkan kelajuan akhir YANG SAMA PERSIS karena lintasan licin hanya melibatkan gaya gravitasi konservatif sehingga Ek akhir hanya bergantung pada selisih ketinggian h₁ - h₂.',
      },
      {
        id: 'pq_f4_3',
        type: 'refleksi',
        prompt:
          'Apakah Hukum Kekekalan Energi Semesta dilanggar ketika balok melambat dan berhenti di bidang datar kasar? Jelaskan!',
        answerKey:
          'Pembahasan: Tidak dilanggar. Yang berkurang adalah Energi Mekanik (Ep + Ek), sedangkan energi tersebut dikonversi menjadi energi panas (kalor) dan bunyi pada permukaan benda dan lantai akibat kerja gaya gesek non-konservatif.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keempat Fisika Peminatan, kita membahas Hukum Kekekalan Energi Mekanik dan Daya. Selama lintasan licin tanpa gaya luar, jumlah energi potensial dan energi kinetik selalu konstan. Jika ada gesekan, selisih energi mekaniknya tepat sama dengan usaha gaya gesek negatif yang berubah menjadi kalor.',
  }),

  defineRichChapter({
    id: 'ch_f5',
    meetingNumber: 5,
    title: 'Simulasi Lab Fisika: Eksplorasi Percepatan, Gesekan & Energi Bidang Miring',
    subTopic: 'Validasi Empiris Hukum II Newton, Penentuan Koefisien Gesek μ_s/μ_k & Neraca Energi Virtual',
    type: 'lab_sim',
    duration: '30 Menit',
    completed: false,
    learningObjectives: [
      'Merancang variasi variabel kontrol (massa balok, sudut bidang θ, dan koefisien gesek μ) secara sistematis pada Laboratorium Virtual.',
      'Mengukur sudut kritis tan θ_kritis secara eksperimental untuk memverifikasi koefisien gesek statis μ_s.',
      'Membandingkan percepatan hasil simulasi grafik v–t terhadap nilai teoretis a = g·(sin θ - μ_k·cos θ).',
      'Memverifikasi neraca energi mekanik (Ep + Ek) terhadap usaha disipasi gesekan |W_f| = f_k·s.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-4: "Usaha dan Energi: Hukum Kekekalan Energi Mekanik & Daya Sistem Konservatif", pada pertemuan ke-5 ini kita mengintegrasikan seluruh konsep Dinamika Newton (Pertemuan 1–2) dan Usaha-Energi (Pertemuan 3–4) melalui Laboratorium Sains Virtual. Praktik eksperimen terkontrol melatih metode ilmiah fisikawan dalam memvalidasi rumus teoretis terhadap data pengukuran aktual serta menaksir galat eksperimen.',
    detailedSections: [
      {
        heading: '1. Desain Variabel Eksperimen & Pengujian Sudut Kritis Statis',
        body:
          'Dalam eksperimen ilmiah, variabel dikelompokkan menjadi tiga: (a) Variabel Bebas (diubah-ubah sengaja, misal sudut kemiringan θ atau koefisien gesek); (b) Variabel Terikat (besaran terukur akibat perubahan, misal percepatan a atau waktu tempuh t); dan (c) Variabel Kontrol (dijaga konstan, misal panjang lintasan s = 5 m dan percepatan gravitasi g = 9,8 atau 10 m/s²).\n\nPada percobaan tahap awal di lab virtual, posisikan balok dalam keadaan diam pada sudut landai (misal 15°) lalu tingkatkan sudut θ secara bertahap. Catat sudut tepat saat balok mulai tergelincir (θ_kritis). Berdasarkan analisis FBD Pertemuan 1–2, pada batas gerak tersebut komponen berat sejajar bidang menyamai gesek statis maksimum: m·g·sin θ_kritis = μ_s·m·g·cos θ_kritis, yang menghasilkan rumus praktis penentuan μ_s = tan θ_kritis.',
        formulaOrNote: 'μ_s = tan θ_kritis | v(t) = a·t ➔ gradien grafik v–t = percepatan eksperimen (a_eks)',
      },
      {
        heading: '2. Pengolahan Data Kinematika & Validasi Neraca Usaha-Energi',
        body:
          'Saat balok meluncur sepanjang lintasan bidang miring sejauh s, catat waktu tempuh t dari puncak hingga dasar serta kelajuan akhir v_akhir. Dari data kinematika s = ½·a_eks·t², diperoleh percepatan eksperimen a_eks = 2s / t². Nilai ini selanjutnya dibandingkan dengan nilai teoretis a_teori = g·(sin θ - μ_k·cos θ) untuk menghitung persentase galat relatif: %Galat = |a_eks - a_teori| / a_teori × 100%.\n\nTahap berikutnya adalah audit neraca energi: hitung Energi Potensial awal Ep_awal = m·g·(s·sin θ), Energi Kinetik akhir Ek_akhir = ½·m·v_akhir², dan selisih energi hilang ΔE = Ep_awal - Ek_akhir. Apabila simulasi berjalan akurat, nilai ΔE akan sama dengan besar usaha gaya gesek f_k·s = μ_k·m·g·cos θ·s.',
        bulletPoints: [
          'Mengubah massa balok m saat θ dan μ_k dijaga konstan tidak mengubah nilai a_eks maupun v_akhir, tetapi memperbesar nilai Ep_awal, Ek_akhir, dan |W_gesek| secara proporsional.',
          'Jika gesekan dimatikan (μ = 0), grafik Ep + Ek membentuk garis horizontal konstan sepanjang waktu tempuh.',
        ],
      },
      {
        heading: '3. Analisis Grafik Real-Time & Sumber Ketidakpastian Pengukuran',
        body:
          'Pada grafik energi terhadap waktu maupun posisi, energi potensial menurun secara linier terhadap jarak tempuh bidang miring (Ep = m·g·(s_maks - x)·sin θ), sementara energi kinetik meningkat secara linier apabila gaya total konstan. Mengamati titik potong kurva Ep dan Ek membantu siswa menentukan tepat di posisi mana setengah energi mekanik telah berubah menjadi energi kinetik. Dalam praktikum nyata di laboratorium sekolah, perbedaan kecil data biasanya berasal dari ketidakrataan lintasan dan waktu reaksi stopwatch.',
      },
    ],
    formulaSummary:
      'tan θ_kritis = μ_s | a_eks = 2s/t² | a_teori = g(sin θ - μ_k·cos θ) | ΔEm = Ep_awal - Ek_akhir = μ_k·m·g·cos θ·s',
    importantNote:
      'Saat menguji hubungan antara massa dan percepatan di lab virtual, ubah HANYA massa sementara sudut θ, panjang lintasan s, dan kekasaran permukaan μ dipertahankan konstan. Jangan mengubah dua variabel bebas secara bersamaan!',
    keyPoints: [
      'Koefisien gesek statis bidang miring dapat ditentukan langsung lewat sudut kritis luncur: μ_s = tan θ_kritis.',
      'Percepatan eksperimen dari panjang lintasan s dan waktu t adalah a_eks = 2s/t².',
      'Massa benda memengaruhi besar energi potensial dan gaya gesek, tetapi tidak memengaruhi percepatan luncur pada bidang miring.',
      'Selisih antara Ep_awal dan Ek_akhir di dasar bidang miring sama dengan energi yang hilang akibat gaya gesek.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Mengolah Data Waktu Tempuh Eksperimen menjadi Percepatan & Koefisien Gesek',
        known: 'Panjang bidang miring s = 4,5 m; sudut θ = 37° (sin 37° = 0,6; cos 37° = 0,8); massa balok m = 2 kg; g = 10 m/s²; waktu tempuh terukur t = 1,5 sekon dari diam.',
        asked: 'Percepatan eksperimen (a_eks) dan koefisien gesek kinetis (μ_k) permukaan bidang miring.',
        question:
          'Dalam percobaan Lab Virtual, sebuah balok 2 kg dilepaskan dari puncak bidang miring sepanjang 4,5 meter dengan sudut kemiringan 37° (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Jika waktu tempuh sampai dasar tercatat tepat 1,5 sekon, hitung percepatan eksperimen serta koefisien gesek kinetis lintasannya!',
        solution:
          '1. Hitung percepatan eksperimen dari data jarak dan waktu: s = ½·a_eks·t² ➔ 4,5 = ½·a_eks·(1,5)² ➔ 4,5 = 1,125·a_eks ➔ a_eks = 4 m/s².\n' +
          '2. Substitusikan ke persamaan percepatan bidang miring kasar: a = g·(sin θ - μ_k·cos θ).\n' +
          '3. 4 = 10 × (0,6 - μ_k × 0,8) ➔ 0,4 = 0,6 - 0,8·μ_k.\n' +
          '4. 0,8·μ_k = 0,2 ➔ μ_k = 0,25.',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Audit Neraca Energi Hasil Eksperimen & Menaksir Energi Hilang',
        known: 'm = 4 kg; panjang bidang s = 10 m; θ = 30° (sin 30° = 0,5; cos 30° ≈ 0,866); g = 10 m/s²; kecepatan terukur tepat di dasar lintasan v_akhir = 8 m/s.',
        asked: 'Besar energi mekanik yang terdisipasi oleh gesekan (ΔE) dan besar gaya gesek rata-rata yang bekerja.',
        question:
          'Pada eksperimen bidang miring dengan sudut 30° sepanjang 10 meter, sebuah balok 4 kg dilepas dari keadaan diam di puncak dan tiba di dasar dengan kelajuan terukur 8 m/s (g = 10 m/s²). Buktikan melalui audit energi bahwa lintasan tersebut TIDAK licin dan tentukan besar gaya gesek kinetis rata-rata yang bekerja!',
        solution:
          '1. Hitung ketinggian puncak bidang: h = s·sin 30° = 10 × 0,5 = 5 meter.\n' +
          '2. Energi Mekanik Awal (di puncak, v = 0): Em_awal = Ep_awal = m·g·h = 4 × 10 × 5 = 200 J.\n' +
          '3. Energi Mekanik Akhir (di dasar, h = 0): Em_akhir = Ek_akhir = ½·m·v² = ½ × 4 × 8² = 128 J.\n' +
          '4. Karena Em_akhir (128 J) < Em_awal (200 J), terbukti lintasan KASAR dengan energi hilang ΔE = 200 - 128 = 72 J.\n' +
          '5. Usaha gaya gesek: -f_k · s = -72 J ➔ f_k = 72 / 10 = 7,2 N.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f5_1',
        type: 'pilihan_ganda',
        prompt:
          'Dalam eksperimen penentuan kekasaran papan miring, sebuah balok tepat mulai meluncur ketika sudut papan dinaikkan menjadi 45°. Berapakah koefisien gesek statis μ_s antara balok dan papan?',
        options: ['0,50', '0,71', '0,87', '1,00'],
        correctIndex: 3,
        answerKey:
          'Jawaban: D (1,00). Pada saat tepat mulai bergerak, μ_s = tan θ_kritis = tan 45° = 1,00.',
      },
      {
        id: 'pq_f5_2',
        type: 'refleksi',
        prompt:
          'Saat melakukan simulasi lab virtual dengan mengubah massa dari 2 kg menjadi 8 kg (sudut dan koefisien gesek tetap), besaran manakah yang berubah dan manakah yang tetap?',
        answerKey:
          'Pembahasan: Gaya berat w, gaya normal N, gaya gesek f_k, energi potensial Ep, dan energi kinetik Ek semuanya meningkat 4 kali lipat; namun percepatan a, waktu tempuh t, dan kelajuan akhir v tetap sama.',
      },
      {
        id: 'pq_f5_3',
        type: 'refleksi',
        prompt:
          'Jelaskan bagaimana cara memverifikasi apakah data hasil pengukuran di lab virtual mematuhi Hukum Kekekalan Energi ketika gesekan diaktifkan!',
        answerKey:
          'Pembahasan: Hitung selisih Em_awal - Em_akhir lalu bandingkan dengan hasil perkalian f_k × s. Kedua nilai tersebut harus sama besar karena energi mekanik yang hilang tepat berubah menjadi energi termal sebesar usaha gaya gesek.',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan kelima ini kita masuk ke Laboratorium Fisika Virtual untuk menguji langsung teori dinamika dan energi. Amati sudut kritis ketika balok mulai bergeser untuk mencari koefisien gesek statis, lalu bandingkan penurunan energi mekanik terhadap usaha gaya gesek sepanjang lintasan.',
  }),

  defineRichChapter({
    id: 'ch_f6',
    meetingNumber: 6,
    title: 'Impuls, Momentum Linear & Hukum Kekekalan Momentum Tumbukan',
    subTopic: 'Hubungan Impuls-Momentum (F·Δt = Δp), Kekekalan Momentum & Koefisien Restitusi Tumbukan',
    type: 'kuis',
    duration: '25 Menit',
    completed: false,
    learningObjectives: [
      'Menghitung Momentum Linear (p = m·v) dan Impuls (I = F·Δt) sebagai besaran vektor yang bergantung pada arah gerak.',
      'Menjelaskan hubungan Teorema Impuls-Momentum (I = Δp) serta penerapannya pada rancangan airbag dan helm pengaman.',
      'Menerapkan Hukum Kekekalan Momentum Linear pada tumbukan dua benda serta peristiwa pelontaran/ledakan.',
      'Membedakan tumbukan lenting sempurna (e = 1), lenting sebagian (0 < e < 1), dan tidak lenting sama sekali (e = 0) beserta perubahan energi kinetiknya.',
    ],
    introBridge:
      'Melanjutkan dari Pertemuan ke-5: "Simulasi Lab Fisika: Eksplorasi Percepatan, Gesekan & Energi Bidang Miring", pada pertemuan penutup bab mekanika ini kita mempelajari fenomena interaksi gaya berdurasi sangat singkat namun sangat besar: Impuls dan Momentum Linear. Saat dua benda bertumbukan, energi kinetik belum tentu kekal karena sebagian berubah menjadi panas dan bunyi, tetapi Momentum Linear total tetap kekal—prinsip dasar penyelidikan kecelakaan lalu lintas, roket pendorong satelit, hingga permainan biliar.',
    detailedSections: [
      {
        heading: '1. Momentum Linear, Impuls & Teorema Impuls-Momentum',
        body:
          'Momentum linear (simbol p, satuan kg·m/s) didefinisikan sebagai hasil kali massa benda dan kecepatannya: p = m · v. Karena kecepatan v adalah vektor, momentum p juga merupakan besaran vektor—benda bermassa 2 kg yang bergerak ke kanan (+4 m/s) dan kembali memantul ke kiri (-4 m/s) memiliki perubahan momentum Δp = m(v₂ - v₁) = 2(-4 - 4) = -16 kg·m/s (BUKAN nol!).\n\nDari Hukum II Newton F = m·a = m·(Δv/Δt) = Δp / Δt, mengalikan kedua ruas dengan selang waktu kontak Δt menghasilkan Impuls (I, satuan N·s = kg·m/s): I = F_rata-rata · Δt = Δp = m·(v₂ - v₁). Apabila gaya tumbukan berubah terhadap waktu (kurva F–t), besar Impuls sama dengan luas daerah di bawah grafik F terhadap t. Prinsip inilah yang mendasari penggunaan kantung udara (airbag), zona remuk mobil (crumple zone), dan matras senam: dengan memperpanjang waktu kontak Δt saat membuang momentum hingga berhenti, gaya benturan rata-rata F = Δp / Δt menjadi jauh lebih kecil sehingga organ tubuh terlindungi.',
        formulaOrNote: 'p = m·v | I = F·Δt = Luas Grafik F–t = Δp = m·(v₂ - v₁)',
      },
      {
        heading: '2. Hukum Kekekalan Momentum pada Tumbukan & Sistem Terisolasi',
        body:
          'Ketika dua benda saling bertumbukan tanpa adanya gaya luar neto (sistem terisolasi), gaya aksi F₁₂ yang dikerjakan benda 1 pada benda 2 berlawanan arah dan sama besar dengan gaya reaksi F₂₁ pada benda 1 selama selang waktu kontak Δt yang persis sama. Akibatnya, impuls total keduanya saling meniadakan (I₁ + I₂ = 0), melahirkan Hukum Kekekalan Momentum Linear: Σp_sebelum = Σp_sesudah, yaitu m₁·v₁ + m₂·v₂ = m₁·v₁\' + m₂·v₂\'.\n\nHukum Kekekalan Momentum berlaku universal untuk SEMUA jenis tumbukan dan peristiwa tolak-menolak (seperti senapan menembakkan peluru atau roket menyemburkan gas), selama arah gerak positif dan negatif ditulis secara konsisten dalam tanda aljabar (+ dan -).',
        formulaOrNote: 'm₁·v₁ + m₂·v₂ = m₁·v₁\' + m₂·v₂\' (arah berlawanan wajib bertanda negatif)',
      },
      {
        heading: '3. Klasifikasi Jenis Tumbukan Berdasarkan Koefisien Restitusi (e)',
        body:
          'Tingkat kelentingan dua benda saat bertumbukan diukur melalui Koefisien Restitusi (e), yaitu rasio negatif selisih kecepatan relatif sesudah tumbukan terhadap sebelum tumbukan: e = -(v₂\' - v₁\') / (v₂ - v₁), dengan nilai 0 ≤ e ≤ 1.\n\n(1) Tumbukan Lenting Sempurna (e = 1): kecepatan relatif berbalik arah dengan besar sama, dan Energi Kinetik Total sistem kekal (Ek_awal = Ek_akhir); (2) Tumbukan Lenting Sebagian (0 < e < 1): sebagian energi kinetik berubah menjadi kalor/bunyi sehingga Ek_akhir < Ek_awal (contoh: bola jatuh memantul setinggi h₂ < h₁ dengan e = √(h₂/h₁)); (3) Tumbukan Tidak Lenting Sama Sekali (e = 0): setelah bertumbukan kedua benda menyatu dan bergerak bersama (v₁\' = v₂\' = v\') dengan kehilangan energi kinetik terbesar.',
        formulaOrNote: 'e = -(v₂\' - v₁\') / (v₂ - v₁) | Pantulan lantai: e = √(h₂/h₁) | Tidak lenting (e = 0): v\' = (m₁v₁ + m₂v₂)/(m₁ + m₂)',
      },
    ],
    formulaSummary:
      'p = m·v | I = F·Δt = m(v\' - v) | m₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\' | e = -(v₂\' - v₁\')/(v₂ - v₁) | e_pantul = √(h₂/h₁)',
    importantNote:
      'Kesalahan paling fatal pada soal tumbukan adalah melupakan tanda negatif (-) pada arah kecepatan berlawanan! Selalu tetapkan perjanjian arah di awal (misal: ke kanan = +, ke kiri = -) sebelum memasukkan angka ke rumus momentum maupun koefisien restitusi.',
    keyPoints: [
      'Momentum dan Impuls adalah besaran vektor; pembalikan arah gerak memperbesar nilai Δp.',
      'Memperpanjang waktu kontak Δt (seperti airbag dan bantalan helm) menurunkan gaya benturan F = Δp/Δt.',
      'Hukum Kekekalan Momentum berlaku untuk seluruh jenis tumbukan, sedangkan Kekekalan Energi Kinetik hanya berlaku pada tumbukan lenting sempurna (e = 1).',
      'Pada tumbukan tidak lenting sama sekali (e = 0), kedua benda bergerak menyatu dengan kecepatan akhir sama v\'.',
    ],
    workedExamples: [
      {
        level: 'Tingkat Dasar',
        title: 'Impuls Bola Memantul & Gaya Kontak Rata-rata',
        known: 'm = 0,4 kg; v₁ = +15 m/s (menuju dinding); memantul berbalik arah v₂ = -10 m/s; waktu sentuh Δt = 0,02 s.',
        asked: 'Besar impuls yang dialami bola dan gaya rata-rata dinding terhadap bola.',
        question:
          'Sebuah bola bermassa 0,4 kg ditendang mendatar dengan kelajuan 15 m/s tegak lurus menumbuk dinding, lalu memantul berbalik arah dengan kelajuan 10 m/s. Jika bola bersentuhan dengan dinding selama 0,02 sekon, hitung besar impuls dan gaya rata-rata dinding pada bola!',
        solution:
          '1. Tetapkan arah menuju dinding sebagai (+) dan arah pantulan menjauhi dinding sebagai (-): v₁ = +15 m/s dan v₂ = -10 m/s.\n' +
          '2. Hitung impuls dari perubahan momentum: I = Δp = m·(v₂ - v₁) = 0,4 × (-10 - 15) = 0,4 × (-25) = -10 N·s (besar impuls 10 N·s berarah menjauhi dinding).\n' +
          '3. Hitung gaya rata-rata: F = I / Δt = -10 / 0,02 = -500 N (besar gaya 500 N berlawanan arah datangnya bola).',
      },
      {
        level: 'Tingkat Analisis / HOTS',
        title: 'Ayunan Balistik: Tumbukan Tidak Lenting Disambung Kekekalan Energi',
        known: 'Massa peluru m_p = 0,02 kg; massa balok kayu tergantung m_b = 1,98 kg; peluru bersarang di balok dan sistem berayun naik setinggi h = 0,2 m; g = 10 m/s².',
        asked: 'Kecepatan sesaat balok-peluru tepat setelah tumbukan (v\') dan kelajuan awal peluru (v_p) sebelum mengenai balok.',
        question:
          'Dalam pengujian balistik, sebutir peluru bermassa 20 gram ditembakkan mendatar ke sebuah balok kayu bermassa 1,98 kg yang digantung diam pada seutas tali. Peluru bersarang di dalam balok sehingga keduanya berayun naik mencapai ketinggian maksimum 20 cm di atas posisi setimbang (g = 10 m/s²). Hitunglah kelajuan peluru sesaat sebelum menumbuk balok!',
        solution:
          '1. Tahap 2 terlebih dahulu (ayunan naik pasca-tumbukan tanpa gesekan udara, berlaku Kekekalan Energi Mekanik):\n' +
          '   • ½·(m_p + m_b)·v\'² = (m_p + m_b)·g·h ➔ v\' = √(2·g·h) = √(2 × 10 × 0,2) = √4 = 2 m/s.\n' +
          '2. Tahap 1 (saat tumbukan tidak lenting sama sekali, e = 0, berlaku Kekekalan Momentum):\n' +
          '   • m_p·v_p + m_b·(0) = (m_p + m_b)·v\'.\n' +
          '   • 0,02 · v_p = (0,02 + 1,98) × 2 ➔ 0,02 · v_p = 2,00 × 2 = 4.\n' +
          '   • v_p = 4 / 0,02 = 200 m/s.\n' +
          '   (Catatan analitis: Hukum Kekekalan Energi tidak boleh dipakai melompati peristiwa tumbukan tidak lenting karena mayoritas Ek peluru hilang menjadi panas saat menembus kayu!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_f6_1',
        type: 'pilihan_ganda',
        prompt:
          'Benda A (2 kg) bergerak ke kanan dengan laju 6 m/s menumbuk secara lenting sempurna (e = 1) benda B (2 kg) yang diam. Berapakah kecepatan benda A dan benda B sesaat setelah tumbukan?',
        options: [
          'v_A\' = 3 m/s dan v_B\' = 3 m/s',
          'v_A\' = 0 m/s dan v_B\' = 6 m/s ke kanan',
          'v_A\' = -6 m/s dan v_B\' = 0 m/s',
          'v_A\' = 2 m/s dan v_B\' = 4 m/s',
        ],
        correctIndex: 1,
        answerKey:
          'Jawaban: B. Pada tumbukan lenting sempurna dua benda bermassa identik (m_A = m_B), kedua benda saling bertukar kecepatan: A berhenti (0 m/s) dan B melaju 6 m/s ke kanan.',
      },
      {
        id: 'pq_f6_2',
        type: 'refleksi',
        prompt:
          'Pada peristiwa ayunan balistik (peluru bersarang di balok tergantung), mengapa kita memakai Kekekalan Momentum saat tumbukan dan Kekekalan Energi Mekanik hanya setelah tumbukan?',
        answerKey:
          'Pembahasan: Saat tumbukan tidak lenting berlangsung, gaya gesek internal antara peluru dan serat kayu mengubah hampir seluruh energi kinetik menjadi panas/kerusakan serat sehingga Ek tidak kekal, sedangkan gaya luar horizontal nol sehingga momentum kekal. Setelah menyatu dan berayun tanpa hambatan, hanya gravitasi konservatif yang bekerja sehingga Em kekal.',
      },
      {
        id: 'pq_f6_3',
        type: 'refleksi',
        prompt:
          'Sebuah bola dijatuhkan dari ketinggian 4 m lalu memantul pada lantai hingga ketinggian 1 m. Tentukan koefisien restitusi tumbukan bola dengan lantai!',
        answerKey:
          'Pembahasan: e = √(h₂ / h₁) = √(1 / 4) = 0,5 (tumbukan lenting sebagian).',
      },
    ],
    teacherVoiceScript:
      'Pada pertemuan keenam Fisika Peminatan, kita menutup rangkaian mekanika dengan Impuls, Momentum Linear, dan Tumbukan. Perhatikan tanda arah vektor kecepatan sebelum dan sesudah tumbukan, bedakan kapan menggunakan Kekekalan Momentum dan kapan energi kinetik kekal melalui koefisien restitusi e.',
  }),
];
