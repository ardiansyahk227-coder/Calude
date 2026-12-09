import { notFound, redirect } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { payload, gambar, tanggalID } from '@/lib/data'

async function cari(slug: string) {
  const r = await (await payload()).find({
    collection: 'tulisan',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    depth: 1,
    limit: 1,
  })
  return r.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = await cari((await params).slug)
  return t ? { title: t.judul, description: t.ringkasan ?? undefined } : {}
}

export default async function HalamanArtikel({ params }: { params: Promise<{ slug: string }> }) {
  const t = await cari((await params).slug)
  if (!t) notFound()
  if (t.tautanLuar && !t.isi) redirect(t.tautanLuar)
  const sampul = gambar(t.sampul)
  const meta = [t.tempatTerbit, tanggalID(t.tanggal)].filter(Boolean)
  return (
    <section className="bagian">
      <article className="wadah artikel">
        <a className="kembali" href="/tulisan">← Semua tulisan</a>
        {meta.length > 0 && <p className="meta">{meta.join(' · ')}</p>}
        <h1>{t.judul}</h1>
        {t.ringkasan && <p className="ringkas-blog">{t.ringkasan}</p>}
        {sampul?.url && (
          <div className="sampul-artikel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sampul.url} alt={sampul.alt} />
          </div>
        )}
        {t.isi && <div className="isi-artikel"><RichText data={t.isi} /></div>}
        {t.tautanLuar && (
          <p><a className="tombol" href={t.tautanLuar} target="_blank" rel="noopener">Baca di {t.tempatTerbit || 'sumber asli'} ↗</a></p>
        )}
      </article>
    </section>
  )
}
