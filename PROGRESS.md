# Status TraCkO₂

**Tiket 14 — Akun Edukasi baru · In Review.** Pengguna menerima alur akun pada pratinjau dengan [Supabase hosted](docs/education/ACCOUNT.md). Supabase mencatat email terverifikasi dan sesi masuk. Uji Chrome dengan Supabase lokal dan Mailpit lulus untuk daftar, masuk, penolakan kode keliru, kembali ke pelajaran, dan keluar. Tiket 01–13 tersedia untuk penerimaan pengguna.

**Bahasa web** — Bahasa Indonesia (ID), English (EN), dan Mandarin Sederhana (简体中文, zh-CN). Terapkan pada materi, navigasi, instruksi, dan umpan balik baru. [Arah produk](docs/education/PRODUCT.md).

## Tiket pengembangan

Satu berkas per tiket di [backlog Edukasi](.scratch/edukasi/issues). Setiap berkas memuat dependensi dan kriteria penerimaan.

| Tiket | Lingkup | Status |
| --- | --- | --- |
| [01](.scratch/edukasi/issues/01-susun-prompt.md) | Pelajaran Susun prompt | Implementasi tersedia, penerimaan ditunda |
| [02](.scratch/edukasi/issues/02-katalog.md) | Katalog | Implementasi tersedia, penerimaan ditunda |
| [03](.scratch/edukasi/issues/03-lanjutkan.md) | Lanjutkan belajar | Implementasi tersedia, penerimaan ditunda |
| [04](.scratch/edukasi/issues/04-eksperimen-energi.md)–[05](.scratch/edukasi/issues/05-eksperimen-karbon-air.md) | Eksperimen energi, karbon dan air | Implementasi tersedia, penerimaan ditunda |
| [06](.scratch/edukasi/issues/06-urutan-permintaan.md) | Urutan permintaan | Implementasi tersedia, penerimaan ditunda |
| [07](.scratch/edukasi/issues/07-pilih-alat.md) | Pilih alat | Implementasi tersedia, penerimaan ditunda |
| [08](.scratch/edukasi/issues/08-course-permintaan.md)–[13](.scratch/edukasi/issues/13-course-kebiasaan.md) | Enam course | Implementasi tersedia, penerimaan ditunda |
| [14](.scratch/edukasi/issues/14-akun-kembali.md) | Akun kembali ke pelajaran | In Review |
| [15](.scratch/edukasi/issues/15-akun-transisi.md)–[16](.scratch/edukasi/issues/16-sinkronisasi.md) | Lingkungan akun Edukasi baru dan sinkronisasi | Backlog |

## Konteks

**D7 — Navigasi Edukasi.** Halaman utama Edukasi menjadi [pengantar dan navigasi](docs/education/NAVIGATION.md). [Simulasi lokal dan MDX tanpa admin](docs/education/ARCHITECTURE.md) sudah dipilih. [Pedoman course](docs/education/COURSE_MODELS.md) dan [jalur belajar](docs/education/CURRICULUM.md) masih berupa usulan.

Halaman [Edukasi](edukasi.html) saat ini memakai artikel, visualisasi, tautan ke permainan dan kalkulator. Enam bacaan awal ada di [articles.js](src/content/articles.js). [Verifikasi terdahulu](docs/verification-education-campaign-2026-10-27.md) membahas halaman lama. Efektivitas latihan, penggunaan pada perangkat nyata dan integrasi progres akun belum diuji untuk rancangan ini.

[Akun dan database](docs/education/ACCOUNT.md) — pratinjau web menggunakan proyek Supabase Edukasi hosted. Panduan konfigurasi memuat variabel build Vercel dan template OTP.

**Fondasi** — [pertahankan Vite](docs/education/ARCHITECTURE.md) untuk tahap awal. Belum ada perbandingan performa dengan Next.js.

**Berikutnya** — rilis versi workspace yang disetujui pengguna dan periksa rute serta konfigurasi akun di domain produksi. Urutan pekerjaan lanjutan ada di [roadmap](ROADMAP.md).
