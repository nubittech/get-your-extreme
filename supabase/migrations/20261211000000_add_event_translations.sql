alter table public.events
  add column if not exists translations jsonb not null default '{}'::jsonb;

notify pgrst, 'reload schema';
