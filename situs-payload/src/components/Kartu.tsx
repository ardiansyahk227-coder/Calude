import type { Video, Tulisan } from '@/payload-types'
import { gambar, idYouTube, platform, tanggalID } from '@/lib/data'

export function KartuVideo({ v }: { v: Video }) {
  const id = idYouTube(v.tautan)
  const meta = [v.jenis, v.tahun, v.peran && `Peran: ${v.peran}`].filter(Boolean)
  return (
    <article className="kartu kartu-video">
      <a href={v.tautan} target="_blank" rel="noopener" className="sampul" aria-label={`Tonton ${v.judul} di ${platform(v.tautan)}`}>
        {id ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
        ) : (
          <span className="sampul-kosong">{platform(v.tautan)}</span>
        )}
        <span className="putar" aria-hidden="true">▶</span>
      </a>
      <div className="isi">
        {meta.length > 0 && <p className="meta">{meta.join(' · ')}</p>}
        <h3><a href={v.tautan} target="_blank" rel="noopener">{v.judul}</a></h3>
        {v.ringkasan && <p>{v.ringkasan}</p>}
        <p className="tautan-kecil">Tonton di {platform(v.tautan)} ↗</p>
      </div>
    </article>
  )
}

export function KartuTulisan({ t }: { t: Tulisan }) {
  const luar = !!t.tautanLuar
  const href = luar ? t.tautanLuar! : `/tulisan/${t.slug}`
  const meta = [t.tempatTerbit, tanggalID(t.tanggal)].filter(Boolean)
  const sampul = gambar(t.sampul)
  const tautanProps = luar ? { target: '_blank', rel: 'noopener' } : {}
  return (
    <article className={`kartu kartu-tulisan${t.unggulan ? ' unggulan' : ''}`}>
      {sampul?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="gambar" src={sampul.url} alt={sampul.alt} loading="lazy" />
      )}
      {t.unggulan && <p className="label">Tulisan unggulan</p>}
      {meta.length > 0 && <p className="meta">{meta.join(' · ')}</p>}
      <h3><a href={href} {...tautanProps}>{t.judul}</a></h3>
      {t.ringkasan && <p>{t.ringkasan}</p>}
      <p className="tautan-kecil">Baca tulisan{luar ? ' ↗' : ' →'}</p>
    </article>
  )
}
