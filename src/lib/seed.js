export const SUBTES = ['twk', 'tiu', 'tkp', 'skb']

export const LABEL_SUBTES = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB Statistika',
}

export const ASPEK = {
  twk: [
    'Nasionalisme',
    'Integritas',
    'Bela Negara',
    'Pilar Negara',
    'Bahasa Negara',
  ],
  tiu: [
    'Analogi',
    'Silogisme',
    'Analitis',
    'Berhitung',
    'Deret',
    'Perbandingan Kuantitatif',
    'Soal Cerita',
    'Figural',
  ],
  tkp: [
    'Pelayanan Publik',
    'Jejaring Kerja',
    'Sosial Budaya',
    'TIK',
    'Profesionalisme',
    'Antiradikalisme',
  ],
  skb: [
    'Statistik Dasar',
    'Persiapan Kegiatan Statistik',
    'Pengumpulan Data',
    'Pengolahan Data',
    'Analisis Data Statistik',
    'Diseminasi',
  ],
}

export const JUMLAH_SKD = { twk: 30, tiu: 35, tkp: 45 }
export const TOTAL_SKD = 110
export const DURASI_SKD_MENIT = 100
export const DURASI_SKB_MENIT = 90

export const AMBANG = {
  umum: { twk: 65, tiu: 80, tkp: 166, total: 311 },
  cumlaude: { total: 311, tiu: 85 },
}

export function tanggalHariIni() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

export function selisihHari(isoA, isoB) {
  const a = new Date(isoA + 'T00:00:00')
  const b = new Date(isoB + 'T00:00:00')
  return Math.round((a - b) / 86400000)
}

export function tanggalHariIniMinus(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

export function setSoalHarian(subtes, jumlah = 15) {
  return { subtes, jumlah, tanggal: tanggalHariIni() }
}

export function benihHarian(tanggal, subtes) {
  let h = 0
  const s = `${tanggal}|${subtes}`
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0
  }
  return h
}

export function pilihSoalHarian(bankSoal, subtes, jumlah, tanggal) {
  const kandidat = bankSoal.filter((s) => s.subtes === subtes)
  if (kandidat.length === 0) return []
  const acak = [...kandidat]
  let benih = benihHarian(tanggal, subtes) || 1
  for (let i = acak.length - 1; i > 0; i--) {
    benih = (benih * 1103515245 + 12345) >>> 0
    const j = benih % (i + 1)
    const tmp = acak[i]
    acak[i] = acak[j]
    acak[j] = tmp
  }
  return acak.slice(0, Math.min(jumlah, acak.length))
}
