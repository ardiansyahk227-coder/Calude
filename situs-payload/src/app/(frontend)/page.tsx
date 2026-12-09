import { ambilProfil, ambilVideo, ambilTulisan, ambilLayanan, gambar } from '@/lib/data'
import { KartuVideo, KartuTulisan } from '@/components/Kartu'

export default async function Beranda() {
  const [p, video, semuaVideo, tulisan, semuaTulisan, layanan] = await Promise.all([
    ambilProfil(), ambilVideo(3), ambilVideo(), ambilTulisan(4), ambilTulisan(), ambilLayanan(),
  ])
  const foto = gambar(p.foto)
  const js = p.jejakSistem
  const kontak = [
    p.email && { label: 'Email', nilai: p.email, href: `mailto:${p.email}` },
    p.instagram && { label: 'Instagram', nilai: p.instagram.replace(/^https?:\/\/(www\.)?/, ''), href: p.instagram },
    p.linkedin && { label: 'LinkedIn', nilai: p.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: p.linkedin },
  ].filter(Boolean) as { label: string; nilai: string; href: string }[]

  return (
    <>
      <section className="bagian" id="beranda">
        <div className="wadah beranda">
          <div>
            <h1>{p.nama}</h1>
            {p.peran && <p className="peran">{p.peran}</p>}
            {p.ringkasan && <p className="ringkas">{p.ringkasan}</p>}
            <div className="tombol-baris">
              {video.length > 0 && <a className="tombol" href="#video">Lihat karya</a>}
              {kontak.length > 0 && <a className="tombol garis" href="#kontak">Hubungi saya</a>}
            </div>
          </div>
          {foto?.url && (
            <div className="foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={foto.url} alt={foto.alt} />
            </div>
          )}
        </div>
      </section>

      {video.length > 0 && (
        <section className="bagian" id="video">
          <div className="wadah">
            <div className="bagian-kepala">
              <div><p className="kecil">Karya</p><h2>Video</h2></div>
              {semuaVideo.length > 3 && <a href="/video">Semua video →</a>}
            </div>
            <div className="kisi">{video.map((v) => <KartuVideo key={v.id} v={v} />)}</div>
          </div>
        </section>
      )}

      {(tulisan.length > 0 || p.blogTautan) && (
        <section className="bagian" id="tulisan">
          <div className="wadah">
            <div className="bagian-kepala">
              <div><p className="kecil">Karya</p><h2>Tulisan</h2></div>
              {semuaTulisan.length > tulisan.length ? (
                <a href="/tulisan">Semua tulisan →</a>
              ) : (
                p.blogTautan && <a href={p.blogTautan} target="_blank" rel="noopener">Blog {p.blogNama} ↗</a>
              )}
            </div>
            {tulisan.length > 0 ? (
              <div className="kisi">{tulisan.map((t) => <KartuTulisan key={t.id} t={t} />)}</div>
            ) : (
              <p className="ringkas-blog">
                Catatan dan tulisan saya bisa dibaca di blog <a href={p.blogTautan!} target="_blank" rel="noopener">{p.blogNama}</a>.
              </p>
            )}
          </div>
        </section>
      )}

      {layanan.length > 0 && (
        <section className="bagian" id="layanan">
          <div className="wadah">
            <div className="bagian-kepala"><div><p className="kecil">Yang saya kerjakan</p><h2>Layanan</h2></div></div>
            <ul className="layanan-daftar">
              {layanan.map((l) => (
                <li key={l.id}><h3>{l.judul}</h3>{l.deskripsi && <p>{l.deskripsi}</p>}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bagian" id="tentang">
        <div className="wadah tentang">
          <div><p className="kecil">Profil</p><h2>Tentang</h2></div>
          <div className="teks">
            {p.tentang?.map((x) => <p key={x.id}>{x.teks}</p>)}
            {js?.nama && (
              <div className="sorot">
                <p>
                  <strong>
                    {js.keterangan} {js.tautan ? <a href={js.tautan} target="_blank" rel="noopener">{js.nama}</a> : js.nama}
                  </strong>
                  {js.deskripsi && <>. {js.deskripsi}</>}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {kontak.length > 0 && (
        <section className="bagian" id="kontak">
          <div className="wadah tentang">
            <div><p className="kecil">Mari bekerja sama</p><h2>Kontak</h2></div>
            <ul className="kontak-daftar">
              {kontak.map((k) => (
                <li key={k.label}>
                  <a href={k.href} {...(k.label === 'Email' ? {} : { target: '_blank', rel: 'noopener' })}>
                    <strong>{k.label}</strong><span>{k.nilai}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
