export function tautanValid(v: unknown): true | string {
  if (typeof v !== 'string' || !v) return 'Tautan wajib diisi.'
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:' ? true : 'Tautan harus diawali https://'
  } catch {
    return 'Tautan harus lengkap, diawali https://'
  }
}

export function buatSlug(teks: string): string {
  return teks
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}
