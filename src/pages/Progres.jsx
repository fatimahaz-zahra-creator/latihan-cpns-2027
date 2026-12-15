import { useState } from 'react'
import { SUBTES, tanggalHariIni } from '../lib/seed.js'
import { bacaRiwayat, bacaRiwayatSimulasi, bacaSoalSalah, eksporBackup, imporBackup } from '../lib/storage.js'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB', psikotes: 'Psikotes' }

export default function Progres() {
  const [riwayat] = useState(bacaRiwayatSimulasi())
  const [salah] = useState(bacaSoalSalah())
  const [pesan, setPesan] = useState(null)

  function unduh() {
    const blob = new Blob([eksporBackup()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `backup-cpns-${tanggalHariIni()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function unggah(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        imporBackup(reader.result)
        setPesan('Backup berhasil dimuat. Muat ulang halaman untuk melihat data terbaru.')
      } catch {
        setPesan('File backup tidak valid.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="ruang">
      <section className="kartu">
        <strong>Progres per subtes</strong>
        <div className="grid-subtes">
          {SUBTES.map((s) => (
            <div key={s} className="kotak-subtes">
              <strong>{LABEL[s]}</strong>
              <span>0%</span>
            </div>
          ))}
        </div>
      </section>

      <section className="kartu">
        <strong>Riwayat simulasi</strong>
        {riwayat.length === 0 && <p className="kosong">Belum ada simulasi.</p>}
        {riwayat.map((r, i) => (
          <div key={i} className="baris-antara">
            <span>{r.tanggal}</span>
            <span>{r.benar}/{r.total}</span>
          </div>
        ))}
      </section>

      <section className="kartu">
        <strong>Bank soal salah ({salah.length})</strong>
        {salah.length === 0 && <p className="kosong">Belum ada soal salah.</p>}
        {salah.slice(0, 20).map((id) => (
          <div key={id} className="baris-antara">
            <span>{id}</span>
          </div>
        ))}
      </section>

      <section className="kartu">
        <strong>Backup</strong>
        <div className="baris-antara">
          <button className="pil" onClick={unduh}>Ekspor</button>
          <label className="pil">
            Impor
            <input type="file" accept="application/json" hidden onChange={unggah} />
          </label>
        </div>
        {pesan && <div className="info-biru">{pesan}</div>}
      </section>
    </div>
  )
}
