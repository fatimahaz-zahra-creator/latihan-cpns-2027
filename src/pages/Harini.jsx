import { useMemo, useState, useEffect } from 'react'
import { SUBTES, setSoalHarian, tanggalHariIni, benihHarian } from '../lib/seed.js'
import { muatStreak, simpanStreak, stateAwal, centang, bisaFreeze, pakaiFreeze } from '../lib/streak.js'
import { catatSalah, muatJelajah, tandaiMuncul } from '../lib/storage.js'
import { programKebugaran } from '../data/kebugaran.js'
import { BANK as bankSoal } from '../data/index.js'
import { soalHarian } from '../lib/generator.js'

const LABEL = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

export default function Harini() {
  const hariIni = tanggalHariIni()
  const [streak, setStreak] = useState(() => muatStreak() || stateAwal(hariIni))
  const [aktif, setAktif] = useState('twk')
  const [jawaban, setJawaban] = useState({})
  const [pesan, setPesan] = useState(null)

  const soal = useMemo(() => soalHarian(hariIni, 15), [hariIni])

  const soalAktif = soal.filter((s) => s.subtes === aktif)

  useEffect(() => {
    simpanStreak(streak)
  }, [streak])

  function pilihJawaban(soalId, indeks) {
    setJawaban((prev) => ({ ...prev, [soalId]: indeks }))
    const s = soal.find((x) => x.id === soalId)
    if (s && indeks !== s.jawaban) catatSalah(soalId)
    tandaiMuncul([soalId])
  }

  function selesaikanSubtes() {
    setStreak((prev) => centang(hariIni, prev))
    setPesan(`Subtes ${LABEL[aktif]} selesai. Streak diperbarui.`)
  }

  function centangKebugaran() {
    setPesan('Tantangan kebugaran minggu ini dicatat.')
  }

  function gunakanFreeze() {
    if (!bisaFreeze(streak)) {
      setPesan('Freeze minggu ini sudah habis.')
      return
    }
    setStreak((prev) => pakaiFreeze(prev))
    setPesan('Freeze dipakai — streak tidak putus.')
  }

  return (
    <div className="ruang">
      <section className="kartu">
        <div className="baris-antara">
          <span className="label-kecil">Streak saat ini</span>
          <span className="label-kecil">Terpanjang</span>
        </div>
        <div className="baris-antara">
          <strong className="angka-besar">{streak.panjang} hari</strong>
          <strong className="angka-besar">{streak.terpanjang} hari</strong>
        </div>
        <div className="grid-subtes">
          {SUBTES.map((s) => (
            <div key={s} className="kotak-subtes">
              <strong>{LABEL[s]}</strong>
              <span>belum</span>
            </div>
          ))}
        </div>
        <label className="baris-cek">
          <input type="checkbox" onChange={centangKebugaran} />
          Tantangan kebugaran selesai
          <span className="kanan">0/5 subtes</span>
        </label>
        <div className="info-biru">Minggu 1 masih fase bebas — streak tidak akan putus.</div>
        <div className="baris-antara">
          <span className="label-kecil">Freeze minggu ini: {streak.freeze} tersisa</span>
          <button className="tautan" onClick={gunakanFreeze}>Pakai freeze</button>
        </div>
      </section>

      <section className="kartu">
        <div className="baris-antara">
          <strong>Kebugaran · Minggu 1</strong>
          <span className="pil">fase bebas</span>
        </div>
      </section>

      <div className="tab-subtes">
        {SUBTES.map((s) => (
          <button
            key={s}
            className={s === aktif ? 'tab aktif' : 'tab'}
            onClick={() => setAktif(s)}
          >
            {LABEL[s]}
          </button>
        ))}
      </div>

      <div className="daftar-soal">
        {soalAktif.length === 0 && (
          <p className="kosong">Belum ada soal untuk subtes ini.</p>
        )}
        {soalAktif.map((s, i) => (
          <article key={s.id} className="kartu soal">
            <p className="pertanyaan">{i + 1}. {s.soal}</p>
            <div className="opsi">
              {s.opsi.map((o, idx) => (
                <button
                  key={idx}
                  className={jawaban[s.id] === idx ? 'opsi-btn dipilih' : 'opsi-btn'}
                  onClick={() => pilihJawaban(s.id, idx)}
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

      {pesan && <div className="info-biru">{pesan}</div>}

      {soalAktif.length > 0 && (
        <button className="tombol-utama" onClick={selesaikanSubtes}>
          Selesaikan subtes {LABEL[aktif]}
        </button>
      )}
    </div>
  )
}
