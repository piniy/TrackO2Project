# Roadmap Edukasi TraCkO₂

Urutan usulan pengembangan. Status operasional ada di [memo](PROGRESS.md). Urutan membangun fitur boleh berbeda dari [urutan belajar](docs/education/CURRICULUM.md).

| Urutan | Hasil bagi pengguna | Syarat untuk menutup tahap |
| --- | --- | --- |
| F01 · Pelajaran pertama | Membaca satu pelajaran dan memperbaiki prompt tanpa login | [S01](docs/education/F01-S01.md) lolos, alur ID/EN diuji di desktop dan ponsel, pengguna menerima hasil |
| F02 · Jalur belajar | Masuk lewat [hero dan navigasi Edukasi](docs/education/NAVIGATION.md), memilih course dan kembali ke bacaan terakhir | Tautan lama dan baru, navigasi kembali, pencarian dan progres lokal berjalan termasuk saat penyimpanan ditolak |
| F03 · Eksperimen lingkungan | Memprediksi hasil, mengubah satu variabel dan menjelaskan selisih | Hasil cocok dengan acuan untuk input sama, asumsi terlihat, data kosong tidak dianggap nol |
| F04 · Perluasan materi | Menyelesaikan rangkaian course dengan praktik dan video terkurasi | Setiap tujuan punya latihan, sumber dan padanan bahasa, materi tetap utuh tanpa video |
| F05 · Akun | Masuk, mendaftar, atau batal dari akun Edukasi baru dan kembali ke pelajaran | Uji [Supabase Auth paket Free](docs/education/ACCOUNT.md) dengan dua akun fiktif. Verifikasi kode email, sesi, keluar, dan akses tamu. |
| F06 · Progres akun | Melanjutkan belajar lintas perangkat jika memilih masuk | Pemisahan akun, penggabungan progres tamu, konflik dan gagal sinkron diuji |

Untuk F01, batasi perubahan fondasi UI pada kebutuhan pelajaran pertama. Tinjau shadcn/ui di [rancangan integrasi](docs/education/ARCHITECTURE.md). Tunda penilaian otomatis dengan model, personalisasi dari Tracker, sertifikat dan laboratorium terpisah sampai ada kebutuhan yang jelas.

Gunakan [audit dan panduan pengembangan UI](docs/UI-DEVELOPMENT.md) saat memilih pola komponen, menyederhanakan konten, atau mengubah styling global untuk story yang sedang dikerjakan.
