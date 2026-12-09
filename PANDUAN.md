# Panduan Website Ardiansyah K

Panduan ini untuk Ardi. Tidak perlu bisa memprogram.

## Isi folder ini (yang penting saja)

| Berkas / folder | Gunanya |
|---|---|
| `src/data/konten.yaml` | **Satu-satunya berkas yang perlu diedit.** Semua judul, ringkasan, tautan, video, tulisan, layanan, dan kontak ada di sini. |
| `public/foto/` | Tempat menaruh foto (dan gambar lain). |
| `src/styles/global.css` | Warna, huruf, dan tata letak. Tidak perlu disentuh untuk menambah karya. |
| `src/pages/` | Halaman: beranda, `/video/`, `/tulisan/`. Isinya otomatis dari `konten.yaml`. |

## 1. Menambah atau mengubah karya

Buka `src/data/konten.yaml` (bisa langsung di GitHub: buka berkasnya, klik ikon pensil, edit, lalu "Commit changes").

**Menambah video:** salin satu blok mulai dari `- judul:` sampai `tautan:`, tempel di bawahnya, lalu isi:

```yaml
  - judul: "Judul video"
    jenis: "Dokumenter"
    tahun: "2025"
    peran: "Sutradara"
    ringkasan: "Satu-dua kalimat tentang video ini."
    tautan: "https://www.youtube.com/watch?v=xxxxxxxxxxx"
```

Menambah tulisan sama caranya, di bagian `tulisan:`.

Aturan penting:
- Jangan ubah kata sebelum titik dua (`judul:`, `tautan:`, ...).
- Jarak spasi di awal baris harus sama dengan baris di atasnya. Pakai spasi, bukan Tab.
- Sebuah video/tulisan **baru tampil di situs publik kalau `judul` dan `tautan` sudah diisi.** Isian kosong tidak pernah muncul di situs publik, jadi aman dibiarkan.
- Menu "Video" dan bagian Kontak juga otomatis muncul begitu ada isinya.

**Foto:** taruh berkas (misalnya `ardi.jpg`) di `public/foto/`, lalu isi `foto: "/foto/ardi.jpg"`.

## 2. Melihat hasilnya di komputer sendiri (sebelum publikasi)

Sekali saja di awal:
1. Pasang **Node.js** versi LTS dari https://nodejs.org (klik unduh, lalu Next sampai selesai).
2. Unduh folder proyek ini dari GitHub (tombol hijau "Code" → "Download ZIP"), lalu ekstrak. Atau pakai GitHub Desktop.
3. Buka Terminal (Mac) atau Command Prompt (Windows) di folder itu, lalu ketik:
   ```
   npm install
   ```

Setiap kali ingin melihat:
```
npm run dev
```
Lalu buka **http://localhost:4321** di browser. Setiap kali `konten.yaml` disimpan, halaman ikut berubah.

Di mode ini, isian yang belum diisi tampil sebagai **kotak kuning "Belum diisi"**. Kotak kuning ini *tidak* ikut tampil di situs publik.

Untuk melihat persis versi publik: `npm run build` lalu `npm run preview` (buka alamat yang muncul).

## 3. Publikasi gratis

Pilih salah satu. Keduanya gratis untuk situs seperti ini dan otomatis memperbarui situs setiap kali `konten.yaml` di GitHub diubah.

### Pilihan A: Cloudflare Pages (disarankan)
1. Daftar di https://dash.cloudflare.com.
2. Menu **Workers & Pages → Create → Pages → Connect to Git**, pilih repositori GitHub ini.
3. Pengaturan build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - (Bila diminta, tambahkan variabel `NODE_VERSION` = `22`.)
4. Klik **Save and Deploy**. Situs tampil di alamat `nama-proyek.pages.dev`.

### Pilihan B: Netlify
1. Daftar di https://app.netlify.com.
2. **Add new site → Import an existing project → GitHub**, pilih repositori ini.
3. Pengaturan sudah terbaca dari berkas `netlify.toml`. Klik **Deploy**.

> ⚠️ Begitu dipublikasikan, situs bisa dibaca siapa pun dan bisa tersimpan di mesin pencari meski nanti dihapus. Periksa dulu di komputer.

## 4. Memasang domain sendiri

Usulan: `ardiansyahk.id` (cadangan `ardiansyahk.com`). **Ketersediaannya belum dicek.**

1. **Cek ketersediaan** di situs penjual domain (registrar). Untuk `.id`, cari registrar resmi yang terdaftar di PANDI (pandi.id); pendaftaran `.id` untuk perorangan biasanya meminta identitas (KTP). Untuk `.com`, bisa di registrar mana pun, termasuk Cloudflare Registrar.
2. **Beli domain.** ⚠️ Ini berbayar dan diperpanjang setiap tahun; pembelian umumnya tidak bisa dibatalkan atau diuangkan kembali. Periksa ejaan sebelum membayar.
3. **Sambungkan ke situs:**
   - Cloudflare Pages: buka proyek → **Custom domains → Set up a custom domain**, ketik domainnya, lalu ikuti petunjuk DNS yang muncul (biasanya menambahkan satu catatan CNAME di registrar, atau memindahkan *nameserver* ke Cloudflare).
   - Netlify: **Domain management → Add a domain**, lalu ikuti petunjuk DNS-nya.
4. Tunggu beberapa menit sampai beberapa jam. HTTPS (gembok) dipasang otomatis.
5. Setelah domain aktif, isi `site: 'https://domainanda'` di `astro.config.mjs`.

## Masih kosong (diisi Ardi, jangan dikarang)
- Foto
- Tiga video (judul, jenis, tahun, peran, tautan)
- Tautan langsung tulisan "Terusir Secara Pelan-Pelan" dan dua tulisan lain
- Email, Instagram, LinkedIn
- Satu kalimat tentang Jejak Sistem
- Keputusan domain
