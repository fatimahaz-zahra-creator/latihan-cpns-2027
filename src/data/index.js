import { soalTWK } from './twk.js'
import { soalTIU } from './tiu.js'
import { soalTKP } from './tkp.js'
import { soalSKB } from './skb.js'

export const bankSoal = [...soalTWK, ...soalTIU, ...soalTKP, ...soalSKB]

export const BANK = bankSoal

export function soalPerSubtes(subtes) {
  return bankSoal.filter((s) => s.subtes === subtes)
}

export function cariSoal(id) {
  return bankSoal.find((s) => s.id === id) || null
}

export function jumlahPerSubtes() {
  const hasil = { twk: 0, tiu: 0, tkp: 0, skb: 0 }
  bankSoal.forEach((s) => {
    hasil[s.subtes] = (hasil[s.subtes] || 0) + 1
  })
  return hasil
}
