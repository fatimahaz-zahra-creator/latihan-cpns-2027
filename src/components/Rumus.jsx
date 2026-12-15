import katex from 'katex'
import { useMemo } from 'react'

export default function Rumus({ tex, blok = false }) {
  const html = useMemo(
    () => katex.renderToString(tex, { throwOnError: false, displayMode: blok }),
    [tex, blok]
  )
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
