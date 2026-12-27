const steps = {
  send: 'Kamu menekan Kirim.',
  receive: 'Pusat data menerima permintaan.',
  infer: 'Server memakai listrik untuk menjalankan model.',
  cool: 'Sistem pendingin memakai energi untuk mengendalikan panas server.',
  reply: 'Jawaban dikirim kembali ke perangkatmu.',
};
const prerequisites = [
  ['send', 'receive'], ['receive', 'infer'], ['receive', 'cool'], ['infer', 'reply'], ['cool', 'reply'],
];
const initialOrder = ['reply', 'cool', 'receive', 'infer', 'send'];

export function checkRequestSequence(order, energy) {
  const position = new Map(order.map((id, index) => [id, index]));
  if (order.length !== Object.keys(steps).length || Object.keys(steps).some(id => !position.has(id))
    || prerequisites.some(([before, after]) => position.get(before) >= position.get(after))) return 'order';
  if (energy.length !== 2 || !energy.includes('infer') || !energy.includes('cool')) return 'energy';
  return 'passed';
}

export function createRequestSequence() {
  return {
    steps,
    order: [...initialOrder],
    energy: [],
    result: '',
    move(id, direction, control) {
      const index = this.order.indexOf(id);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= this.order.length) return;
      const order = [...this.order];
      [order[index], order[next]] = [order[next], order[index]];
      this.order = order;
      this.result = '';
      if (control) this.$nextTick(() => control.focus());
    },
    toggleEnergy(id) {
      this.energy = this.energy.includes(id) ? this.energy.filter(item => item !== id) : [...this.energy, id];
      this.result = '';
    },
    check() { this.result = checkRequestSequence(this.order, this.energy); },
    reset() {
      this.order = [...initialOrder];
      this.energy = [];
      this.result = '';
    },
    get feedback() {
      return {
        order: 'Periksa urutan pengiriman, penerimaan, pekerjaan di pusat data, lalu pengembalian jawaban.',
        energy: 'Urutannya tepat. Tandai dua langkah yang memakai energi untuk komputasi dan pendinginan.',
        passed: 'Urutan dan pilihan energi tepat. Komputasi dan pendinginan berlangsung selama permintaan diproses.',
      }[this.result] ?? '';
    },
  };
}
