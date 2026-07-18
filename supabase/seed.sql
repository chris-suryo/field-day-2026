-- Seed data for Field Day 2026. Run after 0001_init.sql.

-- Scorekeeper passcode (CHANGE THIS). The only real secret; lives in the DB, not env.
insert into public.app_config (key, value) values ('scorekeeper_passcode', 'fieldday2026')
  on conflict (key) do update set value = excluded.value;

-- Default master bracket seed order (1→4). Scorekeeper can re-order in /admin.
insert into public.settings (key, value) values ('seed_order', '["Red","Green","Blue","Yellow"]'::jsonb)
  on conflict (key) do nothing;

-- Empty award slots so /live shows all eight as "TBD".
insert into public.awards (award_id, winner) values
  ('mvp', null), ('rookie', null), ('opoy', null), ('dpoy', null),
  ('glue_guy', null), ('team_spirit', null), ('comeback_kid', null), ('highest_roller', null)
  on conflict (award_id) do nothing;
