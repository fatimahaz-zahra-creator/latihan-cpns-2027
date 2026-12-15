import { bankSoal } from '../data/index.js'

export const SUBTES = ['twk', 'tiu', 'tkp', 'skb']

export function tanggalHariIni() {
  return new Date().toISOString().slice(0, 10)
}

// Benih harian: sama sepanjang hari, berubah tiap tanggal
export function benihHarian(tanggal) {
  let h = 0
  for (let i = 0; i < tanggal.length; i++) h = (h * 31 + tanggal.charCodeAt(i)) % 2147483647
  return h
}

// PRNG deterministik sederhana (mulberry32)
function acakDenganBenih(seed) {
  let a = seed
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function soalHarian(subtes, tanggal, jumlah = 3) {
  const pool = bankSoal.filter((s) => s.subtes === subtes)
  const rnd = acakDenganBenih(benihHarian(tanggal + subtes))
  const salinan = [...pool]
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[salinan[i], salinan[j]] = [salinan[j], salinan[i]]
  }
  return salinan.slice(0, jumlah)
}

export function setSoalHarian() {}
export function benihHarianLain() {}
