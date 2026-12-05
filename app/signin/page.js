'use client';
import { useState } from 'react';
import { sbBrowser } from '../../lib/supabase-browser';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');
  async function send(e) {
    e.preventDefault();
    setErr('');
    const sb = sbBrowser();
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + '/auth/callback' } });
    if (error) setErr(error.message); else setSent(true);
  }
  return (
    <main className="signin">
      <div className="signin-card">
        <h1>Members Area</h1>
        <p>Sign in with your email. A one-time link will be sent to you. SportsKeyz single sign-on is coming once the OIDC bridge is live.</p>
        {sent ? (
          <p>Check your inbox — the link opens the members area.</p>
        ) : (
          <form onSubmit={send}>
            <input type="email" required placeholder="you@institution.in" value={email} onChange={e => setEmail(e.target.value)} />
            {err && <p style={{ color: 'var(--people)', fontSize: 13 }}>{err}</p>}
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Sign-In Link</button>
          </form>
        )}
        <p style={{ marginTop: 24, fontSize: 12 }}>
          Not a member yet? <a href="https://idgs-public.vercel.app/membership" style={{ textDecoration: 'underline' }}>Apply from the public site</a>.
        </p>
      </div>
    </main>
  );
}
