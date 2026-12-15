import { useState } from 'react'
import HariIni from './pages/HariIni.jsx'
import Latihan from './pages/Latihan.jsx'
import Simulasi from './pages/Simulasi.jsx'
import Jelajah from './pages/Jelajah.jsx'
import Progres from './pages/Progres.jsx'

const HALAMAN = [
  { key: 'hariini', label: 'Hari Ini', komponen: HariIni, icon: '📅' },
  { key: 'latihan', label: 'Latihan', komponen: Latihan, icon: '✍️' },
  { key: 'simulasi', label: 'Simulasi', komponen: Simulasi, icon: '⏱️' },
  { key: 'jelajah', label: 'Jelajah', komponen: Jelajah, icon: '🔍' },
  { key: 'progres', label: 'Progres', komponen: Progres, icon: '📊' },
]

export default function App() {
  const [aktif, setAktif] = useState('hariini')
  const Halaman = HALAMAN.find((h) => h.key === aktif).komponen

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 12 }}>
      <main><Halaman /></main>
      <nav className="nav-bawah">
        {HALAMAN.map((h) => (
          <a key={h.key} href="#" className={h.key === aktif ? 'aktif' : ''}
            onClick={(e) => { e.preventDefault(); setAktif(h.key) }}>
            {h.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
