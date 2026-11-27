-- Optional setup for removals that apply to all visitors. Run in the Supabase SQL Editor.
-- Create the owner's email/password account in Authentication > Users first.
-- Grant that account access by setting gallery_admin to true in its app metadata.
-- Example, with the UUID of the account you intend to authorize:
-- UPDATE auth.users
-- SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"gallery_admin": true}'::jsonb
-- WHERE id = '00000000-0000-0000-0000-000000000000';
-- The owner can then use Shared gallery sign-in on /upload.

BEGIN;

CREATE TABLE IF NOT EXISTS public.gallery_removed_items (
  id text PRIMARY KEY CHECK (char_length(id) BETWEEN 1 AND 160)
);

ALTER TABLE public.gallery_removed_items ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.gallery_removed_items FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.gallery_removed_items TO anon, authenticated;
GRANT INSERT ON public.gallery_removed_items TO authenticated;

DROP POLICY IF EXISTS "Read gallery removals" ON public.gallery_removed_items;
CREATE POLICY "Read gallery removals" ON public.gallery_removed_items
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Gallery administrators can remove items" ON public.gallery_removed_items;
CREATE POLICY "Gallery administrators can remove items" ON public.gallery_removed_items
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.jwt() -> 'app_metadata' -> 'gallery_admin') = 'true'::jsonb);

COMMIT;
