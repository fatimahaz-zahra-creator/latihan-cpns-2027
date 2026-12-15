import { BANK } from '../data/index.js'

export const SUBTES = ['twk', 'tiu', 'tkp', 'skb']

export function tanggalHariIni() {
  const d = new Date(Date.now() + 7 * 60 * 60 * 1000)
  return d.toISOString().slice(0, 10)
}
