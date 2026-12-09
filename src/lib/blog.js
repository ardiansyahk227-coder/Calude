// Mengambil daftar tulisan terbaru dari blog WordPress.com secara otomatis.
// Ardi tidak perlu mengubah berkas ini. Pengaturannya ada di bagian "blog:" di konten.yaml.
//
// Jika blog tidak bisa dihubungi (misalnya internet putus saat situs dibangun),
// situs TETAP jadi: hanya tulisan dari konten.yaml yang tampil.

const ENTITAS = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };

export function bersihkan(html = '') {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITAS[n.toLowerCase()] ?? m)
    .replace(/\s*\[…\]\s*$/, '…')
    .replace(/\s+/g, ' ')
    .trim();
}

function potong(teks, maks = 220) {
  if (teks.length <= maks) return teks;
  return teks.slice(0, teks.lastIndexOf(' ', maks)).replace(/[,.;:]?$/, '') + '…';
}

export function alamatApi(tautanBlog, jumlah) {
  if (process.env.BLOG_API_URL) return process.env.BLOG_API_URL; // hanya untuk pengujian
  const host = new URL(tautanBlog).hostname;
  return `https://public-api.wordpress.com/rest/v1.1/sites/${host}/posts/?number=${jumlah}&fields=title,URL,date,excerpt&order_by=date`;
}

// Mengubah jawaban API WordPress.com menjadi daftar tulisan berformat konten.yaml.
export function olahJawaban(data, namaBlog) {
  return (data?.posts ?? [])
    .filter((p) => p?.URL && p?.title)
    .map((p) => {
      const tgl = p.date ? new Date(p.date) : null;
      return {
        judul: bersihkan(p.title),
        ringkasan: potong(bersihkan(p.excerpt)),
        tempat_terbit: namaBlog,
        tahun: tgl ? String(tgl.getFullYear()) : '',
        tanggal: tgl ? tgl.toISOString() : '',
        tautan: p.URL,
        dari_blog: true,
      };
    });
}

let simpanan;
export function ambilTulisanBlog(blog) {
  if (!blog?.ambil_otomatis || !blog?.tautan) return Promise.resolve([]);
  simpanan ??= (async () => {
    try {
      const res = await fetch(alamatApi(blog.tautan, blog.jumlah ?? 12), { signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const daftar = olahJawaban(await res.json(), blog.nama);
      console.log(`[blog] ${daftar.length} tulisan diambil dari ${blog.tautan}`);
      return daftar;
    } catch (e) {
      console.warn(`[blog] Tidak bisa mengambil tulisan dari ${blog.tautan} (${e.message}). Situs tetap dibangun dengan tulisan dari konten.yaml saja.`);
      return [];
    }
  })();
  return simpanan;
}

const kunci = (s = '') => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const kunciUrl = (u = '') => u.replace(/^https?:\/\//, '').replace(/\/+$/, '').toLowerCase();

// Menggabungkan tulisan dari konten.yaml dengan tulisan dari blog.
// - Tulisan di konten.yaml selalu didahulukan (urutan dan isinya Ardi yang tentukan).
// - Bila judulnya sama dengan tulisan di blog dan tautannya masih kosong,
//   tautan dan tahunnya diisi otomatis dari blog.
// - Tulisan blog yang sudah ada di konten.yaml tidak ditampilkan dua kali.
export function gabungkan(manual = [], dariBlog = []) {
  const pakai = new Set();
  const hasil = manual.map((t) => {
    if (!t?.judul) return t;
    const cocok = dariBlog.find((b) => (t.tautan && kunciUrl(b.tautan) === kunciUrl(t.tautan)) || kunci(b.judul) === kunci(t.judul));
    if (!cocok) return t;
    pakai.add(cocok);
    return {
      ...t,
      tautan: t.tautan || cocok.tautan,
      tahun: t.tahun || cocok.tahun,
      ringkasan: t.ringkasan || cocok.ringkasan,
      tempat_terbit: t.tempat_terbit || cocok.tempat_terbit,
    };
  });
  return [...hasil, ...dariBlog.filter((b) => !pakai.has(b))];
}
