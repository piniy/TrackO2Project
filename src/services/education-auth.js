import { createClient } from '@supabase/supabase-js';

let client;

export function getEducationClient() {
  const url = import.meta.env?.VITE_EDUCATION_SUPABASE_URL;
  const key = import.meta.env?.VITE_EDUCATION_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, {
    auth: { storageKey: 'tracko2-education-auth', flowType: 'pkce' },
  });
  return client;
}
