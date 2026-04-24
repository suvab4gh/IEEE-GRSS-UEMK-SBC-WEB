import { createClient } from '@supabase/supabase-js';

// Get env variables but ensure they are actually valid strings
const envUrl = import.meta.env.VITE_SUPABASE_URL;
const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fallback to the user's provided Supabase credentials if env vars are empty/invalid
const supabaseUrl = (envUrl && envUrl.startsWith('http')) 
  ? envUrl 
  : 'https://kqirhxonrblppwifojww.supabase.co';
  
const supabaseAnonKey = (envKey && envKey.length > 10) 
  ? envKey 
  : 'sb_publishable_a4Plp3KTOaIKRnWkwppzcw_9j-YEVKk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
