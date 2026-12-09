import { defineConfig } from 'astro/config';

// Setelah domain dipilih, isi alamatnya di sini, misalnya: site: 'https://ardiansyahk.id'
export default defineConfig({
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
