// Renderer rumus ringan tanpa dependensi eksternal.
// Mendukung: \( ... \) inline, \[ ... \] display, $...$ inline,
// \dfrac/\frac/\tfrac, \sqrt, pangkat, indeks, \times \div \pm, \leq \geq \neq,
// \Rightarrow \lnot \ldots \%, \text/\mathrm/\operatorname, dan **tebal**.

const PECAH = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$/g

function pecah(sumber) {
  const hasil = []
  let posisi = 0
  let m
  PECAH.lastIndex = 0
  while ((m = PECAH.exec(sumber)) !== null) {
    if (m.index > posisi) hasil.push({ jenis: 'teks', isi: sumber.slice(posisi, m.index) })
    if (m[1] !== undefined) hasil.push({ jenis: 'inline', isi: m[1] })
    else if (m[2] !== undefined) hasil.push({ jenis: 'display', isi: m[2] })
    else if (m[3] !== undefined) hasil.push({ jenis: 'inline', isi: m[3] })
    posisi = PECAH.lastIndex
  }
  if (posisi < sumber.length) hasil.push({ jenis: 'teks', isi: sumber.slice(posisi) })
  return hasil
}

const SIMBOL = {
  '\\times': '×',
  '\\div': '÷',
  '\\pm': '±',
  '\\leq': '≤',
  '\\le': '≤',
  '\\geq': '≥',
  '\\ge': '≥',
  '\\neq': '≠',
  '\\ne': '≠',
  '\\approx': '≈',
  '\\Rightarrow': '⇒',
  '\\rightarrow': '→',
  '\\to': '→',
  '\\lnot': '¬',
  '\\neg': '¬',
  '\\land': '∧',
  '\\lor': '∨',
  '\\ldots': '…',
  '\\dots': '…',
  '\\cdot': '·',
  '\\%': '%',
  '\\{': '{',
  '\\}': '}',
  '\\,': ' ',
  '\\;': ' ',
  '\\ ': ' ',
}

// Perintah yang isinya cuma teks biasa: \text{...}, \mathrm{...}, \operatorname{...}
const TEKS_PERINTAH = /^\\(?:text|mathrm|operatorname|mathbf|textbf)\b/

// Pecah isi rumus jadi token: {t:'teks'|'frac'|'sqrt'|'sup'|'sub', ...}
function token(isi) {
  const out = []
  let i = 0
  let buf = ''

  const flush = () => {
    if (buf) { out.push({ t: 'teks', v: buf }); buf = '' }
  }

  // Ambil satu grup { ... } mulai dari posisi i (i menunjuk ke '{')
  const ambilGrup = () => {
    if (isi[i] !== '{') {
      const c = isi[i] || ''
      i += 1
      return c
    }
    let depth = 0
    const mulai = i + 1
    for (; i < isi.length; i += 1) {
      if (isi[i] === '{') depth += 1
      else if (isi[i] === '}') {
        depth -= 1
        if (depth === 0) { i += 1; return isi.slice(mulai, i - 1) }
      }
    }
    return isi.slice(mulai)
  }

  while (i < isi.length) {
    const sisa = isi.slice(i)

    // \frac{a}{b}, \dfrac{a}{b}, \tfrac{a}{b}
    const mFrac = sisa.match(/^\\[dt]?frac\b/)
    if (mFrac) {
      flush()
      i += mFrac[0].length
      while (isi[i] === ' ') i += 1
      const atas = ambilGrup()
      while (isi[i] === ' ') i += 1
      const bawah = ambilGrup()
      out.push({ t: 'frac', atas, bawah })
      continue
    }

    // \sqrt{...}
    if (sisa.startsWith('\\sqrt')) {
      flush()
      i += 5
      while (isi[i] === ' ') i += 1
      const dalam = ambilGrup()
      out.push({ t: 'sqrt', v: dalam })
      continue
    }

    // \text{...} / \mathrm{...} / \operatorname{...} -> teks biasa
    const mTeks = sisa.match(TEKS_PERINTAH)
    if (mTeks) {
      i += mTeks[0].length
      while (isi[i] === ' ') i += 1
      buf += ambilGrup()
      continue
    }

    // ^ dan _
    if (isi[i] === '^' || isi[i] === '_') {
      flush()
      const jenis = isi[i] === '^' ? 'sup' : 'sub'
      i += 1
      while (isi[i] === ' ') i += 1
      const v = ambilGrup()
      out.push({ t: jenis, v })
      continue
    }

    // Simbol perintah
    if (isi[i] === '\\') {
      const mSim = sisa.match(/^\\[a-zA-Z]+/)
      if (mSim) {
        const kunci = mSim[0]
        buf += SIMBOL[kunci] !== undefined ? SIMBOL[kunci] : kunci.slice(1)
        i += kunci.length
        continue
      }
      // escape satu karakter, mis. \{ \%
      const kunci2 = sisa.slice(0, 2)
      if (SIMBOL[kunci2] !== undefined) {
        buf += SIMBOL[kunci2]
        i += 2
        continue
      }
      i += 1
      continue
    }

    buf += isi[i]
    i += 1
  }
  flush()
  return out
}

function Isi({ isi }) {
  const bagian = token(isi)
  return (
    <>
      {bagian.map((b, i) => {
        if (b.t === 'teks') return <span key={i}>{b.v}</span>
        if (b.t === 'sup') return <sup key={i}><Isi isi={b.v} /></sup>
        if (b.t === 'sub') return <sub key={i}><Isi isi={b.v} /></sub>
        if (b.t === 'sqrt') {
          return (
            <span key={i} style={{ whiteSpace: 'nowrap' }}>
              √<span style={{ borderTop: '1px solid currentColor', padding: '0 2px' }}>
                <Isi isi={b.v} />
              </span>
            </span>
          )
        }
        return (
          <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', verticalAlign: 'middle', textAlign: 'center', margin: '0 2px' }}>
            <span style={{ borderBottom: '1px solid currentColor', padding: '0 3px', lineHeight: 1.2 }}>
              <Isi isi={b.atas} />
            </span>
            <span style={{ padding: '0 3px', lineHeight: 1.2 }}>
              <Isi isi={b.bawah} />
            </span>
          </span>
        )
      })}
    </>
  )
}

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
        if (b.jenis === 'display') {
          return (
            <div key={i} style={{ display: 'block', textAlign: 'center', margin: '8px 0' }}>
              <Isi isi={b.isi} />
            </div>
          )
        }
        return (
          <span key={i} style={{ whiteSpace: 'nowrap' }}>
            <Isi isi={b.isi} />
          </span>
        )
      })}
    </>
  )
}
