-- website_settings.setting_value boleh NULL (mis. logo dihapus).
-- Frontend memakai nilai default bila NULL.
alter table public.website_settings alter column setting_value drop not null;
