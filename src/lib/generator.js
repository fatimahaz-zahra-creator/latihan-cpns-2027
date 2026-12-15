import { BANK, BANK_PER_SUBTES } from '../data/index.js'

export const KOMPOSISI_CAT = { twk: 30, tiu: 35, tkp: 45 }
export const SUBTES = ['twk', 'tiu', 'tkp', 'skb']

const MOD = 2147483647 // Park-Miller, 2^31 - 1

function acak(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

// Benih dari string apa pun -> integer 1..MOD-1. Selalu valid untuk Park-Miller.
function benihDari(teks) {
  let h = 1
  for (const ch of String(teks)) {
    h = (h * 31 + ch.charCodeAt(0)) % MOD
  }
  return h <= 0 ? 1 : h
}

// Fisher-Yates. benih null = acak sungguhan; angka = deterministik.
function kocok(arr, benihAwal = null) {
  const disalin = [...arr]
  let benih = benihAwal
  for (let i = disalin.length - 1; i > 0; i--) {
    let j
    if (benih === null) {
      j = Math.floor(Math.random() * (i + 1))
    } else {
      // Park-Miller: benih harus 1..MOD-1, jangan sampai 0
      benih = (benih * 48271) % MOD
      if (benih <= 0) benih += MOD - 1
      j = benih % (i + 1)
    }
    ;[disalin[i], disalin[j]] = [disalin[j], disalin[i]]
  }
  return disalin
}

function sumberUntuk(subtes) {
  return subtes && BANK_PER_SUBTES[subtes] ? BANK_PER_SUBTES[subtes] : BANK
}

// Selalu tempelkan subtes ke tiap soal, supaya hilir bisa menghitung per subtes.
function tempelSubtes(daftar, subtes) {
  return daftar.map((s) => ({ ...s, subtes: s.subtes || subtes || null }))
}

export function campurSoal(n = 10, subtes = null, benih = null) {
  const sumber = sumberUntuk(subtes)
  const jumlah = Math.min(Math.max(1, Number(n) || 1), sumber.length)
  return tempelSubtes(kocok(sumber, benih).slice(0, jumlah), subtes)
}

// Soal harian: sama sepanjang hari, berganti tiap tanggal.
// Urutan argumen: (tanggal, n, subtes). Bisa juga dipanggil (tanggal, subtes).
export function soalHarian(tanggal, n = 15, subtes = null) {
  if (typeof n === 'string' && SUBTES.includes(n)) {
    subtes = n
    n = 15
  }
  const tanggalAman = String(tanggal ?? '')
  const sumber = sumberUntuk(subtes)
  const jumlah = Math.min(Math.max(1, Number(n) || 1), sumber.length)
  const benih = benihDari(`${tanggalAman}|${subtes || 'semua'}`)
  return tempelSubtes(kocok(sumber, benih).slice(0, jumlah), subtes)
}

// Satu set per subtes untuk satu tanggal, tanpa pengulangan antar subtes.
export function soalHarianSemuaSubtes(tanggal, perSubtes = 15) {
  return SUBTES.flatMap((s) => soalHarian(tanggal, perSubtes, s))
}

export function simulasiCAT(benih = null) {
  return Object.entries(KOMPOSISI_CAT).flatMap(([subtes, jumlah]) =>
    campurSoal(jumlah, subtes, benih === null ? null : benihDari(`${benih}|${subtes}`))
  )
}

// ============================================================
// GENERATOR PARAMETRIK — dipakai kalau BANK_PER_SUBTES kosong
// atau mau soal segar tiap sesi. Semua subtes: twk, tiu, tkp, skb.
// ============================================================

function bulat(n, desimal = 2) {
  return Number(n.toFixed(desimal))
}

function opsiNumerik(benar, geser = [1, 2, 3, 5]) {
  const set = new Set([benar])
  let percobaan = 0
  while (set.size < 5 && percobaan < 100) {
    percobaan++
    const d = acak(geser)
    const kandidat = bulat(benar + (Math.random() < 0.5 ? -d : d))
    if (kandidat !== benar && Number.isFinite(kandidat) && kandidat > 0) set.add(kandidat)
  }
  let tambah = 1
  while (set.size < 5) set.add(bulat(benar + tambah++))
  const opsi = kocok([...set])
  return { opsi, jawaban: opsi.indexOf(benar) }
}

function opsiTeks(benar, pengecoh) {
  const unik = [benar, ...pengecoh.filter((p) => p !== benar)]
  const opsi = kocok(unik)
  return { opsi, jawaban: opsi.indexOf(benar) }
}

// ---------- TIU NUMERIK ----------

const TIU_NUMERIK = [
  (t) => {
    const persen = t === 1 ? acak(1, 5) * 5 : t === 2 ? acak(2, 8) * 5 : acak(3, 9) * 5
    const basis = acak(2, 12) * 20
    const kuadrat = t === 1 ? acak(2, 5) ** 2 : t === 2 ? acak(6, 9) ** 2 : acak(11, 14) ** 2
    const akar = Math.sqrt(kuadrat)
    const bagian = (persen / 100) * basis
    const hasil = bulat(bagian + akar)
    return {
      soal: `Nilai dari (${persen}% imes ${basis} + sqrt(${kuadrat})) adalah...`,
      pembahasan: `${persen}% imes ${basis} = ${bulat(bagian)}. sqrt(${kuadrat}) = ${akar}. Jadi ${bulat(bagian)} + ${akar} = ${hasil}.`,
      ...opsiNumerik(hasil, [1, 2, 3, 5]),
    }
  },
  (t) => {
    const a = acak(2, t === 1 ? 4 : 6)
    const b = acak(2, t === 1 ? 3 : 4)
    const c = acak(2, t === 1 ? 4 : 6)
    const d = acak(2, t === 1 ? 3 : 4)
    const kiri = a ** b
    const kanan = c ** d
    const tanda = kiri > kanan ? '>' : kiri < kanan ? '<' : '='
    const benar = `a ${tanda} b`
    return {
      soal: `Jika (a = ${a}^${b}) dan (b = ${c}^${d}), maka...`,
      pembahasan: `a = ${a}^${b} = ${kiri} dan b = ${c}^${d} = ${kanan}. Karena ${kiri} ${tanda} ${kanan}, maka a ${tanda} b.`,
      ...opsiTeks(benar, ['a > b', 'a < b', 'a = b', 'a = 2b']),
    }
  },
  (t) => {
    const awal = acak(1, t === 1 ? 10 : 25)
    const beda = acak(2, t === 1 ? 5 : 9)
    const n = t === 1 ? 5 : t === 2 ? 6 : 7
    const deret = Array.from({ length: n }, (_, i) => awal + beda * i)
    const lanjut = awal + beda * n
    return {
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, ...`,
      pembahasan: `Beda antar suku tetap ${beda}. Suku berikutnya = ${deret[n - 1]} + ${beda} = ${lanjut}.`,
      ...opsiNumerik(lanjut, [1, 2, beda, beda + 1]),
    }
  },
  (t) => {
    const awal = acak(1, t === 1 ? 4 : 5)
    const rasio = t === 1 ? 2 : t === 2 ? acak(2, 3) : acak(2, 4)
    const n = t === 1 ? 4 : 5
    const deret = Array.from({ length: n }, (_, i) => awal * rasio ** i)
    const lanjut = awal * rasio ** n
    return {
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, ...`,
      pembahasan: `Rasio antar suku tetap ${rasio}. Suku berikutnya = ${deret[n - 1]} imes ${rasio} = ${lanjut}.`,
      ...opsiNumerik(lanjut, [1, 2, rasio, deret[n - 1]]),
    }
  },
  (t) => {
    const harga = acak(2, t === 1 ? 10 : t === 2 ? 25 : 50) * 10000
    const diskon = t === 1 ? acak(1, 3) * 10 : t === 2 ? acak(2, 8) * 5 : acak(3, 9) * 5
    const potongan = (diskon / 100) * harga
    const bayar = harga - potongan
    const rp = (x) => `Rp${Math.round(x).toLocaleString('id-ID')}`
    return {
      soal: `Sebuah barang berharga ${rp(harga)} mendapat diskon ${diskon}%. Harga yang harus dibayar adalah...`,
      pembahasan: `Diskon = ${diskon}% imes ${rp(harga)} = ${rp(potongan)}. Harga bayar = ${rp(harga)} - ${rp(potongan)} = ${rp(bayar)}.`,
      ...opsiTeks(rp(bayar), [rp(bayar + 5000), rp(potongan), rp(harga + potongan), rp(bayar - 10000)]),
    }
  },
  (t) => {
    const x = acak(2, t === 1 ? 9 : 15)
    const y = acak(2, t === 1 ? 9 : 15)
    const kiri = x * x + y
    const kanan = y * y + x
    const tanda = kiri > kanan ? '>' : kiri < kanan ? '<' : '='
    const benar = `P ${tanda} Q`
    return {
      soal: `Diketahui (P = ${x}^2 + ${y}) dan (Q = ${y}^2 + ${x}). Manakah hubungan yang benar?`,
      pembahasan: `P = ${x * x} + ${y} = ${kiri}. Q = ${y * y} + ${x} = ${kanan}. Jadi P ${tanda} Q.`,
      ...opsiTeks(benar, ['P > Q', 'P < Q', 'P = Q', 'Tidak dapat ditentukan']),
    }
  },
  (t) => {
    const kecepatan = acak(2, t === 1 ? 6 : t === 2 ? 12 : 15) * 10
    const jam = acak(1, t === 1 ? 3 : t === 2 ? 5 : 7)
    const jarak = kecepatan * jam
    return {
      soal: `Sebuah kendaraan melaju dengan kecepatan ${kecepatan} km/jam selama ${jam} jam. Jarak yang ditempuh adalah...`,
      pembahasan: `Jarak = kecepatan imes waktu = ${kecepatan} imes ${jam} = ${jarak} km.`,
      ...opsiTeks(`${jarak} km`, [
        `${jarak + kecepatan} km`,
        `${jarak - kecepatan} km`,
        `${kecepatan + jam} km`,
        `${bulat(jarak / 2)} km`,
      ]),
    }
  },
  (t) => {
    const total = acak(2, t === 1 ? 6 : t === 2 ? 12 : 15) * 10
    const bagian = acak(1, total - 1)
    const sisa = total - bagian
    return {
      soal: `Perbandingan uang Ani dan Budi adalah ${bagian} : ${sisa}. Jika jumlah uang mereka ${total * 10000} rupiah, uang Ani adalah...`,
      pembahasan: `Uang Ani = (${bagian} / ${total}) imes ${total * 10000} = ${bagian * 10000} rupiah.`,
      ...opsiTeks(`Rp${(bagian * 10000).toLocaleString('id-ID')}`, [
        `Rp${(sisa * 10000).toLocaleString('id-ID')}`,
        `Rp${(total * 10000).toLocaleString('id-ID')}`,
        `Rp${((bagian + 1) * 10000).toLocaleString('id-ID')}`,
        `Rp${((bagian - 1) * 10000).toLocaleString('id-ID')}`,
      ]),
    }
  },
]

// ---------- TWK: dari tabel fakta ----------
// Fakta ditulis manual dan benar; soal dirangkai dari fakta ini.
// Kalau mau menambah soal, cukup tambah baris di tabel — tidak perlu ubah kode.

const FAKTA_PANCASILA = [
  { tanya: 'Sila pertama Pancasila dilambangkan dengan simbol...', benar: 'Bintang', salah: ['Rantai', 'Pohon beringin', 'Kepala banteng'] },
  { tanya: 'Sila kedua Pancasila dilambangkan dengan simbol...', benar: 'Rantai', salah: ['Bintang', 'Padi dan kapas', 'Kepala banteng'] },
  { tanya: 'Sila ketiga Pancasila dilambangkan dengan simbol...', benar: 'Pohon beringin', salah: ['Bintang', 'Rantai', 'Padi dan kapas'] },
  { tanya: 'Sila keempat Pancasila dilambangkan dengan simbol...', benar: 'Kepala banteng', salah: ['Pohon beringin', 'Rantai', 'Padi dan kapas'] },
  { tanya: 'Sila kelima Pancasila dilambangkan dengan simbol...', benar: 'Padi dan kapas', salah: ['Bintang', 'Kepala banteng', 'Pohon beringin'] },
  { tanya: 'Rumusan Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD 1945 alinea...', benar: 'Keempat', salah: ['Pertama', 'Kedua', 'Ketiga'] },
  { tanya: 'Panitia Sembilan diketuai oleh...', benar: 'Ir. Soekarno', salah: ['Moh. Yamin', 'Soepomo', 'Moh. Hatta'] },
  { tanya: 'Piagam Jakarta disahkan pada tanggal...', benar: '22 Juni 1945', salah: ['1 Juni 1945', '17 Agustus 1945', '18 Agustus 1945'] },
  { tanya: 'BPUPKI diketuai oleh...', benar: 'Dr. Radjiman Wedyodiningrat', salah: ['Ir. Soekarno', 'Moh. Hatta', 'Soepomo'] },
  { tanya: 'PPKI mengesahkan UUD 1945 pada tanggal...', benar: '18 Agustus 1945', salah: ['17 Agustus 1945', '1 Juni 1945', '22 Juni 1945'] },
]

const FAKTA_UUD = [
  { tanya: 'Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah...', benar: 'Mahkamah Konstitusi', salah: ['Mahkamah Agung', 'Komisi Yudisial', 'DPR'] },
  { tanya: 'Masa jabatan Presiden dan Wakil Presiden menurut UUD 1945 adalah...', benar: '5 tahun', salah: ['4 tahun', '6 tahun', '7 tahun'] },
  { tanya: 'Presiden dan Wakil Presiden dapat menjabat paling banyak...', benar: '2 periode', salah: ['1 periode', '3 periode', '4 periode'] },
  { tanya: 'Amandemen UUD 1945 dilakukan sebanyak...', benar: '4 kali', salah: ['2 kali', '3 kali', '5 kali'] },
  { tanya: 'Lembaga negara yang berwenang memberhentikan Presiden dalam masa jabatannya adalah...', benar: 'MPR', salah: ['DPR', 'Mahkamah Konstitusi', 'DPD'] },
  { tanya: 'Hak DPR untuk mengajukan rancangan undang-undang disebut hak...', benar: 'Inisiatif', salah: ['Interpelasi', 'Angket', 'Menyatakan pendapat'] },
  { tanya: 'Kekuasaan kehakiman menurut UUD 1945 dijalankan oleh...', benar: 'Mahkamah Agung dan badan peradilan di bawahnya', salah: ['Presiden', 'DPR', 'MPR'] },
  { tanya: 'Badan yang bertugas mengawasi perilaku hakim adalah...', benar: 'Komisi Yudisial', salah: ['Mahkamah Agung', 'Mahkamah Konstitusi', 'DPR'] },
]

const FAKTA_BELA_NEGARA = [
  { tanya: 'Hari Bela Negara diperingati setiap tanggal...', benar: '19 Desember', salah: ['17 Agustus', '1 Oktober', '28 Oktober'] },
  { tanya: 'Hari Kesaktian Pancasila diperingati setiap tanggal...', benar: '1 Oktober', salah: ['30 September', '17 Agustus', '19 Desember'] },
  { tanya: 'Hari Sumpah Pemuda diperingati setiap tanggal...', benar: '28 Oktober', salah: ['20 Mei', '1 Juni', '10 November'] },
  { tanya: 'Hari Pahlawan diperingati setiap tanggal...', benar: '10 November', salah: ['28 Oktober', '17 Agustus', '1 Oktober'] },
  { tanya: 'Hari Pendidikan Nasional diperingati setiap tanggal...', benar: '2 Mei', salah: ['20 Mei', '1 Juni', '10 November'] },
  { tanya: 'Hari Kebangkitan Nasional diperingati setiap tanggal...', benar: '20 Mei', salah: ['2 Mei', '28 Oktober', '19 Desember'] },
]

const FAKTA_NASIONALISME = [
  { tanya: 'Semboyan bangsa Indonesia adalah...', benar: 'Bhinneka Tunggal Ika', salah: ['Tut Wuri Handayani', 'Ing Ngarso Sung Tulodo', 'Rawe-rawe rantas'] },
  { tanya: 'Bhinneka Tunggal Ika diambil dari kitab...', benar: 'Sutasoma', salah: ['Negarakertagama', 'Ramayana', 'Mahabharata'] },
  { tanya: 'Lagu Indonesia Raya diciptakan oleh...', benar: 'W.R. Supratman', salah: ['Ismail Marzuki', 'Kusbini', 'C. Simanjuntak'] },
  { tanya: 'Bendera Merah Putih pertama kali dikibarkan pada...', benar: '17 Agustus 1945', salah: ['28 Oktober 1928', '1 Juni 1945', '18 Agustus 1945'] },
  { tanya: 'Bahasa persatuan Indonesia adalah...', benar: 'Bahasa Indonesia', salah: ['Bahasa Jawa', 'Bahasa Melayu', 'Bahasa Sunda'] },
]

const FAKTA_BAHASA = [
  { tanya: 'Kata baku yang benar adalah...', benar: 'apotek', salah: ['apotik', 'apotiek', 'aptik'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'analisis', salah: ['analisa', 'analisys', 'analis'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'praktik', salah: ['praktek', 'praktiek', 'praktik'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'izin', salah: ['ijin', 'idzin', 'ijien'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'silakan', salah: ['silahkan', 'silaken', 'silakn'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'kualitas', salah: ['kwalitas', 'kualitet', 'kwalitet'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'nasihat', salah: ['nasehat', 'nasihat', 'nasiehat'] },
  { tanya: 'Kata baku yang benar adalah...', benar: 'faksimile', salah: ['faksimil', 'faksimili', 'faksimilie'] },
]

const TWK_FAKTA = [
  ...FAKTA_PANCASILA,
  ...FAKTA_UUD,
  ...FAKTA_BELA_NEGARA,
  ...FAKTA_NASIONALISME,
  ...FAKTA_BAHASA,
]

const TWK = [
  () => {
    const f = acak(TWK_FAKTA)
    return {
      soal: f.tanya,
      pembahasan: `Jawaban yang benar adalah ${f.benar}.`,
      ...opsiTeks(f.benar, f.salah),
    }
  },
]

// ---------- TKP: dari kerangka situasi ----------
// TKP tidak punya jawaban benar mutlak. Tiap opsi punya skor 1-5.
// Bentuk soal: { soal, opsi: [5 teks], skor: [5 angka], jawaban, pembahasan }
// Kalau komponen penilaianmu cuma pakai `jawaban`, pakai indeks skor 5.

const KERANGKA_TKP = [
  {
    aspek: 'Pelayanan publik',
    buat: () => {
      const orang = acak(['warga lansia', 'ibu membawa anak', 'pemohon disabilitas', 'warga yang buta huruf'])
      const situasi = acak(['antrean panjang', 'berkas tidak lengkap', 'loket hampir tutup', 'sistem sedang error'])
      return `Anda petugas layanan. Seorang ${orang} datang menghadap dalam kondisi ${situasi}. Sikap Anda...`
    },
    opsi: [
      { teks: 'Membantu sepenuhnya dan memprioritaskan kebutuhannya sesuai prosedur', skor: 5 },
      { teks: 'Membantu sambil tetap mengikuti antrean yang ada', skor: 4 },
      { teks: 'Meminta rekan lain yang menangani karena bukan tugas saya', skor: 3 },
      { teks: 'Menyarankan datang kembali keesokan hari', skor: 2 },
      { teks: 'Mengabaikan karena sedang sibuk dengan pekerjaan sendiri', skor: 1 },
    ],
  },
  {
    aspek: 'Jejaring kerja',
    buat: () => {
      const mitra = acak(['instansi lain', 'rekan tim baru', 'konsultan eksternal', 'unit kerja berbeda'])
      const kendala = acak(['target belum tercapai', 'data tidak lengkap', 'jadwal bentrok', 'komunikasi terputus'])
      return `Anda bekerja sama dengan ${mitra} dan menghadapi ${kendala}. Tindakan Anda...`
    },
    opsi: [
      { teks: 'Mengajak berdiskusi untuk mencari solusi bersama', skor: 5 },
      { teks: 'Menyampaikan kendala dan menawarkan bantuan', skor: 4 },
      { teks: 'Melaporkan kepada atasan untuk diselesaikan', skor: 3 },
      { teks: 'Menunggu inisiatif dari pihak lain', skor: 2 },
      { teks: 'Menyelesaikan sendiri tanpa melibatkan mereka', skor: 1 },
    ],
  },
  {
    aspek: 'Sosial budaya',
    buat: () => {
      const latar = acak(['suku berbeda', 'agama berbeda', 'kebiasaan kerja berbeda', 'daerah asal berbeda'])
      return `Anda ditempatkan di lingkungan kerja dengan rekan yang memiliki ${latar}. Sikap Anda...`
    },
    opsi: [
      { teks: 'Menghargai perbedaan dan menyesuaikan diri dengan baik', skor: 5 },
      { teks: 'Mempelajari kebiasaan mereka agar komunikasi lancar', skor: 4 },
      { teks: 'Berinteraksi seperlunya sesuai kebutuhan pekerjaan', skor: 3 },
      { teks: 'Lebih nyaman bergaul dengan yang memiliki latar sama', skor: 2 },
      { teks: 'Menghindari interaksi karena merasa tidak cocok', skor: 1 },
    ],
  },
  {
    aspek: 'Teknologi informasi',
    buat: () => {
      const alat = acak(['aplikasi baru', 'sistem pelaporan daring', 'perangkat lunak statistik', 'platform rapat virtual'])
      return `Kantor Anda mulai menggunakan ${alat} yang belum Anda kuasai. Tindakan Anda...`
    },
    opsi: [
      { teks: 'Mempelajari dengan sungguh-sungguh hingga mahir', skor: 5 },
      { teks: 'Bertanya kepada rekan yang lebih paham', skor: 4 },
      { teks: 'Mengikuti pelatihan bila ada kesempatan', skor: 3 },
      { teks: 'Menggunakan cara lama selama masih bisa', skor: 2 },
      { teks: 'Menolak karena merasa tidak perlu', skor: 1 },
    ],
  },
  {
    aspek: 'Profesionalisme',
    buat: () => {
      const masalah = acak(['tugas menumpuk', 'kesalahan dalam laporan', 'deadline dipercepat', 'rekan tidak menyelesaikan bagiannya'])
      return `Anda menghadapi ${masalah}. Sikap Anda...`
    },
    opsi: [
      { teks: 'Menyusun prioritas dan menyelesaikan dengan standar terbaik', skor: 5 },
      { teks: 'Menyelesaikan sesuai kemampuan dan melapor jika ada kendala', skor: 4 },
      { teks: 'Meminta perpanjangan waktu', skor: 3 },
      { teks: 'Menyelesaikan seadanya agar cepat selesai', skor: 2 },
      { teks: 'Membiarkan karena bukan sepenuhnya tanggung jawab saya', skor: 1 },
    ],
  },
  {
    aspek: 'Antiradikalisme',
    buat: () => {
      const isu = acak(['ajakan menolak ideologi negara', 'penyebaran berita provokatif', 'ajakan meninggalkan kewajiban negara', 'ujaran kebencian di grup kerja'])
      return `Anda menemukan ${isu} di lingkungan kerja. Tindakan Anda...`
    },
    opsi: [
      { teks: 'Menolak dengan tegas dan melaporkan ke pihak berwenang', skor: 5 },
      { teks: 'Mengingatkan pelaku dan melaporkan kepada atasan', skor: 4 },
      { teks: 'Menghindari pembicaraan dan tidak ikut menyebarkan', skor: 3 },
      { teks: 'Diam saja agar tidak terlibat masalah', skor: 2 },
      { teks: 'Mengikuti karena takut dikucilkan', skor: 1 },
    ],
  },
]

const TKP = [
  () => {
    const k = acak(KERANGKA_TKP)
    const opsiAcak = kocok(k.opsi)
    const tertinggi = k.opsi.find((o) => o.skor === 5)
    return {
      soal: k.buat(),
      opsi: opsiAcak.map((o) => o.teks),
      skor: opsiAcak.map((o) => o.skor),
      jawaban: opsiAcak.findIndex((o) => o.skor === 5),
      pembahasan: `Skor tertinggi diberikan pada pilihan yang paling mencerminkan aspek ${k.aspek}: "${tertinggi.teks}" (skor 5).`,
      aspek: k.aspek,
    }
  },
]

// ---------- SKB STATISTIKA (BPS) ----------

const SKB_STATISTIKA = [
  () => {
    const n = acak(3, 5) * 2 + 1
    const data = Array.from({ length: n }, () => acak(1, 100)).sort((a, b) => a - b)
    const median = data[Math.floor(n / 2)]
    return {
      soal: `Diketahui data: ${data.join(', ')}. Median dari data tersebut adalah...`,
      pembahasan: `Data sudah terurut (${n} nilai). Karena n ganjil, median = data ke-${Math.floor(n / 2) + 1} = ${median}.`,
      ...opsiNumerik(median, [1, 2, 3]),
    }
  },
  () => {
    const n = acak(4, 6)
    const data = Array.from({ length: n }, () => acak(2, 60))
    const jumlah = data.reduce((a, b) => a + b, 0)
    const rata = bulat(jumlah / n)
    return {
      soal: `Rata-rata dari data ${data.join(', ')} adalah...`,
      pembahasan: `Jumlah data = ${jumlah}. Rata-rata = ${jumlah} / ${n} = ${rata}.`,
      ...opsiNumerik(rata, [0.5, 1, 2]),
    }
  },
  () => {
    const total = acak(2, 20) * 5
    const sukses = acak(1, Math.floor(total / 2))
    const peluang = bulat(sukses / total)
    return {
      soal: `Dalam sebuah kotak terdapat ${total} bola, ${sukses} di antaranya berwarna merah. Peluang terambilnya bola merah adalah...`,
      pembahasan: `Peluang = jumlah merah / jumlah total = ${sukses} / ${total} = ${peluang}.`,
      ...opsiTeks(String(peluang), [
        String(bulat((total - sukses) / total)),
        String(bulat(sukses / total + 0.1)),
        String(bulat(sukses / total - 0.05)),
        String(bulat(total / sukses)),
      ]),
    }
  },
  () => {
    const n = acak(7, 11)
    const modus = acak(1, 30)
    const data = [modus, modus, modus]
    while (data.length < n) {
      const x = acak(1, 30)
      if (x !== modus) data.push(x)
    }
    return {
      soal: `Diketahui data: ${kocok(data).join(', ')}. Modus dari data tersebut adalah...`,
      pembahasan: `Modus adalah nilai yang paling sering muncul. Nilai ${modus} muncul 3 kali. Jadi modus = ${modus}.`,
      ...opsiNumerik(modus, [1, 2, 3]),
    }
  },
  () => {
    const n = acak(5, 8)
    const data = Array.from({ length: n }, () => acak(1, 120))
    const maks = Math.max(...data)
    const min = Math.min(...data)
    const jangkauan = maks - min
    return {
      soal: `Diketahui data: ${data.join(', ')}. Jangkauan (range) dari data tersebut adalah...`,
      pembahasan: `Nilai maksimum = ${maks}, nilai minimum = ${min}. Jangkauan = ${maks} - ${min} = ${jangkauan}.`,
      ...opsiNumerik(jangkauan, [1, 2, 3, 5]),
    }
  },
  () => {
    const muda = acak(20, 60)
    const tua = acak(5, 25)
    const produktif = acak(50, 120)
    const rasio = bulat(((muda + tua) / produktif) * 100)
    return {
      soal: `Sebuah wilayah memiliki ${muda} jiwa penduduk usia muda, ${tua} jiwa usia tua, dan ${produktif} jiwa usia produktif. Angka rasio ketergantungan wilayah tersebut adalah...`,
      pembahasan: `Rasio = ((${muda} + ${tua}) / ${produktif}) imes 100 = ${rasio}.`,
      ...opsiNumerik(rasio, [1, 2, 5, 10]),
    }
  },
  () => {
    const strataA = acak(2, 9) * 100
    const strataB = acak(2, 9) * 100
    const totalSampel = acak(2, 9) * 10
    const totalPopulasi = strataA + strataB
    const sampelA = bulat((strataA / totalPopulasi) * totalSampel)
    const sampelB = totalSampel - sampelA

    const benar = `${sampelA}`
    const pilihan = [...new Set([benar, `${sampelA + 1}`, `${sampelA - 1}`, `${sampelB}`, `${totalSampel}`])]
        .filter((v) => Number(v) >= 0)
        .slice(0, 5)

    return {
        subtes: 'SKB',
        soal: `Sebuah populasi terdiri atas dua strata: strata A berisi ${strataA} unit dan strata B berisi ${strataB} unit. Sampel berukuran ${totalSampel} unit dialokasikan secara proporsional. Jumlah sampel yang diambil dari strata A adalah...`,
        pilihan,
        jawaban: benar,
        pembahasan:
            `Alokasi proporsional: n_h = (N_h / N) × n. ` +
            `n_A = (${strataA} / ${totalPopulasi}) × ${totalSampel} = ${sampelA} unit. ` +
            `Sisanya, strata B, mendapat ${sampelB} unit.`,
    }
  }
  ]
