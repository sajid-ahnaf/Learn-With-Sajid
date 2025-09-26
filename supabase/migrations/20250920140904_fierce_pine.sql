/*
  # Google AdSense Settings Management

  1. New Tables
    - `adsense_settings`
      - `id` (uuid, primary key)
      - `publisher_id` (text) - Google AdSense Publisher ID
      - `is_enabled` (boolean) - Enable/disable ads globally
      - `auto_ads_enabled` (boolean) - Enable Google Auto Ads
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `ad_units`
      - `id` (uuid, primary key)
      - `name` (text) - Ad unit name for identification
      - `ad_client` (text) - Google AdSense client ID
      - `ad_slot` (text) - Google AdSense slot ID
      - `ad_format` (text) - Ad format (auto, rectangle, banner, etc.)
      - `position` (text) - Where to show ad (header, sidebar, content, footer)
      - `is_active` (boolean) - Enable/disable this ad unit
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage ads
*/

CREATE TABLE IF NOT EXISTS adsense_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  publisher_id text,
  is_enabled boolean DEFAULT false,
  auto_ads_enabled boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ad_units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  ad_client text NOT NULL,
  ad_slot text NOT NULL,
  ad_format text DEFAULT 'auto',
  position text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE adsense_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ad_units ENABLE ROW LEVEL SECURITY;

-- Policies for adsense_settings
CREATE POLICY "Authenticated users can manage AdSense settings"
  ON adsense_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can read AdSense settings"
  ON adsense_settings
  FOR SELECT
  TO public
  USING (true);

-- Policies for ad_units
CREATE POLICY "Authenticated users can manage ad units"
  ON ad_units
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can read active ad units"
  ON ad_units
  FOR SELECT
  TO public
  USING (is_active = true);

-- Update triggers
CREATE OR REPLACE FUNCTION update_adsense_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_adsense_settings_updated_at
    BEFORE UPDATE ON adsense_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_adsense_updated_at_column();

CREATE TRIGGER update_ad_units_updated_at
    BEFORE UPDATE ON ad_units
    FOR EACH ROW
    EXECUTE FUNCTION update_adsense_updated_at_column();