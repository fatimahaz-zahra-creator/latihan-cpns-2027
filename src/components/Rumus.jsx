import katex from 'katex'

// Pola rumus telanjang: \sqrt{...}, \dfrac{..}{..}, \frac, \times, \pi, ^, _, \%
const PERINTAH =
  /\\[a-zA-Z]+(\{[^{}]*\})*|\^\{[^{}]*\}|_\{[^{}]*\}|\^[0-9a-zA-Z]|_[0-9a-zA-Z]|[0-9]+\\%|\\%/g

function punyaPerintah(teks) {
  return /\\[a-zA-Z]+|\^|_/.test(teks)
}

// Bungkus potongan rumus telanjang jadi \(...\)
function rapikanTelanjang(teks) {
  if (!punyaPerintah(teks)) return teks
  return teks.replace(
    /([0-9a-zA-Z().{}\[\]+\-*/=<>^_\\%\s|,]+)/g,
    (blok) => {
      if (!punyaPerintah(blok)) return blok
      const bersih = blok.trim()
      if (!bersih) return blok
      const awal = blok.indexOf(bersih)
      const akhir = awal + bersih.length
      return blok.slice(0, awal) + '\\(' + bersih + '\\)' + blok.slice(akhir)
    }
  )
}

function pecah(teks) {
  const hasil = []
  const pola = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g
  let posisi = 0
  let m

  while ((m = pola.exec(teks)) !== null) {
    if (m.index > posisi) {
      hasil.push({ jenis: 'teks', isi: teks.slice(posisi, m.index) })
    }
    if (m[1] !== undefined) hasil.push({ jenis: 'inline', isi: m[1] })
    else if (m[2] !== undefined) hasil.push({ jenis: 'display', isi: m[2] })
    else if (m[3] !== undefined) hasil.push({ jenis: 'inline', isi: m[3] })
    posisi = pola.lastIndex
  }

  if (posisi < teks.length) {
    hasil.push({ jenis: 'teks', isi: teks.slice(posisi) })
  }
  return hasil
}

function render(isi, displayMode) {
  try {
    return katex.renderToString(isi, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    })
  } catch {
    return null
  }
}

export default function Rumus({ teks }) {
  if (teks === null || teks === undefined) return null
  const sumber = String(teks)

  const bagian = pecah(sumber)
  const punyaRumusAsli = bagian.some((b) => b.jenis !== 'teks')

  // Kalau tidak ada pembungkus \(..\) sama sekali, deteksi rumus telanjang
  const diproses = punyaRumusAsli
    ? bagian
    : pecah(rapikanTelanjang(sumber))

  return (
    <>
      {diproses.map((b, i) => {
        if (b.jenis === 'teks') return <span key={i}>{b.isi}</span>

        const html = render(b.isi, b.jenis === 'display')
        if (html === null) return <span key={i}>{b.isi}</span>

        if (b.jenis === 'display') {
          return <div key={i} dangerouslySetInnerHTML={{ __html: html }} />
        }
        return (
          <span
            key={i}
            dangerouslySetInnerHTML={{ __html: html }}
            style={{ display: 'inline-block', verticalAlign: 'middle' }}
          />
        )
      })}
    </>
  )
}
