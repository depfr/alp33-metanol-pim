# FS Metanol PIM — ALP Kelompok 33

Website presentasi interaktif studi kelayakan **Pabrik Metanol Berbasis Gas Bumi 1 Mtpa** di PIM, KEK Arun, Lhokseumawe.
Action Learning Program (ALP) PT Pupuk Indonesia (Persero) × SBM ITB.

## Isi
| Tab | Isi |
|---|---|
| Beranda | Ringkasan, video profil 2 menit, molekul navigasi, status aspek, linimasa menuju COD |
| Kerangka Pikir | Alur A–D (Empathize → Define → Ideate → Validate) dan benang merah ke syarat FID |
| Presentasi | Dek Bagian D (hlm. 18–51) dengan animasi, mode presenter, catatan pembicara |
| Simulator | Model arus kas Bab 11 (NPV, IRR, impas) dan pengungkit FID |
| Risiko | Register risiko, heat map, KRI, Monte Carlo |
| Peta 3D | 11 babak: impor, rute kapal, aliran gas Andaman, bobot lokasi, gerbang 2027 |
| Eksplorasi | Game keputusan: lokasi → kapasitas → kontrak → operasi |
| Tanya Jawab | Pertanyaan umum dengan jawaban tim |

## Menjalankan
Buka `index.html` di browser, atau aktifkan **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Mengubah isi
Sumber ada di `src/`. Setelah mengedit, jalankan:
```bash
python3 src/build.py
```

Model 3D pabrik di Bab 6 memakai `lib/pabrik3d.js` (three.js 0.170, lisensi MIT). Sumbernya `src/3d/pabrik3d.js`; setelah diedit, rakit ulang dengan `src/3d/rakit.sh` dan naikkan angka `?v=` di `src/j17_bim.js`.

Video profil di Beranda: `img/video-profil.mp4`, sampulnya `img/video-profil.webp`, kodenya `src/j20_video.js`. Bila video diganti, sesuaikan detik tiap bagian (`data-t`) di `src/p2_body.html`.

## Catatan data
Angka berasal dari Laporan FS V37 (4 Des 2026) dan dek kelompok v1 (7 Des 2026). Angka yang ditandai *ASUMSI* atau *indikatif* (skenario pasar di game, lokasi pesaing, jalur kapal) bersifat ilustratif untuk diskusi.
Logo dan foto Pupuk Indonesia hanya untuk keperluan internal ALP; konfirmasi izin sebelum dibagikan ke publik.

Warna: palet tema terang diatur di blok "TEMA TERANG" pada akhir `src/p2_body.html`. Bagian berfoto, peta, model 3D, dan permainan sengaja tetap gelap.
