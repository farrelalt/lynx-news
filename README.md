# Lynx News

Buka `index.html` di browser (atau pakai Live Server di VS Code).

## Struktur
- `index.html` — beranda & halaman kategori
- `article.html` — template halaman berita (jangan diubah, otomatis dari data)
- `js/data.js` — **SEMUA ISI WEBSITE ADA DI SINI** (nama, kategori, footer, berita)
- `js/layout.js` — header, menu, footer
- `js/home.js` / `js/article.js` — mesin tampilan (biasanya tidak perlu diedit)
- `css/style.css` — tampilan; ganti warna di variabel `--brand` paling atas
- `assets/images/` — taruh semua foto di sini

## Menambah berita
1. Buka `js/data.js`, cari `const NEWS`.
2. Copy satu blok `{ slug: ..., ... }`, tempel PALING ATAS, ganti isinya.
   `slug` harus unik (huruf kecil, pakai tanda `-`).
3. Taruh foto di `assets/images/` dan isi nama filenya di `image`.
4. Isi `content` dengan paragraf (teks biasa), `{ h: "..." }` sub judul,
   `{ quote: "..." }` kutipan, `{ list: [...] }` poin, `{ image, caption }` foto.

Berita terbuka lewat `article.html?p=<slug>`, kategori lewat `index.html?k=<Kategori>`.

## Mengubah kategori / footer / nama
Edit objek `SITE` di `js/data.js`. Nama kategori di `SITE.categories`
harus sama persis dengan `category` di tiap berita.
