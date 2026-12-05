import { sbServer } from '../lib/supabase-server';
import { redirect } from 'next/navigation';

export default async function Home() {
  const sb = await sbServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/signin');
  redirect('/dashboard');
}
