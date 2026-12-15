import katex from 'katex'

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

// Pecah teks jadi potongan: rumus inline, rumus display, atau teks biasa.
function pecah(sumber) {
  const POLA = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g
  const hasil = []
  let posisi = 0
  let m
  while ((m = POLA.exec(sumber)) !== null) {
    if (m.index > posisi) {
      hasil.push({ jenis: 'teks', isi: sumber.slice(posisi, m.index) })
    }
    if (m[1] !== undefined) hasil.push({ jenis: 'inline', isi: m[1] })
    else if (m[2] !== undefined) hasil.push({ jenis: 'display', isi: m[2] })
    else if (m[3] !== undefined) hasil.push({ jenis: 'inline', isi: m[3] })
    posisi = POLA.lastIndex
  }
  if (posisi < sumber.length) {
    hasil.push({ jenis: 'teks', isi: sumber.slice(posisi) })
  }
  return hasil
}

// Teks biasa -> span, dengan **tebal** jadi <strong>.
function Teks({ isi }) {
  const bagian = isi.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {bagian.map((b, i) =>
        b.startsWith('**') && b.endsWith('**') && b.length > 4 ? (
          <strong key={i}>{b.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{b}</span>
        )
      )}
    </>
  )
}

export default function Rumus({ teks }) {
  if (teks === null || teks === undefined) return null
  const sumber = String(teks)
  const hasil = pecah(sumber)

  return (
    <>
      {hasil.map((b, i) => {
        if (b.jenis === 'teks') return <Teks key={i} isi={b.isi} />

        const html = render(b.isi, b.jenis === 'display')
        if (html === null) return <Teks key={i} isi={b.isi} />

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
