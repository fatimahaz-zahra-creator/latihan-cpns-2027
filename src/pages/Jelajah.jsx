import { useMemo, useState } from 'react'
import { SUBTES, tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, belumPernahMuncul, tandaiMuncul } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'

export default function Jelajah() {
  const [jumlah, setJumlah] = useState(10)
  const [hanyaBaru, setHanyaBaru] = useState(false)
  const [subtes, setSubtes] = useState(null)
  const [set, setSet] = useState([])
  const [jawaban, setJawaban] = useState({})

  function mulai() {
    let kandidat = bankSoal
    if (subtes) kandidat = kandidat.filter((s) => s.subtes === subtes)
    if (hanyaBaru) kandidat = kandidat.filter((s) => belumPernahMuncul(s.id))
    if (kandidat.length === 0) {
      setSet([])
      return
    }
    const dipilih = campurSoal(jumlah, null).filter((s) => kandidat.some((k) => k.id === s.id))
    setSet(dipilih.slice(0, jumlah))
    setJawaban({})
    tandaiMuncul(dipilih.map((s) => s.id))
  }

  function pilih(id, idx, benar) {
    setJawaban((p) => ({ ...p, [id]: idx }))
    if (idx !== benar) catatSalah(id)
  }

  return (
    <div className="ruang">
      <section className="kartu">
        <strong>Jelajah soal</strong>
        <div className="tab-subtes">
          <button className={!subtes ? 'tab aktif' : 'tab'} onClick={() => setSubtes(null)}>Semua</button>
          {SUBTES.map((s) => (
            <button key={s} className={s === subtes ? 'tab aktif' : 'tab'} onClick={() => setSubtes(s)}>
              {s.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="baris-antara">
          {[10, 25, 50].map((n) => (
            <button key={n} className={jumlah === n ? 'pil aktif' : 'pil'} onClick={() => setJumlah(n)}>
              {n} soal
            </button>
          ))}
        </div>
        <label className="baris-cek">
          <input type="checkbox" checked={hanyaBaru} onChange={(e) => setHanyaBaru(e.target.checked)} />
          Hanya yang belum pernah muncul
        </label>
        <button className="tombol-utama" onClick={mulai}>Mulai jelajah</button>
      </section>

      {set.length === 0 && <p className="kosong">Belum ada soal yang dipilih.</p>}

      {set.map((s, i) => (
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
    </div>
  )
}
