/*
  # Add topic column to blog_posts table

  1. Changes
    - Add `topic` column to `blog_posts` table
    - Column type: text (nullable)
    - Allows categorization of blog posts

  2. Notes
    - This resolves the schema mismatch error where the application expects a 'topic' column
    - Column is nullable to support existing posts without topics
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'topic'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN topic text;
  END IF;
END $$;