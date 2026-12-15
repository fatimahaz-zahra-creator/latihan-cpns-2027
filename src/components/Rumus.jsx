import katex from 'katex'
import 'katex/dist/katex.min.css'

// Pecah teks jadi bagian biasa dan bagian rumus \( ... \) atau \[ ... \]
export default function Rumus({ teks = '' }) {
  const bagian = String(teks).split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g)

  return (
    <span>
      {bagian.map((b, i) => {
        const inline = b.startsWith('\\(') && b.endsWith('\\)')
        const display = b.startsWith('\\[') && b.endsWith('\\]')
        if (!inline && !display) return <span key={i}>{b}</span>
        return (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(b.slice(2, -2), {
                throwOnError: false,
                displayMode: display,
              }),
            }}
          />
        )
      })}
    </span>
  )
}
