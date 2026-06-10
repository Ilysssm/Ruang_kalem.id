# Ruang Kalem Website

Website statis untuk komunitas Ruang Kalem, berisi akses WhatsApp Community, Instagram, YouTube MBST, Google Drive handbook, booking konsultasi, dan video relaksasi.

## Cara Upload ke GitHub Pages

1. Buka https://github.com dan login.
2. Klik tombol `+` lalu pilih `New repository`.
3. Isi nama repository, misalnya `ruang-kalem-website`.
4. Pilih `Public`.
5. Klik `Create repository`.
6. Di halaman repository baru, klik `uploading an existing file`.
7. Upload semua isi folder ini:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `.nojekyll`
   - folder `assets`
   - `README.md`
8. Klik `Commit changes`.
9. Masuk ke `Settings`.
10. Pilih `Pages`.
11. Pada bagian `Build and deployment`, pilih:
    - Source: `Deploy from a branch`
    - Branch: `main`
    - Folder: `/root`
12. Klik `Save`.

Setelah beberapa menit, GitHub akan memberi link seperti:

`https://username.github.io/ruang-kalem-website/`

Link itulah yang bisa dibagikan ke viewer.

## Custom Domain

Jika ingin memakai `ruangkalem.id`, buka menu `Settings > Pages > Custom domain`, lalu isi:

`ruangkalem.id`

Setelah itu ikuti instruksi DNS dari GitHub.
