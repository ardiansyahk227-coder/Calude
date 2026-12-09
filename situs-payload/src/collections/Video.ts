import type { CollectionConfig } from 'payload'
import { tautanValid } from '../lib/validasi'

export const Video: CollectionConfig = {
  slug: 'video',
  labels: { singular: 'Video', plural: 'Video' },
  admin: {
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'jenis', 'tahun', 'peran'],
    group: 'Karya',
    description: 'Karya video. Tampil di beranda (3 teratas) dan di halaman /video.',
  },
  access: { read: () => true },
  defaultSort: 'urutan',
  fields: [
    { name: 'judul', type: 'text', required: true, label: 'Judul' },
    {
      type: 'row',
      fields: [
        { name: 'jenis', type: 'text', label: 'Jenis', admin: { placeholder: 'Dokumenter, video kampanye, …' } },
        { name: 'tahun', type: 'text', label: 'Tahun' },
        { name: 'peran', type: 'text', label: 'Peran saya', admin: { placeholder: 'Sutradara, penyunting, …' } },
      ],
    },
    { name: 'ringkasan', type: 'textarea', label: 'Ringkasan' },
    {
      name: 'tautan',
      type: 'text',
      required: true,
      label: 'Tautan video',
      validate: tautanValid,
      admin: { description: 'Tautan YouTube atau Instagram. Untuk YouTube, gambar sampul muncul otomatis.' },
    },
    {
      name: 'urutan',
      type: 'number',
      label: 'Urutan',
      defaultValue: 10,
      admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu.' },
    },
  ],
}
