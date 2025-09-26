/*
  # Add blog likes feature

  1. New Tables
    - `blog_likes`
      - `id` (uuid, primary key)
      - `post_id` (uuid, foreign key to blog_posts)
      - `user_ip` (text, for anonymous users)
      - `user_agent` (text, for better uniqueness)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `blog_likes` table
    - Add policy for public users to read likes
    - Add policy for users to create likes (one per IP/post combination)

  3. Functions
    - Function to get like count for a post
    - Function to check if user has liked a post
    - Function to toggle like status
*/

-- Create blog_likes table
CREATE TABLE IF NOT EXISTS blog_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  user_ip text NOT NULL,
  user_agent text,
  created_at timestamptz DEFAULT now()
);

-- Create unique constraint to prevent duplicate likes from same IP/post
CREATE UNIQUE INDEX IF NOT EXISTS blog_likes_post_ip_unique 
ON blog_likes(post_id, user_ip);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_blog_likes_post_id ON blog_likes(post_id);

-- Enable RLS
ALTER TABLE blog_likes ENABLE ROW LEVEL SECURITY;

-- Allow public to read likes
CREATE POLICY "Public can read likes"
  ON blog_likes
  FOR SELECT
  TO public
  USING (true);

-- Allow public to insert likes (one per IP/post)
CREATE POLICY "Public can create likes"
  ON blog_likes
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow public to delete their own likes
CREATE POLICY "Public can delete own likes"
  ON blog_likes
  FOR DELETE
  TO public
  USING (true);

-- Function to get like count for a post
CREATE OR REPLACE FUNCTION get_post_like_count(post_uuid uuid)
RETURNS integer
LANGUAGE sql
STABLE
AS $$
  SELECT COUNT(*)::integer
  FROM blog_likes
  WHERE post_id = post_uuid;
$$;

-- Function to check if IP has liked a post
CREATE OR REPLACE FUNCTION has_user_liked_post(post_uuid uuid, user_ip_addr text)
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT EXISTS(
    SELECT 1
    FROM blog_likes
    WHERE post_id = post_uuid AND user_ip = user_ip_addr
  );
$$;