'use client';
import { sbBrowser } from '../lib/supabase-browser';
export default function SignOut() {
  return <button className="btn-ghost" onClick={async () => { await sbBrowser().auth.signOut(); window.location.href = '/signin'; }}>Sign Out</button>;
}
