import * as THREE from 'three';

export type PaperEdition = 'classic' | 'holiday' | 'kraft';

export function createNewspaperTexture(
  edition: PaperEdition,
  maxAnisotropy = 8
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const palettes = {
    classic: {
      bg: '#E8DFCA',
      edgeTint: '#D8CCB0',
      ink: '#242320',
      muted: '#57534A',
      accent: '#7D2824',
      rule: '#9A8F79',
    },
    holiday: {
      bg: '#EFE7D6',
      edgeTint: '#DFD2B7',
      ink: '#1F2B23',
      muted: '#4B574E',
      accent: '#8C2527',
      rule: '#8E836E',
    },
    kraft: {
      bg: '#D5BD98',
      edgeTint: '#C1A47A',
      ink: '#2E2318',
      muted: '#5D4A36',
      accent: '#18402F',
      rule: '#8A7050',
    },
  };

  const p = palettes[edition];

  // Base paper fill + subtle aged edge vignette
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.5,
    size * 0.25,
    size * 0.5,
    size * 0.5,
    size * 0.72
  );
  grad.addColorStop(0, 'rgba(255,255,255,0.06)');
  grad.addColorStop(1, 'rgba(92,74,48,0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle newsprint grain & recycled pulp flecks
  for (let i = 0; i < 4200; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * size;
    const y = (Math.sin(i * 78.233) * 19341.123 % 1 + 1) % 1 * size;
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(40,32,20,0.055)' : 'rgba(255,250,238,0.08)';
    ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1, 1);
  }

  // Outer broadsheet margin frame
  const m = 44;
  ctx.strokeStyle = p.rule;
  ctx.lineWidth = 2;
  ctx.strokeRect(m, m, size - m * 2, size - m * 2);

  // Masthead
  ctx.fillStyle = p.ink;
  ctx.textAlign = 'center';
  ctx.font = '700 42px Georgia, serif';
  const masthead =
    edition === 'holiday'
      ? 'THE FESTIVE CHRONICLE'
      : edition === 'kraft'
        ? 'MAKER WORKSHOP GAZETTE'
        : 'THE WINTER CHRONICLE';
  ctx.fillText(masthead, size / 2, 108);

  // Sub-header bar
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(m + 14, 126);
  ctx.lineTo(size - m - 14, 126);
  ctx.stroke();

  ctx.font = '600 14px monospace';
  ctx.fillStyle = p.muted;
  ctx.fillText(
    'VOL. XII · NO. 10 · DECEMBER 10 EDITION · UPCYCLING SPECIAL',
    size / 2,
    148
  );

  ctx.strokeStyle = p.rule;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(m + 14, 160);
  ctx.lineTo(size - m - 14, 160);
  ctx.stroke();

  // Feature Headline
  ctx.fillStyle = p.accent;
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText('WASTE TURNS TO HOLIDAY WONDER', size / 2, 206);

  ctx.fillStyle = p.muted;
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(
    'Makers Gather at Room 116 for Festive Paper Folding & Zero-Waste Crafts',
    size / 2,
    234
  );

  // Column layout
  const colTop = 262;
  const colBottom = size - m - 22;
  const cols = 4;
  const innerW = size - m * 2 - 28;
  const colGap = 18;
  const colW = (innerW - colGap * (cols - 1)) / cols;
  const startX = m + 14;

  // Vertical column dividers
  ctx.strokeStyle = p.rule;
  ctx.lineWidth = 1;
  for (let c = 1; c < cols; c++) {
    const x = startX + c * colW + (c - 0.5) * colGap;
    ctx.beginPath();
    ctx.moveTo(x, colTop);
    ctx.lineTo(x, colBottom);
    ctx.stroke();
  }

  // Editorial halftone illustration box spanning cols 2 & 3
  const boxX = startX + colW + colGap;
  const boxW = colW * 2 + colGap;
  const boxY = colTop;
  const boxH = 220;

  ctx.fillStyle = edition === 'kraft' ? 'rgba(46,35,24,0.08)' : 'rgba(30,28,24,0.07)';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  // Draw geometric pine & star woodcut engraving inside illustration box
  const cx = boxX + boxW / 2;
  const cy = boxY + boxH / 2 - 8;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 72);
  ctx.lineTo(cx + 58, cy + 56);
  ctx.lineTo(cx - 58, cy + 56);
  ctx.closePath();
  ctx.stroke();

  // Internal hatching lines inside woodcut tree
  ctx.lineWidth = 1;
  for (let y = cy - 50; y <= cy + 50; y += 8) {
    const frac = (y - (cy - 72)) / 128;
    const half = frac * 54;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();
  }

  // Small star above engraving
  ctx.fillStyle = p.accent;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? 15 : 6;
    const ang = (i * Math.PI) / 4 - Math.PI / 2;
    const sx = cx + Math.cos(ang) * rad;
    const sy = cy - 86 + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = p.muted;
  ctx.font = '500 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('FIG. 1 — FOLDED PINE PATTERN', cx, boxY + boxH - 12);

  // Simulated dense broadsheet paragraphs in columns
  ctx.textAlign = 'left';
  const snippets = [
    'LOCAL MAKERS TURN',
    'DISCARDED SHEETS',
    'INTO ORNAMENTS,',
    'STARS & TREES.',
    'Room 116 hosts the',
    'annual Christmas',
    'Crafts makeathon',
    'starting 12:00 PM.',
    'Bring old newsprint,',
    'cardboard, fabric,',
    'scissors & twine.',
    'Zero new decor;',
    'pure imagination.',
    'Fold along dotted',
    'guides to sculpt',
    'festive wonders.',
  ];

  for (let c = 0; c < cols; c++) {
    const x = startX + c * (colW + colGap);
    let y = c === 1 || c === 2 ? boxY + boxH + 26 : colTop + 14;

    // Column subhead
    ctx.fillStyle = p.ink;
    ctx.font = '700 13px Georgia, serif';
    ctx.fillText(
      c === 0
        ? 'CRAFT NOTES'
        : c === 1
          ? 'FOLD GUIDE'
          : c === 2
            ? 'MATERIALS'
            : 'SANTA RULES',
      x,
      y
    );
    y += 18;

    ctx.font = '400 12px Georgia, serif';
    ctx.fillStyle = p.muted;

    let lineIdx = c * 3;
    while (y < colBottom - 16) {
      if (c === 3 && y > 620 && y < 790) {
        // Mini crossword / pattern block in col 4
        const gw = Math.min(colW - 8, 144);
        const cell = gw / 6;
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = 1;
        for (let r = 0; r < 6; r++) {
          for (let k = 0; k < 6; k++) {
            const gx = x + k * cell;
            const gy = y + r * cell;
            if ((r + k * 2) % 5 === 0) {
              ctx.fillStyle = p.ink;
              ctx.fillRect(gx, gy, cell, cell);
            } else {
              ctx.strokeRect(gx, gy, cell, cell);
            }
          }
        }
        y += cell * 6 + 20;
        ctx.fillStyle = p.muted;
        continue;
      }

      const line = snippets[lineIdx % snippets.length];
      ctx.fillText(line, x, y, colW - 4);
      // Add subtle rule lines mimicking dense print
      ctx.fillStyle = 'rgba(40,36,28,0.28)';
      ctx.fillRect(x, y + 6, colW - 10 - ((lineIdx * 17) % 34), 2);
      ctx.fillStyle = p.muted;
      y += 20;
      lineIdx++;
    }
  }

  // Subtle weathered diagonal crease marks on old newspaper
  ctx.strokeStyle = 'rgba(90,72,48,0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.5);
  ctx.lineTo(size, size * 0.5);
  ctx.moveTo(size * 0.5, 0);
  ctx.lineTo(size * 0.5, size);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createCuttingMatTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Spruce forest self-healing cutting mat base
  ctx.fillStyle = '#173A2C';
  ctx.fillRect(0, 0, size, size);

  // Subtle matte texture noise
  for (let i = 0; i < 3000; i++) {
    const x = ((i * 73) % 997) / 997 * size;
    const y = ((i * 139) % 991) / 991 * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, y, 2, 2);
  }

  const pad = 64;
  const gridSpan = size - pad * 2;
  const steps = 16;
  const stepPx = gridSpan / steps;

  // Minor grid lines
  ctx.strokeStyle = 'rgba(232, 224, 204, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= steps * 2; i++) {
    const pos = pad + (i * stepPx) / 2;
    ctx.beginPath();
    ctx.moveTo(pos, pad);
    ctx.lineTo(pos, size - pad);
    ctx.moveTo(pad, pos);
    ctx.lineTo(size - pad, pos);
    ctx.stroke();
  }

  // Major grid lines
  ctx.strokeStyle = 'rgba(232, 224, 204, 0.34)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i <= steps; i++) {
    const pos = pad + i * stepPx;
    ctx.beginPath();
    ctx.moveTo(pos, pad);
    ctx.lineTo(pos, size - pad);
    ctx.moveTo(pad, pos);
    ctx.lineTo(size - pad, pos);
    ctx.stroke();
  }

  // Outer border
  ctx.strokeStyle = 'rgba(232, 224, 204, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(pad, pad, gridSpan, gridSpan);

  // Diagonal 45° workshop guide lines
  ctx.strokeStyle = 'rgba(232, 224, 204, 0.22)';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(size - pad, size - pad);
  ctx.moveTo(size - pad, pad);
  ctx.lineTo(pad, size - pad);
  ctx.stroke();
  ctx.setLineDash([]);

  // Ruler numbers
  ctx.fillStyle = 'rgba(232, 224, 204, 0.65)';
  ctx.font = '500 13px monospace';
  ctx.textAlign = 'center';
  for (let i = 0; i <= steps; i += 2) {
    const pos = pad + i * stepPx;
    ctx.fillText(String(i * 2), pos, pad - 14);
    ctx.fillText(String(i * 2), pos, size - pad + 24);
  }

  ctx.textAlign = 'left';
  ctx.font = '600 13px monospace';
  ctx.fillText('CHRISTMAS CRAFTS · WORKBENCH MAT · 32×32 CM', pad, size - 18);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createWoodDeskTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#B8956A';
  ctx.fillRect(0, 0, size, size);

  // Subtle warm oak grain streaks
  for (let y = 0; y < size; y += 3) {
    const alpha = 0.04 + (Math.sin(y * 0.14) + 1) * 0.03;
    ctx.fillStyle = y % 6 === 0 ? `rgba(74, 48, 24, ${alpha})` : `rgba(230, 200, 160, ${alpha * 0.7})`;
    ctx.fillRect(0, y, size, 2);
  }

  // Plank seams
  ctx.strokeStyle = 'rgba(65, 42, 22, 0.35)';
  ctx.lineWidth = 2;
  for (let p = 1; p < 4; p++) {
    const py = (size / 4) * p;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(size, py);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, 'rgba(12, 18, 14, 0.48)');
  grad.addColorStop(0.55, 'rgba(12, 18, 14, 0.22)');
  grad.addColorStop(1, 'rgba(12, 18, 14, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
