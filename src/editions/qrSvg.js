import QRCode from 'qrcode';

export const qrMatrix = (text) => {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const n = qr.modules.size;
  const modules = [];
  for (let r = 0; r < n; r += 1) {
    const row = [];
    for (let c = 0; c < n; c += 1) row.push(qr.modules.get(r, c) ? 1 : 0);
    modules.push(row);
  }
  return { modules, version: qr.version };
};

const xml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');

export const qrSvgString = (text, { moduleSize = 4, margin = 4, dark = '#1c1915', light = '#f6f3ec' } = {}) => {
  const { modules } = qrMatrix(text);
  const n = modules.length;
  const dim = (n + margin * 2) * moduleSize;
  const rects = [];
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (!modules[r][c]) continue;
      const x = (c + margin) * moduleSize;
      const y = (r + margin) * moduleSize;
      rects.push(`<rect x="${x}" y="${y}" width="${moduleSize}" height="${moduleSize}"/>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}" role="img" aria-label="${xml(`QR code for ${text}`)}">
  <title>${xml(text)}</title>
  <rect width="100%" height="100%" fill="${xml(light)}"/>
  <g fill="${xml(dark)}">${rects.join('')}</g>
</svg>`;
};

export const downloadSvg = (filename, svg) => {
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const href = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
};
