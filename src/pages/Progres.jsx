import { useMemo, useState } from 'react'
import { SUBTES } from '../lib/seed.js'
import { bacaRiwayatSimulasi, bacaSoalSalah } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'
import Rumus from '../components/Rumus.jsx'

const LABEL = { twk: 'TWK', tiu: 'TIU', tkp: 'TKP', skb: 'SKB' }

// Ambang batas SKD CPNS (skala 0-550, benar = 5 poin)
const AMBANG = {
  umum: { twk: 65, tiu: 80, tkp: 166, total: 311 },
  cumlaude: { total: 311, tiu: 85 },
}

// Jumlah soal per subtes di simulasi CAT
const JUMLAH_SIMULASI = { twk: 30, tiu: 35, tkp: 45 }

function persen(nilai, target) {
  if (!target) return 0
  return Math.min(100, Math.round((nilai / target) * 100))
}

function Bar({ nilai, target, label }) {
  const p = persen(nilai, target)
  const warna = p >= 100 ? '#16a34a' : p >= 70 ? '#d97706' : '#dc2626'
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
        <span>{label}</span>
        <span style={{ color: warna, fontWeight: 600 }}>
          {nilai} / {target} · {p}%
        </span>
      </div>
      <div style={{ height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${p}%`, height: '100%', background: warna, transition: 'width .3s' }} />
      </div>
    </div>
  )
}

export default function Progres() {
  const [tab, setTab] = useState('ringkasan')

  const simulasi = useMemo(() => bacaRiwayatSimulasi(), [])
  const salah = useMemo(() => bacaSoalSalah(), [])

  // Penguasaan bank soal per subtes
  const perSubtes = SUBTES.map((s) => {
    const total = bankSoal.filter((x) => x.subtes === s).length
    const salahSub = salah.filter(
      (id) => bankSoal.find((x) => x.id === id)?.subtes === s
    ).length
    return { subtes: s, total, salah: salahSub, belumSalah: total - salahSub }
  })

  // Skor simulasi terakhir per subtes (sudah dalam skala 0-550)
  const terakhir = simulasi[0]
  const skor = terakhir?.perSubtes
    ? {
        twk: terakhir.perSubtes.twk ?? 0,
        tiu: terakhir.perSubtes.tiu ?? 0,
        tkp: terakhir.perSubtes.tkp ?? 0,
        total: (terakhir.benar ?? 0) * 5,
      }
    : null

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {[
          ['ringkasan', 'Ringkasan'],
          ['ambang', 'Ambang SKD'],
          ['simulasi', 'Simulasi'],
          ['salah', 'Bank salah'],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={k === tab ? 'opsi benar' : 'opsi'}
            style={{ width: 'auto', padding: '8px 14px', marginBottom: 0 }}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === 'ringkasan' && (
        <div className="tabel-wrap kartu">
          <table>
            <thead>
              <tr>
                <th>Subtes</th>
                <th>Total soal</th>
                <th>Belum salah</th>
                <th>Perlu ulang</th>
                <th>Progres</th>
              </tr>
            </thead>
            <tbody>
              {perSubtes.map((r) => (
                <tr key={r.subtes}>
                  <td>{LABEL[r.subtes] ?? r.subtes.toUpperCase()}</td>
                  <td>{r.total}</td>
                  <td>{r.belumSalah}</td>
                  <td>{r.salah}</td>
                  <td>{r.total ? persen(r.belumSalah, r.total) : 0}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'ambang' && (
        <div className="kartu">
          {!skor && (
            <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>
              Belum ada simulasi — kerjakan satu di tab Simulasi untuk melihat posisimu
              terhadap ambang batas.
            </div>
          )}

          <div style={{ fontWeight: 600, marginBottom: 4 }}>Jalur umum</div>
          <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
            Wajib lulus tiap subtes sekaligus total.
          </div>
          <Bar nilai={skor?.twk ?? 0} target={AMBANG.umum.twk} label="TWK (min. 65)" />
          <Bar nilai={skor?.tiu ?? 0} target={AMBANG.umum.tiu} label="TIU (min. 80)" />
          <Bar nilai={skor?.tkp ?? 0} target={AMBANG.umum.tkp} label="TKP (min. 166)" />
          <Bar nilai={skor?.total ?? 0} target={AMBANG.umum.total} label="Total (min. 311)" />

          <div style={{ fontWeight: 600, marginTop: 20, marginBottom: 4 }}>Jalur cumlaude</div>
          <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
            Dua syarat terpisah, keduanya harus terpenuhi.
          </div>
          <Bar nilai={skor?.total ?? 0} target={AMBANG.cumlaude.total} label="Total kumulatif (min. 311)" />
          <Bar nilai={skor?.tiu ?? 0} target={AMBANG.cumlaude.tiu} label="TIU (min. 85)" />

          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 16, lineHeight: 1.6 }}>
            Skor SKD = jumlah soal benar × 5 (maks. 550). Angka di atas adalah skor
            simulasi terakhirmu, bukan target. Skor simulasi lain ada di tab Simulasi.
          </div>
        </div>
      )}

      {tab === 'simulasi' && (
        <div className="tabel-wrap kartu">
          {simulasi.length === 0 ? (
            <div style={{ fontSize: 14, color: '#6b7280' }}>Belum ada simulasi.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Benar</th>
                  <th>Total</th>
                  <th>Skor</th>
                  <th>TWK</th>
                  <th>TIU</th>
                  <th>TKP</th>
                </tr>
              </thead>
              <tbody>
                {simulasi.map((r, i) => (
                  <tr key={i}>
                    <td>{r.tanggal}</td>
                    <td>{r.benar}</td>
                    <td>{r.total}</td>
                    <td>{r.benar * 5}</td>
                    <td>{r.perSubtes?.twk ?? '—'}</td>
                    <td>{r.perSubtes?.tiu ?? '—'}</td>
                    <td>{r.perSubtes?.tkp ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'salah' && (
        <div>
          {salah.length === 0 && (
            <div style={{ fontSize: 14, color: '#6b7280' }}>Belum ada soal salah.</div>
          )}
          {salah.map((id) => {
            const s = bankSoal.find((x) => x.id === id)
            if (!s) return null
            return (
              <div key={id} className="kartu">
                <div style={{ fontWeight: 600 }}>
                  <Rumus teks={s.soal} />
                </div>
                <div style={{ fontSize: 13, color: '#16a34a', marginTop: 6 }}>
                  Jawaban: <Rumus teks={s.opsi[s.jawaban]} />
                </div>
                <div style={{ fontSize: 13, color: '#374151', marginTop: 4 }}>
                  <Rumus teks={s.pembahasan} />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
