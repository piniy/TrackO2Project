# Panduan kerja TraCkO₂

Baca [status terkini](PROGRESS.md) dahulu. Periksa cabang, perubahan lokal dan sumber yang terkait. Pertahankan pekerjaan lain. Terapkan skill software-development-standard dan research-competition-standard sesuai tahap. Gunakan instruksi terbaru pengguna untuk menentukan mandat.

| Kebutuhan | Acuan utama |
| --- | --- |
| Menjalankan aplikasi dan menemukan kode | [README](README.md) |
| Tujuan, audiens dan pengalaman belajar | [Produk Edukasi](docs/education/PRODUCT.md) |
| Menulis materi dan merancang praktik | [Kurikulum](docs/education/CURRICULUM.md) |
| Memilih pola latihan dan menulis MDX | [Pedoman course dan sumber](docs/education/COURSE_MODELS.md) |
| Memilih pekerjaan | [Roadmap](ROADMAP.md) |
| Menentukan batas integrasi | [Arsitektur Edukasi](docs/education/ARCHITECTURE.md) |
| Menyederhanakan konten, memilih template komponen dan menata tema | [Pengembangan UI](docs/UI-DEVELOPMENT.md) |
| Menafsirkan hasil kalkulator | [Metodologi](METHODOLOGY.md) |

## Aturan UI untuk seluruh proyek

**Langsung ke inti. Jangan menjelaskan antarmuka secara berlebihan.**

- Mulai bagian dengan judul yang menyebut isi atau tugas. Hindari eyebrow dekoratif, slogan pendamping, badge dan subjudul yang mengulang judul. Tampilkan posisi bab sekali di navigasi.
- Setelah judul, langsung tampilkan materi, data, atau aktivitas. Hindari kartu informasi tambahan ketika satu kalimat di dekat kontrol sudah cukup.
- Gunakan kata kerja yang tepat pada tombol. Jika tombol sudah jelas, hapus paragraf yang menyuruh pengguna menekannya.
- Pertahankan label aksesibel, satuan, sumber, batas estimasi, instruksi tugas yang diperlukan, privasi, kesalahan dan cara pulih. Ringkas antarmukanya tanpa memangkas substansi pelajaran.
- Saat review ID dan EN, coba hapus setiap elemen penjelas. Jika pengguna masih tahu apa yang dipelajari, dilakukan, atau diperbaiki, biarkan elemen itu terhapus. Periksa juga ketika layar sempit.
- Tentukan nilai warna literal di [token tema](src/styles/tokens.css). Pakai token semantik sesuai peran di komponen, termasuk untuk latar, teks, fokus dan status. Gunakan skala tema untuk tipografi, jarak dan radius.
- Pakai ikon Lucide untuk kontrol UI. Untuk gambar baru, cari aset yang sesuai dan berizin dahulu. Jika tidak ditemukan, image generation boleh digunakan untuk dekorasi. Catat asal dan lisensi sesuai [panduan aset](docs/asset-sources.md#panduan-aset-baru).

| Hindari | Gunakan |
| --- | --- |
| “PRAKTIK • Saatnya berlatih • Di bagian ini kamu akan berlatih membuat prompt” | “Perbaiki prompt” lalu tampilkan kasusnya |
| “Klik tombol di bawah untuk mencoba kembali” lalu tombol “Coba lagi” | Tombol “Coba lagi” |
| “Jawaban kurang tepat” tanpa arahan | “Jumlah poin belum ditentukan. Tambahkan batasnya.” |

## Cara bekerja

1. Kerjakan satu fitur dan satu story aktif. In Progress dan In Review sama-sama aktif. Ready hanya menyatakan kesiapan. Jangan memulai implementasi dari backlog tanpa mandat.
2. Periksa implementasi, paket, aset berizin dan kemampuan platform sebelum menambah dependensi. Dokumentasikan celah, kompatibilitas, aksesibilitas, biaya dan privasi sesuai risiko. Jangan mengirim data atau menerbitkan perubahan tanpa izin.
3. Mulai perubahan perilaku dengan tes yang gagal sesuai kriteria. Reproduksi bug sebelum memperbaikinya. Ikuti pola modul terdekat, pisahkan logika dari tampilan, gunakan token tema dan kelas semantik. Pertahankan ID/EN dan navigasi keyboard.
4. Tinjau diff dan bukti sesuai dampak. Untuk dokumen cek isi serta tautan. Untuk kode ikuti [perintah repo](README.md), uji perilaku, integrasi dan alur nyata yang terdampak termasuk kegagalan. Catat ukuran layar dan cara input untuk UI. Bedakan simulasi, layanan tiruan, replay dan penggunaan langsung.
5. Perubahan pengalaman pengguna tetap In Review sampai ada keputusan orang yang mencoba. Perbarui story dan memo hanya saat status, bukti, hambatan atau langkah berikutnya berubah. Catatan lama di docs/superpowers adalah riwayat.
