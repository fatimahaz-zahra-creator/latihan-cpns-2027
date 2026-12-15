import { useEffect, useMemo, useState } from 'react'
import { SUBTES, soalHarian } from '../lib/generator.js'
import { tanggalHariIni } from '../lib/seed.js'
import {
  muatStreak, simpanStreak, stateAwal, centang, ringkasan,
  bisaFreeze, pakaiFreeze, hariLengkap,
} from '../lib/streak.js'
import { catatSalah } from '../lib/storage.js'
import { programKebugaran } from '../data/kebugaran.js'
import Rumus from '../components/Rumus.jsx'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB' }

export default function HariIni() {
  const hariIni = tanggalHariIni()
  const [streak, setStreak] = useState(() => muatStreak() || stateAwal(hariIni))
  const [aktif, setAktif] = useState('twk')
  const [jawaban, setJawaban] = useState({})
  const [pesan, setPesan] = useState(null)

  const daftar = useMemo(() => soalHarian(hariIni, 15, aktif), [aktif, hariIni])

  useEffect(() => { simpanStreak(streak) }, [streak])

  function pilihJawaban(soal, idx) {
    if (jawaban[soal.id] !== undefined) return
    const benar = idx === soal.jawaban
    setJawaban((j) => ({ ...j, [soal.id]: idx }))
    if (!benar) catatSalah(soal.id)
    setStreak((s) => centang(s, hariIni, aktif))
  }

  function selesaikanSubtes() {
    setStreak((s) => hariLengkap(s, hariIni))
    setPesan(`Subtes ${LABEL[aktif]} selesai. Lanjut ke subtes lain?`)
  }

  function gunakanFreeze() {
    if (!bisaFreeze(streak)) return
    setStreak((s) => pakaiFreeze(s, hariIni))
  }

  const r = ringkasan(streak)

  return (
    <div>
      <div className="kartu">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 13, color: '#6b7280' }}>Streak saat ini</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{r.sekarang} hari</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, color: '#6b7280' }}>Terpanjang</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{r.terpanjang} hari</div>
          </div>
        </div>

        <div className="grid-subtes" style={{ marginTop: 12 }}>
          {SUBTES.map((s) => (
            <div key={s} className="kartu" style={{ margin: 0, textAlign: 'center', padding: 10 }}>
              <div style={{ fontWeight: 600 }}>{LABEL[s]}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>
                {r.subtesHariIni.includes(s) ? 'selesai' : 'belum'}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 12, fontSize: 14 }}>
          <label>
            <input type="checkbox" checked={r.tantanganSelesai} readOnly /> Tantangan kebugaran selesai
          </label>
          <span style={{ float: 'right', color: '#6b7280' }}>
            {r.subtesHariIni.length}/{SUBTES.length} subtes
          </span>
        </div>

        {r.faseBebas && (
          <div style={{ marginTop: 10, padding: 10, background: '#eff6ff', borderRadius: 8, fontSize: 13 }}>
            Minggu {r.minggu} masih fase bebas — streak tidak akan putus.
          </div>
        )}

        <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>
          Freeze minggu ini: {r.freezeTersisa} tersisa
          {r.freezeTersisa > 0 && (
            <button onClick={gunakanFreeze} style={{ marginLeft: 8, fontSize: 12 }}>
              Pakai freeze
            </button>
          )}
        </div>
      </div>

      <div className="kartu">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong>Kebugaran · Minggu {r.minggu}</strong>
          <span style={{ fontSize: 12, background: '#f3f4f6', padding: '2px 8px', borderRadius: 999 }}>
            {r.faseBebas ? 'fase bebas' : 'wajib'}
          </span>
        </div>
        <div style={{ fontSize: 13, color: '#6b7280', marginTop: 6 }}>
          {programKebugaran[r.minggu - 1]?.fokus}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
        {SUBTES.map((s) => (
          <button
            key={s}
            onClick={() => { setAktif(s); setJawaban({}); setPesan(null) }}
            className={s === aktif ? 'opsi benar' : 'opsi'}
            style={{ width: 'auto', padding: '8px 14px', marginBottom: 0, flexShrink: 0 }}
          >
            {LABEL[s]}
          </button>
        ))}
      </div>

      {daftar.length === 0 && (
        <div className="kartu" style={{ fontSize: 14, color: '#6b7280' }}>
          Belum ada soal untuk subtes ini.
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
                  onClick={() => pilihJawaban(soal, idx)}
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

      <button
        className="opsi"
        style={{ textAlign: 'center', background: '#111827', color: '#fff' }}
        onClick={selesaikanSubtes}
      >
        Selesaikan subtes {LABEL[aktif]}
      </button>
      {pesan && <div style={{ fontSize: 13, color: '#16a34a', marginTop: 8 }}>{pesan}</div>}
    </div>
  )
}
