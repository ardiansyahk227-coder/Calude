import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Gambar', plural: 'Gambar' },
  admin: { group: 'Pengaturan' },
  access: { read: () => true },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Keterangan gambar',
      admin: { description: 'Jelaskan isi gambar dalam satu kalimat (untuk pembaca tunanetra dan mesin pencari).' },
    },
  ],
  upload: { mimeTypes: ['image/*'] },
}
