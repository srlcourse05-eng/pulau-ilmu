# Upload Pertama ke GitHub Pages (Windows PowerShell)
1. Pasang Git dari https://git-scm.com/download/win (pengaturan bawaan), lalu buka ulang PowerShell. Cek: `git --version`
2. Buat akun di https://github.com
3. Isi identitas (sekali saja):

       git config --global user.name "Nama Anda"
       git config --global user.email "email-akun-github@contoh.com"

4. Di GitHub: + > New repository > nama `petualangan-pulau-ilmu` > **Public** > JANGAN centang README > Create.
5. Ekstrak ZIP (klik kanan > Extract All). Buka folder hasilnya sampai terlihat `index.html`, klik kolom alamat Explorer, ketik `powershell`, Enter. Lalu cek:

       dir

   Harus terlihat `index.html` dan folder `js`. Jika tidak, Anda salah folder.
6. Jalankan satu per satu (ganti USERNAME):

       git init
       git add .
       git commit -m "Upload pertama"
       git branch -M main
       git remote add origin https://github.com/USERNAME/petualangan-pulau-ilmu.git
       git push -u origin main

7. Jika diminta login, pilih masuk lewat browser. Jika diminta Password, tempel Personal Access Token (GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic) > Generate, centang **repo**). Saat ditempel tidak tampak apa pun, itu normal.
8. Di repository: Settings > Pages > Source: Deploy from a branch > **main**, **/ (root)** > Save.
9. Tunggu 1-2 menit, buka https://USERNAME.github.io/petualangan-pulau-ilmu/

## Memperbarui
Timpa file lama di folder yang SAMA (folder `.git` jangan dihapus), lalu:

    git add .
    git commit -m "Pembaruan"
    git push

Kemudian tekan Ctrl+Shift+R di browser.

## Masalah umum
- `remote origin already exists`: `git remote set-url origin ALAMAT`
- Halaman 404: `index.html` harus ada di halaman depan repository.
