import { sbServer } from '../../../lib/supabase-server';
import { NextResponse } from 'next/server';

export async function GET(req) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  if (code) {
    const sb = await sbServer();
    await sb.auth.exchangeCodeForSession(code);
  }
  return NextResponse.redirect(url.origin + '/dashboard');
}
