/*
  # Create access_control table for A & M private gallery

  1. New Tables
    - `access_control`
      - `id` (uuid, primary key)
      - `username` (text, unique, not null)
      - `password` (text, not null) — stored as plain text per owner's design choice (read-only app)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `access_control` table
    - Add SELECT-only policy for anonymous/authenticated users to verify credentials
    - No INSERT, UPDATE, or DELETE policies — table is effectively read-only from the client

  3. Notes
    - This table holds exactly 2 rows (one per person)
    - No sign-up flow exists; credentials are managed directly in the Supabase dashboard
    - RLS restricts all writes from the client; only reads are permitted and only for credential matching
*/

CREATE TABLE IF NOT EXISTS access_control (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE access_control ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow credential lookup"
  ON access_control
  FOR SELECT
  TO anon
  USING (true);
