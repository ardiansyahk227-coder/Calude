import type { CollectionConfig } from 'payload'
import { buatSlug, tautanValid } from '../lib/validasi'

export const Tulisan: CollectionConfig = {
  slug: 'tulisan',
  labels: { singular: 'Tulisan', plural: 'Tulisan' },
  admin: {
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'tanggal', 'unggulan', '_status'],
    group: 'Karya',
    description:
      'Tulisan baru ditulis langsung di sini. Tulisan yang terbit di tempat lain cukup diisi "Tautan luar". Simpan sebagai draf dulu; tekan "Publikasikan" bila siap tampil.',
  },
  versions: { drafts: true },
  access: {
    // Pengunjung hanya bisa melihat tulisan yang sudah diterbitkan.
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  defaultSort: '-tanggal',
  fields: [
    { name: 'judul', type: 'text', required: true, label: 'Judul' },
    { name: 'ringkasan', type: 'textarea', label: 'Ringkasan', admin: { description: 'Satu-dua kalimat untuk kartu di beranda.' } },
    { name: 'sampul', type: 'upload', relationTo: 'media', label: 'Gambar sampul' },
    { name: 'isi', type: 'richText', label: 'Isi tulisan' },
    {
      name: 'tautanLuar',
      type: 'text',
      label: 'Tautan luar',
      validate: (v: string | null | undefined) => (v ? tautanValid(v) : true),
      admin: { description: 'Isi hanya bila tulisan ini terbit di tempat lain (misalnya blog lama). Kartu akan mengarah ke sana.' },
    },
    { name: 'tempatTerbit', type: 'text', label: 'Tempat terbit', admin: { description: 'Misalnya: Catatan Perjalanan. Kosongkan bila terbit di situs ini.' } },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      label: 'Alamat halaman',
      admin: { position: 'sidebar', description: 'Dibuat otomatis dari judul, misalnya: terusir-secara-pelan-pelan' },
      hooks: {
        beforeValidate: [({ value, data }) => (value ? buatSlug(value) : data?.judul ? buatSlug(data.judul) : value)],
      },
    },
    { name: 'tanggal', type: 'date', label: 'Tanggal terbit', admin: { position: 'sidebar', date: { displayFormat: 'd MMMM yyyy' } } },
    { name: 'unggulan', type: 'checkbox', label: 'Tulisan unggulan', admin: { position: 'sidebar' } },
  ],
}
