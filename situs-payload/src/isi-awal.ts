// Mengisi dasbor dengan isi awal (hanya fakta yang sudah Ardi berikan).
// Jalankan sekali: npm run isi-awal
// Aman dijalankan ulang: bagian yang sudah ada isinya tidak ditimpa.
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })

const profil = await payload.findGlobal({ slug: 'profil' })
if (!profil.nama) {
  await payload.updateGlobal({
    slug: 'profil',
    data: {
      nama: 'Ardiansyah K',
      peran: 'Creative Campaigner',
      ringkasan: 'Lebih dari 4 tahun mengerjakan kampanye kreatif, produksi video, dan pengelolaan media sosial.',
      tentang: [
        { teks: 'Saya Creative Campaigner dengan pengalaman lebih dari 4 tahun di kampanye kreatif, produksi video, dan pengelolaan media sosial.' },
        { teks: 'Saya pernah mengerjakan video dokumenter dan kampanye media sosial untuk organisasi masyarakat sipil, termasuk Koalisi Masyarakat Sipil untuk Reformasi Kepolisian, dan menjadi paralegal di LBH Makassar.' },
        { teks: 'Saat ini saya menempuh S1 Hukum di Sekolah Tinggi Hukum Indonesia Jentera, Jakarta.' },
      ],
      jejakSistem: { keterangan: 'Pendiri', nama: 'Jejak Sistem' },
      blogNama: 'Catatan Perjalanan',
      blogTautan: 'https://ardiansyahhk.wordpress.com',
    },
  })
  console.log('✓ Profil diisi')
}

const layanan = await payload.count({ collection: 'layanan' })
if (layanan.totalDocs === 0) {
  const isi = [
    ['Kampanye kreatif', 'Merancang dan menjalankan kampanye untuk isu dan organisasi.'],
    ['Produksi video', 'Video dokumenter dan video kampanye untuk media sosial.'],
    ['Pengelolaan media sosial', 'Mengelola akun dan konten media sosial organisasi.'],
  ]
  for (const [i, [judul, deskripsi]] of isi.entries()) {
    await payload.create({ collection: 'layanan', data: { judul, deskripsi, urutan: i + 1 } })
  }
  console.log('✓ Layanan diisi')
}

const tulisan = await payload.count({ collection: 'tulisan', overrideAccess: true })
if (tulisan.totalDocs === 0) {
  // Disimpan sebagai DRAF: belum tampil sampai Ardi mengisi tautan/isi lalu menekan "Publikasikan".
  await payload.create({
    collection: 'tulisan',
    draft: true,
    data: {
      judul: 'Terusir Secara Pelan-Pelan',
      ringkasan: 'Tentang dampak limbah tambang nikel di Dusun Mawang, Bantaeng, Sulawesi Selatan.',
      tempatTerbit: 'Catatan Perjalanan',
      unggulan: true,
      _status: 'draft',
    },
  })
  console.log('✓ Tulisan "Terusir Secara Pelan-Pelan" dibuat sebagai draf')
}

console.log('Selesai.')
process.exit(0)
