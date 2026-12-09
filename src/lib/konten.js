// Membaca src/data/konten.yaml dan menyiapkannya untuk halaman.
// Ardi tidak perlu mengubah berkas ini.
import { parse } from 'yaml';
import mentah from '../data/konten.yaml?raw';
import { ambilTulisanBlog, gabungkan } from './blog.js';

export const konten = parse(mentah);

// true saat pratinjau di komputer (npm run dev), false di situs yang dipublikasikan.
export const PRATINJAU = import.meta.env.DEV;

const ada = (v) => typeof v === 'string' ? v.trim() !== '' : v != null;

// Sebuah karya dianggap siap tampil bila judul dan tautannya sudah diisi.
export const siap = (item) => ada(item?.judul) && ada(item?.tautan);

export const videoSiap = () => (konten.video ?? []).filter(siap);
export const videoBelum = () => (konten.video ?? []).filter((v) => !siap(v));
// Semua tulisan: dari konten.yaml, ditambah tulisan terbaru dari blog (jika ambil_otomatis: true).
export async function semuaTulisan() {
  const dariBlog = await ambilTulisanBlog(konten.blog);
  return gabungkan(konten.tulisan ?? [], dariBlog);
}
export const tulisanSiap = async () => (await semuaTulisan()).filter(siap);
export const tulisanBelum = async () => (await semuaTulisan()).filter((t) => !siap(t));

// Ambil ID video YouTube dari tautan, untuk gambar sampul otomatis.
export function idYouTube(url = '') {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}

export function platform(url = '') {
  if (/youtu/.test(url)) return 'YouTube';
  if (/instagram\.com/.test(url)) return 'Instagram';
  return 'Tautan';
}

export const isiKontak = () => {
  const k = konten.kontak ?? {};
  return [
    ada(k.email) && { label: 'Email', nilai: k.email, href: `mailto:${k.email}` },
    ada(k.instagram) && { label: 'Instagram', nilai: k.instagram.replace(/^https?:\/\/(www\.)?/, ''), href: k.instagram },
    ada(k.linkedin) && { label: 'LinkedIn', nilai: k.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: k.linkedin },
  ].filter(Boolean);
};

export { ada };
