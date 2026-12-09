// Mengambil isi dari dasbor (Payload) untuk ditampilkan di website.
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export const payload = async () => getPayload({ config })

export async function ambilProfil() {
  return (await payload()).findGlobal({ slug: 'profil', depth: 1 })
}

export async function ambilVideo(batas = 0) {
  const r = await (await payload()).find({ collection: 'video', sort: 'urutan', limit: batas, pagination: false })
  return batas ? r.docs.slice(0, batas) : r.docs
}

export async function ambilTulisan(batas = 0) {
  const r = await (await payload()).find({
    collection: 'tulisan',
    where: { _status: { equals: 'published' } },
    sort: '-tanggal',
    depth: 1,
    pagination: false,
  })
  const unggulan = r.docs.filter((t) => t.unggulan)
  const lain = r.docs.filter((t) => !t.unggulan)
  const semua = [...unggulan, ...lain]
  return batas ? semua.slice(0, batas) : semua
}

export async function ambilLayanan() {
  return (await (await payload()).find({ collection: 'layanan', sort: 'urutan', pagination: false })).docs
}

export const gambar = (m: unknown): Media | null => (m && typeof m === 'object' ? (m as Media) : null)

export function idYouTube(url = '') {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  return m ? m[1] : null
}

export function platform(url = '') {
  if (/youtu/.test(url)) return 'YouTube'
  if (/instagram\.com/.test(url)) return 'Instagram'
  return 'Tautan'
}

export const tanggalID = (d?: string | null) =>
  d ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d)) : ''
