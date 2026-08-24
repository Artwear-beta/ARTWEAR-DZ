-- ARTWEAR DZ: editable small service/cart icons
-- No new database column is required. Icons are stored in store_settings.appearance JSON.
-- Run once if you want to initialize the current row with the default icons.

update public.store_settings
set appearance = jsonb_set(
  coalesce(appearance, '{}'::jsonb),
  '{icons}',
  '{"dtf":"▣","fabric":"♢","delivery":"▱","support":"◌","cart":"🛒"}'::jsonb,
  true
)
where id = 1;
