# Website Ardiansyah K — versi Next.js + Payload CMS

Website ini punya **dasbor admin** (seperti WordPress) di alamat `/admin`.
Semua isi (profil, video, tulisan, layanan, kontak) diatur dari dasbor itu, tanpa mengedit kode.

Dibuat dengan bahan yang sama seperti mbgwatch.org: **Next.js** (kerangka website) dan **Payload CMS** (dasbor).
Data disimpan di berkas database kecil bernama `situs.db` di komputermu.

## Menjalankan di komputer sendiri

**Sekali saja di awal**
1. Pasang **Node.js versi LTS** dari https://nodejs.org (minimal versi 22).
2. Unduh proyek ini dari GitHub, lalu buka Terminal / Command Prompt di folder `situs-payload`.
3. Ketik `npm install` (memasang bahan-bahan; beberapa menit).
4. Ketik `npm run siapkan` (membuat pengaturan rahasia `.env` dan mengisi isi awal).

**Setiap kali ingin bekerja**
1. Ketik `npm run dev` dan biarkan jendelanya terbuka.
2. Website: http://localhost:3000 — Dasbor: http://localhost:3000/admin
3. Selesai bekerja: tekan `Ctrl + C` di jendela Terminal.

Pertama kali membuka dasbor, kamu diminta **membuat akun admin** (email dan kata sandi). Akun ini hanya ada di komputermu.

## Berkas yang jangan dibagikan / jangan dihapus
- `.env` — berisi kunci rahasia. Jangan diunggah ke mana pun.
- `situs.db` — seluruh isi dasbor (termasuk akun admin). Menghapusnya = semua isi hilang. Salin berkas ini untuk cadangan.
- folder `media/` — gambar yang diunggah lewat dasbor.

Ketiganya sengaja tidak ikut terunggah ke GitHub.
