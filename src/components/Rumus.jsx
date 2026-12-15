import katex from 'katex'

const POLA_RUMUS = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g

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
  const POLA_RUMUS = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g
  const hasil = []
  let posisi = 0
  let m

  while ((m = POLA_RUMUS.exec(sumber)) !== null) {
    if (m.index > posisi) {
      hasil.push({ jenis: 'teks', isi: sumber.slice(posisi, m.index) })
    }
    if (m[1] !== undefined) hasil.push({ jenis: 'inline', isi: m[1] })
    else if (m[2] !== undefined) hasil.push({ jenis: 'display', isi: m[2] })
    else if (m[3] !== undefined) hasil.push({ jenis: 'inline', isi: m[3] })
    posisi = POLA_RUMUS.lastIndex
  }

  if (posisi < sumber.length) {
    hasil.push({ jenis: 'teks', isi: sumber.slice(posisi) })
  }

  return (
    <>
      {hasil.map((b, i) => {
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
