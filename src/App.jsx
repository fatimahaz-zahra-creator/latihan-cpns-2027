import { useEffect, useState } from 'react'

const TABS = [
  { id: 'hariini', label: 'Hari Ini', icon: '📅' },
  { id: 'latihan', label: 'Latihan', icon: '✍️' },
  { id: 'simulasi', label: 'Simulasi', icon: '⏱️' },
  { id: 'jelajah', label: 'Jelajah', icon: '🔍' },
  { id: 'progres', label: 'Progres', icon: '📊' },
]

function bacaTabAwal() {
  try {
    const hash = window.location.hash.replace('#', '')
    return TABS.some((t) => t.id === hash) ? hash : 'hariini'
  } catch {
    return 'hariini'
  }
}

export default function App() {
  const [tab, setTab] = useState(bacaTabAwal)

  useEffect(() => {
    function onHash() {
      const hash = window.location.hash.replace('#', '')
      if (TABS.some((t) => t.id === hash)) setTab(hash)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function pilihTab(id) {
    setTab(id)
    if (window.location.hash !== `#${id}`) {
      window.location.hash = id
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">Latihan CPNS 2027</h1>
          <p className="app-subtitle">Statistisi Ahli Pertama · BPS</p>
        </div>
        <span className="pill">SKD + SKB</span>
      </header>

      <main className="app-main">
        <section className="card">
          <h2 className="card-title">Selamat datang</h2>
          <p className="card-sub">
            Aplikasi sedang disiapkan. Halaman akan muncul di sini.
          </p>
          <p className="small muted">
            Tab aktif: <strong>{tab}</strong>
          </p>
        </section>
      </main>

      <nav className="tabbar" aria-label="Navigasi utama">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="tab"
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => pilihTab(t.id)}
          >
            <span className="tab-icon" aria-hidden="true">
              {t.icon}
            </span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
