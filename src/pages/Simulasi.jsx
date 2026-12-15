import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tambahRiwayatSimulasi } from '../lib/storage.js'
import Rumus from '../components/Rumus.jsx'

const DURASI = 100 * 60 // 100 menit dalam detik
const JUMLAH = { twk: 30, tiu: 35, tkp: 45 }
const MAKS = { twk: 150, tiu: 175, tkp: 225 }

export default function Simulasi() {
  const [mulai, setMulai] = useState(false)
  const [soal, setSoal] = useState([])
  const [jawaban, setJawaban] = useState({})
  const [sisa, setSisa] = useState(DURASI)
  const [selesai, setSelesai] = useState(null)
  const [lihatPembahasan, setLihatPembahasan] = useState(false)

  const batasWaktu = useRef(0)
  const sudahAkhir = useRef(false)
  // Simpan salinan terbaru supaya timer tidak memakai state basi.
  const soalRef = useRef([])
  const jawabanRef = useRef({})

  useEffect(() => {
    soalRef.current = soal
  }, [soal])

  useEffect(() => {
    jawabanRef.current = jawaban
  }, [jawaban])

  const mulaiSimulasi = useCallback(() => {
    const twk = campurSoal(JUMLAH.twk, 'twk')
    const tiu = campurSoal(JUMLAH.tiu, 'tiu')
    const tkp = campurSoal(JUMLAH.tkp, 'tkp')

    if (twk.length < JUMLAH.twk || tiu.length < JUMLAH.tiu || tkp.length < JUMLAH.tkp) {
      alert(
        `Bank soal belum cukup: TWK ${twk.length}/30, TIU ${tiu.length}/35, TKP ${tkp.length}/45.`
      )
      return
    }

    const daftar = [...twk, ...tiu, ...tkp]
    setSoal(daftar)
    soalRef.current = daftar
    setJawaban({})
    jawabanRef.current = {}
    setSisa(DURASI)
    setSelesai(null)
    setLihatPembahasan(false)
    batasWaktu.current = Date.now() + DURASI * 1000
    sudahAkhir.current = false
    setMulai(true)
  }, [])

  const akhiri = useCallback((daftar, jwb) => {
    if (sudahAkhir.current) return
    sudahAkhir.current = true

    const benar = daftar.filter((s) => jwb[s.id] === s.jawaban).length

    daftar
      .filter((s) => jwb[s.id] !== undefined && jwb[s.id] !== s.jawaban)
      .forEach((s) => catatSalah(s.id))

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
      dijawab: Object.keys(jwb).length,
      skor: benar * 5,
      perSubtes,
      soal: daftar,
      jawaban: { ...jwb },
    }

    tambahRiwayatSimulasi(hasil)
    setSelesai(hasil)
    setMulai(false)
  }, [])

  // Timer berbasis jam dinding: tetap akurat walau tab di-background.
  useEffect(() => {
    if (!mulai || selesai) return
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((batasWaktu.current - Date.now()) / 1000))
      setSisa(s)
      if (s === 0) {
        clearInterval(t)
        akhiri(soalRef.current, jawabanRef.current)
      }
    }, 500)
    return () => clearInterval(t)
  }, [mulai, selesai, akhiri])

  const salah = useMemo(() => {
    if (!selesai) return []
    return selesai.soal.filter((s) => selesai.jawaban[s.id] !== s.jawaban)
  }, [selesai])

  if (selesai) {
    const p = selesai.perSubtes || {}
    const totalMaks = MAKS.twk + MAKS.tiu + MAKS.tkp
    const totalSkor = (p.twk || 0) + (p.tiu || 0) + (p.tkp || 0)

    return (
      <div>
        <div className="kartu">
          <strong>Simulasi selesai</strong>
          <div style={{ marginTop: 8 }}>
            Benar {selesai.benar} dari {selesai.total} soal · dijawab {selesai.dijawab} · skor{' '}
            {totalSkor}/{totalMaks}
          </div>
          <div style={{ fontSize: 13, color: '#374151', marginTop: 8, lineHeight: 1.7 }}>
            TWK {p.twk ?? 0}/150 · TIU {p.tiu ?? 0}/175 · TKP {p.tkp ?? 0}/225
          </div>
          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 6 }}>
            Ambang jalur umum: TWK 65 · TIU 80 · TKP 166 · total 311
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button
              className="opsi"
              style={{ flex: 1, textAlign: 'center', background: '#111827', color: '#fff' }}
              onClick={mulaiSimulasi}
            >
              Ulangi simulasi
            </button>
            {salah.length > 0 && (
              <button
                className="opsi"
                style={{ flex: 1, textAlign: 'center' }}
                onClick={() => setLihatPembahasan((v) => !v)}
              >
                {lihatPembahasan ? 'Sembunyikan' : `Pembahasan (${salah.length})`}
              </button>
            )}
          </div>
        </div>

        {lihatPembahasan &&
          salah.map((s, i) => (
            <div key={s.id} className="kartu">
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                {i + 1}. <Rumus teks={s.soal} />
              </div>
              <div style={{ fontSize: 13, color: '#b91c1c', marginBottom: 4 }}>
                Jawabanmu:{' '}
                {selesai.jawaban[s.id] === undefined ? (
                  <em>kosong</em>
                ) : (
                  <Rumus teks={s.opsi[selesai.jawaban[s.id]]} />
                )}
              </div>
              <div style={{ fontSize: 13, color: '#15803d', marginBottom: 8 }}>
                Jawaban benar: <Rumus teks={s.opsi[s.jawaban]} />
              </div>
              <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.7 }}>
                <Rumus teks={s.pembahasan} />
              </div>
            </div>
          ))}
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
  const dijawab = Object.keys(jawaban).length

  return (
    <div>
      <div className="kartu" style={{ position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13 }}>
            {dijawab}/{soal.length} dijawab
          </span>
          <strong style={{ color: sisa < 300 ? '#b91c1c' : undefined }}>
            {menit}:{detik}
          </strong>
        </div>
        <div
          style={{
            height: 4,
            background: '#e5e7eb',
            borderRadius: 2,
            marginTop: 8,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(dijawab / soal.length) * 100}%`,
              background: '#111827',
              transition: 'width .2s',
            }}
          />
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
        onClick={() => akhiri(soal, jawaban)}
      >
        Akhiri simulasi
      </button>
    </div>
  )
}
