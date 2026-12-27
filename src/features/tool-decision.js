export function createToolDecision() {
  return {
    tool: '',
    privacy: '',
    claim: '',
    get canReview() {
      return this.tool === 'manual' || (this.tool === 'ai' && this.privacy === 'omit');
    },
    get feedback() {
      if (this.tool === 'calculator') return 'tool';
      if (this.privacy === 'include') return 'privacy';
      if (this.claim === 'keep') return 'source';
      if (this.claim === 'correct') return 'passed';
      return '';
    },
    chooseTool(tool) {
      this.tool = tool;
      this.privacy = '';
      this.claim = '';
    },
    choosePrivacy(choice) {
      if (this.tool !== 'ai') return;
      this.privacy = choice;
      this.claim = '';
    },
    reviewClaim(choice) {
      if (this.canReview) this.claim = choice;
    },
    get message() {
      return {
        tool: 'Kalkulator cocok untuk hitungan. Pilih cara yang bisa merangkum isi catatan.',
        privacy: 'Nama dan nomor kontak tidak diperlukan untuk ringkasan publik. Keluarkan keduanya sebelum memakai AI.',
        source: 'Catatan belum menyebut ruang pertemuan. Ganti klaim dengan status yang diketahui.',
        passed: 'Ringkasan mempertahankan fakta. Ruang pertemuan masih menunggu konfirmasi.',
      }[this.feedback] ?? '';
    },
  };
}
