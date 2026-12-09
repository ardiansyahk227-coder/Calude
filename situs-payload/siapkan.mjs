// Persiapan sekali jalan di komputer baru: npm run siapkan
// 1) membuat berkas .env (pengaturan rahasia) bila belum ada
// 2) mengisi dasbor dengan isi awal
import { existsSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { execSync } from 'node:child_process'

if (!existsSync('.env')) {
  writeFileSync('.env', `DATABASE_URL=file:./situs.db\nPAYLOAD_SECRET=${randomBytes(24).toString('hex')}\n`)
  console.log('✓ Berkas .env dibuat (jangan dibagikan ke siapa pun).')
} else {
  console.log('• Berkas .env sudah ada, tidak diubah.')
}
execSync('npm run isi-awal', { stdio: 'inherit' })
console.log('\nSiap! Sekarang jalankan:  npm run dev\nLalu buka http://localhost:3000/admin untuk membuat akun admin.')
