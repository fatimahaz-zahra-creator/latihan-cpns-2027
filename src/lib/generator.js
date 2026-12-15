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

// Satu soal per subtes untuk satu tanggal, tanpa pengulangan antar subtes.
export function soalHarianSemuaSubtes(tanggal, perSubtes = 15) {
  return SUBTES.flatMap((s) => soalHarian(tanggal, perSubtes, s))
}

export function simulasiCAT(benih = null) {
  return Object.entries(KOMPOSISI_CAT).flatMap(([subtes, jumlah]) =>
    campurSoal(jumlah, subtes, benih === null ? null : benihDari(`${benih}|${subtes}`))
  )
}

export { acak, kocok, benihDari }
