import { useMemo } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

// Urutan penting: pembuka terpanjang lebih dulu, baru yang pendek.
const PEMBUKA = [
  { buka: '\\[', tutup: '\\]', blok: true },
  { buka: '\\(', tutup: '\\)', blok: false },
  { buka: '$$', tutup: '$$', blok: true },
  { buka: '$', tutup: '$', blok: false },
]

// Cari penutup yang kurung kurawalnya seimbang, mulai dari posisi setelah pembuka.
function cariPenutup(teks, mulai, tutup) {
  let j = mulai
  let dalam = 0
  while (j < teks.length) {
    const c = teks[j]
    if (c === '\\' && j + 1 < teks.length) {
      j += 2
      continue
    }
    if (c === '{') dalam += 1
    else if (c === '}') dalam = Math.max(0, dalam - 1)
    else if (dalam === 0 && teks.startsWith(tutup, j)) return j
    j += 1
  }
  return -1
}

// Pecah teks jadi potongan biasa dan potongan rumus.
export function pecah(teks) {
  const sumber = String(teks ?? '')
  const bagian = []
  let teksBiasa = ''
  let i = 0

  const dorongTeks = () => {
    if (teksBiasa) {
      bagian.push({ rumus: false, isi: teksBiasa })
      teksBiasa = ''
    }
  }

  while (i < sumber.length) {
    const cocok = PEMBUKA.find((p) => sumber.startsWith(p.buka, i))

    if (!cocok) {
      teksBiasa += sumber[i]
      i += 1
      continue
    }

    const mulaiIsi = i + cocok.buka.length
    const akhir = cariPenutup(sumber, mulaiIsi, cocok.tutup)

    if (akhir === -1) {
      // Tanpa penutup: jangan telan sisa teks, cukup lewati pembukanya.
      teksBiasa += sumber.slice(i, mulaiIsi)
      i = mulaiIsi
      continue
    }

    const isi = sumber.slice(mulaiIsi, akhir)
    if (!isi.trim()) {
      // "$ $" atau "\(\)" kosong: biarkan apa adanya, jangan render rumus kosong.
      teksBiasa += sumber.slice(i, akhir + cocok.tutup.length)
      i = akhir + cocok.tutup.length
      continue
    }

    dorongTeks()
    bagian.push({ rumus: true, isi, blok: cocok.blok })
    i = akhir + cocok.tutup.length
  }

  dorongTeks()
  return bagian
}

function renderRumus(isi, blok) {
  try {
    return katex.renderToString(isi, {
      throwOnError: false,
      displayMode: blok,
      strict: false,
      output: 'html',
      trust: false,
    })
  } catch {
    return null
  }
}

export default function Rumus({ teks = '', blok: paksaBlok = false }) {
  const bagian = useMemo(() => pecah(teks), [teks])

  if (!bagian.length) return null

  return (
    <>
      {bagian.map((b, i) => {
        if (!b.rumus) return <span key={`t${i}`}>{b.isi}</span>

        const html = renderRumus(b.isi, b.blok || paksaBlok)
        if (!html) return <span key={`g${i}`}>{b.isi}</span>

        return (
          <span
            key={`r${i}`}
            className={b.blok || paksaBlok ? 'rumus-blok' : 'rumus-inline'}
            style={
              b.blok || paksaBlok
                ? { display: 'block', margin: '8px 0', overflowX: 'auto' }
                : undefined
            }
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      })}
    </>
  )
}
