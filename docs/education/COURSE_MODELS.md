# Pedoman course TraCkO₂ · v1

Usulan standar penulisan untuk [kurikulum](CURRICULUM.md). Keputusan teknis tahap awal sudah tetap di [arsitektur](ARCHITECTURE.md). Gunakan satu kerangka course dan pilih dari empat pola aktivitas. Nama pola, ID, jumlah pola dan ambang lulus adalah keputusan desain lokal yang masih perlu diuji.

## Satu kerangka untuk semua course

Mulai dari tugas nyata yang ingin dikuasai pengguna. Tulis dahulu kasus akhir dan bukti keberhasilan, kemudian urutkan contoh dan latihan dari yang dibantu sampai mandiri. Dasarnya adalah M. David Merrill, [A Pebble-in-the-Pond Model for Instructional Design](https://itgs.ict.usc.edu/papers/MerrillPebblePI.pdf), bagian First Principles dan gambar 1–2. Artikel membahas tugas utuh dan penerapan pengetahuan. Urutan penulisan di bawah adalah adaptasi untuk pembaca mandiri.

| Tahap | Yang dialami pengguna | Contoh di jalur Susun prompt |
| --- | --- | --- |
| Aktivasi | Hubungkan kasus dengan pengalaman lama | Apa yang hilang dari pesan “Minggu pagi di taman”? |
| Demonstrasi | Amati contoh dan alasan di balik satu keputusan | Bandingkan “pagi” dengan jam 07.00 yang tercantum di catatan. |
| Penerapan | Coba, periksa hasil, revisi dengan bantuan yang berkurang | Susun instruksi pengumuman kerja bakti. |
| Integrasi | Terapkan pada kasus berbeda dan kaitkan dengan kebiasaan nyata | Buat instruksi pengumuman peminjaman buku. Sebelum mengirim pesan berikutnya, cek fakta yang belum pasti. |

Tahap berlaku sepanjang course. Satu pelajaran dapat berisi beberapa tahap. Hindari mencetak nama tahap sebagai judul tambahan di UI. Tugas baru di situs hanya menguji penerapan dalam simulasi. Perubahan kebiasaan perlu pengamatan tersendiri.

## Empat pola aktivitas

Pilih dari tindakan yang menjadi bukti belajar. Satu pelajaran punya satu pola utama. Gunakan kasus baru dengan aturan yang sama untuk tantangan akhir.

| ID | Kapan dipilih | Interaksi | Kriteria keberhasilan |
| --- | --- | --- | --- |
| sequence | Menjelaskan urutan proses | Susun langkah, periksa hubungan, perbaiki | Semua langkah wajib ada dan setiap prasyarat mendahului langkah terkait. Terima urutan alternatif yang sah. |
| build | Menyusun atau memperbaiki instruksi | Pilih, buang atau ubah posisi potongan. Tinjau pratinjau dan revisi. | Semua unsur wajib terpenuhi. Terapkan larangan, konflik dan pengulangan yang dijelaskan di tugas. Urutan bebas kecuali diajarkan. |
| experiment | Menyelidiki sebab dan akibat dalam model | Prediksi, ubah satu variabel, amati hasil, pilih alasan yang cocok | Ada prediksi sebelum hasil, perbandingan terkendali dan alasan akhir sesuai hasil. Prediksi keliru boleh diperbaiki. |
| decision | Memilih tindakan dalam konteks tertentu | Pilih tindakan, lihat konsekuensi, pilih alasan lalu coba alternatif | Pasangan tindakan dan alasan termasuk kombinasi sah untuk kendala kasus. Terima beberapa solusi bila beralasan. |

Pemilihan informasi dan perbaikan prompt adalah variasi build. Kuis singkat boleh menyertai bacaan. Video, diagram, petunjuk dan tantangan akhir tidak memerlukan tipe aktivitas baru. Jika pola belum cukup, jelaskan kemampuan yang tidak dapat diuji, sumber, contoh lolos/gagal dan dampak pada materi lama sebelum merevisi pedoman ini.

## Peta ke kurikulum

| Jalur | Pola utama | Contoh bukti |
| --- | --- | --- |
| 1 · Pahami AI | sequence | Pembaca menempatkan pemrosesan input sebelum penyajian hasil dalam skenario yang diajarkan. |
| 2 · Jejak lingkungan | experiment | Untuk energi tetap, pembaca memilih alasan yang menjelaskan selisih emisi dari dua faktor listrik. |
| 3 · Susun prompt | build | [F01-S01](F01-S01.md) menerima dua susunan berbeda dan menolak klaim tanpa sumber. |
| 4 · Gunakan AI dengan bijak | decision | Untuk jadwal yang harus mutakhir, pembaca memilih pemeriksaan ke sumber resmi dan menjelaskan alasannya lewat pilihan yang tersedia. |
| 5 · Terapkan sehari-hari | decision | Berdasarkan skenario aktivitas fiktif, pembaca memilih perubahan dan indikator untuk memeriksanya. |

## Dasar dan batas referensi

| Sumber dan lokasi | Yang dipakai | Batas penerapan |
| --- | --- | --- |
| Code.org CSP, unit 4, [Variables Investigate](https://studio.code.org/courses/csp-2023/units/4/lessons/2), [Variables Practice](https://studio.code.org/courses/csp-2024/units/4/lessons/3) dan [Variables Make](https://studio.code.org/courses/csp-2023/units/4/lessons/4) | Contoh menelaah, berlatih dan membuat hasil sendiri | Contoh desain pelajaran pemrograman. Potongan prompt dan aturan skornya dirancang untuk TraCkO₂. |
| The Open University, [Using demonstration, bagian 2](https://www.open.edu/openlearncreate/mod/oucontent/view.php?id=64791&section=5), mengulas White dan Gunstone (1992) | Predict–Observe–Explain untuk experiment | Sumber sekunder. Pilihan alasan diskret menggantikan penjelasan terbuka dan hanya menguji pengenalan alasan. |
| [Google Workspace, empat aspek prompt](https://workspace.google.com/resources/ai/writing-effective-prompts/) | Persona, tugas, konteks dan format sebagai bahan ajar | Panduan produk. Persona pemberi jawaban berbeda dari audiens. Untuk F01-S01, fakta wajib dan batas sumber berasal dari kebutuhan pengumuman. Tidak semua prompt memerlukan keempat aspek. |
| [UNESCO, AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students), empat dimensi | Pertimbangan manusia, etika dan pemahaman AI sebagai rujukan pemilihan kasus | Sasaran asli pelajar. Proporsi 25/35/40 dan perluasan ke publik merupakan keputusan kampanye. |
| [Green Software Foundation, Carbon Awareness](https://learn.greensoftware.foundation/carbon-awareness/) dan [metodologi proyek](../../METHODOLOGY.md) | Hubungan sumber listrik dan emisi pada skenario energi tetap | Periksa batas sistem sebelum membandingkan hasil. Angka latihan bukan pengukuran pribadi. |
| [Luccioni dkk., Power Hungry Processing](https://arxiv.org/abs/2311.16863) dan [Li dkk., Making AI Less Thirsty](https://arxiv.org/abs/2304.03271) | Titik awal untuk tugas AI dan air | Sebelum mengutip angka, telusuri tabel, konfigurasi, lokasi, tahun dan satuan. Hindari angka tunggal untuk semua layanan. |

## Kontrak penulisan MDX

Gunakan [MDX](https://mdxjs.com/docs/what-is-mdx/) untuk bacaan dan pemanggilan aktivitas. Simpan kasus, pilihan dan aturan terpisah dari naskah. Gunakan ID yang sama pada ID/EN. Bentuk berikut adalah contoh kontrak penulis, belum ada komponen yang dijalankan.

**Implementasi.** Naskah terbit ada dalam [folder MDX](../../src/content/lessons) dengan berkas ID, EN, dan zh-CN. Pembaca membuat HTML saat build dari naskah Git. `<Chapter id="…">` memakai ID yang sama dalam ketiga bahasa dan urutannya diperiksa terhadap katalog. `<Activity name="…"/>` menautkan pembaca ke latihan yang sudah terdaftar. React dipakai pada langkah build untuk merender HTML. Interaksi latihan memakai Alpine di halaman Edukasi. Enam course dan tautan praktik diuji melalui build Chromium; penerimaan pengguna masih terbuka.

~~~mdx
export const lesson = {
  id: "prompt-announcement",
  course: "prompt",
  pattern: "build",
  outcome: "Memilih fakta yang perlu dipertahankan dalam pengumuman",
  sources: ["google-workspace-prompts"]
}

# Susun pengumuman

Kalau catatan panitia menyebut pukul 07.00, apakah “pagi” cukup jelas?

<Activity caseId="community-cleanup" />
<Activity caseId="library-loan" />
~~~

Untuk setiap kasus, catat tujuan, sumber atau label fiktif, pilihan, aturan, hasil valid, kesalahan dan petunjuk, serta kondisi ulang. Sebelum meninjau materi, cocokkan setiap syarat lulus dengan bagian yang mengajarkannya. Uji minimal satu jawaban sah, satu gagal dan satu revisi. Periksa pilihan kosong, pilih semua, alternatif sah serta kesetaraan bahasa. Bacaan dan praktik tetap dapat diselesaikan tanpa video.
