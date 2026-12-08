# Kopi Robusta Dampit — Website Statis

Landing page produk Kopi Robusta Dampit (Malang) dengan warna utama `#FF4B33`.

## Struktur
- `index.html` — halaman utama
- `style.css` — gaya & tema warna
- `script.js` — interaksi (menu mobile, filter produk, slider testimoni, form pesan via WhatsApp)
- `.github/workflows/pages.yml` — deploy otomatis ke GitHub Pages

## Kustomisasi
- Nomor WhatsApp: ubah `WA_NUMBER` di `script.js`
- Harga/produk: edit bagian `#produk` di `index.html`
- Warna: ubah `--primary` di `style.css`

## Deploy
Push ke branch `main`. Di repo GitHub buka **Settings → Pages → Source: GitHub Actions**.
