import { BANK, BANK_PER_SUBTES } from '../data/index.js'

function acak(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function kocok(arr, benihAwal = null) {
  const disalin = [...arr]
  let benih = benihAwal
  for (let i = disalin.length - 1; i > 0; i--) {
    let j
    if (benih === null) {
      j = Math.floor(Math.random() * (i + 1))
    } else {
      benih = (benih * 1103515245 + 12345) % 2147483647
      j = benih % (i + 1)
    }
    ;[disalin[i], disalin[j]] = [disalin[j], disalin[i]]
  }
  return disalin
}

function sumberUntuk(subtes) {
  return subtes && BANK_PER_SUBTES[subtes] ? BANK_PER_SUBTES[subtes] : BANK
}

export function campurSoal(n = 10, subtes = null) {
  const disalin = kocok(sumberUntuk(subtes))
  return disalin.slice(0, Math.min(n, disalin.length))
}

export function soalHarian(tanggal, n = 15, subtes = null) {
  // benih deterministik per tanggal: soal harian sama sepanjang hari
  let benih = 0
  for (const ch of tanggal) benih = (benih * 31 + ch.charCodeAt(0)) % 2147483647
  const disalin = kocok(sumberUntuk(subtes), benih)
  return disalin.slice(0, Math.min(n, disalin.length))
}

export const KOMPOSISI_CAT = { twk: 30, tiu: 35, tkp: 45 }

export function simulasiCAT() {
  return Object.entries(KOMPOSISI_CAT).flatMap(([subtes, jumlah]) =>
    campurSoal(jumlah, subtes).map((s) => ({ ...s, subtes }))
  )
}

export { acak }
