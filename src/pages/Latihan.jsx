import { useState } from 'react'
import { SUBTES } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah } from '../lib/storage.js'
import Rumus from '../components/Rumus.jsx'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB' }

export default function Latihan() {
  const [subtes, setSubtes] = useState('twk')
  const [daftar, setDaftar] = useState([])
  const [jawaban, setJawaban] = useState({})

  function mulai() {
    setDaftar(campurSoal(10, subtes))
    setJawaban({})
  }

  function pilih(soal, idx) {
    if (jawaban[soal.id] !== undefined) return
    setJawaban((j) => ({ ...j, [soal.id]: idx }))
    if (idx !== soal.jawaban) catatSalah(soal.id)
  }

  const benar = daftar.filter((s) => jawaban[s.id] === s.jawaban).length

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
        {SUBTES.map((s) => (
          <button key={s} onClick={() => { setSubtes(s); setDaftar([]) }}
            className={s === subtes ? 'opsi benar' : 'opsi'}
            style={{ width: 'auto', padding: '8px 14px', marginBottom: 0 }}>
            {LABEL[s]}
          </button>
        ))}
      </div>

      <button className="opsi" style={{ textAlign: 'center', background: '#111827', color: '#fff' }} onClick={mulai}>
        Mulai 10 soal {LABEL[subtes]}
      </button>

      {daftar.length > 0 && (
        <div style={{ fontSize: 13, color: '#6b7280', margin: '10px 0' }}>
          Benar {benar} dari {Object.keys(jawaban).length} dijawab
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
                <button key={idx} className={kelas} onClick={() => pilih(soal, idx)} disabled={dipilih !== undefined}>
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
