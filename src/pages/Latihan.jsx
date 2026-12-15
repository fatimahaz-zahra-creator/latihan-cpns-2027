import { useState } from 'react'
import { SUBTES } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tandaiMuncul } from '../lib/storage.js'

export default function Latihan() {
  const [subtes, setSubtes] = useState('twk')
  const [soal, setSoal] = useState(() => campurSoal(10, 'twk'))
  const [jawaban, setJawaban] = useState({})

  function gantiSubtes(s) {
    setSubtes(s)
    setSoal(campurSoal(10, s))
    setJawaban({})
  }

  function pilih(id, idx, benar) {
    setJawaban((p) => ({ ...p, [id]: idx }))
    if (idx !== benar) catatSalah(id)
    tandaiMuncul([id])
  }

  return (
    <div className="ruang">
      <div className="tab-subtes">
        {SUBTES.map((s) => (
          <button key={s} className={s === subtes ? 'tab aktif' : 'tab'} onClick={() => gantiSubtes(s)}>
            {s.toUpperCase()}
          </button>
        ))}
      </div>

      {soal.map((s, i) => (
        <article key={s.id} className="kartu soal">
          <p className="pertanyaan">{i + 1}. {s.soal}</p>
          <div className="opsi">
            {s.opsi.map((o, idx) => (
              <button
                key={idx}
                className={jawaban[s.id] === idx ? 'opsi-btn dipilih' : 'opsi-btn'}
                onClick={() => pilih(s.id, idx, s.jawaban)}
              >
                {o}
              </button>
            ))}
          </div>
          {jawaban[s.id] !== undefined && (
            <div className={jawaban[s.id] === s.jawaban ? 'pembahasan benar' : 'pembahasan salah'}>
              <strong>{jawaban[s.id] === s.jawaban ? 'Benar' : 'Belum tepat'}</strong>
              <p>{s.pembahasan}</p>
            </div>
          )}
        </article>
      ))}

      <button className="tombol-utama" onClick={() => gantiSubtes(subtes)}>
        Ganti set soal
      </button>
    </div>
  )
}
