import { bankTWK } from './twk.js'
import { bankTIU } from './tiu.js'
import { bankTKP } from './tkp.js'
import { bankSKB } from './skb.js'

export const bankSoal = BANK
export const BANK = [...bankTWK, ...bankTIU, ...bankTKP, ...bankSKB]

export const BANK_PER_SUBTES = {
  twk: bankTWK,
  tiu: bankTIU,
  tkp: bankTKP,
  skb: bankSKB,
}
