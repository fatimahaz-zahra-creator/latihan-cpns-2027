const KUNCI = {
  salah: 'cpns.salah',
  riwayat: 'cpns.riwayat',
  muncul: 'cpns.muncul',
}

function baca(kunci, bawaan) {
  try {
    const mentah = localStorage.getItem(kunci)
    return mentah ? JSON.parse(mentah) : bawaan
  } catch {
    return bawaan
  }
}

function tulis(kunci, nilai) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai))
  } catch {
    /* kuota penuh — abaikan */
  }
}

export function catatSalah(id) {
  const daftar = baca(KUNCI.salah, [])
  if (!daftar.includes(id)) {
    daftar.push(id)
    tulis(KUNCI.salah, daftar)
  }
}

export function bacaSoalSalah() {
  return baca(KUNCI.salah, [])
}

export function hapusSalah(id) {
  tulis(KUNCI.salah, baca(KUNCI.salah, []).filter((x) => x !== id))
}

export function muatJelajah() {
  return baca(KUNCI.muncul, [])
}

export function tandaiMuncul(ids) {
  const set = new Set(baca(KUNCI.muncul, []))
  ids.forEach((id) => set.add(id))
  tulis(KUNCI.muncul, [...set])
}

export function belumPernahMuncul(id) {
  return !baca(KUNCI.muncul, []).includes(id)
}

export function tambahRiwayatSimulasi(hasil) {
  const daftar = baca(KUNCI.riwayat, [])
  daftar.unshift({ ...hasil, waktu: new Date().toISOString() })
  tulis(KUNCI.riwayat, daftar.slice(0, 30))
}

export function bacaRiwayatSimulasi() {
  return baca(KUNCI.riwayat, [])
}

export function bacaRiwayat() {
  return baca(KUNCI.riwayat, [])
}

export function eksporBackup() {
  return JSON.stringify({
    versi: 1,
    salah: baca(KUNCI.salah, []),
    riwayat: baca(KUNCI.riwayat, []),
    muncul: baca(KUNCI.muncul, []),
  })
}

export function imporBackup(teks) {
  const data = JSON.parse(teks)
  if (data.salah) tulis(KUNCI.salah, data.salah)
  if (data.riwayat) tulis(KUNCI.riwayat, data.riwayat)
  if (data.muncul) tulis(KUNCI.muncul, data.muncul)
  return true
}
