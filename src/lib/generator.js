import { BANK, BANK_PER_SUBTES } from '../data/index.js'

function acak(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function campurSoal(n = 10, subtes = null) {
  const sumber = subtes && BANK_PER_SUBTES[subtes] ? BANK_PER_SUBTES[subtes] : BANK
  const disalin = [...sumber]
  // Fisher-Yates
  for (let i = disalin.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[disalin[i], disalin[j]] = [disalin[j], disalin[i]]
  }
  return disalin.slice(0, Math.min(n, disalin.length))
}

export function soalHarian(tanggal, n = 15) {
  // benih deterministik per tanggal: soal harian sama sepanjang hari
  let benih = 0
  for (const ch of tanggal) benih = (benih * 31 + ch.charCodeAt(0)) % 2147483647
  const disalin = [...BANK]
  for (let i = disalin.length - 1; i > 0; i--) {
    benih = (benih * 1103515245 + 12345) % 2147483647
    const j = benih % (i + 1)
    ;[disalin[i], disalin[j]] = [disalin[j], disalin[i]]
  }
  return disalin.slice(0, Math.min(n, disalin.length))
}

export function simulasiCAT() {
  const komposisi = { twk: 30, tiu: 35, tkp: 45 }
  return Object.entries(komposisi).flatMap(([subtes, jumlah]) =>
    campurSoal(jumlah, subtes).map((s) => ({ ...s, subtes }))
  )
}

export { acak }
