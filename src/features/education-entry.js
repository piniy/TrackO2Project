import { getLearningStorage, readReadingPosition, resumeForRecord } from './learning-progress.js';

export default () => ({
  account: null,
  guest: null,
  known: false,
  loading: false,
  init() {
    void this.refresh();
  },
  async refresh() {
    if (this.loading) return;
    this.loading = true;
    this.guest = readReadingPosition(getLearningStorage());
    try {
      const { getReadingAccount } = await import('../services/education-progress.js');
      this.account = await getReadingAccount();
      this.known = true;
      if (this.account) await this.account.refresh();
    } catch {
      this.account = null;
      this.known = false;
    } finally {
      this.loading = false;
    }
  },
  get resume() {
    const saved = this.account ? this.account.remote ?? this.account.pending : this.known ? this.guest : null;
    return resumeForRecord(saved, this.$store.i18n.locale);
  },
  get canImport() {
    return this.account && resumeForRecord(this.guest, 'id') && this.account.status !== 'conflict';
  },
  async importGuest() {
    if (!this.canImport) return;
    this.account.queue(this.guest);
    await this.account.refresh();
  },
  get lessonHref() {
    if (this.resume) return this.resume.href;
    const locale = this.$store.i18n.locale;
    return './susun-prompt.html' + (locale === 'id' ? '' : '?lang=' + locale);
  },
});
