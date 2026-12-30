# Petualangan Pulau Ilmu
Jalankan: klik dua kali index.html.

## GitHub Pages
Buat repository Public kosong di github.com. Buka terminal DI FOLDER INI (ls/dir harus menampilkan index.html):
    git init
    git add .
    git commit -m "Upload pertama"
    git branch -M main
    git remote add origin https://github.com/USERNAME/NAMA-REPO.git
    git push -u origin main
Password diisi Personal Access Token. Lalu Settings > Pages > Deploy from a branch > main / (root).

## Ganti gambar
Simpan gambar peta 2:1 sebagai assets/images/papan.jpg. Jika tidak ada, warna bawaan dipakai.

## Tambah soal
Edit array B di index.html: soal|benar|salah|salah|pembahasan.

## Uji
Coba 1-4 pemain, kelas 1 dan 6, satu dan semua mapel, muat ulang (LANJUTKAN), dan tampilan HP.

## Tampilan 3D
Berkas js/dunia3d.js memakai Three.js dari cdnjs (perlu internet). Jika gagal dimuat, game memakai papan 2D.
