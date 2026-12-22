/**
 * Optional Supabase Deployment Configuration Reference
 *
 * When deploying ARVORA externally on Vercel with Supabase:
 * 1. Apply supabase/migrations/0001_arvora_schema.sql in your Supabase SQL Editor.
 * 2. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Vercel environment variables.
 * 3. Install @supabase/supabase-js and swap the service functions in src/services/arvoraApi.ts.
 *
 * Never expose a Supabase service_role key in client-side VITE_* variables.
 */

export const supabasePublicConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  isConfigured: Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY),
};
