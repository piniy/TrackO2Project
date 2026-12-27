import { resumeForRecord } from './learning-progress.js';

function samePosition(a, b) {
  return a?.lessonId === b?.lessonId && a?.version === b?.version && a?.position === b?.position;
}

export function createProgressSync(storage, userId, api) {
  const key = 'tracko2-education-pending:' + userId;
  let recovered;
  let active;
  try { recovered = JSON.parse(storage?.getItem(key) ?? 'null'); } catch { /* A blocked store uses memory. */ }
  return {
    pending: resumeForRecord(recovered?.record, 'id') ? recovered.record : null,
    baseRevision: recovered?.baseRevision ?? null,
    remote: null,
    status: '',
    persist() {
      try { storage?.setItem(key, JSON.stringify({ record: this.pending, baseRevision: this.baseRevision })); }
      catch { /* The pending position is also available in memory. */ }
    },
    queue(record) {
      if (!resumeForRecord(record, 'id') || samePosition(record, this.pending ?? this.remote)) return;
      if (!this.pending) this.baseRevision = this.remote?.revision ?? null;
      this.pending = record;
      this.persist();
    },
    refresh() {
      if (!active) active = this.sync().finally(() => { active = undefined; });
      return active;
    },
    async sync() {
      try {
        this.remote = await api.read();
        if (this.pending && !samePosition(this.pending, this.remote)) {
          if ((this.remote?.revision ?? null) !== this.baseRevision) {
            this.status = 'conflict';
            return;
          }
          const sent = this.pending;
          this.remote = await api.write(sent, this.baseRevision);
          if (!samePosition(this.pending, sent)) {
            this.baseRevision = this.remote.revision;
            this.persist();
            this.status = 'pending';
            return;
          }
        }
        this.keepServer();
      } catch (error) {
        if (error?.code === 'PT409') {
          try { this.remote = await api.read(); } catch { /* Retry will read the next available revision. */ }
          this.status = 'conflict';
        } else this.status = 'offline';
      }
    },
    async keepLocal() {
      this.baseRevision = this.remote?.revision ?? null;
      this.persist();
      await this.refresh();
    },
    keepServer() {
      this.pending = null;
      this.baseRevision = this.remote?.revision ?? null;
      this.persist();
      this.status = 'synced';
    },
  };
}
