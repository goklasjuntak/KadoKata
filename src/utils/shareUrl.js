import LZString from 'lz-string';

export function generateCredentialId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KK-2026-${code}`;
}

export function encodeCredential(payload) {
  const minimal = {
    c: payload.cardId || 'card-1',
    to: (payload.to || '').trim(),
    from: (payload.from || '').trim(),
    id: payload.credId || generateCredentialId(),
    dt: payload.issuedAt || 'Desember 2026',
    fs: payload.footerStyle || 'glass',
    m: payload.musicId || 'wish',
  };
  if (payload.message && payload.message.trim()) {
    minimal.msg = payload.message.trim();
  }
  return LZString.compressToEncodedURIComponent(JSON.stringify(minimal));
}

export function decodeCredential(encoded) {
  if (!encoded) return null;
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const parsed = JSON.parse(json);
    return {
      cardId: parsed.c || 'card-1',
      to: parsed.to || 'Orang Terkasih',
      from: parsed.from || 'Seseorang',
      credId: parsed.id || 'KK-2026-NATAL1',
      issuedAt: parsed.dt || 'Desember 2026',
      footerStyle: parsed.fs || 'glass',
      musicId: parsed.m || 'wish',
      message: parsed.msg || '',
    };
  } catch {
    return null;
  }
}

function toSlug(text) {
  return (text || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildShortCredentialUrl({ to, from, id }) {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();

  const untukSlug = toSlug(to);
  const dariSlug = toSlug(from);
  if (untukSlug) params.set('untuk', untukSlug);
  if (dariSlug) params.set('dari', dariSlug);
  params.set('id', id);

  url.search = `?${params.toString()}`;
  url.hash = '';
  return url.toString();
}

export function buildCredentialUrl(payload) {
  const encoded = encodeCredential(payload);
  const url = new URL(window.location.href);
  const params = new URLSearchParams();

  const untukSlug = toSlug(payload.to);
  const dariSlug = toSlug(payload.from);
  if (untukSlug) params.set('untuk', untukSlug);
  if (dariSlug) params.set('dari', dariSlug);
  params.set('k', encoded);

  url.search = `?${params.toString()}`;
  url.hash = '';
  return url.toString();
}
