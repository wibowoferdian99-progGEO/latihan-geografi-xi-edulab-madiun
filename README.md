# GeoReady XI

## Bahan Materi dan Latihan Soal Geografi Kelas 11 Edulab Cabang Madiun

GeoReady XI adalah media belajar mandiri Geografi Kelas XI Semester 1. Cakupan disusun berdasarkan silabus dan lesson plan Edulab yang diberikan.

## Isi pembelajaran

- **80 soal pilihan ganda**, mempertahankan 70 soal awal dan menambahkan 10 soal studi kasus baru. Delapan soal tambahan menggunakan foto, dua menggunakan konteks naratif. Soal baru mencakup posisi maritim, kehutanan, pertambangan, konservasi flora-fauna, bioma, mangrove, pertanian, energi, dan ketahanan pangan.
- **10 soal esai studi kasus**, dilengkapi garis besar jawaban dan rubrik evaluasi mandiri.
- **10 soal pilihan ganda studi kasus tambahan** tersedia melalui tombol “+ 10 Studi Kasus” pada website. Foto bersumber dari Wikimedia Commons dengan lisensi Creative Commons, serta nama fotografer, lisensi, dan halaman sumber dicantumkan di dekat foto.
- **Buku Saku Geografi**, berisi 51 kata kunci dan pasangan konsepnya.
- **Rangkuman materi**, terdiri dari 23 subbab dalam empat bab, dengan navigasi bab, subbab, serta pencarian materi.
- **Pendukung visual**, berupa tabel, diagram alur, garis waktu, kartu konsep, serta foto asli dengan atribusi dan tautan lisensi.
- **Penyimpanan lokal**, progres latihan dan jawaban esai disimpan di browser/perangkat siswa. Tidak ada dashboard tutor atau server penyimpan jawaban.

## Cakupan bab

1. **Posisi Strategis Indonesia sebagai Poros Maritim Dunia**
   Letak, luas, dan batas wilayah; karakteristik daratan dan perairan; sejarah transportasi; jalur transportasi dan perdagangan internasional; potensi poros maritim; sumber daya kelautan.

2. **Pengelolaan Sumber Daya Alam di Indonesia**
   Klasifikasi SDA; potensi dan persebaran kehutanan, pertambangan, kelautan, dan pariwisata; AMDAL; pembangunan berkelanjutan; pemanfaatan SDA.

3. **Flora dan Fauna Indonesia dan Dunia / Keanekaragaman Hayati**
   Pengertian dan arti penting flora fauna; ragam, dinamika, dan permasalahan; faktor persebaran; bioma dunia; persebaran flora fauna Indonesia dan dunia; konservasi in situ dan ex situ; pemanfaatan.

4. **Ketahanan Pangan, Industri, dan Energi**
   Pengertian dan pilar ketahanan pangan; potensi serta persebaran sumber daya pangan; industri dan bahan bakunya; energi baru dan terbarukan; pengelolaan sumber daya.

## Berkas repository

- `index.html`: halaman pemuat aplikasi.
- `geoready-bundle.gz.b64` dan `geoready-bundle-02.b64` sampai `geoready-bundle-08.b64`: bagian paket aplikasi terkompresi yang dibaca oleh halaman pemuat. Jangan hapus atau ubah nama file ini.
- `CREDITS.md`: kredit foto dan lisensi.
- `case-study-xi.js`: modul tambahan 10 soal pilihan ganda studi kasus, termasuk 8 soal dengan foto.

Paket aplikasi disusun sebagai satu halaman mandiri agar dapat diterbitkan di GitHub Pages tanpa proses build atau dependensi server.

## Menerbitkan melalui GitHub Pages

1. Buka tab **Settings** pada repository.
2. Pilih **Pages** pada menu samping.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch **main** dan folder **/(root)**, kemudian klik **Save**.
5. Tunggu hingga alamat website muncul pada bagian GitHub Pages. Pastikan seluruh berkas bundle tetap berada di root repository.

## Menjalankan secara lokal

Buka folder hasil unduhan, lalu jalankan server lokal dari direktori tersebut:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000` melalui browser modern. Website memerlukan koneksi internet untuk memuat foto eksternal.

## Catatan penggunaan

Materi disusun sebagai bahan pembelajaran dari silabus dan lesson plan yang diberikan. Guru atau tutor tetap perlu meninjau kesesuaian istilah, angka, dan contoh dengan target pembelajaran sebelum digunakan sebagai asesmen resmi.