import { tanggalHariIni, tanggalHariIniMinus, selisihHari } from './seed.js'

const KUNCI = 'cpns2027:streak'

export function stateAwal(tanggal = tanggalHariIni()) {
  return {
    tanggal,
    terpanjang: 0,
    bekuTersisa: 1,
    bekuMinggu: mingguDari(tanggal),
    tantangan: {},
  }
}

export function mingguDari(iso) {
  const d = new Date(iso + 'T00:00:00')
  const awal = new Date(d.getFullYear(), 0, 1)
  return Math.floor((d - awal) / 604800000)
}

export function muatStreak() {
  try {
    const raw = localStorage.getItem(KUNCI)
    if (!raw) return stateAwal()
    const data = JSON.parse(raw)
    return normalisasi(data)
  } catch {
    return stateAwal()
  }
}

function normalisasi(data) {
  const hariIni = tanggalHariIni()
  const mingguIni = mingguDari(hariIni)
  const dasar = stateAwal(hariIni)
  const gabung = { ...dasar, ...data, tanggal: hariIni }

  if (data.bekuMinggu !== mingguIni) {
    gabung.bekuTersisa = 1
    gabung.bekuMinggu = mingguIni
  }

  if (data.tanggal && data.tanggal !== hariIni) {
    const beda = selisihHari(hariIni, data.tanggal)
    if (beda > 1) {
      gabung.terpanjang = data.terpanjang || 0
    }
  }

  return gabung
}

export function simpanStreak(state) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(state))
  } catch {
    /* penyimpanan penuh atau diblokir */
  }
}

export function hitungStreak(state) {
  const hariIni = tanggalHariIni()
  const kemarin = tanggalHariIniMinus(1)
  const t = state?.tanggal
  if (!t) return 0
  if (t === hariIni) return 1
  if (t === kemarin) return 1
  return 0
}

export function catatHarian(state, tanggal = tanggalHariIni()) {
  const s = { ...state }
  const kemarin = tanggalHariIniMinus(1)

  if (s.tanggal === tanggal) {
    return s
  }

  if (s.tanggal === kemarin) {
    s.terpanjang = (s.terpanjang || 0) + 1
  } else if (s.tanggal && s.bekuTersisa > 0) {
    s.bekuTersisa -= 1
    s.terpanjang = (s.terpanjang || 0) + 1
  } else {
    s.terpanjang = 1
  }

  s.tanggal = tanggal
  return s
}

export function pakaiFreeze(state) {
  if (!state || state.bekuTersisa <= 0) return state
  return { ...state, bekuTersisa: state.bekuTersisa - 1 }
}

export function bisaFreeze(state) {
  return !!state && state.bekuTersisa > 0
}

export function centangKebugaran(state, minggu, subtes) {
  const s = { ...state, tantangan: { ...(state.tantangan || {}) } }
  const kunci = String(minggu)
  const daftar = new Set(s.tantangan[kunci] || [])
  daftar.add(subtes)
  s.tantangan[kunci] = Array.from(daftar)
  return s
}

export function ringkasan(state, minggu) {
  const kunci = String(minggu)
  const selesai = (state?.tantangan?.[kunci] || []).length
  return { selesai, total: 4, persen: Math.min(100, Math.round((selesai / 4) * 100)) }
}
