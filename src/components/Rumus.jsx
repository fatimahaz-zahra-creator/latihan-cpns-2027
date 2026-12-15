import katex from 'katex'
import 'katex/dist/katex.min.css'

// Pecah teks menjadi potongan teks biasa dan potongan math.
// Mendukung \( ... \) dan \[ ... \] serta $...$ sebagai cadangan.
function pecah(teks) {
  const hasil = []
  const pola = /\\\((.+?)\\\)|\\\[(.+?)\\\]|\$([^$]+?)\$/gs
  let akhir = 0
  let m

  while ((m = pola.exec(teks)) !== null) {
    if (m.index > akhir) {
      hasil.push({ math: false, isi: teks.slice(akhir, m.index) })
    }
    const isiMath = m[1] ?? m[2] ?? m[3] ?? ''
    const display = m[2] !== undefined
    hasil.push({ math: true, isi: isiMath, display })
    akhir = m.index + m[0].length
  }

  if (akhir < teks.length) {
    hasil.push({ math: false, isi: teks.slice(akhir) })
  }
  return hasil
}

function renderMath(isi, display) {
  try {
    return katex.renderToString(isi, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    })
  } catch {
    return null
  }
}

export default function Rumus({ teks = '' }) {
  if (typeof teks !== 'string' || teks === '') return null

  const potongan = pecah(teks)

  // Tidak ada math sama sekali: tampilkan apa adanya, tanpa KaTeX.
  if (!potongan.some((p) => p.math)) {
    return <span>{teks}</span>
  }

  return (
    <span>
      {potongan.map((p, i) => {
        if (!p.math) return <span key={i}>{p.isi}</span>

        const html = renderMath(p.isi, p.display)
        if (html === null) {
          // KaTeX gagal: tampilkan rumus aslinya, jangan sampai hilang.
          return <code key={i}>{p.isi}</code>
        }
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
