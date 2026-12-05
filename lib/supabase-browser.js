'use client';
import { createBrowserClient } from '@supabase/ssr';

export function sbBrowser() {
  const schema = process.env.NEXT_PUBLIC_DB_SCHEMA || 'stg';
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { db: { schema } }
  );
}
