create table public.education_positions (
  lesson_id text not null,
  version integer not null,
  position text not null,
  primary key (lesson_id, version, position)
);
insert into public.education_positions values
  ('perjalanan-ai/perjalanan', 1, 'perjalanan'),
  ('perjalanan-ai/model', 1, 'model'),
  ('perjalanan-ai/energi', 1, 'energi'),
  ('susun-prompt/penerima', 1, 'penerima'),
  ('susun-prompt/fakta', 1, 'fakta'),
  ('susun-prompt/batas', 1, 'batas'),
  ('susun-prompt/format', 1, 'format'),
  ('susun-prompt', 1, 'main'),
  ('susun-prompt', 1, 'cleanup'),
  ('susun-prompt', 1, 'library'),
  ('energi-ai/jenis-tugas', 1, 'jenis-tugas'),
  ('energi-ai/baca-grafik', 1, 'baca-grafik'),
  ('energi-ai/eksperimen', 1, 'eksperimen'),
  ('jejak-karbon-air/listrik', 1, 'listrik'),
  ('jejak-karbon-air/karbon', 1, 'karbon'),
  ('jejak-karbon-air/pendinginan', 1, 'pendinginan'),
  ('jejak-karbon-air/dua-jalur', 1, 'dua-jalur'),
  ('pilih-ai/alat', 1, 'alat'),
  ('pilih-ai/periksa', 1, 'periksa'),
  ('pilih-ai/revisi', 1, 'revisi'),
  ('kebiasaan-ai/baca-estimasi', 1, 'baca-estimasi'),
  ('kebiasaan-ai/bandingkan', 1, 'bandingkan'),
  ('kebiasaan-ai/tindakan', 1, 'tindakan');

alter table public.education_positions enable row level security;
revoke all on public.education_positions from anon, authenticated;

create table public.education_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  lesson_id text not null,
  version integer not null,
  position text not null,
  revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, lesson_id, version),
  foreign key (lesson_id, version, position) references public.education_positions
);
create index education_progress_latest on public.education_progress (user_id, updated_at desc, revision desc);

alter table public.education_progress enable row level security;
revoke all on public.education_progress from anon, authenticated;
grant select, insert, update on public.education_progress to authenticated;

create policy read_own_education_progress on public.education_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy insert_own_education_progress on public.education_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy update_own_education_progress on public.education_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create function public.save_education_progress(
  expected_user uuid, lesson text, material_version integer, checkpoint text, expected_revision uuid
)
returns jsonb language plpgsql set search_path = '' as $$
declare
  owner uuid := auth.uid();
  latest public.education_progress%rowtype;
begin
  if owner is null or owner is distinct from expected_user then
    raise sqlstate 'PT401' using message = 'The learning account has changed.';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(owner::text, 0));
  select * into latest from public.education_progress
    where user_id = owner order by updated_at desc, revision desc limit 1;

  if latest.lesson_id = lesson and latest.version = material_version and latest.position = checkpoint then
    return to_jsonb(latest);
  end if;
  if latest.revision is distinct from expected_revision then
    raise sqlstate 'PT409' using message = 'Reading progress changed on another device.';
  end if;
  insert into public.education_progress (user_id, lesson_id, version, position)
    values (owner, lesson, material_version, checkpoint)
    on conflict (user_id, lesson_id, version) do update
      set position = excluded.position, revision = gen_random_uuid(), updated_at = clock_timestamp()
    returning * into latest;
  return to_jsonb(latest);
end;
$$;
revoke all on function public.save_education_progress(uuid, text, integer, text, uuid) from public, anon;
grant execute on function public.save_education_progress(uuid, text, integer, text, uuid) to authenticated;
