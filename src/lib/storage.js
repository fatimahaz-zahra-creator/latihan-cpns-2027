const PREFIX = 'cpns2027:'

function baca(kunci, bawaan) {
  try {
    const raw = localStorage.getItem(PREFIX + kunci)
    if (!raw) return bawaan
    return JSON.parse(raw)
  } catch {
    return bawaan
  }
}

function tulis(kunci, nilai) {
  try {
    localStorage.setItem(PREFIX + kunci, JSON.stringify(nilai))
    return true
  } catch {
    return false
  }
}

export function catatSalah(soalId, subtes) {
  const data = baca('salah', {})
  data[soalId] = {
    subtes,
    terakhir: new Date().toISOString(),
    jumlah: (data[soalId]?.jumlah || 0) + 1,
  }
  tulis('salah', data)
  return data
}

export function bacaSoalSalah() {
  const data = baca('salah', {})
  return Object.keys(data).map((id) => ({ id, ...data[id] }))
}

export function hapusSalah(soalId) {
  const data = baca('salah', {})
  delete data[soalId]
  tulis('salah', data)
  return data
}

export function muatJelajah() {
  return baca('jelajah', {})
}

export function tandaiMuncul(soalId) {
  const data = baca('jelajah', {})
  data[soalId] = (data[soalId] || 0) + 1
  tulis('jelajah', data)
  return data
}

export function belumPernahMuncul(soalId) {
  const data = baca('jelajah', {})
  return !data[soalId]
}

export function tambahRiwayatSimulasi(entri) {
  const data = baca('simulasi', [])
  data.unshift({ ...entri, waktu: new Date().toISOString() })
  tulis('simulasi', data.slice(0, 30))
  return data
}

export function bacaRiwayatSimulasi() {
  return baca('simulasi', [])
}

export function bacaRiwayat() {
  return baca('harian', [])
}

export function tambahRiwayatHarian(entri) {
  const data = baca('harian', [])
  const tanpaHariIni = data.filter((d) => d.tanggal !== entri.tanggal)
  tanpaHariIni.unshift(entri)
  tulis('harian', tanpaHariIni.slice(0, 90))
  return tanpaHariIni
}

export function simpanProgres(subtes, benar, total) {
  const data = baca('progres', {})
  const lama = data[subtes] || { benar: 0, total: 0 }
  data[subtes] = { benar: lama.benar + benar, total: lama.total + total }
  tulis('progres', data)
  return data
}

export function bacaProgres() {
  return baca('progres', {})
}

export function eksporSemua() {
  const hasil = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(PREFIX)) {
        hasil[k] = localStorage.getItem(k)
      }
    }
  } catch {
    /* diabaikan */
  }
  return { versi: 1, dibuat: new Date().toISOString(), data: hasil }
}

export function imporSemua(paket) {
  if (!paket || !paket.data) return false
  try {
    Object.keys(paket.data).forEach((k) => {
      if (k.startsWith(PREFIX)) {
        localStorage.setItem(k, paket.data[k])
      }
    })
    return true
  } catch {
    return false
  }
}
