import { useEffect, useState } from 'react'
import { tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tambahRiwayatSimulasi } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'

const DURASI = 100 * 60 // detik

export default function Simulasi() {
  const [mulai, setMulai] = useState(false)
  const [sisa, setSisa] = useState(DURASI)
  const [soal, setSoal] = useState([])
  const [jawaban, setJawaban] = useState({})
  const [selesai, setSelesai] = useState(false)

  useEffect(() => {
    if (!mulai || selesai) return
    const t = setInterval(() => setSisa((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [mulai, selesai])

  useEffect(() => {
    if (mulai && sisa === 0 && !selesai) akhiri()
  }, [sisa])

  function mulaiSimulasi() {
    const komposisi = { twk: 30, tiu: 35, tkp: 45 }
    const daftar = Object.entries(komposisi).flatMap(([subtes, n]) =>
      campurSoal(n, subtes).map((s) => ({ ...s, subtes }))
    )
    setSoal(daftar)
    setJawaban({})
    setSisa(DURASI)
    setMulai(true)
    setSelesai(false)
  }

  function akhiri() {
    let benar = 0
    const perSubtes = { twk: 0, tiu: 0, tkp: 0 }
    soal.forEach((s) => {
      if (jawaban[s.id] === s.jawaban) {
        benar += 1
        perSubtes[s.subtes] += 1
      } else if (jawaban[s.id] !== undefined) {
        catatSalah(s.id)
      }
    })
    tambahRiwayatSimulasi({ tanggal: tanggalHariIni(), benar, total: soal.length, perSubtes })
    setSelesai(true)
  }

  const menit = String(Math.floor(sisa / 60)).padStart(2, '0')
  const detik = String(sisa % 60).padStart(2, '0')

  if (!mulai) {
    return (
      <div className="ruang">
        <section className="kartu">
          <strong>Simulasi CAT</strong>
          <p>110 soal · 100 menit · TWK 30, TIU 35, TKP 45.</p>
          <button className="tombol-utama" onClick={mulaiSimulasi}>Mulai simulasi</button>
        </section>
      </div>
    )
  }

  if (selesai) {
    const benar = soal.filter((s) => jawaban[s.id] === s.jawaban).length
    return (
      <div className="ruang">
        <section className="kartu">
          <strong>Simulasi selesai</strong>
          <p>Benar {benar} dari {soal.length} soal.</p>
          <button className="tombol-utama" onClick={() => setMulai(false)}>Kembali</button>
        </section>
      </div>
    )
  }

  return (
    <div className="ruang">
      <div className="baris-antara kartu">
        <strong>Sisa waktu</strong>
        <strong className="angka-besar">{menit}:{detik}</strong>
      </div>

      {soal.map((s, i) => (
        <article key={s.id} className="kartu soal">
          <p className="pertanyaan">{i + 1}. {s.soal}</p>
          <div className="opsi">
            {s.opsi.map((o, idx) => (
              <button
                key={idx}
                className={jawaban[s.id] === idx ? 'opsi-btn dipilih' : 'opsi-btn'}
                onClick={() => setJawaban((p) => ({ ...p, [s.id]: idx }))}
              >
                {o}
              </button>
            ))}
          </div>
        </article>
      ))}

      <button className="tombol-utama" onClick={akhiri}>Akhiri simulasi</button>
    </div>
  )
}
