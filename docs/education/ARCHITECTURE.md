# Arsitektur Edukasi

## Kondisi awal

[Dependensi](../../package.json) menunjukkan Vite, Alpine.js dan KaTeX. [Edukasi](../../edukasi.html) memakai komponen HTML dan konten lokal. [Layanan akun](../../src/services/account.js) menggunakan API aplikasi. [Routing Vercel](../../vercel.json) meneruskan /auth dan /v1 ke Supabase Edge Function. Dokumentasi [akun](../../README.md) mencakup dashboard dan pairing perangkat. Ketersediaan layanan saat ini belum diuji.

## Keputusan latihan tahap awal

Semua latihan berjalan lokal tanpa LLM atau API AI. Skenario, aturan, masukan dan versi yang sama menghasilkan keluaran yang sama. Gunakan contoh terkurasi untuk prompt terstruktur dan rumus terdokumentasi untuk eksperimen numerik. Untuk [latihan prompt](F01-S01.md), periksa ID potongan terhadap aturan kasus. Teks ID/EN hanya untuk tampilan. Pratinjau dibangun dari pilihan, tanpa parser teks bebas.

## Pengelolaan materi tahap awal

Gunakan MDX di repository dengan peninjauan Git, tanpa dashboard admin atau CMS eksternal. Naskah hanya berasal dari penulis tepercaya. Pisahkan aturan kasus dari naskah dan gunakan komponen yang ditinjau tim. Jangan mengeksekusi input pembaca sebagai MDX. Lihat [pedoman course dan contoh MDX](COURSE_MODELS.md). Integrasi build belum dikerjakan.

## Keputusan tahap awal · Pertahankan Vite

[Konfigurasi saat ini](../../vite.config.js) membangun sepuluh entri HTML, menyusun fragmen bersama, metadata dan materi, serta meneruskan API saat pengembangan. [React dapat dipasang bertahap](https://react.dev/learn/add-react-to-an-existing-project) dan [MDX mendukung Vite](https://mdxjs.com/docs/getting-started/). Latihan berjalan lokal dan layanan akun sudah terpisah. Belum ada kebutuhan yang membenarkan pemindahan seluruh rute ke Next.js.

Uji satu pelajaran dahulu. Pastikan URL dapat dibuka langsung, teks dan metadata tersedia di HTML hasil build, interaksi bekerja setelah halaman dimuat, dan halaman lama tidak ikut memuat dependensi baru. Bandingkan ukuran JavaScript, waktu tampil bacaan dan proses menambah pelajaran dengan kondisi awal. Kompilasi MDX saja belum menjamin HTML statis.

Tinjau kembali [Next.js untuk MDX](https://nextjs.org/docs/app/guides/mdx) jika pembuatan halaman statis per pelajaran dan bahasa mulai membutuhkan banyak kode khusus, atau banyak halaman memerlukan data personal dari server sebelum tampil. Bandingkan pelajaran yang sama sebelum migrasi. Belum ada tolok ukur antar-framework.

## Keputusan yang diusulkan

- **UI.** Prioritaskan [shadcn/ui dengan Vite](https://ui.shadcn.com/docs/installation/vite) sesuai permintaan. Uji React, TypeScript dan Tailwind pada satu halaman terisolasi dahulu. Ini membatasi migrasi, dengan biaya memelihara dua pola rendering sementara. Jangan berikan Alpine dan React kendali atas elemen yang sama. Periksa kebocoran reset CSS ke halaman lama, ukuran hasil build dan kompatibilitas tema.
- **Login dan database.** [Akun Edukasi baru](ACCOUNT.md) memakai Supabase Auth paket Free, konfigurasi proyek terpisah, dan RLS untuk progres per pengguna. Akses publik tersedia tanpa sesi.

## Struktur fitur web yang diusulkan

Vite tetap membangun halaman terpisah. Saat ini banyak entry mengimpor [`main.js`](../../src/main.js), yang memuat CSS berbagai halaman dan mendaftarkan kalkulator, game, edukasi, akun dan animasi halaman sekaligus. Ketika satu fitur perlu berubah, struktur baru sebaiknya membuat lokasi UI, gaya, state dan aturannya mudah ditemukan, serta mengurangi kode fitur yang ikut dimuat di rute lain.

| Tujuan pengguna | Halaman dan kepemilikan |
| --- | --- |
| Mengenal proyek | [Home](../../home.html) memperkenalkan proyek dan mengarahkan ke fitur. Bagian tim tetap menjadi bagian Home. |
| Belajar | [Edukasi](../../edukasi.html) memiliki pengantar, katalog, pelajaran, artikel, grafik pembelajaran dan alur praktik. Eksperimen yang memakai model perhitungan memanggil mesin yang relevan. |
| Menghitung | [CarbsCulator](../../kalkulator.html) memiliki pilihan metode, form, hasil, rumus dan input yang diteruskan antarhalaman. Pertahankan akses ke [rute hasil aktivitas](../../kalkulator-edukasi.html) saat transisi. |
| Bermain | [Games](../../game.html) memiliki hub, kuis dan simulasi pusat data. Skenario, skor, ronde dan umpan balik dimiliki fitur Games. |
| Menggunakan aplikasi | [App](../../android.html) memiliki panduan rilis, unduhan Android/Windows dan bantuan menghubungkan Tracker. [Login](../../login.html) dan [Dashboard](../../dashboard.html) memakai satu layanan akun untuk sesi, riwayat, dan koneksi perangkat. |
| Membaca sumber | [Referensi](../../referensi.html) memiliki katalog sumber dan parameter. Pelajaran dan hasil perhitungan merujuk sumber dari tempat klaim muncul. |

```mermaid
flowchart TD
    Routes["Entry halaman Vite"] --> Shared["Header, footer, bahasa, tema dan ikon"]
    Routes --> Feature["UI, state dan CSS fitur terkait"]
    Feature --> Content["Konten dan sumber yang relevan"]
    Feature --> Science["Mesin perhitungan di src/science"]
    Feature --> Account["Layanan akun saat diperlukan"]
```

- **Entry halaman** menyusun bagian yang dipakai, mendaftarkan fitur Alpine sebelum `Alpine.start()`, dan mengimpor gaya serta JS untuk rute itu. Modul bersama menangani inisialisasi situs, bahasa, navigasi dan tema. Pertahankan perilaku header akun sambil memisahkan UI login dan dashboard dari halaman publik.
- **Modul fitur** menyimpan pengendali interaksi, template dan CSS yang berkembang bersama. Mulai dalam struktur repo sekarang. Saat satu fitur disentuh, dekatkan berkas yang sering berubah bersama dan gunakan CSS yang dibatasi ke fitur. Modul fitur lain memanggil antarmuka yang sudah ada atau menautkan halaman tujuan.
- **Mesin perhitungan, konten, dan akun** memakai lokasi dan tanggung jawabnya sekarang. `src/science/` menyediakan perhitungan dan skenario ilmiah. `src/content/` dan MDX menyimpan naskah serta katalog yang dikonsumsi halaman. [Layanan akun](../../src/services/account.js) mengelola komunikasi layanan dan sesi. Hasil kalkulator dan rumus berbagi keluaran mesin yang sama. Pemeriksaan sesi gagal tetap memungkinkan pembaca membuka materi publik.
- **Tambahkan fitur lewat satu pintu masuk.** Tentukan tugas pengguna, rute atau bagian yang memilikinya, sumber data, dan cara kembali. Tambah dependensi pada entry itu. Masukkan ke header hanya bila fitur menjadi tujuan utama lintas halaman. Inventaris prototipe yang belum terhubung ke halaman sebelum mempromosikannya ke navigasi.

Pendekatan ini menambah sedikit wiring per halaman dan membatasi dampak perubahan. Pindahkan registrasi dan CSS secara bertahap dalam story yang menyentuhnya. Awali dengan pelajaran pertama sesuai roadmap. Bandingkan hasil build dan jalur yang benar-benar memuat modul, serta uji Home, kalkulator, Games, akun, tautan lama dan fungsi saat JS atau sesi gagal. Referensi blok dan styling ada di [panduan UI](../UI-DEVELOPMENT.md#blok-halaman-dan-animasi).

## Aliran data yang direncanakan

~~~text
Konten ID/EN → pembaca → aktivitas → hasil dan revisi
                            ↓
              aturan lokal atau mesin hitung
                            ↓
              status latihan pada perangkat
~~~

| Pemilik | Kontrak |
| --- | --- |
| Katalog | ID course dan pelajaran stabil lintas bahasa, urutan, tujuan, materi, ID aktivitas, referensi dan video. Validasi ID ganda, tautan, terjemahan dan aktivitas yang hilang saat build. |
| Pembaca | Mengelola bahasa, URL, posisi baca dan fokus. Perubahan bahasa mempertahankan identitas pelajaran. Materi dan praktik lokal tetap berfungsi tanpa YouTube atau sesi akun. |
| Aktivitas | Menerima skenario dan ID pilihan, mengembalikan hasil yang bisa diperiksa dan petunjuk. Batalkan status hasil lama saat masukan berubah. Pisahkan hasil otomatis dari refleksi mandiri. |
| Simulasi | Gunakan mesin CarbsCulator yang sesuai [metodologi](../../METHODOLOGY.md). Periksa satuan dan rentang. Hasil memuat metode, asumsi, nilai dan satuan. Faktor yang hilang tetap tidak tersedia. |
| Progres | Untuk tahap lokal, simpan hanya ID pelajaran, versi, posisi dan status jika penyimpanan tersedia. Saat penyimpanan gagal, lanjutkan dalam memori. Pisahkan progres tamu dan akun. Jangan sinkronkan draf mentah atau riwayat Tracker secara otomatis. |

## Regresi yang perlu diuji

Sebelum memperluas integrasi, uji tautan langsung, navigasi kembali, ID/EN, keyboard, layar kecil, tema lama, pemblokiran video, dan sesi kedaluwarsa. Bandingkan tampilan Home, halaman kalkulator dan game sebelum/sesudah integrasi CSS. Perubahan autentikasi memerlukan uji layanan dan perangkat nyata sebelum mengklaim kompatibilitas. Lihat [roadmap](../../ROADMAP.md) untuk urutan pengerjaan.
