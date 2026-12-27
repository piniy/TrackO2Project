export const lessonCopy = {
  title: ['Susun prompt', 'Build a prompt'],
  reading: [
    'Sebelum meminta AI membuat pengumuman, tentukan penerima, fakta yang harus tetap ada, informasi yang belum pasti, dan bentuk pesan. Hapus instruksi yang mengulang permintaan yang sama.',
    'Before asking AI to draft an announcement, identify the audience, facts to keep, information that is still uncertain, and the message format. Remove instructions that repeat the same request.',
  ],
  guidance: [
    'Periksa empat unsur: tujuan, fakta, batas informasi, dan format.',
    'Check four elements: purpose, facts, limits of the source, and format.',
  ],
  education: ['Kembali ke Edukasi', 'Back to Education'],
  catalog: ['Kembali ke katalog', 'Back to catalogue'],
  login: ['Masuk', 'Sign in'],
  register: ['Daftar', 'Sign up'],
  choices: ['Potongan prompt', 'Prompt snippets'],
  preview: ['Pratinjau prompt', 'Prompt preview'],
  source: ['Catatan sumber', 'Source notes'],
  remove: ['Hapus', 'Remove'],
  up: ['Naik', 'Move up'],
  down: ['Turun', 'Move down'],
  check: ['Periksa pilihan', 'Check selection'],
  reset: ['Ulangi', 'Reset'],
  example: ['Contoh simulasi', 'Simulated example'],
  solutions: ['Susunan yang diterima', 'Accepted selections'],
  completed: ['Kedua kasus selesai.', 'Both cases completed.'],
  'invalid-selection': ['Ulangi dan pilih potongan dari kasus ini.', 'Reset and choose snippets from this case.'],
  'missing-source': ['Tambahkan instruksi tentang informasi yang belum pasti.', 'Add an instruction about the information that is still uncertain.'],
  'missing-facts': ['Tambahkan instruksi untuk mempertahankan fakta yang diperlukan.', 'Add an instruction to keep the required facts.'],
  'missing-purpose': ['Tentukan pesan dan penerimanya.', 'Specify the message and its audience.'],
  'missing-format': ['Tambahkan format pesan yang diminta.', 'Add the requested message format.'],
  'duplicate-purpose': ['Kedua instruksi menentukan pesan untuk grup pembaca. Pilih salah satu.', 'Both instructions specify a message for the readers’ group. Keep one.'],
  passed: ['Semua syarat terpenuhi.', 'All requirements are met.'],
};

export const promptCases = {
  cleanup: {
    title: ['Kerja bakti', 'Community cleanup'],
    source: [
      'Minggu pukul 07.00 di taman. Bawa sarung tangan. Lokasi berkumpul saat hujan belum ditentukan.',
      'Sunday at 7 a.m. in the park. Bring gloves. The meeting place in case of rain has yet to be decided.',
    ],
    task: [
      'Susun prompt untuk pengumuman tiga poin di grup warga. Pertahankan jadwal, lokasi dan perlengkapan. Jelaskan status lokasi saat hujan tanpa menebak.',
      'Build a prompt for a three-bullet announcement to the residents’ group. Keep the time, place, and equipment. Explain what is known about the rainy-day location.',
    ],
    choices: {
      D: ['Gunakan tiga poin.', 'Use three bullet points.'],
      F: ['Arahkan warga ke balai warga jika hujan.', 'Send residents to the community hall if it rains.'],
      B: ['Cantumkan hari, jam, tempat dan perlengkapan.', 'Include the day, time, place, and equipment.'],
      G: ['Tambahkan sejarah taman.', 'Include the history of the park.'],
      A: ['Buat pengumuman untuk grup warga.', 'Draft an announcement for the residents’ group.'],
      E: ['Bagi pengumuman menjadi tiga butir.', 'Divide the announcement into three bullets.'],
      C: ['Sebutkan bahwa tempat saat hujan belum ditentukan.', 'Say that the rainy-day meeting place is still undecided.'],
    },
    hints: {
      unsupported: ['Balai warga tidak disebut dalam catatan. Periksa informasi tentang hujan.', 'The notes do not mention the community hall. Check the information about rain.'],
      irrelevant: ['Hapus sejarah taman. Pengumuman cukup memuat detail untuk hadir.', 'Remove the park history. Keep the information residents need to attend.'],
      'duplicate-format': ['Kedua instruksi meminta tiga poin. Pilih salah satu.', 'Both instructions ask for three bullets. Keep one.'],
    },
    example: [
      ['Kerja bakti di taman pada Minggu pukul 07.00.', 'The community cleanup is on Sunday at 7 a.m. in the park.'],
      ['Bawa sarung tangan.', 'Bring gloves.'],
      ['Tempat berkumpul saat hujan belum ditentukan.', 'The meeting place in case of rain is still undecided.'],
    ],
  },
  library: {
    title: ['Peminjaman buku', 'Book borrowing'],
    source: [
      'Peminjaman buku dibuka Jumat pukul 14.00–16.00 di aula. Bawa kartu anggota. Batas jumlah buku belum diumumkan.',
      'Book borrowing opens on Friday from 2 to 4 p.m. in the hall. Bring your membership card. The borrowing limit has yet to be announced.',
    ],
    task: [
      'Susun prompt untuk pesan dua kalimat di grup pembaca. Pertahankan seluruh detail kunjungan dan status batas pinjaman.',
      'Build a prompt for a two-sentence message to the readers’ group. Keep all visit details and explain what is known about the borrowing limit.',
    ],
    choices: {
      M: ['Tetapkan batas tiga buku per orang.', 'Set a limit of three books per person.'],
      J: ['Jelaskan bahwa batas buku belum diumumkan.', 'Explain that the borrowing limit is still unannounced.'],
      L: ['Batasi pesan menjadi dua kalimat.', 'Limit the message to two sentences.'],
      H: ['Buat pesan dua kalimat untuk grup pembaca.', 'Write a two-sentence message to the readers’ group.'],
      N: ['Tambahkan rekomendasi novel.', 'Add novel recommendations.'],
      I: ['Sebutkan hari, jam buka dan tutup, tempat serta kartu yang diperlukan.', 'Include the day, opening and closing times, place, and required card.'],
      K: ['Buat pesan untuk grup pembaca.', 'Write a message to the readers’ group.'],
    },
    hints: {
      unsupported: ['Tidak ada batas tiga buku dalam catatan. Periksa status batas pinjaman.', 'The notes do not say there is a three-book limit. Check the status of the borrowing limit.'],
      irrelevant: ['Hapus rekomendasi novel. Fokus pada detail peminjaman.', 'Remove the novel recommendations. Focus on the borrowing details.'],
      'duplicate-format': ['Dua potongan sudah menentukan format dua kalimat. Pilih satu instruksi format.', 'Two snippets already require two sentences. Keep one format instruction.'],
    },
    solutions: [['H', 'I', 'J'], ['K', 'I', 'J', 'L']],
  },
};
