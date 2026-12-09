import type { CollectionConfig } from 'payload'

export const Layanan: CollectionConfig = {
  slug: 'layanan',
  labels: { singular: 'Layanan', plural: 'Layanan' },
  admin: { useAsTitle: 'judul', defaultColumns: ['judul', 'urutan'], group: 'Halaman' },
  access: { read: () => true },
  defaultSort: 'urutan',
  fields: [
    { name: 'judul', type: 'text', required: true, label: 'Judul' },
    { name: 'deskripsi', type: 'textarea', label: 'Deskripsi' },
    { name: 'urutan', type: 'number', label: 'Urutan', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}
