ALTER TABLE public.products ADD COLUMN IF NOT EXISTS size_guide_type text DEFAULT 'tricot';
UPDATE public.products SET size_guide_type='tricot' WHERE size_guide_type IS NULL;
NOTIFY pgrst, 'reload schema';
