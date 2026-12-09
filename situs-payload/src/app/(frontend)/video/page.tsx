import { ambilVideo } from '@/lib/data'
import { KartuVideo } from '@/components/Kartu'

export const metadata = { title: 'Video' }

export default async function HalamanVideo() {
  const daftar = await ambilVideo()
  return (
    <section className="bagian">
      <div className="wadah">
        <div className="bagian-kepala"><div><p className="kecil">Karya</p><h1>Video</h1></div></div>
        {daftar.length > 0 ? (
          <div className="kisi">{daftar.map((v) => <KartuVideo key={v.id} v={v} />)}</div>
        ) : (
          <p>Karya video akan segera ditambahkan.</p>
        )}
      </div>
    </section>
  )
}
