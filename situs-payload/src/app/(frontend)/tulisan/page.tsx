import { ambilTulisan, ambilProfil } from '@/lib/data'
import { KartuTulisan } from '@/components/Kartu'

export const metadata = { title: 'Tulisan' }

export default async function HalamanTulisan() {
  const [daftar, p] = await Promise.all([ambilTulisan(), ambilProfil()])
  return (
    <section className="bagian">
      <div className="wadah">
        <div className="bagian-kepala">
          <div><p className="kecil">Karya</p><h1>Tulisan</h1></div>
          {p.blogTautan && <a href={p.blogTautan} target="_blank" rel="noopener">Blog {p.blogNama} ↗</a>}
        </div>
        {daftar.length > 0 ? (
          <div className="kisi">{daftar.map((t) => <KartuTulisan key={t.id} t={t} />)}</div>
        ) : (
          <p>Tulisan akan segera ditambahkan.</p>
        )}
      </div>
    </section>
  )
}
