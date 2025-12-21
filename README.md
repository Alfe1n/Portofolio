# Portofolio — Scaffold (Astro + Tailwind + simple Three.js)

Ini adalah scaffold awal proyek portofolio berdasar VRD Anda. Termasuk:

- Astro project skeleton
- Tailwind CSS config
- Komponen: `Navbar`, `Hero` (canvas 3D ringan), `About`, `Projects` (placeholder), `Footer`
- Skrip 3D ringan di `public/js/hero-3d.js` (menggunakan three.js via CDN)
- Placeholder images di `public/images/`
- Contoh schema Sanity di `sanity/schemas/project.js`

Langkah cepat untuk menjalankan (Windows PowerShell):

```powershell
# 1) Instal dependensi
npm install

# 2) Jalankan dev server
npm run dev
```
PS C:\Users\TUF GAMING\OneDrive\Documents\Projects\Portofolio> npm run dev

> portfolio-vrd@0.1.0 dev
> astro dev

Node.js v16.20.2 is not supported by Astro!
Please upgrade Node.js to a supported version: ">=18.20.8"
Catatan & langkah selanjutnya:
- Proyek ini sengaja ringan: three.js di-load via CDN untuk memudahkan setup. Jika mau, kita bisa pindahkan ke dependensi npm.
- Untuk menghubungkan Sanity: jalankan `npm install -g @sanity/cli` lalu `sanity init` di folder terpisah, lalu salin file schema `sanity/schemas/project.js` ke studio Anda.
- Ganti `your-email@example.com` dan upload `cv.pdf` ke `public/` atau tautkan ke hosting file Anda.

Opsional: bootstrap otomatis (PowerShell)
--------------------------------------
Jika Anda ingin alur yang lebih otomatis dan menggunakan Windows PowerShell, ada skrip helper: `scripts/sanity-bootstrap.ps1`.
Skrip ini akan memeriksa keberadaan `sanity` CLI dan environment variables `SANITY_PROJECT_ID` / `SANITY_DATASET`. Jika tidak ada, skrip akan memanggil `sanity init` secara interaktif.

Contoh menjalankan skrip (PowerShell):

```powershell
# pastikan sudah install @sanity/cli
npm i -g @sanity/cli

# (opsional) set env vars jika ingin non-interactive
$env:SANITY_PROJECT_ID = "your-project-id"
$env:SANITY_DATASET = "production"

.
\scripts\sanity-bootstrap.ps1
```


Jika Anda setuju, saya akan:
- Commit scaffold ini (sudah dibuat di workspace),
- Berikutnya saya bisa siapkan langkah otomatis (script) untuk bootstrap Sanity project jika Anda ingin.
