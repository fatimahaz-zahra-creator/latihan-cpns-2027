import { useState } from 'react'
import { SUBTES } from '../lib/generator.js'
import { catatSalah, belumPernahMuncul, tandaiMuncul } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'
import Rumus from '../components/Rumus.jsx'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB' }

export default function Jelajah() {
  const [subtes, setSubtes] = useState('twk')
  const [jumlah, setJumlah] = useState(10)
  const [hanyaBaru, setHanyaBaru] = useState(false)
  const [daftar, setDaftar] = useState([])
  const [jawaban, setJawaban] = useState({})

  function mulai() {
    let pool = bankSoal.filter((s) => s.subtes === subtes)
    if (hanyaBaru) pool = pool.filter((s) => belumPernahMuncul(s.id))
    const acak = [...pool]
    for (let i = acak.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[acak[i], acak[j]] = [acak[j], acak[i]]
    }
    const pilihSoal = acak.slice(0, jumlah)
    tandaiMuncul(pilihSoal.map((s) => s.id))
    setDaftar(pilihSoal)
    setJawaban({})
  }

  function pilih(soal, idx) {
    if (jawaban[soal.id] !== undefined) return
    setJawaban((j) => ({ ...j, [soal.id]: idx }))
    if (idx !== soal.jawaban) catatSalah(soal.id)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
        {SUBTES.map((s) => (
          <button
            key={s}
            onClick={() => { setSubtes(s); setDaftar([]); setJawaban({}) }}
            className={s === subtes ? 'opsi benar' : 'opsi'}
            style={{ width: 'auto', padding: '8px 14px', marginBottom: 0, flexShrink: 0 }}
          >
            {LABEL[s]}
          </button>
        ))}
      </div>

      <div className="kartu">
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          {[10, 25, 50].map((n) => (
            <button
              key={n}
              onClick={() => setJumlah(n)}
              className={n === jumlah ? 'opsi benar' : 'opsi'}
              style={{ width: 'auto', padding: '6px 12px', marginBottom: 0 }}
            >
              {n} soal
            </button>
          ))}
        </div>
        <label style={{ fontSize: 14 }}>
          <input
            type="checkbox"
            checked={hanyaBaru}
            onChange={(e) => setHanyaBaru(e.target.checked)}
          />
          {' '}Hanya soal yang belum pernah muncul
        </label>
        <button
          className="opsi"
          style={{ marginTop: 10, textAlign: 'center', background: '#111827', color: '#fff' }}
          onClick={mulai}
        >
          Tampilkan
        </button>
      </div>

      {daftar.length === 0 && (
        <div className="kartu" style={{ fontSize: 14, color: '#6b7280' }}>
          {hanyaBaru
            ? 'Semua soal subtes ini sudah pernah muncul. Matikan filter untuk mengulang.'
            : 'Pilih subtes dan jumlah soal, lalu tekan Tampilkan.'}
        </div>
      )}

      {daftar.map((soal, i) => {
        const dipilih = jawaban[soal.id]
        return (
          <div key={soal.id} className="kartu">
            <div style={{ fontWeight: 600, marginBottom: 10 }}>
              {i + 1}. <Rumus teks={soal.soal} />
            </div>
            {soal.opsi.map((o, idx) => {
              let kelas = 'opsi'
              if (dipilih !== undefined) {
                if (idx === soal.jawaban) kelas += ' benar'
                else if (idx === dipilih) kelas += ' salah'
              }
              return (
                <button
                  key={idx}
                  className={kelas}
                  onClick={() => pilih(soal, idx)}
                  disabled={dipilih !== undefined}
                >
                  <Rumus teks={o} />
                </button>
              )
            })}
            {dipilih !== undefined && (
              <div style={{ fontSize: 13, color: '#374151', marginTop: 8 }}>
                <Rumus teks={soal.pembahasan} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
