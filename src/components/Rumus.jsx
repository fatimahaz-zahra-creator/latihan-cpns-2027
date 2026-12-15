import katex from 'katex'
import 'katex/dist/katex.min.css'

// Pecah teks jadi potongan teks biasa dan potongan math.
// Mendukung \( ... \), \[ ... \], dan $...$ sebagai cadangan.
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

  const potongan = pecah(teks)
  if (!potongan.some((p) => p.math)) return <span>{teks}</span>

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
