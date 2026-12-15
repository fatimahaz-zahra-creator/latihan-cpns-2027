const KUNCI_STREAK = 'cpns.streak'
const KUNCI_FREEZE = 'cpns.freeze'

export function stateAwal(tanggal) {
  return { terakhir: tanggal, panjang: 0, terpanjang: 0, freeze: 1 }
}

export function muatStreak() {
  try {
    const mentah = localStorage.getItem(KUNCI_STREAK)
    return mentah ? JSON.parse(mentah) : null
  } catch {
    return null
  }
}

export function simpanStreak(state) {
  try {
    localStorage.setItem(KUNCI_STREAK, JSON.stringify(state))
  } catch {
    /* abaikan */
  }
}

export function centang(tanggal, state) {
  if (!state) return { ...stateAwal(tanggal), panjang: 1, terpanjang: 1 }
  if (state.terakhir === tanggal) return state
  const panjang = state.panjang + 1
  return {
    ...state,
    terakhir: tanggal,
    panjang,
    terpanjang: Math.max(state.terpanjang || 0, panjang),
  }
}

export function bisaFreeze(state) {
  return state && state.freeze > 0
}

export function pakaiFreeze(state) {
  if (!state || state.freeze <= 0) return state
  return { ...state, freeze: state.freeze - 1, terakhir: new Date().toISOString().slice(0, 10) }
}

export function harilenGkap(state, tanggal) {
  if (!state) return true
  return state.terakhir !== tanggal
}
