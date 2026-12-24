# Data Center Simulator 3D
Simulasi bisnis data center di browser (Three.js 0.128.0 dari cdnjs, butuh internet).

## Fitur
Data center lantai 1, kantor IT lantai 2, lift. Rak, server, kabel, network port, teknisi patroli, staf IT, hosting, domain, donasi, mining simulasi, AI Chatbot (4 rak, 16 server, $20,000), rapat lewat tombol merah, obrolan karyawan, autosave dengan backup.

Baru: Rak DC + Port ($2,500, tiap rak dianggap satu Data Center, port A/B, kabel jumper antar rak DC), rak boleh berdempetan, audio kipas mengikuti jarak dan lantai, menu PC Saham Perusahaan (simulasi) dengan investor.

## Persyaratan
Browser modern dengan WebGL dan internet. Edit/build: Python 3 dan Node.js.

## Menjalankan
Tidak perlu instalasi dependensi. Jalankan `python -m http.server` di folder utama, lalu buka http://localhost:8000.

## Struktur
`index.html` hasil build, `source/src/` kode (fitur baru di `dc.js`), `source/assets/` aset, `source/tests/` uji logika.

## Kontrol
Joystick/WASD jalan, geser untuk melihat, E aksi, Q taruh, C jongkok, R putar, 1-5 inventory, Esc jeda.

## Edit dan build
Kode di source/. Uji logika: node source/tests/smoke.js. Build: python source/build.py.

## Belum ada
Beri tugas dan Follow Me, teknisi ikut rapat dan naik lift (antrean NPC), upgrade dan pelanggan AI, laptop portabel, insiden siber, antena, model GLB, file audio, APK.
