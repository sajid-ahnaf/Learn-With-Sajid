/*
  # Remove unique constraint for unlimited likes

  1. Changes
    - Drop the unique constraint on (post_id, user_ip)
    - This allows users to give multiple likes to the same post
    - Each click will add a new like record

  2. Security
    - Keep RLS policies intact
    - Maintain data integrity for other constraints
*/

-- Remove the unique constraint to allow multiple likes from same user
ALTER TABLE blog_likes DROP CONSTRAINT IF EXISTS blog_likes_post_ip_unique;

-- Drop the unique index as well
DROP INDEX IF EXISTS blog_likes_post_ip_unique;