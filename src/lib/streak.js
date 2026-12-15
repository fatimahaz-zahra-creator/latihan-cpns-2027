import { tanggalHariIni } from './seed.js'

const KUNCI_STREAK = 'cpns2027.streak'

export function stateAwal(tanggal) {
  return {
    sekarang: 0,
    terpanjang: 0,
    terakhir: null,
    subtesHariIni: [],
    tanggalSubtes: tanggal,
    freezeTerpakai: 0,
    mingguFreeze: mingguKe(tanggal),
  }
}

export function muatStreak() {
  try {
    const raw = localStorage.getItem(KUNCI_STREAK)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function simpanStreak(s) {
  try {
    localStorage.setItem(KUNCI_STREAK, JSON.stringify(s))
  } catch {}
}

// Minggu ke berapa sejak 1 Jan 2027 (Senin sebagai awal minggu)
export function mingguKe(tanggal) {
  const awal = new Date('2027-01-01T00:00:00Z')
  const t = new Date(tanggal + 'T00:00:00Z')
  const hari = Math.floor((t - awal) / 86400000)
  return Math.max(1, Math.floor(hari / 7) + 1)
}

export function faseBebas(s) {
  return mingguKe(s.tanggalSubtes || tanggalHariIni()) <= 3
}

export function centang(s, tanggal, subtes) {
  const baru = { ...s }
  if (baru.tanggalSubtes !== tanggal) {
    baru.tanggalSubtes = tanggal
    baru.subtesHariIni = []
  }
  if (!baru.subtesHariIni.includes(subtes)) baru.subtesHariIni.push(subtes)
  if (baru.subtesHariIni.length >= 4) return hariLengkap(baru, tanggal)
  return baru
}


export function hariLengkap(s, tanggal) {
  const baru = { ...s }
  if (baru.terakhir === tanggal) return baru
  baru.terakhir = tanggal
  baru.sekarang = (baru.sekarang || 0) + 1
  baru.terpanjang = Math.max(baru.terpanjang || 0, baru.sekarang)
  return baru
}

export function bisaFreeze(s) {
  const m = mingguKe(tanggalHariIni())
  if (s.mingguFreeze !== m) return true
  return (s.freezeTerpakai || 0) < 1
}

export function pakaiFreeze(s, tanggal) {
  const m = mingguKe(tanggal)
  return {
    ...s,
    freezeTerpakai: s.mingguFreeze === m ? (s.freezeTerpakai || 0) + 1 : 1,
    mingguFreeze: m,
    terakhir: s.terakhir, // streak tidak bertambah, hanya tidak putus
  }
}

export function ringkasan(s) {
  const m = mingguKe(tanggalHariIni())
  const freezeTersisa = s.mingguFreeze === m ? Math.max(0, 1 - (s.freezeTerpakai || 0)) : 1
  return {
    sekarang: s.sekarang || 0,
    terpanjang: s.terpanjang || 0,
    subtesHariIni: s.tanggalSubtes === tanggalHariIni() ? s.subtesHariIni || [] : [],
    tantanganSelesai: (s.subtesHariIni || []).length >= 4,
    faseBebas: faseBebas(s),
    minggu: m,
    freezeTersisa,
  }
}
