import { useEffect, useRef, useState } from 'react'
import { tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tambahRiwayatSimulasi } from '../lib/storage.js'
import Rumus from '../components/Rumus.jsx'

const DURASI = 100 * 60 // 100 menit dalam detik
const JUMLAH = { twk: 30, tiu: 35, tkp: 45 }

export default function Simulasi() {
  const [mulai, setMulai] = useState(false)
  const [soal, setSoal] = useState([])
  const [jawaban, setJawaban] = useState({})
  const [sisa, setSisa] = useState(DURASI)
  const [selesai, setSelesai] = useState(null)
  const batasWaktu = useRef(0)
  const sudahAkhir = useRef(false)

  function mulaiSimulasi() {
    const twk = campurSoal(JUMLAH.twk, 'twk')
    const tiu = campurSoal(JUMLAH.tiu, 'tiu')
    const tkp = campurSoal(JUMLAH.tkp, 'tkp')
    if (twk.length < JUMLAH.twk || tiu.length < JUMLAH.tiu || tkp.length < JUMLAH.tkp) {
      alert('Bank soal belum cukup untuk memulai simulasi 110 soal.')
      return
    }
    setSoal([...twk, ...tiu, ...tkp])
    setJawaban({})
    setSisa(DURASI)
    setSelesai(null)
    batasWaktu.current = Date.now() + DURASI * 1000
    sudahAkhir.current = false
    setMulai(true)
  }

  function akhiri(daftar = soal, jwb = jawaban) {
    if (sudahAkhir.current) return
    sudahAkhir.current = true

    const benar = daftar.filter((s) => jwb[s.id] === s.jawaban).length
    daftar
      .filter((s) => jwb[s.id] !== undefined && jwb[s.id] !== s.jawaban)
      .forEach((s) => catatSalah(s.id))

    // Skor per subtes (benar x 5)
    const perSubtes = {}
    for (const sub of Object.keys(JUMLAH)) {
      const benarSub = daftar.filter(
        (s) => s.subtes === sub && jwb[s.id] === s.jawaban
      ).length
      perSubtes[sub] = benarSub * 5
    }

    const hasil = {
      jenis: 'simulasi',
      tanggal: tanggalHariIni(),
      benar,
      total: daftar.length,
      perSubtes,
    }
    tambahRiwayatSimulasi(hasil)
    setSelesai(hasil)
    setMulai(false)
  }

  // Timer berbasis jam dinding: tetap akurat walau tab di-background.
  useEffect(() => {
    if (!mulai || selesai) return
    const t = setInterval(() => {
      setSisa(Math.max(0, Math.round((batasWaktu.current - Date.now()) / 1000)))
    }, 500)
    return () => clearInterval(t)
  }, [mulai, selesai])

  // Waktu habis: akhiri sekali saja.
  useEffect(() => {
    if (mulai && sisa === 0 && !selesai) {
      akhiri(soal, jawaban)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sisa, mulai, selesai])


  if (selesai) {
    const p = selesai.perSubtes || {}
    return (
      <div className="kartu">
        <strong>Simulasi selesai</strong>
        <div style={{ marginTop: 8 }}>
          Benar {selesai.benar} dari {selesai.total} soal · skor {selesai.benar * 5}
        </div>
        <div style={{ fontSize: 13, color: '#374151', marginTop: 8, lineHeight: 1.7 }}>
          TWK {p.twk ?? 0}/150 · TIU {p.tiu ?? 0}/175 · TKP {p.tkp ?? 0}/225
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
          110 soal · 100 menit · TWK 30, TIU 35, TKP 45. Soal diacak setiap sesi.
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

  const menit = Math.floor(sisa / 60)
  const detik = String(sisa % 60).padStart(2, '0')

  return (
    <div>
      <div className="kartu" style={{ position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>
            {Object.keys(jawaban).length}/{soal.length} dijawab
          </span>
          <strong style={{ color: sisa < 300 ? '#b91c1c' : undefined }}>
            {menit}:{detik}
          </strong>
        </div>
      </div>

      {soal.map((s, i) => (
        <div key={s.id} className="kartu">
          <div style={{ fontWeight: 600, marginBottom: 10 }}>
            {i + 1}. <Rumus teks={s.soal} />
          </div>
          {s.opsi.map((o, idx) => (
            <button
              key={idx}
              className={jawaban[s.id] === idx ? 'opsi benar' : 'opsi'}
              onClick={() => setJawaban((j) => ({ ...j, [s.id]: idx }))}
            >
              <Rumus teks={o} />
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
