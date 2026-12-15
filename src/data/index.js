export const BANK = bankSoal
export const BANK_PER_SUBTES = { twk: bankTWK, tiu: bankTIU, tkp: bankTKP, skb: bankSKB }

import { bankTWK } from './twk.js'
import { bankTIU } from './tiu.js'
import { bankTKP } from './tkp.js'
import { bankSKB } from './skb.js'

export const bankSoal = [...bankTWK, ...bankTIU, ...bankTKP, ...bankSKB]
