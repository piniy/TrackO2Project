# D7 · Navigasi Edukasi

**Keputusan** — [edukasi.html](../../edukasi.html) menjadi halaman pengantar kampanye dan pengarah ke fitur lain. Bacaan panjang, daftar lengkap materi, eksperimen dan kalkulator berada di tujuan masing-masing. Susunan dan teks berikut merupakan usulan.

## Halaman masuk

1. Pertahankan satu tautan Edukasi di [header utama](../../src/components/header.html). Buka halaman ini saat dipilih. Pertahankan akses langsung ke Games, CarbsCulator, aplikasi dan akun.
2. Gunakan satu H1 **Pakai AI, pahami jejaknya.** Di bawahnya, “Belajar menyusun prompt dan mencoba simulasi energi, air, serta emisi.” Gunakan ilustrasi perjalanan prompt yang sudah tersedia jika mendukung isi.
3. Tampilkan satu aksi utama **Mulai belajar** menuju pelajaran pengantar yang tersedia. Saat ada riwayat yang valid, ganti menjadi **Lanjutkan belajar** dengan judul pelajaran. Jika riwayat hilang atau usang, kembali ke aksi awal. Tautan **Lihat semua course** tetap tersedia.
4. Tampilkan pilihan berikut sebagai navigasi langsung. Gunakan judul dan tindakan singkat. Hindari eyebrow, statistik dekoratif dan uraian berulang. Tampilkan tujuan hanya jika sudah bisa dibuka.

| Tujuan | Isi | Akses saat transisi |
| --- | --- | --- |
| Course | Katalog jalur, pencarian, filter dan daftar bab | Pertahankan akses ke enam artikel dan filter hingga penggantinya siap |
| Latihan | Pilih tugas, misalnya Susun prompt, dengan tautan ke materi terkait | Gunakan kasus yang sama dengan course. Games tetap memakai [rute sendiri](../../game.html) |
| Eksperimen | Perbandingan energi, emisi dan air | Gunakan kembali visualisasi yang sudah ada, tautkan [CarbsCulator](../../kalkulator.html) untuk perhitungan lanjutan |
| Referensi | Sumber ilmiah dan metodologi | Pertahankan [Referensi](../../referensi.html). Video terkurasi tetap kontekstual di course |

## Navigasi dan pemulihan

- Dari katalog, buka ringkasan course lalu pelajaran. Pengguna boleh langsung membuka latihan atau eksperimen lewat URL. Tombol kembali memulihkan pilihan, filter dan posisi asal tanpa memaksa lewat hero.
- Sebelum memindahkan konten lama, petakan tautan masuk seperti #jejak-ai, #pahami, #pilih dan #kalkulator-edukasi. Sediakan target atau tautan pengganti yang berfungsi untuk setiap fragmen. Jangan hilangkan materi saat tujuan baru belum siap.
- **Menu akun** menampilkan Masuk dan Daftar untuk tamu, serta Profil dengan Dashboard dan Keluar setelah masuk. Saat memeriksa sesi, jangan tampilkan status tamu sesaat. Jika gagal, berikan Coba lagi tanpa menghalangi materi publik.
- Dari pelajaran, Masuk atau Daftar membawa pengguna kembali ke pelajaran semula setelah berhasil. Jika dibuka langsung, gunakan Dashboard. Batal kembali ke konteks awal. Gunakan tujuan internal yang diizinkan saja. Lihat [rencana akun](ACCOUNT.md).
- Pada ponsel, utamakan judul, aksi dan pilihan tujuan dalam satu kolom. Pertahankan akses keyboard, fokus saat menu ditutup, bahasa yang tersedia dan pengaturan gerak. Arah visual mengadaptasi [web.dev Learn](https://web.dev/learn) untuk katalog dan [React Learn](https://react.dev/learn) untuk pengalaman membaca.

## Kriteria tinjauan

Uji pengunjung baru, pengunjung kembali, sesi kedaluwarsa, riwayat usang, akun offline, tautan langsung dan URL lama. Periksa desktop dan ponsel, keyboard dan sentuhan, ID/EN serta regresi opsi 中文 di header lama. Uji alur mulai, lanjut, login, batal dan kembali.

## Status implementasi

Tiket 02 dan 03 tersedia untuk tinjauan. [Hero dan katalog Edukasi](../../edukasi.html#course) memakai Vite, Alpine, dan komponen pencarian yang sudah ada. Tautan kembali dari pelajaran membawa kata kunci pencarian ke katalog. Halaman Edukasi menyediakan ID, EN, dan 中文. **Lanjutkan belajar** membaca ID dan versi pelajaran serta bagian terakhir yang tersimpan di browser. Saat riwayat tidak valid atau penyimpanan tidak tersedia, hero menampilkan **Mulai belajar**. Riwayat ini digunakan untuk posisi baca, sementara pilihan latihan dikelola oleh sesi halaman.

Seluruh 92 tes otomatis dan build produksi lulus untuk tiket 03. Uji Chromium pada 360 px dengan emulasi sentuhan dan 1280 px dengan keyboard memeriksa pencarian, buka pelajaran dan kembali dengan kata kunci, lanjutkan ke bagian peminjaman buku, fallback riwayat usang, dan akses saat penyimpanan diblokir. Uji tiket 02 juga mencakup opsi 中文, enam artikel, fragmen lama serta lebar halaman. Server sesi lokal tidak aktif saat pengujian. Penerimaan pengguna, pembaca layar, dan perangkat fisik belum diuji.

[Eksperimen energi](../../edukasi.html#eksperimen-energi) memakai rerata Tabel 2 Luccioni dkk. Prediksi dibuka sebelum hasil, lalu pengguna hanya mengubah jumlah gambar. [Eksperimen karbon dan air](../../edukasi.html#eksperimen-karbon-air) memakai faktor simulasi dan mesin CarbsCulator. Uji Chromium pada kedua ukuran di atas memeriksa angka acuan, pemulihan dari jumlah tidak valid, perubahan satu variabel, serta perbedaan faktor air kosong dan nol. Seluruh 96 tes otomatis dan build produksi lulus untuk tiket 05. Hasil ini menguji perhitungan dan interaksi simulasi.

[Latihan urutan permintaan](../../edukasi.html#urutkan-permintaan) memeriksa hubungan antar langkah dan pemakaian energi. Kedua urutan komputasi dan pendinginan diterima. Uji Chromium pada 360 px dengan emulasi sentuhan dan 1280 px dengan keyboard mencakup urutan salah, revisi, langkah energi, dan kelulusan. Seluruh 98 tes otomatis dan build produksi lulus untuk tiket 06.
