/*
  # Create AppState Database Schema

  1. New Tables
    - `apps`
      - `id` (uuid, primary key)
      - `name` (text) - App name
      - `description` (text) - Short description/excerpt
      - `category` (text) - App category (AI Tools, Productivity, Gaming, Guides)
      - `rating` (numeric) - Star rating (0-5)
      - `image_url` (text) - Thumbnail/cover image URL
      - `is_featured` (boolean) - Whether app is featured in hero section
      - `is_trending` (boolean) - Whether app appears in trending section
      - `created_at` (timestamptz) - When the review was created
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `apps` table
    - Add policy for public read access (anyone can view apps)
    - Add policy for authenticated insert/update operations
*/

CREATE TABLE IF NOT EXISTS apps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  rating numeric(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
  image_url text NOT NULL,
  is_featured boolean DEFAULT false,
  is_trending boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE apps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view apps"
  ON apps
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Authenticated users can insert apps"
  ON apps
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update apps"
  ON apps
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete apps"
  ON apps
  FOR DELETE
  TO authenticated
  USING (true);