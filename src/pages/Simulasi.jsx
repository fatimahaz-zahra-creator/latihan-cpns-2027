import { useEffect, useState } from 'react'
import { tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tambahRiwayatSimulasi } from '../lib/storage.js'

const DURASI = 100 * 60 // 100 menit dalam detik

export default function Simulasi() {
  const [mulai, setMulai] = useState(false)
  const [soal, setSoal] = useState([])
  const [jawaban, setJawaban] = useState({})
  const [sisa, setSisa] = useState(DURASI)
  const [selesai, setSelesai] = useState(null)

  function mulaiSimulasi() {
    const twk = campurSoal(30, 'twk')
    const tiu = campurSoal(35, 'tiu')
    const tkp = campurSoal(45, 'tkp')
    setSoal([...twk, ...tiu, ...tkp])
    setJawaban({})
    setSisa(DURASI)
    setSelesai(null)
    setMulai(true)
  }

  function akhiri(daftar = soal, jwb = jawaban) {
    const benar = daftar.filter((s) => jwb[s.id] === s.jawaban).length
    const salah = daftar.filter(
      (s) => jwb[s.id] !== undefined && jwb[s.id] !== s.jawaban
    )
    salah.forEach((s) => catatSalah(s.id))
    const hasil = {
      jenis: 'simulasi',
      tanggal: tanggalHariIni(),
      benar,
      total: daftar.length,
    }
    tambahRiwayatSimulasi(hasil)
    setSelesai(hasil)
    setMulai(false)
  }

  // Timer: berjalan hanya saat simulasi aktif, berhenti saat selesai.
  useEffect(() => {
    if (!mulai || selesai) return
    const t = setInterval(() => {
      setSisa((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(t)
  }, [mulai, selesai])

  // Waktu habis: akhiri otomatis sekali, pakai jawaban terbaru.
  useEffect(() => {
    if (mulai && sisa === 0 && !selesai) akhiri()
  }, [sisa, mulai, selesai])

  if (selesai) {
    return (
      <div className="kartu">
        <strong>Simulasi selesai</strong>
        <div style={{ marginTop: 8 }}>
          Benar {selesai.benar} dari {selesai.total} soal
        </div>
        <button
          className="opsi"
          style={{ marginTop: 12, textAlign: 'center' }}
          onClick={mulaiSimulasi}
        >
          Ulangi simulasi
        </button>
      </div>
    )
  }

  if (!mulai) {
    return (
      <div className="kartu">
        <strong>Simulasi CAT</strong>
        <p style={{ fontSize: 14, color: '#374151' }}>
          {soal.length || 110} soal · 100 menit · TWK 30, TIU 35, TKP 45. Soal
          diacak setiap sesi.
        </p>
        <button
          className="opsi"
          style={{ textAlign: 'center', background: '#111827', color: '#fff' }}
          onClick={mulaiSimulasi}
        >
          Mulai simulasi
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="kartu" style={{ position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>
            {Object.keys(jawaban).length}/{soal.length} dijawab
          </span>
          <strong>
            {Math.floor(sisa / 60)}:{String(sisa % 60).padStart(2, '0')}
          </strong>
        </div>
      </div>
      {soal.map((s, i) => (
        <div key={s.id} className="kartu">
          <div style={{ fontWeight: 600, marginBottom: 10 }}>
            {i + 1}. {s.soal}
          </div>
          {s.opsi.map((o, idx) => (
            <button
              key={idx}
              className={jawaban[s.id] === idx ? 'opsi benar' : 'opsi'}
              onClick={() => setJawaban((j) => ({ ...j, [s.id]: idx }))}
            >
              {o}
            </button>
          ))}
        </div>
      ))}
      <button
        className="opsi"
        style={{ textAlign: 'center', background: '#111827', color: '#fff' }}
        onClick={() => akhiri()}
      >
        Akhiri simulasi
      </button>
    </div>
  )
}
