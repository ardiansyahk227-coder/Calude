import type { GlobalConfig } from 'payload'
import { tautanValid } from '../lib/validasi'

const tautanOpsional = (v: string | null | undefined) => (v ? tautanValid(v) : true)

export const Profil: GlobalConfig = {
  slug: 'profil',
  label: 'Profil & Kontak',
  admin: { group: 'Halaman', description: 'Isi beranda, bagian Tentang, dan Kontak.' },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Beranda',
          fields: [
            { name: 'nama', type: 'text', required: true, label: 'Nama' },
            { name: 'peran', type: 'text', label: 'Peran', admin: { placeholder: 'Creative Campaigner' } },
            { name: 'ringkasan', type: 'textarea', label: 'Ringkasan singkat' },
            { name: 'foto', type: 'upload', relationTo: 'media', label: 'Foto' },
          ],
        },
        {
          label: 'Tentang',
          fields: [
            {
              name: 'tentang',
              type: 'array',
              label: 'Paragraf',
              labels: { singular: 'Paragraf', plural: 'Paragraf' },
              fields: [{ name: 'teks', type: 'textarea', required: true, label: 'Teks' }],
            },
            {
              name: 'jejakSistem',
              type: 'group',
              label: 'Jejak Sistem',
              fields: [
                { name: 'keterangan', type: 'text', label: 'Peran', defaultValue: 'Pendiri' },
                { name: 'nama', type: 'text', label: 'Nama', defaultValue: 'Jejak Sistem' },
                { name: 'deskripsi', type: 'text', label: 'Deskripsi satu kalimat' },
                { name: 'tautan', type: 'text', label: 'Tautan', validate: tautanOpsional },
              ],
            },
          ],
        },
        {
          label: 'Kontak',
          fields: [
            { name: 'email', type: 'email', label: 'Email' },
            { name: 'instagram', type: 'text', label: 'Instagram (tautan lengkap)', validate: tautanOpsional },
            { name: 'linkedin', type: 'text', label: 'LinkedIn (tautan lengkap)', validate: tautanOpsional },
          ],
        },
        {
          label: 'Blog lama',
          fields: [
            { name: 'blogNama', type: 'text', label: 'Nama blog' },
            { name: 'blogTautan', type: 'text', label: 'Tautan blog', validate: tautanOpsional },
          ],
        },
      ],
    },
  ],
}
