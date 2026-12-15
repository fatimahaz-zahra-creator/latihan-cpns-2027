import katex from 'katex'
import 'katex/dist/katex.min.css'

// Normalisasi: ubah \\( menjadi \( dan \\[ menjadi \[
// supaya data yang salah tulis backslash tetap terbaca.
function normalisasi(teks) {
  return String(teks)
    .replace(/\\\\\(/g, '\\(')
    .replace(/\\\\\)/g, '\\)')
    .replace(/\\\\\[/g, '\\[')
    .replace(/\\\\\]/g, '\\]')
}

// Pecah teks jadi potongan biasa dan potongan rumus.
// Didukung: \( ... \), \[ ... \], $...$, dan $$...$$
function pecah(teksAsli) {
  const teks = normalisasi(teksAsli)
  const bagian = []
  let i = 0
  let teksBiasa = ''

  const buangTeksBiasa = () => {
    if (teksBiasa) {
      bagian.push({ rumus: false, isi: teksBiasa })
      teksBiasa = ''
    }
  }

  while (i < teks.length) {
    let pembuka = null
    let penutup = null
    let blok = false

    if (teks.startsWith('\\[', i)) {
      pembuka = 2
      penutup = '\\]'
      blok = true
    } else if (teks.startsWith('\\(', i)) {
      pembuka = 2
      penutup = '\\)'
      blok = false
    } else if (teks.startsWith('$$', i)) {
      pembuka = 2
      penutup = '$$'
      blok = true
    } else if (teks[i] === '$') {
      pembuka = 1
      penutup = '$'
      blok = false
    }

    if (!pembuka) {
      teksBiasa += teks[i]
      i += 1
      continue
    }

    // Cari penutup yang kurung kurawalnya seimbang,
    // supaya \dfrac{3}{4} tidak terpotong di } pertama.
    let j = i + pembuka
    let dalam = 0
    let ketemu = -1

    while (j < teks.length) {
      const c = teks[j]

      if (c === '\\' && j + 1 < teks.length) {
        j += 2
        continue
      }
      if (c === '{') {
        dalam += 1
      } else if (c === '}') {
        dalam -= 1
      } else if (dalam === 0 && teks.startsWith(penutup, j)) {
        ketemu = j
        break
      }
      j += 1
    }

    if (ketemu === -1) {
      // Tidak ada penutup — biarkan sebagai teks biasa.
      teksBiasa += teks.slice(i)
      break
    }

    buangTeksBiasa()
    bagian.push({ rumus: true, isi: teks.slice(i + pembuka, ketemu), blok })
    i = ketemu + penutup.length
  }

  buangTeksBiasa()
  return bagian
}

export default function Rumus({ teks = '' }) {
  if (!teks) return null

  return (
    <>
      {pecah(teks).map((b, i) => {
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
