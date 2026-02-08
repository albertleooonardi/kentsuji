-- Add API key column to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS gemini_api_key TEXT DEFAULT NULL;

-- Add comment for documentation
COMMENT ON COLUMN profiles.gemini_api_key IS 'User''s personal Gemini API key (optional). Falls back to system default if null.';
