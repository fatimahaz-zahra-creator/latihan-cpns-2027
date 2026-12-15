import { BANK, BANK_PER_SUBTES } from '../data/index.js'

function acak(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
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
      // Park-Miller: benih harus 1..2147483646, jangan sampai 0
      benih = (benih * 48271) % 2147483647
      if (benih <= 0) benih += 2147483646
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
export function campurSoal(n = 10, subtes = null) {
  const sumber = sumberUntuk(subtes)
  return kocok(sumber)
    .slice(0, Math.min(n, sumber.length))
    .map((s) => ({ ...s, subtes: s.subtes || subtes }))
}

export function soalHarian(tanggal, n = 15, subtes = null) {
  // benih deterministik per tanggal: soal harian sama sepanjang hari
  let benih = 1
  for (const ch of tanggal) benih = (benih * 31 + ch.charCodeAt(0)) % 2147483647
  if (benih <= 0) benih = 1
  const sumber = sumberUntuk(subtes)
  return kocok(sumber, benih)
    .slice(0, Math.min(n, sumber.length))
    .map((s) => ({ ...s, subtes: s.subtes || subtes }))
}

export const KOMPOSISI_CAT = { twk: 30, tiu: 35, tkp: 45 }

export function simulasiCAT() {
  return Object.entries(KOMPOSISI_CAT).flatMap(([subtes, jumlah]) =>
    campurSoal(jumlah, subtes)
  )
}

export { acak }
