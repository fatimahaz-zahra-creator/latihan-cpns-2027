import { useMemo, useState } from 'react'
import { SUBTES, tanggalHariIni } from '../lib/seed.js'
import { bacaRiwayat, bacaRiwayatSimulasi, bacaSoalSalah } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB' }

export default function Progres() {
  const [tab, setTab] = useState('ringkasan')

  const riwayat = useMemo(() => bacaRiwayat(), [])
  const simulasi = useMemo(() => bacaRiwayatSimulasi(), [])
  const salah = useMemo(() => bacaSoalSalah(), [])

  const perSubtes = SUBTES.map((s) => {
    const total = bankSoal.filter((x) => x.subtes === s).length
    const salahSub = salah.filter((id) => bankSoal.find((x) => x.id === id)?.subtes === s).length
    return { subtes: s, total, salah: salahSub, benar: total - salahSub }
  })

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {['ringkasan', 'simulasi', 'salah'].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={t === tab ? 'opsi benar' : 'opsi'}
            style={{ width: 'auto', padding: '8px 14px', marginBottom: 0 }}>
            {t === 'ringkasan' ? 'Ringkasan' : t === 'simulasi' ? 'Simulasi' : 'Bank salah'}
          </button>
        ))}
      </div>

      {tab === 'ringkasan' && (
        <div className="tabel-wrap kartu">
          <table>
            <thead>
              <tr><th>Subtes</th><th>Total soal</th><th>Dikuasai</th><th>Perlu ulang</th></tr>
            </thead>
            <tbody>
              {perSubtes.map((r) => (
                <tr key={r.subtes}>
                  <td>{LABEL[r.subtes]}</td>
                  <td>{r.total}</td>
                  <td>{r.benar}</td>
                  <td>{r.salah}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'simulasi' && (
        <div className="tabel-wrap kartu">
          {simulasi.length === 0 ? (
            <div style={{ fontSize: 14, color: '#6b7280' }}>Belum ada simulasi.</div>
          ) : (
            <table>
              <thead><tr><th>Tanggal</th><th>Benar</th><th>Total</th><th>Skor</th></tr></thead>
              <tbody>
                {simulasi.map((r, i) => (
                  <tr key={i}>
                    <td>{r.tanggal}</td>
                    <td>{r.benar}</td>
                    <td>{r.total}</td>
                    <td>{Math.round((r.benar / r.total) * 100)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'salah' && (
        <div>
          {salah.length === 0 && <div style={{ fontSize: 14, color: '#6b7280' }}>Belum ada soal salah.</div>}
          {salah.map((id) => {
            const s = bankSoal.find((x) => x.id === id)
            if (!s) return null
            return (
              <div key={id} className="kartu">
                <div style={{ fontWeight: 600 }}>{s.soal}</div>
                <div style={{ fontSize: 13, color: '#16a34a', marginTop: 6 }}>
                  Jawaban: {s.opsi[s.jawaban]}
                </div>
                <div style={{ fontSize: 13, color: '#374151', marginTop: 4 }}>{s.pembahasan}</div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
