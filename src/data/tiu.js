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
      'Data diolah menjadi informasi, sebagaimana tepung diolah menjadi **roti**. Gandungan adalah bahan mentah (setara data mentah), bukan hasil olahan. Hubungan yang dicari adalah bahan → hasil olahan.',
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
]
