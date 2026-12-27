import { createProgressSync } from '../features/education-sync.js';
import { getLearningStorage, readingPosition, saveReadingPosition } from '../features/learning-progress.js';
import { getEducationClient } from './education-auth.js';

const toRecord = row => row && ({
  lessonId: row.lesson_id,
  version: row.version,
  position: row.position,
  revision: row.revision,
});

export async function getReadingAccount() {
  const client = getEducationClient();
  if (!client) return null;
  const { data, error } = await client.auth.getSession();
  if (error) throw error;
  const userId = data.session?.user.id;
  if (!userId) return null;
  return createProgressSync(getLearningStorage(), userId, {
    async read() {
      const { data, error } = await client.from('education_progress')
        .select('lesson_id,version,position,revision')
        .eq('user_id', userId).order('updated_at', { ascending: false })
        .order('revision', { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      return toRecord(data);
    },
    async write(record, revision) {
      const { data, error } = await client.rpc('save_education_progress', {
        expected_user: userId,
        lesson: record.lessonId,
        material_version: record.version,
        checkpoint: record.position,
        expected_revision: revision,
      });
      if (error) throw error;
      return toRecord(data);
    },
  });
}

export function createReadingTracker() {
  let account;
  let pending;
  let guest = false;
  let timer;

  const record = (lessonId, position) => {
    const next = readingPosition(lessonId, position);
    if (!next) return;
    pending = next;
    if (guest) saveReadingPosition(getLearningStorage(), lessonId, position);
    if (!account) return;
    account.queue(next);
    clearTimeout(timer);
    timer = setTimeout(() => { void account.refresh(); }, 400);
  };

  void getReadingAccount().then(async resolved => {
    account = resolved;
    guest = !account;
    if (account) {
      await account.refresh();
      if (account.remote || account.status !== 'offline') {
        if (pending) record(pending.lessonId, pending.position);
      } else if (pending) account.queue(pending);
    } else if (pending) record(pending.lessonId, pending.position);
  }).catch(() => { /* An indeterminate session cannot write another user's guest progress. */ });

  window.addEventListener('online', () => { if (account) void account.refresh(); });
  return record;
}
