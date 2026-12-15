export function persen(bagian, total) {
  if (!total) return 0
  return Math.round((bagian / total) * 100)
}

export function tanggalPanjang(iso) {
  if (!iso) return '-'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function tanggalPendek(iso) {
  if (!iso) return '-'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function durasi(menit) {
  const m = Math.max(0, Math.floor(menit))
  const j = Math.floor(m / 60)
  const s = m % 60
  if (j === 0) return `${s} menit`
  return `${j} jam ${s} menit`
}

export function jam(menit) {
  const total = Math.max(0, Math.floor(menit))
  const j = String(Math.floor(total / 60)).padStart(2, '0')
  const m = String(total % 60).padStart(2, '0')
  return `${j}:${m}`
}

export function angka(n) {
  return new Intl.NumberFormat('id-ID').format(n ?? 0)
}
