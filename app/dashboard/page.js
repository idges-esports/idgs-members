import { sbServer } from '../../lib/supabase-server';
import { redirect } from 'next/navigation';
import DropZone from '../../components/DropZone';
import SignOut from '../../components/SignOut';

export default async function Dashboard() {
  const sb = await sbServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/signin');

  const { data: member } = await sb.from('members').select('*').eq('user_id', user.id).maybeSingle();
  const { data: uploads } = await sb.from('uploads').select('id, original_name, created_at, destination, ingested').order('created_at', { ascending: false }).limit(5);
  const { data: plans } = await sb.from('plan_items').select('id, title, starts_at, venue, district').order('starts_at', { ascending: true }).limit(4);

  const displayName = member?.full_name || user.email;

  return (
    <main>
      <div className="topbar">
        <div className="brand">IDGS Members</div>
        <div className="right"><span>{displayName}</span><SignOut /></div>
      </div>
      <section className="page">
        <div style={{ padding: '40px 0 20px' }}>
          <h1>Welcome, {displayName}</h1>
          <p style={{ color: 'var(--ink-60)', marginTop: 8 }}>Your members area. Upload documents, see events, manage your profile.</p>
        </div>
        <div className="dashboard">
          <div className="card">
            <h3>Profile</h3>
            <p className="lede">The details the Secretariat holds for you.</p>
            {member ? (
              <>
                <p><strong>Organisation</strong><br />{member.organisation || '—'}</p>
                <p><strong>Tier</strong><br /><span className="pill"><span className="dot" />{member.tier}</span></p>
                <p><strong>Status</strong><br /><span className="pill"><span className="dot" />{member.status}</span></p>
              </>
            ) : (
              <p>Your membership record is being set up. The Secretariat has been notified.</p>
            )}
          </div>

          <div className="card tall">
            <h3>Upload Documents</h3>
            <p className="lede">Documents dropped here go to the Sports Intelligence system. Common uses: credentials, research, event reports.</p>
            <DropZone />
            {uploads && uploads.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ink-60)' }}>Recent</p>
                {uploads.map(u => (
                  <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--rule)', fontSize: 13 }}>
                    <span>{u.original_name}</span>
                    <span className="pill">{u.ingested ? 'Ingested' : 'Queued'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3>Upcoming</h3>
            <p className="lede">Events and plan items across the four districts.</p>
            {plans && plans.length > 0 ? plans.map(p => (
              <div key={p.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--rule)' }}>
                <div style={{ fontSize: 15 }}>{p.title}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-60)' }}>{p.venue || '—'} · {p.starts_at ? new Date(p.starts_at).toLocaleDateString('en-IN') : 'Date TBC'}</div>
              </div>
            )) : <p style={{ fontSize: 14, color: 'var(--ink-60)' }}>No upcoming items.</p>}
          </div>

          <div className="card">
            <h3>Forms</h3>
            <p className="lede">Member-only forms the Secretariat has opened.</p>
            <p style={{ fontSize: 14, color: 'var(--ink-60)' }}>The forms wizard surfaces here. Nothing active at the moment.</p>
          </div>

          <div className="card">
            <h3>Resources</h3>
            <p className="lede">Reports, guides and MoUs released to members.</p>
            <p style={{ fontSize: 14, color: 'var(--ink-60)' }}>Resources will appear here as the Secretariat publishes them.</p>
          </div>

          <div className="card">
            <h3>Messages</h3>
            <p className="lede">From the Secretariat.</p>
            <p style={{ fontSize: 14, color: 'var(--ink-60)' }}>No messages.</p>
          </div>

          <div className="card">
            <h3>Dues</h3>
            <p className="lede">Annual membership dues.</p>
            {member?.dues_paid_through ? (
              <p>Paid through <strong>{new Date(member.dues_paid_through).toLocaleDateString('en-IN')}</strong></p>
            ) : (
              <p>No dues on record yet. Razorpay checkout will appear once pricing is approved.</p>
            )}
          </div>

          <div className="card">
            <h3>SportsKeyz &amp; Sports Intelligence</h3>
            <p className="lede">Your wider SporTech profile and credentials.</p>
            <p style={{ fontSize: 14, color: 'var(--ink-60)' }}>Linking opens once the OIDC bridge is live.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
