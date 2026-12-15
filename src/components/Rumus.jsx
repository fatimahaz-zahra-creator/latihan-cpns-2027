import katex from 'katex'
import 'katex/dist/katex.min.css'

// Rapikan sisa LaTeX yang backslash-nya sudah dimakan JS.
// Contoh: "(15% \times 240 + \sqrt{81})" -> "\(15\% \times 240 + \sqrt{81}\)"
const PERINTAH = [
  'times', 'div', 'cdot', 'pm', 'mp', 'leq', 'geq', 'neq', 'approx',
  'sqrt', 'frac', 'dfrac', 'tfrac', 'left', 'right', 'pi', 'alpha',
  'beta', 'theta', 'sum', 'int', 'infty', 'sin', 'cos', 'tan', 'log',
  'ln', 'quad', 'text', 'overline', 'bar', 'hat', 'vec', 'begin', 'end',
]

const POLA_PERINTAH = new RegExp(`\\\\(${PERINTAH.join('|')})\\b`, 'g')

// Ubah potongan teks yang jelas-jelas matematis jadi \(...\)
function rapikan(teks) {
  if (typeof teks !== 'string' || teks === '') return teks

  // sudah ada \( \) atau \[ \] -> biarkan
  if (/\\\(|\\\[/.test(teks)) return teks

  // ada perintah LaTeX yang kehilangan backslash? kembalikan backslash-nya
  let hasil = teks.replace(POLA_PERINTAH, '\\$1')

  // bungkus kalau memang mengandung simbol matematika
  const adaMath = /\\[a-zA-Z]+|[\^_]|\d\s*[%]\s*(?:\\times|×)/.test(hasil)
  if (!adaMath) return hasil

  // bungkus per ekspresi: ambil dari kurung buka pertama sampai kurung tutup terakhir
  return hasil.replace(/\(([^()]*\\[a-zA-Z][^()]*)\)/g, '\\($1\\)')
}

// Pecah teks jadi potongan teks biasa dan potongan math.
function pecah(teks) {
  const hasil = []
  const pola = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$]+?)\$/g
  let akhir = 0
  let m

  while ((m = pola.exec(teks)) !== null) {
    if (m.index > akhir) {
      hasil.push({ math: false, isi: teks.slice(akhir, m.index) })
    }
    const isiMath = m[1] ?? m[2] ?? m[3] ?? ''
    hasil.push({ math: true, isi: isiMath, display: m[2] !== undefined })
    akhir = m.index + m[0].length
  }

  if (akhir < teks.length) {
    hasil.push({ math: false, isi: teks.slice(akhir) })
  }
  return hasil
}

export default function Rumus({ teks = '' }) {
  if (typeof teks !== 'string' || teks === '') return null

  const bersih = rapikan(teks)
  const potongan = pecah(bersih)
  if (!potongan.some((p) => p.math)) return <span>{bersih}</span>

  return (
    <span>
      {potongan.map((p, i) => {
        if (!p.math) return <span key={i}>{p.isi}</span>

        let html = null
        try {
          html = katex.renderToString(p.isi, {
            displayMode: p.display,
            throwOnError: false,
            strict: false,
          })
        } catch {
          html = null
        }

        if (html === null) return <code key={i}>{p.isi}</code>

        return (
          <span
            key={i}
            style={p.display ? { display: 'block', margin: '8px 0' } : undefined}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      })}
    </span>
  )
}
