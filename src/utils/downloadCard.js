// Generates a crisp 900x1200 (3:4) PNG credential card for download

const FALLBACK_GRADIENTS = {
  'card-1': ['#C0C9D9', '#BAD9E6', '#EBC9AE'],
  'card-2': ['#EFCEBE', '#DDAD95', '#BF9FA5'],
  'card-3': ['#7DA3BB', '#B0AEC6', '#EFCEBE'],
  'card-4': ['#1F2430', '#4C6165', '#938B90'],
  'card-5': ['#EBC9AE', '#DDAD95', '#C0C9D9'],
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function downloadCredentialPng({ card, to, from, credId }) {
  const W = 900;
  const H = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Try drawing custom card image, otherwise draw Tidewell-style editorial fallback
  try {
    const img = await loadImage(card.imageSrc);
    const imgRatio = img.width / img.height;
    const canvasRatio = W / H;
    let dw = W;
    let dh = H;
    let dx = 0;
    let dy = 0;
    if (imgRatio > canvasRatio) {
      dh = H;
      dw = H * imgRatio;
      dx = (W - dw) / 2;
    } else {
      dw = W;
      dh = W / imgRatio;
      dy = (H - dh) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  } catch {
    const stops = FALLBACK_GRADIENTS[card.id] || FALLBACK_GRADIENTS['card-1'];
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, stops[0]);
    grad.addColorStop(0.5, stops[1]);
    grad.addColorStop(1, stops[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative waves
    ctx.fillStyle =
      card.id === 'card-4' ? 'rgba(241,236,234,0.08)' : 'rgba(31,36,48,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, 780);
    ctx.quadraticCurveTo(225, 680, 450, 760);
    ctx.quadraticCurveTo(675, 840, 900, 740);
    ctx.lineTo(900, 1200);
    ctx.lineTo(0, 1200);
    ctx.closePath();
    ctx.fill();

    // Sun / moon circle
    ctx.beginPath();
    ctx.arc(690, 240, 84, 0, Math.PI * 2);
    ctx.fill();

    // Editorial typography
    ctx.fillStyle = card.accentColor || '#1F2430';
    ctx.font = '600 26px Inter, system-ui, sans-serif';
    ctx.fillText(`DESAIN ${card.number}`, 64, 96);

    ctx.globalAlpha = 0.7;
    ctx.font = '600 24px Inter, system-ui, sans-serif';
    ctx.fillText('KADOKATA • NATAL 2026', 64, 470);

    ctx.globalAlpha = 1;
    ctx.font = '700 72px Inter, system-ui, sans-serif';
    ctx.fillText(card.name, 64, 555);

    ctx.globalAlpha = 0.78;
    ctx.font = '500 32px Inter, system-ui, sans-serif';
    ctx.fillText(card.editionNote, 64, 615);
    ctx.globalAlpha = 1;
  }

  // 2. Sleek Frosted-Glass Footer at bottom
  const boxX = 48;
  const boxY = 980;
  const boxW = W - 96;
  const boxH = 172;

  ctx.save();
  ctx.shadowColor = 'rgba(31, 36, 48, 0.14)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 32);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.stroke();
  ctx.restore();

  // Center subtle star
  ctx.fillStyle = 'rgba(31, 36, 48, 0.35)';
  ctx.textAlign = 'center';
  ctx.font = '500 26px Inter, system-ui, sans-serif';
  ctx.fillText('✦', W / 2, boxY + 96);

  // Untuk / Dari
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(31, 36, 48, 0.55)';
  ctx.font = '600 20px Inter, system-ui, sans-serif';
  ctx.fillText('UNTUK', boxX + 42, boxY + 62);

  ctx.fillStyle = '#1F2430';
  ctx.font = '600 40px Inter, system-ui, sans-serif';
  ctx.fillText(to || 'Orang Terkasih', boxX + 42, boxY + 120);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(31, 36, 48, 0.55)';
  ctx.font = '600 20px Inter, system-ui, sans-serif';
  ctx.fillText('DARI', boxX + boxW - 42, boxY + 62);

  ctx.fillStyle = '#1F2430';
  ctx.font = '600 40px Inter, system-ui, sans-serif';
  ctx.fillText(from || 'Seseorang', boxX + boxW - 42, boxY + 120);
  ctx.textAlign = 'left';

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  const safeName = (to || 'ucapan').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  a.href = dataUrl;
  a.download = `KadoKata-${safeName}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Generates a 1080x1920 (9:16) IG Story / WhatsApp Status PNG
export async function downloadStoryPng({ card, to, from, message }) {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Deep Christmas night gradient background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#0B1D16');
  bgGrad.addColorStop(0.55, '#132A21');
  bgGrad.addColorStop(1, '#231015');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle stars
  ctx.fillStyle = 'rgba(252, 211, 77, 0.55)';
  [
    [140, 180],
    [920, 240],
    [200, 1620],
    [880, 1540],
    [540, 130],
  ].forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#EFCEBE';
  ctx.font = '600 26px Inter, system-ui, sans-serif';
  ctx.fillText(`KIRIMAN NATAL DARI ${(from || 'SESEORANG').toUpperCase()}`, W / 2, 210);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 68px "Playfair Display", Georgia, serif';
  ctx.fillText(`Untuk ${to || 'Orang Terkasih'}`, W / 2, 296);

  // Centered 3:4 Card (720x960)
  const cardW = 720;
  const cardH = 960;
  const cardX = (W - cardW) / 2;
  const cardY = 380;

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.clip();

  try {
    const img = await loadImage(card.imageSrc);
    ctx.drawImage(img, cardX, cardY, cardW, cardH);
  } catch {
    const stops = FALLBACK_GRADIENTS[card.id] || FALLBACK_GRADIENTS['card-1'];
    const cGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    cGrad.addColorStop(0, stops[0]);
    cGrad.addColorStop(0.5, stops[1]);
    cGrad.addColorStop(1, stops[2]);
    ctx.fillStyle = cGrad;
    ctx.fillRect(cardX, cardY, cardW, cardH);

    ctx.textAlign = 'left';
    ctx.fillStyle = card.accentColor || '#1F2430';
    ctx.font = '600 24px Inter, system-ui, sans-serif';
    ctx.fillText(`DESAIN ${card.number}`, cardX + 52, cardY + 76);

    ctx.font = '700 60px Inter, system-ui, sans-serif';
    ctx.fillText(card.name, cardX + 52, cardY + 460);

    ctx.globalAlpha = 0.78;
    ctx.font = '500 28px Inter, system-ui, sans-serif';
    ctx.fillText(card.editionNote, cardX + 52, cardY + 512);
    ctx.globalAlpha = 1;
  }

  // Frosted footer inside story card
  const fX = cardX + 36;
  const fY = cardY + cardH - 168;
  const fW = cardW - 72;
  const fH = 132;
  drawRoundedRect(ctx, fX, fY, fW, fH, 24);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(31, 36, 48, 0.6)';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillText('UNTUK', fX + 32, fY + 48);
  ctx.fillStyle = '#1F2430';
  ctx.font = '600 32px Inter, system-ui, sans-serif';
  ctx.fillText(to || 'Orang Terkasih', fX + 32, fY + 94);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(31, 36, 48, 0.6)';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillText('DARI', fX + fW - 32, fY + 48);
  ctx.fillStyle = '#1F2430';
  ctx.font = '600 32px Inter, system-ui, sans-serif';
  ctx.fillText(from || 'Seseorang', fX + fW - 32, fY + 94);
  ctx.restore();

  // Optional custom message below card (wrapped cleanly up to 3 lines)
  if (message) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(241, 236, 234, 0.9)';
    ctx.font = '500 28px Inter, system-ui, sans-serif';
    const maxLineW = 860;
    const rawText = `“${message}”`;
    const lines = [];
    let current = '';
    for (const ch of rawText) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxLineW && current.length > 0) {
        lines.push(current);
        current = ch;
        if (lines.length === 3) break;
      } else {
        current = test;
      }
    }
    if (current && lines.length < 3) lines.push(current);
    lines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, cardY + cardH + 88 + idx * 42);
    });
  }

  // Bottom watermark
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = '600 24px Inter, system-ui, sans-serif';
  ctx.fillText('KadoKata • Natal 2026', W / 2, H - 96);

  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  const safeName = (to || 'ucapan').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  a.href = dataUrl;
  a.download = `KadoKata-Story-${safeName}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
