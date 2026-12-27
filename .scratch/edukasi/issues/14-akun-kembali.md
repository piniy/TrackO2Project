# 14 — Masuk atau daftar dan kembali ke pelajaran

**Hasil** — Mulai masuk atau daftar ke akun Edukasi baru melalui kode email Supabase Auth, lalu kembali setelah berhasil atau batal.

**Diblokir oleh** — 01 Selesaikan pelajaran Susun prompt

**Status** — In Review. Pengguna menerima hasil uji akun pada pratinjau dengan [Supabase hosted](../../../docs/education/ACCOUNT.md). Endpoint Auth, formulir akun dan pembatalan ke pelajaran juga lolos di Chrome pada lebar 360 dan 1280 piksel. Pemeriksaan domain produksi masih menunggu deployment.

**Bukti lokal** — Supabase Auth dan Mailpit lokal di Chrome 360 dan 1280 piksel lulus uji daftar, penolakan kode keliru, verifikasi ulang, kembali ke bagian pelajaran, masuk di konteks browser kedua, dan keluar. Perpindahan bahasa ID, EN, dan zh-CN pada halaman akun juga diuji setelah tombol bahasa dipertahankan dalam bahasa aslinya.

**Bukti hosted** — Setelah pengaturan SMTP diperbarui, permintaan kode dari pendaftaran di Chrome mendapat HTTP 200. Formulir menerima delapan digit sesuai konfigurasi hosted dan enam digit untuk lokal. Setelah pengguna mencoba kode hosted, Supabase mencatat email terverifikasi dan sesi masuk.

- [x] Daftar dan masuk memakai Supabase Auth, menolak kode keliru, dan kembali ke pelajaran yang sah. Uji browser lokal dan penerimaan pratinjau dengan hosted tercatat di atas.
- [x] Mode tamu tetap bisa membaca dan berlatih saat akun belum dikonfigurasi. Diuji dengan keyboard di Chrome pada lebar 360 piksel.
