import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function sbServer() {
  const cookieStore = await cookies();
  const schema = process.env.DB_SCHEMA || 'stg';
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      db: { schema },
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(all) { try { all.forEach(c => cookieStore.set(c.name, c.value, c.options)); } catch {} }
      }
    }
  );
}
