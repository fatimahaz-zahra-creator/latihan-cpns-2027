export const bankSKB = [
  {
    id: 'skb-001',
    subtes: 'skb',
    aspek: 'Statistik Dasar',
    soal: 'Rata-rata nilai ujian 10 siswa adalah 70. Jika satu siswa dengan nilai 90 dikeluarkan dari perhitungan, rata-rata nilai siswa yang tersisa adalah...',
    opsi: ['66,67', '67,78', '68,00', '70,00', '72,22'],
    jawaban: 0,
    pembahasan:
      'Jumlah nilai seluruh siswa \\(= 10 \\times 70 = 700\\). Setelah siswa bernilai 90 dikeluarkan: \\[\\bar{x} = \\frac{700 - 90}{9} = \\frac{610}{9} \\approx 66{,}67\\]',
  },
  {
    id: 'skb-002',
    subtes: 'skb',
    aspek: 'Statistik Dasar',
    soal: 'Ukuran pemusatan yang paling tahan terhadap nilai ekstrem (outlier) adalah...',
    opsi: ['Rata-rata (mean)', 'Median', 'Modus', 'Jangkauan', 'Simpangan baku'],
    jawaban: 1,
    pembahasan:
      '**Median** hanya bergantung pada posisi tengah data, sehingga satu nilai ekstrem tidak banyak menggesernya. Rata-rata, jangkauan, dan simpangan baku semuanya memakai setiap nilai, jadi sangat terpengaruh outlier. Modus tahan outlier tetapi tidak mengukur pemusatan nilai secara numerik.',
  },
  {
    id: 'skb-003',
    subtes: 'skb',
    aspek: 'Pengumpulan Data',
    soal: 'Dalam survei dengan populasi 1.000 dan sampel 100 yang diambil secara acak sederhana, peluang setiap anggota populasi terpilih adalah...',
    opsi: ['0,001', '0,01', '0,1', '0,5', '1'],
    jawaban: 2,
    pembahasan:
      'Pada pengambilan acak sederhana, setiap anggota populasi punya peluang sama: \\[\\frac{n}{N} = \\frac{100}{1000} = 0{,}1\\]',
  },
  {
    id: 'skb-004',
    subtes: 'skb',
    aspek: 'Analisis Data Statistik',
    soal: 'Rasio ketergantungan (dependency ratio) dihitung dengan rumus...',
    opsi: [
      '\\(\\dfrac{P_{0-14} + P_{65+}}{P_{15-64}} \\times 100\\)',
      '\\(\\dfrac{P_{15-64}}{P_{0-14} + P_{65+}} \\times 100\\)',
      '\\(\\dfrac{P_{65+}}{P_{0-14}} \\times 100\\)',
      '\\(\\dfrac{P_{0-14}}{P_{15-64}} \\times 100\\)',
      '\\(\\dfrac{P_{65+}}{P_{15-64}} \\times 100\\)',
    ],
    jawaban: 0,
    pembahasan:
      'Rasio ketergantungan membandingkan penduduk **tidak produktif** (usia \\(0-14\\) dan \\(65+\\)) dengan penduduk **produktif** (usia \\(15-64\\)): \\[DR = \\frac{P_{0-14} + P_{65+}}{P_{15-64}} \\times 100\\] Hasilnya menyatakan berapa orang tidak produktif yang ditanggung setiap 100 penduduk produktif.',
  },
  {
    id: 'skb-005',
    subtes: 'skb',
    aspek: 'Diseminasi',
    soal: 'Menurut UU Nomor 16 Tahun 1997 tentang Statistik, penyelenggara statistik dasar adalah...',
    opsi: ['Pemerintah daerah', 'BPS', 'Kementerian', 'Lembaga swadaya masyarakat', 'Perusahaan swasta'],
    jawaban: 1,
    pembahasan:
      'UU 16/1997 membagi statistik menjadi statistik dasar, sektoral, dan khusus. **Statistik dasar** diselenggarakan oleh **BPS**, statistik sektoral oleh instansi pemerintah sesuai bidangnya, dan statistik khusus oleh lembaga, organisasi, atau perorangan.',
  },
  {
    id: 'skb-006',
    subtes: 'skb',
    aspek: 'Pengolahan Data',
    soal: 'Alokasi sampel proporsional untuk strata berukuran \\(N_h\\) dengan total sampel \\(n\\) dirumuskan sebagai...',
    opsi: [
      '\\(n_h = \\dfrac{N_h}{N} \\times n\\)',
      '\\(n_h = \\dfrac{N}{N_h} \\times n\\)',
      '\\(n_h = \\dfrac{n}{N_h}\\)',
      '\\(n_h = N_h \\times n\\)',
      '\\(n_h = \\dfrac{N_h}{n}\\)',
    ],
    jawaban: 0,
    pembahasan:
      'Alokasi proporsional memberi jatah sampel sesuai porsi ukuran strata: \\[n_h = \\frac{N_h}{N} \\times n\\] Dengan cara ini, strata yang lebih besar memperoleh sampel lebih banyak secara sebanding.',
  },
  {
    id: 'skb-007',
    subtes: 'skb',
    aspek: 'Analisis Data Statistik',
    soal: 'Sebuah uji t dua sampel independen menghasilkan \\(p\\)-value \\(0{,}03\\) pada taraf signifikansi \\(\\alpha = 0{,}05\\). Kesimpulan yang tepat adalah...',
    opsi: [
      'Terima \\(H_0\\) karena \\(p < \\alpha\\)',
      'Tolak \\(H_0\\) karena \\(p < \\alpha\\)',
      'Tolak \\(H_0\\) karena \\(p > \\alpha\\)',
      'Terima \\(H_1\\) karena \\(p = 0{,}03\\)',
      'Tidak dapat disimpulkan tanpa mengetahui ukuran sampel',
    ],
    jawaban: 1,
    pembahasan:
      'Aturan keputusan: tolak \\(H_0\\) jika \\(p \\le \\alpha\\). Di sini \\(p = 0{,}03 \\le 0{,}05 = \\alpha\\), sehingga \\(H_0\\) ditolak. Opsi A salah karena arah aturannya terbalik, opsi C salah karena \\(p\\) justru lebih kecil dari \\(\\alpha\\), opsi D keliru secara konsep (kita tidak "menerima \\(H_1\\)", hanya menolak \\(H_0\\)), dan opsi E salah karena keputusan uji sudah ditentukan oleh \\(p\\)-value dan \\(\\alpha\\), bukan ukuran sampel.',
  },
  {
    id: 'skb-008',
    subtes: 'skb',
    aspek: 'Analisis Data Statistik',
    soal: 'Pada uji hipotesis dengan \\(\\alpha = 0{,}05\\), kesalahan Tipe I terjadi ketika...',
    opsi: [
      'Menolak \\(H_0\\) padahal \\(H_0\\) benar',
      'Menerima \\(H_0\\) padahal \\(H_0\\) salah',
      'Menolak \\(H_1\\) padahal \\(H_1\\) benar',
      'Menerima \\(H_1\\) padahal \\(H_1\\) benar',
      'Sampel diambil secara tidak acak',
    ],
    jawaban: 0,
    pembahasan:
      'Kesalahan **Tipe I** adalah menolak \\(H_0\\) padahal \\(H_0\\) sebenarnya benar; peluangnya dikendalikan oleh \\(\\alpha\\). Kesalahan Tipe II adalah menerima \\(H_0\\) padahal \\(H_0\\) salah, peluangnya \\(\\beta\\), dan kuasanya \\(1 - \\beta\\).',
  },
  {
    id: 'skb-009',
    subtes: 'skb',
    aspek: 'Pengolahan Data',
    soal: 'Tahap dalam GSBPM (Generic Statistical Business Process Model) yang dilakukan tepat setelah "Collect" adalah...',
    opsi: ['Disseminate', 'Process', 'Analyse', 'Design', 'Evaluate'],
    jawaban: 1,
    pembahasan:
      'Urutan inti GSBPM: Specify Needs → Design → Build → **Collect → Process → Analyse** → Disseminate → Evaluate. Jadi setelah pengumpulan data adalah **Process** (pengolahan: validasi, editing, imputasi, klasifikasi).',
  },
  {
    id: 'skb-010',
    subtes: 'skb',
    aspek: 'Diseminasi',
    soal: 'Klasifikasi baku lapangan usaha yang digunakan BPS dalam publikasi statistik ekonomi adalah...',
    opsi: ['KBLI', 'KBBI', 'KLU Pajak', 'ISIC Revisi 1', 'Klasifikasi Baku Komoditas'],
    jawaban: 0,
    pembahasan:
      '**KBLI (Klasifikasi Baku Lapangan Usaha Indonesia)** adalah klasifikasi resmi yang dipakai BPS, disusun mengacu pada ISIC. KBBI adalah kamus bahasa, bukan klasifikasi usaha.',
  },
  {
    id: 'skb-011',
    subtes: 'skb',
    aspek: 'Pengumpulan Data',
    soal: 'Metode pengumpulan data yang paling tepat untuk memperoleh data harga eceran di pasar tradisional secara cepat adalah...',
    opsi: [
      'Sensus lengkap semua pedagang',
      'Survei sampel dengan pencacahan langsung',
      'Studi pustaka dari laporan lama',
      'Wawancara mendalam satu pedagang',
      'Observasi tanpa instrumen',
    ],
    jawaban: 1,
    pembahasan:
      'Survei sampel dengan pencacahan langsung memberi data terkini dengan biaya dan waktu terkendali. Sensus terlalu mahal untuk kebutuhan cepat, studi pustaka tidak mencerminkan harga hari ini, dan satu pedagang tidak mewakili pasar.',
  },
  {
    id: 'skb-012',
    subtes: 'skb',
    aspek: 'Pengolahan Data',
    soal: 'Data tinggi badan (cm) sekelompok responden: 150, 152, 155, 155, 158, 160, 165. Nilai mediannya adalah...',
    opsi: ['152', '155', '157', '158', '160'],
    jawaban: 1,
    pembahasan:
      'Banyak data \\(n = 7\\) (ganjil), jadi median adalah data ke-\\(\\frac{n+1}{2} = 4\\), yaitu 155.',
  },
  {
    id: 'skb-013',
    subtes: 'skb',
    aspek: 'Analisis Data Statistik',
    soal: 'Rata-rata nilai 10 siswa adalah 70. Setelah satu siswa baru masuk, rata-ratanya menjadi 71. Nilai siswa baru tersebut adalah...',
    opsi: ['71', '75', '80', '81', '85'],
    jawaban: 3,
    pembahasan:
      'Jumlah awal \\(= 10 \\times 70 = 700\\). Jumlah baru \\(= 11 \\times 71 = 781\\). Nilai siswa baru \\(= 781 - 700 = 81\\).',
  },
  {
    id: 'skb-014',
    subtes: 'skb',
    aspek: 'Diseminasi',
    soal: 'Prinsip utama diseminasi data statistik resmi adalah...',
    opsi: [
      'Data hanya untuk instansi pemerintah',
      'Ketersediaan, aksesibilitas, dan keterbandingan',
      'Data dijual seharga biaya produksi',
      'Publikasi hanya setelah semua data sempurna',
      'Data disajikan tanpa metadata',
    ],
    jawaban: 1,
    pembahasan:
      'Diseminasi mengikuti prinsip ketersediaan, aksesibilitas, dan keterbandingan, disertai metadata agar data dapat dipahami dan dibandingkan antarwaktu maupun antarwilayah.',
  },
  {
    id: 'skb-015',
    subtes: 'skb',
    aspek: 'Persiapan Kegiatan Statistik',
    soal: 'Dokumen yang menjadi acuan resmi kegiatan sensus/survei BPS, termasuk definisi dan konsep variabel, adalah...',
    opsi: ['Kuesioner', 'Buku pedoman pencacahan', 'Laporan akhir', 'Tabel hasil', 'Press release'],
    jawaban: 1,
    pembahasan:
      'Buku pedoman pencacahan memuat konsep, definisi, dan tata cara pencacahan sehingga petugas menafsirkan variabel secara seragam. Kuesioner hanya alat pengumpulan, bukan acuan definisi.',
  },
  {
    id: 'skb-016',
    subtes: 'skb',
    aspek: 'Analisis Data Statistik',
    soal: 'Nilai koefisien korelasi \\(r = -0{,}85\\) menunjukkan...',
    opsi: [
      'Hubungan positif sangat kuat',
      'Hubungan negatif sangat kuat',
      'Tidak ada hubungan',
      'Hubungan negatif lemah',
      'Kesalahan perhitungan karena \\(r\\) tidak boleh negatif',
    ],
    jawaban: 1,
    pembahasan:
      'Tanda negatif menunjukkan arah hubungan berlawanan, dan \\(|r| = 0{,}85\\) mendekati 1 sehingga kekuatannya sangat kuat.',
  },
  {
    id: 'skb-017',
    subtes: 'skb',
    aspek: 'Pengolahan Data',
    soal: 'Data gaji (juta rupiah) di satu kantor: 3, 4, 4, 5, 6, 7, 40. Rata-rata dan median data tersebut berturut-turut adalah...',
    opsi: [
      '9,86 dan 5',
      '9,86 dan 6',
      '11,00 dan 5',
      '5,00 dan 5',
      '9,86 dan 7',
    ],
    jawaban: 0,
    pembahasan:
      'Jumlah \\(= 3+4+4+5+6+7+40 = 69\\), sehingga rata-rata \\(= \\frac{69}{7} \\approx 9{,}86\\). Data sudah terurut dengan \\(n = 7\\), median adalah data ke-4 yaitu **5**. Nilai 40 adalah outlier: rata-rata tertarik naik hampir dua kali lipat, sedangkan median tetap 5.',
  },
  {
    id: 'skb-018',
    subtes: 'skb',
    aspek: 'Pengumpulan Data',
    soal: 'Teknik pengambilan sampel di mana setiap anggota populasi punya peluang sama dan diketahui untuk terpilih adalah...',
    opsi: [
      'Sampling kuota',
      'Sampling acak sederhana',
      'Sampling purposive',
      'Sampling bola salju',
      'Sampling kemudahan',
    ],
    jawaban: 1,
    pembahasan:
      'Sampling acak sederhana memberi peluang terpilih yang sama dan diketahui bagi setiap anggota populasi, sehingga memenuhi syarat dasar inferensi statistik.',
  },
]
