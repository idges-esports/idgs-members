'use client';
import { useState } from 'react';
import { sbBrowser } from '../lib/supabase-browser';

export default function DropZone() {
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState('');

  async function upload(files) {
    const sb = sbBrowser();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) { setStatus('Please sign in again.'); return; }
    const { data: member } = await sb.from('members').select('id').eq('user_id', user.id).maybeSingle();
    if (!member) { setStatus('Your member profile is not yet set up.'); return; }

    for (const f of files) {
      setStatus(`Uploading ${f.name}…`);
      const key = `${member.id}/${Date.now()}-${f.name}`;
      const { error: upErr } = await sb.storage.from('members').upload(key, f, { upsert: false });
      if (upErr && !upErr.message?.includes('already exists')) { setStatus(`Error: ${upErr.message}`); continue; }
      await sb.from('uploads').insert({
        member_id: member.id, bucket: 'members', object_path: key,
        original_name: f.name, mime_type: f.type, byte_size: f.size,
        destination: 'sports_intelligence'
      });
    }
    setStatus('Done. Refresh to see the list.');
  }

  return (
    <div className={`dropzone ${active ? 'active' : ''}`}
      onDragOver={e => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={e => { e.preventDefault(); setActive(false); upload(Array.from(e.dataTransfer.files)); }}>
      <p>Drop files here, or <label style={{ textDecoration: 'underline', cursor: 'pointer' }}><input type="file" multiple hidden onChange={e => upload(Array.from(e.target.files))} />browse</label>.</p>
      {status && <p style={{ fontSize: 13, marginTop: 10 }}>{status}</p>}
    </div>
  );
}
