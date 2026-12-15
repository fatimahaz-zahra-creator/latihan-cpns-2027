import katex from 'katex'
import 'katex/dist/katex.min.css'

// Pecah teks jadi potongan biasa dan potongan rumus.
// Didukung: \( ... \), \[ ... \], $...$, dan $$...$$
function pecah(teks) {
  const pola = /\\\[(.+?)\\\]|\\\((.+?)\\\)|\$\$(.+?)\$\$|\$(.+?)\$/gs
  const bagian = []
  let akhir = 0
  let m
  while ((m = pola.exec(teks)) !== null) {
    if (m.index > akhir) {
      bagian.push({ rumus: false, isi: teks.slice(akhir, m.index) })
    }
    const isi = m[1] ?? m[2] ?? m[3] ?? m[4] ?? ''
    const blok = m[1] !== undefined || m[3] !== undefined
    bagian.push({ rumus: true, isi, blok })
    akhir = pola.lastIndex
  }
  if (akhir < teks.length) {
    bagian.push({ rumus: false, isi: teks.slice(akhir) })
  }
  return bagian
}

export default function Rumus({ teks = '' }) {
  if (!teks) return null

  return (
    <>
      {pecah(String(teks)).map((b, i) => {
        if (!b.rumus) return <span key={i}>{b.isi}</span>
        let html
        try {
          html = katex.renderToString(b.isi, {
            throwOnError: false,
            displayMode: b.blok,
            strict: false,
          })
        } catch {
          return <span key={i}>{b.isi}</span>
        }
        return (
          <span
            key={i}
            style={b.blok ? { display: 'block', margin: '8px 0' } : undefined}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      })}
    </>
  )
}
