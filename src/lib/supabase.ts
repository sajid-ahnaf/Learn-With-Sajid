import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey || 
    supabaseUrl === 'https://your-project-ref.supabase.co' || 
    supabaseAnonKey === 'your-anon-key-here') {
  throw new Error(
    'Missing Supabase environment variables. Please update your .env file with:\n' +
    'VITE_SUPABASE_URL=your-actual-supabase-url\n' +
    'VITE_SUPABASE_ANON_KEY=your-actual-anon-key\n\n' +
    'Get these values from your Supabase project dashboard at https://supabase.com/dashboard'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: {
    schema: 'public',
  },
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  global: {
    headers: {
      'x-my-custom-header': 'blogforge-app',
    },
  },
});