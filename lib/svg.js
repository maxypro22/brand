// ============================================================
// SVG builders — return innerHTML strings for <svg> elements.
// Pure functions, safe to run on server or client.
// ============================================================

export function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return h;
}

export function shade(hex, amt) {
  const c = hex.replace("#", "");
  const n = parseInt(c.length === 3 ? c.split("").map((x) => x + x).join("") : c, 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Nautilus-style watch with configurable dial colour.
export function buildWatch(dial = "#161616", opts = {}) {
  const { plain, diamond, k = "" } = opts;
  const idm = "m" + Math.abs(hashStr(dial + k));
  const dialLight = shade(dial, 34), dialDark = shade(dial, -26);

  let markers = "";
  if (!plain) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const cx = 100 + Math.cos(a) * 46, cy = 150 + Math.sin(a) * 46;
      markers += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="#f4f4f4"/>`;
    }
  }

  let bezel = "";
  if (diamond) {
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2, cx = 100 + Math.cos(a) * 70, cy = 150 + Math.sin(a) * 70;
      bezel += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3" fill="#eaeaea" stroke="#bcbcbc" stroke-width=".5"/>`;
    }
  }

  return `
  <defs>
    <linearGradient id="${idm}b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f2f2f2"/><stop offset=".5" stop-color="#b9b9b9"/><stop offset="1" stop-color="#8f8f8f"/>
    </linearGradient>
    <radialGradient id="${idm}d" cx="42%" cy="38%" r="75%">
      <stop offset="0" stop-color="${dialLight}"/><stop offset="72%" stop-color="${dial}"/><stop offset="100%" stop-color="${dialDark}"/>
    </radialGradient>
  </defs>
  <rect x="74" y="6"  width="52" height="70" rx="10" fill="url(#${idm}b)"/>
  <rect x="78" y="14" width="44" height="10" rx="5" fill="#cfcfcf"/><rect x="78" y="30" width="44" height="10" rx="5" fill="#cfcfcf"/><rect x="78" y="46" width="44" height="10" rx="5" fill="#cfcfcf"/>
  <rect x="74" y="224" width="52" height="70" rx="10" fill="url(#${idm}b)"/>
  <rect x="78" y="244" width="44" height="10" rx="5" fill="#cfcfcf"/><rect x="78" y="260" width="44" height="10" rx="5" fill="#cfcfcf"/><rect x="78" y="276" width="44" height="10" rx="5" fill="#cfcfcf"/>
  <rect x="160" y="142" width="14" height="16" rx="3" fill="url(#${idm}b)"/>
  <circle cx="100" cy="150" r="82" fill="url(#${idm}b)"/>
  <circle cx="100" cy="150" r="74" fill="#e4e4e4"/>
  ${bezel}
  <circle cx="100" cy="150" r="60" fill="url(#${idm}d)" stroke="#0003" stroke-width="1"/>
  ${markers}
  <text x="100" y="120" fill="#eee" font-family="Playfair Display" font-size="10" letter-spacing="1" text-anchor="middle" opacity=".9">NMJ</text>
  <rect x="98" y="112" width="4" height="42" rx="2" fill="#f0f0f0"/>
  <rect x="99" y="120" width="2" height="34" rx="1" fill="#fff"/>
  <line x1="100" y1="150" x2="128" y2="150" stroke="#f0f0f0" stroke-width="2"/>
  <circle cx="100" cy="150" r="4" fill="#fafafa"/>`;
}

// Perfume carton. variant: 'solid' | 'panel' | 'stripe'
export function buildPerfume(o) {
  const front = o.front, side = shade(front, -28), top = shade(front, 26);
  const isLight = o.textLight;
  const tx = isLight ? "#fff" : "#222", sub = isLight ? "rgba(255,255,255,.8)" : "#666";
  let accent = "";
  if (o.variant === "panel") {
    accent = `<rect x="55" y="150" width="110" height="70" fill="${o.accent}" opacity=".9"/>
              <path d="M55 150 q30 -18 55 4 t55 -2 v68 h-110z" fill="${shade(o.accent, 20)}" opacity=".5"/>`;
  }
  if (o.variant === "stripe") {
    accent = `<rect x="55" y="40" width="26" height="230" fill="#141414"/>`;
  }
  const brandY = o.variant === "solid" ? 205 : 190;
  return `
  <polygon points="55,40 165,40 150,20 40,20" fill="${top}"/>
  <polygon points="165,40 165,270 150,290 150,20" fill="${side}"/>
  <rect x="55" y="40" width="110" height="230" fill="${front}"/>
  ${accent}
  <text x="110" y="78" fill="${tx}" font-family="Jost" font-weight="600" font-size="17" letter-spacing="1.5" text-anchor="middle">${o.title}</text>
  <text x="110" y="95" fill="${sub}" font-family="Jost" font-size="7" letter-spacing="2.5" text-anchor="middle">${o.collection || "NMJ COLLECTION"}</text>
  <text x="110" y="${brandY + 6}" fill="${o.variant === "panel" ? "#b8975a" : tx}" font-family="Playfair Display" font-weight="700" font-size="17" letter-spacing="2" text-anchor="middle">NMJ</text>
  <text x="110" y="258" fill="${sub}" font-family="Jost" font-size="6.5" letter-spacing="2" text-anchor="middle">EAU DE PARFUM</text>`;
}

// Hero chronograph macro ticks
export function heroTicks() {
  let s = "";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r1 = i % 5 === 0 ? 196 : 204, r2 = 210;
    s += `<line x1="${(300 + Math.cos(a) * r1).toFixed(1)}" y1="${(300 + Math.sin(a) * r1).toFixed(1)}" x2="${(300 + Math.cos(a) * r2).toFixed(1)}" y2="${(300 + Math.sin(a) * r2).toFixed(1)}" stroke-width="${i % 5 === 0 ? 3 : 1.2}"/>`;
  }
  return s;
}
