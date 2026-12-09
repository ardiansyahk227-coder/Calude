import React from 'react'
import './styles.css'
import { ambilProfil, ambilVideo, ambilTulisan } from '@/lib/data'

export const dynamic = 'force-dynamic' // perubahan di dasbor langsung tampil

export async function generateMetadata() {
  const p = await ambilProfil()
  return {
    title: { default: `${p.nama} — ${p.peran ?? ''}`, template: `%s — ${p.nama}` },
    description: p.ringkasan ?? undefined,
    icons: { icon: '/favicon.svg' },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [p, video, tulisan] = await Promise.all([ambilProfil(), ambilVideo(1), ambilTulisan(1)])
  const adaKontak = !!(p.email || p.instagram || p.linkedin)
  const menu = [
    video.length > 0 && { href: '/video', label: 'Video' },
    (tulisan.length > 0 || p.blogTautan) && { href: tulisan.length > 0 ? '/tulisan' : '/#tulisan', label: 'Tulisan' },
    { href: '/#layanan', label: 'Layanan' },
    { href: '/#tentang', label: 'Tentang' },
    adaKontak && { href: '/#kontak', label: 'Kontak' },
  ].filter(Boolean) as { href: string; label: string }[]

  return (
    <html lang="id">
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="lewati" href="#utama">Langsung ke isi</a>
        <header className="kepala">
          <div className="wadah kepala-isi">
            <a href="/" className="merek">{p.nama}</a>
            <nav aria-label="Menu utama">
              <ul>
                {menu.map((m) => (
                  <li key={m.href}><a href={m.href}>{m.label}</a></li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main id="utama">{children}</main>
        <footer className="kaki">
          <div className="wadah"><p>© {new Date().getFullYear()} {p.nama}</p></div>
        </footer>
      </body>
    </html>
  )
}
