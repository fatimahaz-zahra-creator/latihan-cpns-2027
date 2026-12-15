export const SUBTES = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

export function tanggalHariIni() {
  return new Date().toISOString().slice(0, 10)
}

export function benihHarian(tanggal) {
  let benih = 0
  for (const ch of tanggal) benih = (benih * 31 + ch.charCodeAt(0)) % 2147483647
  return benih
}

export function setSoalHarian() {
  return tanggalHariIni()
}
