const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

function getHeaders(extra = {}) {
  const headers = {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
    ...extra,
  };
  // Legacy anon JWT keys also use Authorization: Bearer; publishable keys only need apikey
  if (SUPABASE_KEY && SUPABASE_KEY.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${SUPABASE_KEY}`;
  }
  return headers;
}

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

export function generateShortId(length = 6) {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function saveGreetingToSupabase(payload) {
  if (!isSupabaseConfigured()) return null;

  const id = generateShortId(6);
  const res = await fetch(`${SUPABASE_URL}/rest/v1/greetings`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'return=minimal' }),
    body: JSON.stringify({
      id,
      card_id: payload.cardId || 'card-1',
      to_name: (payload.to || 'Orang Terkasih').trim(),
      from_name: (payload.from || 'Seseorang').trim(),
      message: (payload.message || '').trim(),
      footer_style: payload.footerStyle || 'glass',
      music_id: payload.musicId || 'wish',
    }),
  });

  if (!res.ok) {
    throw new Error(`Supabase insert failed: ${res.status}`);
  }
  return id;
}

export async function fetchGreetingFromSupabase(id) {
  if (!isSupabaseConfigured() || !id) return null;

  const encodedId = encodeURIComponent(id);
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/greetings?id=eq.${encodedId}&select=*&limit=1`,
    {
      method: 'GET',
      headers: getHeaders(),
    }
  );

  if (!res.ok) return null;
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) return null;

  const row = rows[0];
  return {
    cardId: row.card_id || 'card-1',
    to: row.to_name || 'Orang Terkasih',
    from: row.from_name || 'Seseorang',
    message: row.message || '',
    footerStyle: row.footer_style || 'glass',
    musicId: row.music_id || 'wish',
    issuedAt: 'Desember 2026',
  };
}
