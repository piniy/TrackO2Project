import { lessonReturnUrl } from './lesson-return.js';

export function createEducationAccount({ client, search, go }) {
  const mode = new URLSearchParams(search).get('mode') === 'register' ? 'register' : 'login';
  const returnTo = lessonReturnUrl(search);
  return {
    mode, returnTo, configured: Boolean(client),
    email: '', sentTo: '', code: '', user: null, ready: !client, busy: false, message: '',
    get title() {
      if (this.user) return 'Akun belajar';
      return this.mode === 'register' ? 'Daftar dengan kode email' : 'Masuk dengan kode email';
    },
    async init() {
      if (!client) return;
      try {
        const { data, error } = await client.auth.getSession();
        if (error) throw error;
        this.user = data.session?.user ?? null;
        if (this.user && returnTo) go(returnTo);
      } catch {
        this.message = 'Sesi belajar belum bisa diperiksa. Coba lagi.';
      } finally {
        this.ready = true;
      }
    },
    setMode(value) {
      this.mode = value;
      this.changeEmail();
    },
    changeEmail() {
      this.sentTo = '';
      this.code = '';
      this.message = '';
    },
    async request() {
      if (!client || this.busy) return;
      const email = this.sentTo || this.email.trim();
      this.busy = true;
      this.message = '';
      try {
        const { error } = await client.auth.signInWithOtp({
          email, options: { shouldCreateUser: this.mode === 'register' },
        });
        if (error && this.mode === 'register') throw error;
        if (error && (error.status == null || error.status >= 500 || error.status === 429)) throw error;
        this.sentTo = email;
        this.code = '';
        this.message = 'Jika alamat ini dapat menerima kode, periksa emailmu.';
      } catch (error) {
        this.message = error?.status === 429
          ? 'Terlalu banyak permintaan kode. Tunggu sebentar sebelum mencoba lagi.'
          : 'Kode belum bisa diminta. Periksa koneksi atau coba lagi nanti.';
      } finally {
        this.busy = false;
      }
    },
    async verify() {
      if (!client || this.busy || !this.sentTo || !/^(?:\d{6}|\d{8})$/.test(this.code.trim())) return;
      this.busy = true;
      this.message = '';
      try {
        const { data, error } = await client.auth.verifyOtp({ email: this.sentTo, token: this.code.trim(), type: 'email' });
        if (error || !data?.user) throw error;
        this.user = data.user;
        this.changeEmail();
        if (returnTo) go(returnTo);
      } catch {
        this.message = 'Kode tidak berlaku atau sudah kedaluwarsa.';
      } finally {
        this.busy = false;
      }
    },
    async signOut() {
      if (!client || this.busy) return;
      this.busy = true;
      try {
        const { error } = await client.auth.signOut({ scope: 'local' });
        if (error) throw error;
        this.user = null;
        this.changeEmail();
      } catch {
        this.message = 'Belum bisa keluar dari akun. Coba lagi.';
      } finally {
        this.busy = false;
      }
    },
  };
}
