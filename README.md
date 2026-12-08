# Cineva Group - Website Company Profile

Next.js 14 (App Router) + React 18 + TypeScript. Tema cerah dengan aturan warna 60-30-10, dua bahasa (Indonesia & English). Ajakan utama: berkontribusi sesuai CONTRIBUTING.md Cineva Stream.

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Opsional: buat `.env.local` berisi `NEXT_PUBLIC_SITE_URL=https://domain-anda.com` agar sitemap, robots, dan OG image memakai domain asli.

## Struktur
- `lib/content.ts` : SEMUA teks (id & en). Ubah teks di sini saja.
- `lib/site.ts` : semua URL (GitHub org, cineva.primadev.id, Releases).
- `app/globals.css` : design token + gaya. Token warna ada di atas file.
- `components/` : Navbar, Hero, Stats, Reasons, Bento, Work (frame Cineva Stream), TechMarquee, Join, Faq, CtaBanner, Footer.
- `public/` : logo, ikon, screenshot Cineva Stream (`screens/`), OG image.

## Aturan warna 60-30-10
- 60% netral: `--bg #F6F8FD`, `--surface #FFFFFF`
- 30% biru Cineva (dari logo): `--blue #0B4DFF`, `--navy #0A1F6E`, `--sky #00B8FF`
- 10% aksen amber: `--amber #FF9500` (tombol utama, tab aktif, badge kecil)

## Catatan
- Bahasa terdeteksi dari browser lalu disimpan di localStorage.
- Link GitHub organisasi diasumsikan `https://github.com/cineva-stream`; ganti di `lib/site.ts` bila berbeda.
