# Publikasi TUNTAS ke GitHub Pages

**Target repository:** `menitinviralsi-sys/menitinviralsi-sys.github.io`  
**Target URL:** <https://menitinviralsi-sys.github.io/>  
**Status paket:** siap diunggah secara manual. Paket ini belum diunggah, belum di-commit, dan belum
diverifikasi sebagai LIVE.

Panduan ini tidak memerlukan Git CLI. Semua langkah dapat dilakukan melalui browser dan antarmuka
GitHub.

## Isi paket

```text
github-pages-release/
  index.html
  PUBLISH_TO_GITHUB.md
  assets/
    css/styles.css
    js/main.js
    favicon.svg
    og-image.png
```

`index.html` harus berada langsung di root repository. Jangan mengunggah folder
`github-pages-release` sebagai satu folder, karena akan menghasilkan
`github-pages-release/index.html` dan situs tidak tampil di URL root.

## Langkah upload

1. Buka repository GitHub:
   <https://github.com/menitinviralsi-sys/menitinviralsi-sys.github.io>

2. Pastikan repository berada pada branch `main`. Jika branch default berbeda, gunakan branch yang
   memang menjadi sumber GitHub Pages dan catat perbedaannya.

3. Klik **Add file**, lalu pilih **Upload files**.

4. Buka folder `github-pages-release` di komputer. Pilih **isi** folder tersebut:
   - `index.html`
   - folder `assets`
   - `PUBLISH_TO_GITHUB.md`

   Jangan memilih folder induk `github-pages-release` itu sendiri.

5. Seret dan lepaskan ketiga item tersebut ke area upload GitHub. Setelah upload, pastikan struktur
   repository terlihat seperti ini:

   ```text
   /
     index.html
     PUBLISH_TO_GITHUB.md
     assets/
       css/styles.css
       js/main.js
       favicon.svg
       og-image.png
   ```

6. Periksa kembali bahwa `index.html` berada di root, bukan di dalam subfolder. Jika GitHub
   menampilkan `github-pages-release/index.html`, batalkan dan ulangi upload dengan memilih isi
   foldernya.

7. Isi pesan commit, misalnya:

   ```text
   Publish TUNTAS landing page
   ```

   Pilih commit langsung ke branch `main`, lalu klik **Commit changes**.

8. Buka **Settings** repository, lalu **Pages** di bagian **Code and automation**.

9. Pada **Build and deployment**, pilih **Source: Deploy from a branch**.

10. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.

11. Buka tab **Actions** atau kembali ke **Settings → Pages** dan tunggu sampai deployment selesai.
    Jangan menganggap situs sudah aktif sebelum status deployment berhasil.

12. Buka <https://menitinviralsi-sys.github.io/> dan verifikasi halaman serta aset berikut:

    - <https://menitinviralsi-sys.github.io/>
    - <https://menitinviralsi-sys.github.io/assets/css/styles.css>
    - <https://menitinviralsi-sys.github.io/assets/js/main.js>
    - <https://menitinviralsi-sys.github.io/assets/favicon.svg>
    - <https://menitinviralsi-sys.github.io/assets/og-image.png>

## Checklist verifikasi setelah upload

- [ ] `index.html` terlihat di root repository.
- [ ] Folder `assets/` terlihat di root repository.
- [ ] Tidak ada folder `github-pages-release/` di dalam repository.
- [ ] GitHub Pages menggunakan **Deploy from a branch → main → /(root)**.
- [ ] Deployment GitHub Pages berstatus berhasil.
- [ ] Halaman utama merespons HTTP 200 melalui HTTPS.
- [ ] CSS, JavaScript, favicon, dan OG image merespons HTTP 200.
- [ ] Navigasi desktop dan mobile berfungsi.
- [ ] Tidak ada error console atau aset yang gagal dimuat.
- [ ] URL baru dinyatakan LIVE hanya setelah semua pemeriksaan di atas berhasil.

## Jika halaman menampilkan 404

1. Tunggu beberapa menit; deployment pertama dapat tertunda.
2. Periksa **Settings → Pages** dan pastikan branch/folder benar.
3. Pastikan `index.html` berada di root, bukan di dalam subfolder.
4. Periksa tab **Actions** untuk melihat error deployment.
5. Jika `assets/` terunggah di lokasi yang salah, perbaiki struktur repository melalui upload ulang.

## Batasan

- Jangan mengunggah backend, Android source, `.env`, credential, database dump, atau dokumentasi
  internal.
- Jangan menambahkan API key, token, password, atau konfigurasi privat ke repository.
- Jangan mengubah visibility repository atau menggunakan force push.
- Jangan menganggap situs LIVE sebelum URL dan seluruh aset diverifikasi melalui HTTPS.
