# Panduan
## GitHub dan Vercel
1. Ekstrak ZIP.
2. GitHub: New repository > uploading an existing file > pilih index.html, manifest.webmanifest, icon-192.png, icon-512.png, vercel.json, README.md > Commit. Folder source opsional (upload dari laptop).
3. Vercel: Add New > Project > pilih repo > Framework Preset: Other > Build Command dan Output Directory kosong > Deploy.
## Pasang sebagai aplikasi (fullscreen landscape otomatis)
Buka link Vercel di Chrome Android > menu titik tiga > Instal aplikasi (atau Tambahkan ke layar utama) > buka dari ikon.
## APK (opsional)
Buka pwabuilder.com > masukkan link Vercel > Package for stores > Android > unduh. Agar bilah alamat hilang, unggah assetlinks.json dari paket itu ke repo dengan nama .well-known/assetlinks.json (GitHub: Add file > Create new file).

## Build
Dari folder utama: `python source/build.py` (hasil: index.html). Di Vercel Build Command dan Output Directory tetap kosong. Tidak ada environment variable.
## Memperbarui versi
Ubah source/, jalankan uji dan build, lalu commit index.html. Vercel deploy ulang otomatis.
## Masalah umum
- Layar kosong: cek internet/pemblokir ke cdnjs.cloudflare.com, lihat Console browser.
- 404: pastikan index.html ada di root repository.
- Versi lama masih tampil: muat ulang paksa atau hapus cache situs (menghapus data situs juga menghapus save).
