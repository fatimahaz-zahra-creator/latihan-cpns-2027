export const bankTIU = [
  {
    id: 'tiu-001',
    subtes: 'tiu',
    aspek: 'Deret',
    soal: 'Lanjutkan deret berikut: 2, 6, 12, 20, 30, ...',
    opsi: ['36', '40', '42', '44', '48'],
    jawaban: 2,
    pembahasan:
      'Selisih antarsuku membentuk deret aritmetika: \\(4, 6, 8, 10, \\ldots\\) Selisih berikutnya adalah 12, sehingga suku berikutnya \\(30 + 12 = 42\\). Pola umumnya \\(U_n = n(n+1)\\), jadi \\(U_6 = 6 \\times 7 = 42\\).',
  },
  {
    id: 'tiu-002',
    subtes: 'tiu',
    aspek: 'Berhitung',
    soal: 'Nilai dari \\(\\dfrac{3}{4} + \\dfrac{5}{6} - \\dfrac{1}{3}\\) adalah...',
    opsi: [
      '\\(\\dfrac{5}{4}\\)',
      '\\(\\dfrac{7}{6}\\)',
      '\\(\\dfrac{4}{3}\\)',
      '\\(\\dfrac{3}{2}\\)',
      '\\(\\dfrac{11}{12}\\)',
    ],
    jawaban: 0,
    pembahasan:
      'Samakan penyebut ke 12: \\[\\frac{9}{12} + \\frac{10}{12} - \\frac{4}{12} = \\frac{15}{12} = \\frac{5}{4}\\]',
  },
  {
    id: 'tiu-003',
    subtes: 'tiu',
    aspek: 'Silogisme',
    soal: 'Semua pegawai BPS wajib memahami statistik. Beberapa pegawai BPS bertugas di lapangan. Kesimpulan yang tepat adalah...',
    opsi: [
      'Semua pegawai yang bertugas di lapangan memahami statistik',
      'Beberapa pegawai yang bertugas di lapangan wajib memahami statistik',
      'Tidak ada pegawai lapangan yang memahami statistik',
      'Semua yang memahami statistik bertugas di lapangan',
      'Beberapa yang memahami statistik bukan pegawai BPS',
    ],
    jawaban: 1,
    pembahasan:
      'Premis pertama berlaku untuk **seluruh** pegawai BPS. Karena "beberapa pegawai BPS bertugas di lapangan", maka sebagian pegawai itu — yaitu yang di lapangan — juga wajib memahami statistik. Pilihan pertama terlalu luas karena mengklaim "semua".',
  },
  {
    id: 'tiu-004',
    subtes: 'tiu',
    aspek: 'Perbandingan Kuantitatif',
    soal: 'Jika \\(x = 0{,}25\\) dan \\(y = \\dfrac{1}{3}\\), maka...',
    opsi: ['\\(x > y\\)', '\\(x < y\\)', '\\(x = y\\)', '\\(x = 2y\\)', 'Hubungan tidak dapat ditentukan'],
    jawaban: 1,
    pembahasan:
      'Ubah ke pecahan berpenyebut sama: \\(x = \\dfrac{1}{4} = \\dfrac{3}{12}\\) dan \\(y = \\dfrac{1}{3} = \\dfrac{4}{12}\\). Karena \\(3 < 4\\), maka \\(x < y\\).',
  },
  {
    id: 'tiu-005',
    subtes: 'tiu',
    aspek: 'Soal Cerita',
    soal: 'Sebuah survei melibatkan 400 rumah tangga. Jika 35% responden berusia di bawah 30 tahun, berapa banyak responden yang berusia 30 tahun atau lebih?',
    opsi: ['140', '240', '250', '260', '280'],
    jawaban: 3,
    pembahasan:
      'Responden berusia 30 tahun atau lebih adalah \\(100\\% - 35\\% = 65\\%\\). Jumlahnya \\[400 \\times 0{,}65 = 260 \\text{ responden}\\]',
  },
  {
    id: 'tiu-006',
    subtes: 'tiu',
    aspek: 'Analogi',
    soal: 'DATA : INFORMASI = TEPUNG : ...',
    opsi: ['Gandum', 'Roti', 'Timbangan', 'Pabrik', 'Kemasan'],
    jawaban: 1,
    pembahasan:
      'Data diolah menjadi informasi, sebagaimana tepung diolah menjadi **roti**. Gandum adalah bahan mentah (setara data mentah), bukan hasil olahan. Hubungan yang dicari adalah bahan → hasil olahan.',
  },
  {
    id: 'tiu-007',
    subtes: 'tiu',
    aspek: 'Deret',
    soal: 'Lanjutkan deret berikut: 3, 6, 11, 18, 27, ...',
    opsi: ['36', '37', '38', '39', '40'],
    jawaban: 2,
    pembahasan:
      'Selisihnya \\(3, 5, 7, 9, \\ldots\\), yaitu bilangan ganjil berurutan. Selisih berikutnya 11, sehingga \\(27 + 11 = 38\\).',
  },
  {
    id: 'tiu-008',
    subtes: 'tiu',
    aspek: 'Berhitung',
    soal: 'Nilai dari \\(\\sqrt{144} + 3^3 - 4 \\times 5\\) adalah...',
    opsi: ['17', '19', '21', '23', '27'],
    jawaban: 1,
    pembahasan:
      'Kerjakan sesuai urutan operasi: \\[\\sqrt{144} + 27 - 20 = 12 + 27 - 20 = 19\\]',
  },
  {
    id: 'tiu-009',
    subtes: 'tiu',
    aspek: 'Soal Cerita',
    soal: 'Seorang petugas mengunjungi 3 desa. Setiap desa dikunjungi 4 kali dalam sebulan. Jika satu kunjungan memerlukan 2,5 jam perjalanan pulang-pergi, total waktu perjalanan dalam sebulan adalah...',
    opsi: ['20 jam', '25 jam', '30 jam', '32,5 jam', '35 jam'],
    jawaban: 2,
    pembahasan:
      'Jumlah kunjungan per bulan \\(= 3 \\times 4 = 12\\). Total waktu \\[12 \\times 2{,}5 = 30 \\text{ jam}\\]',
  },
  {
    id: 'tiu-010',
    subtes: 'tiu',
    aspek: 'Analitis',
    soal: 'Lima petugas — A, B, C, D, E — duduk berurutan. A tidak di ujung. B tepat di sebelah kanan A. C di ujung kiri. D tidak bersebelahan dengan C. Siapa yang duduk di ujung kanan?',
    opsi: ['A', 'B', 'C', 'D', 'E'],
    jawaban: 4,
    pembahasan:
      'C di ujung kiri (posisi 1). Karena A tidak di ujung dan B tepat di kanan A, pasangan A–B hanya bisa di posisi 2–3 atau 3–4. Jika A–B di 2–3, sisa posisi 4 dan 5 untuk D dan E, tetapi D tidak boleh bersebelahan dengan C — di sini D di posisi 4 tidak bersebelahan dengan C (posisi 1), jadi D di 4 dan E di 5. Susunannya: **C, A, B, D, E**. Ujung kanan ditempati **E**.',
  },
   {
    id: 'tiu-011',
    subtes: 'tiu',
    aspek: 'Analogi',
    soal: 'SAMPEL : POPULASI = ... : ...',
    opsi: [
      'Setetes air : Lautan',
      'Buku : Halaman',
      'Pohon : Akar',
      'Guru : Murid',
      'Peta : Wilayah',
    ],
    jawaban: 0,
    pembahasan:
      'Sampel adalah **bagian yang mewakili** populasi. Padanan yang sama adalah setetes air yang mewakili lautan. "Peta : Wilayah" adalah representasi, bukan bagian dari keseluruhan.',
  },
  {
    id: 'tiu-012',
    subtes: 'tiu',
    aspek: 'Analogi',
    soal: 'SURVEI : RESPONDEN = PANEN : ...',
    opsi: ['Petani', 'Hasil', 'Sawah', 'Musim', 'Traktor'],
    jawaban: 1,
    pembahasan:
      'Survei menghasilkan data dari responden, panen menghasilkan **hasil** dari tanaman. Petani adalah pelaku, bukan hasil.',
  },
  {
    id: 'tiu-013',
    subtes: 'tiu',
    aspek: 'Silogisme',
    soal: 'Semua petugas sensus memakai tanda pengenal. Sebagian petugas sensus memakai topi lapangan. Kesimpulan yang tepat...',
    opsi: [
      'Semua yang memakai topi lapangan adalah petugas sensus',
      'Sebagian yang memakai topi lapangan memakai tanda pengenal',
      'Tidak ada petugas sensus yang memakai topi',
      'Semua pemakai tanda pengenal memakai topi lapangan',
      'Tidak dapat disimpulkan apa pun',
    ],
    jawaban: 1,
    pembahasan:
      'Petugas yang memakai topi lapangan adalah bagian dari petugas sensus, dan semua petugas sensus memakai tanda pengenal. Maka **sebagian pemakai topi lapangan memakai tanda pengenal**.',
  },
  {
    id: 'tiu-014',
    subtes: 'tiu',
    aspek: 'Silogisme',
    soal: 'Jika data valid maka laporan diterima. Laporan tidak diterima. Kesimpulan yang tepat...',
    opsi: [
      'Data valid',
      'Data tidak valid',
      'Laporan diterima meski data tidak valid',
      'Data mungkin valid',
      'Tidak dapat disimpulkan',
    ],
    jawaban: 1,
    pembahasan:
      'Ini modus tollens: \(p \Rightarrow q\), dan \(\lnot q\), maka \(\lnot p\). Karena laporan tidak diterima, **data tidak valid**.',
  },
  {
    id: 'tiu-015',
    subtes: 'tiu',
    aspek: 'Analitis',
    soal: 'Empat berkas — P, Q, R, S — ditumpuk. P berada di atas Q. R berada di bawah S. Q berada di atas S. Berkas paling bawah adalah...',
    opsi: ['P', 'Q', 'R', 'S', 'Tidak dapat ditentukan'],
    jawaban: 2,
    pembahasan:
      'Urutan dari atas ke bawah: P, Q, S, R. Karena Q di atas S dan R di bawah S, berkas paling bawah adalah **R**.',
  },
  {
    id: 'tiu-016',
    subtes: 'tiu',
    aspek: 'Analitis',
    soal: 'Lima desa dikunjungi berurutan Senin–Jumat. Desa M dikunjungi sebelum K. Desa N dikunjungi tepat setelah K. Desa O dikunjungi hari Senin. Desa mana yang dikunjungi hari Jumat?',
    opsi: ['K', 'M', 'N', 'P', 'Tidak dapat ditentukan'],
    jawaban: 2,
    pembahasan:
      'O di Senin. Sisa hari untuk M, K, N, P dengan syarat M sebelum K dan N tepat setelah K. Satu-satunya susunan yang memenuhi: O, M, P, K, N. Jadi hari Jumat ditempati **N**.',
  },
  {
    id: 'tiu-017',
    subtes: 'tiu',
    aspek: 'Deret',
    soal: 'Lanjutkan deret: 1, 4, 9, 16, 25, ...',
    opsi: ['30', '32', '36', '40', '49'],
    jawaban: 2,
    pembahasan:
      'Deret bilangan kuadrat: \(U_n = n^2\). Suku berikutnya \(6^2 = 36\).',
  },
  {
    id: 'tiu-018',
    subtes: 'tiu',
    aspek: 'Deret',
    soal: 'Lanjutkan deret: 2, 3, 5, 9, 17, ...',
    opsi: ['25', '29', '31', '33', '35'],
    jawaban: 3,
    pembahasan:
      'Selisihnya \(1, 2, 4, 8, \ldots\) — berlipat dua. Selisih berikutnya 16, sehingga \(17 + 16 = 33\).',
  },
  {
    id: 'tiu-019',
    subtes: 'tiu',
    aspek: 'Deret',
    soal: 'Lanjutkan deret: 100, 96, 88, 76, 60, ...',
    opsi: ['44', '42', '40', '38', '36'],
    jawaban: 2,
    pembahasan:
      'Selisihnya \(4, 8, 12, 16, \ldots\) — bertambah 4 tiap langkah. Selisih berikutnya 20, sehingga \(60 - 20 = 40\).',
  },
  {
    id: 'tiu-020',
    subtes: 'tiu',
    aspek: 'Berhitung',
    soal: 'Nilai dari \(15\\% \\times 240 + \\sqrt{81}\) adalah...',
    opsi: ['36', '39', '42', '45', '48'],
    jawaban: 3,
    pembahasan:
      '\[15\% \times 240 + 9 = 36 + 9 = 45\]',
  },
  {
    id: 'tiu-021',
    subtes: 'tiu',
    aspek: 'Berhitung',
    soal: 'Nilai dari \(\\dfrac{2}{5} : \\dfrac{4}{15}\) adalah...',
    opsi: ['\\(\\dfrac{1}{2}\\)', '\\(\\dfrac{2}{3}\\)', '\\(\\dfrac{3}{2}\\)', '\\(\\dfrac{4}{3}\\)', '\\(\\dfrac{8}{75}\\)'],
    jawaban: 2,
    pembahasan:
      '\[\frac{2}{5} \times \frac{15}{4} = \frac{30}{20} = \frac{3}{2}\]',
  },
  {
    id: 'tiu-022',
    subtes: 'tiu',
    aspek: 'Perbandingan Kuantitatif',
    soal: 'Jika \(a = 2^5\) dan \(b = 5^2\), maka...',
    opsi: ['\(a > b\)', '\(a < b\)', '\(a = b\)', '\(a = 2b\)', 'Hubungan tidak dapat ditentukan'],
    jawaban: 0,
    pembahasan:
      '\(a = 32\) dan \(b = 25\), sehingga \(a > b\).',
  },
  {
    id: 'tiu-023',
    subtes: 'tiu',
    aspek: 'Perbandingan Kuantitatif',
    soal: 'Jika \(p = 40\\%\) dari 250 dan \(q = 60\\%\) dari 150, maka...',
    opsi: ['\(p > q\)', '\(p < q\)', '\(p = q\)', '\(p = 2q\)', 'Hubungan tidak dapat ditentukan'],
    jawaban: 0,
    pembahasan:
      '\(p = 100\) dan \(q = 90\), sehingga \(p > q\).',
  },
  {
    id: 'tiu-024',
    subtes: 'tiu',
    aspek: 'Soal Cerita',
        soal: 'Seorang petugas menempuh 240 km dengan kecepatan rata-rata 60 km/jam. Jika ia harus tiba 1 jam lebih cepat, kecepatan rata-rata yang diperlukan adalah...',
    opsi: ['66 km/jam', '70 km/jam', '75 km/jam', '80 km/jam', '90 km/jam'],
    jawaban: 3,
    pembahasan:
      'Waktu normal \(= 240/60 = 4\) jam, waktu baru \(= 3\) jam. Kecepatan \(= 240/3 = 80\) km/jam.',
  },
  {
    id: 'tiu-025',
    subtes: 'tiu',
    aspek: 'Soal Cerita',
    soal: 'Harga 3 buku dan 2 pulpen adalah Rp 46.000. Harga 1 buku Rp 2.000 lebih mahal dari 2 pulpen. Harga 1 buku adalah...',
    opsi: ['Rp 10.000', 'Rp 11.000', 'Rp 12.000', 'Rp 13.000', 'Rp 14.000'],
    jawaban: 2,
    pembahasan:
      'Misal buku \(b\), pulpen \(p\). \(3b + 2p = 46.000\) dan \(b = 2p + 2.000\). Substitusi: \(6p + 6.000 + 2p = 46.000\), \(8p = 40.000\), \(p = 5.000\). Maka \(b = 12.000\).',
  },
  {
    id: 'tiu-026',
    subtes: 'tiu',
    aspek: 'Soal Cerita',
    soal: 'Sebuah tabel berisi 5 baris dan 8 kolom. Jika 3 baris dan 2 kolom dihapus, jumlah sel yang tersisa adalah...',
    opsi: ['10', '12', '14', '16', '18'],
    jawaban: 1,
    pembahasan:
      'Sisa \(5 - 3 = 2\) baris dan \(8 - 2 = 6\) kolom, sehingga \(2 \times 6 = 12\) sel.',
  },

  // ===== FIGURAL (versi sederhana, berbasis teks) =====
  {
    id: 'tiu-027',
    subtes: 'tiu',
    aspek: 'Figural',
    soal: 'Perhatikan pola: ▲, ▲▲, ▲▲▲, ▲▲▲▲, ... Gambar ke-6 memuat berapa segitiga?',
    opsi: ['4', '5', '6', '7', '8'],
    jawaban: 2,
    pembahasan:
      'Jumlah segitiga bertambah satu tiap langkah, sehingga gambar ke-\(n\) memuat \(n\) segitiga. Gambar ke-6 memuat **6 segitiga**.',
  },
  {
    id: 'tiu-028',
    subtes: 'tiu',
    aspek: 'Figural',
    soal: 'Pola rotasi: panah menghadap atas, lalu kanan, lalu bawah, lalu kiri, lalu atas lagi. Arah panah pada gambar ke-7 adalah...',
    opsi: ['Atas', 'Kanan', 'Bawah', 'Kiri', 'Tidak berpola'],
    jawaban: 2,
    pembahasan:
      'Pola berulang setiap 4 langkah: 1 atas, 2 kanan, 3 bawah, 4 kiri, 5 atas, 6 kanan, **7 bawah**.',
  },
  {
    id: 'tiu-029',
    subtes: 'tiu',
    aspek: 'Figural',
    soal: 'Sebuah persegi dibagi menjadi 4 bagian sama besar, lalu setiap bagian dibagi lagi menjadi 2. Jumlah bagian terkecil adalah...',
    opsi: ['6', '8', '10', '12', '16'],
    jawaban: 1,
    pembahasan:
      'Empat bagian dikali dua: \(4 \times 2 = 8\) bagian terkecil.',
  },
  {
    id: 'tiu-030',
    subtes: 'tiu',
    aspek: 'Figural',
    soal: 'Pola: ○, ●, ○○, ●●, ○○○, ... Simbol pada urutan ke-10 adalah...',
    opsi: ['○', '●', '○○', '●●', 'Tidak dapat ditentukan'],
    jawaban: 1,
    pembahasan:
      'Pola bergantian: urutan ganjil berisi lingkaran kosong, urutan genap berisi lingkaran penuh. Urutan ke-10 adalah **●**.',
  },
]
