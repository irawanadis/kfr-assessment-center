# KFR Clinical Assessment & Scoring Center

Web app pemeriksaan dan skoring kedokteran fisik dan rehabilitasi. Bisa dipasang di layar utama HP dan dipakai tanpa internet setelah dibuka sekali sampai selesai mengunduh (sekitar 15 MB).

**Alat bantu belajar dan pencatatan, bukan alat diagnosis.** Isinya belum ditelaah oleh dokter spesialis.

## Bahasa dan ukuran huruf

Tombol **ID EN** mengganti seluruh portal ke bahasa Indonesia atau Inggris. Tombol **A** mengganti ukuran huruf: kecil (bawaan di HP), sedang, dan besar. Kedua pilihan tersimpan di perangkat. Simpan dulu isian yang sedang dikerjakan sebelum mengganti bahasa, karena halaman dimuat ulang. Terjemahan Inggris belum ditelaah penerjemah medis.

## Isi

253 instrumen, termasuk ISNCSCI dan AIS, SCIM III, WISCI II, NIHSS, mRS, ARAT, GCS, CRS-R, FOIS, dan SARA. Hasil ISNCSCI adalah alat bantu belajar. Untuk dokumen resmi, pakai lembar kerja ASIA.

196 instrumen mempunyai letak rujukan di sembilan buku acuan pada tab Referensi: Braddom edisi 7, Kisner edisi 7, Cuccurullo edisi 4, ACSM edisi 12, Cameron edisi 6, Gross edisi 4, 3-Minute Exam, serta dua buku PERDOSRI (2012 dan 2014). Pada 23 instrumen, tab Interpretasi menampilkan angka tiap buku berdampingan. Isi buku tidak disalin, hanya letak, topik, dan ringkasan angkanya.

## Laboratorium 3D

Delapan belas simulasi yang bisa diputar, digerakkan, dan diubah, misalnya siklus jalan, tes ligamen lutut, ortosis, kursi roda, fase menelan, latihan napas, dan uji latih. Buka dari beranda, baris **Laboratorium 3D** di bawah daftar kategori, atau dari halaman instrumen terkait. Enam belas simulasi memakai model 3D, dua memakai gambar potongan (menelan dan kandung kemih). Bentuk dan geraknya disederhanakan untuk belajar.

## Data

Semua isian disimpan hanya di peramban perangkat ini. Tidak ada data yang dikirim ke server. Jangan menulis nama, nomor rekam medis, atau identitas lain. Data dapat dihapus dengan tombol **Hapus semua data** di portal, dan ikut hilang bila data situs di peramban dibersihkan.

Portal di `<nama>.github.io` berbagi ruang penyimpanan peramban dengan aplikasi lain di alamat `<nama>.github.io` yang sama.

## Tampilan

Warna senja (plum, magenta, jingga, dan mint) sama dengan situs OSCE KFR Arsip. Halaman berpindah dengan geseran seperti di iOS. Bila perangkat memakai pengaturan kurangi gerakan, geseran ini mati.

Ikon: [Phosphor Icons](https://github.com/phosphor-icons/core), lisensi MIT, Copyright (c) 2023 Phosphor Icons. Huruf judul: Schibsted Grotesk, SIL Open Font License 1.1, Copyright 2023 The Schibsted-Grotesk Project Authors. Teks lengkap ada di `LISENSI-pihak-ketiga.txt`.

## Memasang di HP

- Android (Chrome): menu tiga titik, lalu **Tambahkan ke layar utama** atau **Instal aplikasi**.
- iPhone (Safari): tombol Bagikan, lalu **Tambah ke Layar Utama**.

## Isi folder

| Berkas | Isi |
|---|---|
| `index.html` | Seluruh portal tanpa gambar |
| `img/` | Gambar materi |
| `sw.js` | Pengatur pemakaian tanpa internet dan pembaruan |
| `manifest.webmanifest`, `icons/` | Nama dan ikon aplikasi |
| `alat/buat.py` | Membuat semua berkas di atas dari portal satu berkas |
| `alat/uji.js` | Uji pemasangan, pemakaian luring, dan pembaruan |

## Memperbarui

```
python3 alat/buat.py Portal_KFR_Assessment_Center.html . alat/ikon-512.png
node alat/uji.js "$PWD"
```

`buat.py` memerlukan Pillow, `uji.js` memerlukan Playwright. Nomor versi di `sw.js` berubah sendiri mengikuti isi, sehingga HP yang sudah memasang akan mendapat versi baru.
