const T = {
  es: { rcT: 'Último asiento', rcE: 'Ejemplo', rcR: 'solicitudes', rcA1: 'Reserva', rcA2: 'atómica', rcS: '1 asiento', rcH: 'retenido', rcN: '99 sin cupo', rcO: 'Sin sobreventa', srT: 'Ruta alternativa', srE: 'Ejemplo', srC: 'Directo cancelado', srV: 'Conexión viable', srS: 'Cupos en ambos tramos' },
  en: { rcT: 'Last seat', rcE: 'Example', rcR: 'requests', rcA1: 'Atomic', rcA2: 'booking', rcS: '1 seat', rcH: 'held', rcN: '99 get none', rcO: 'No overselling', srT: 'Alternative route', srE: 'Example', srC: 'Direct cancelled', srV: 'Viable connection', srS: 'Seats on both legs' },
};
const M = "'Geist Mono',monospace";

// Versión para marcos estrechos: menos rótulos y letra mayor sobre 320x200.
// A 231 px de ancho real, 16 unidades son 11,5 px.
function compact(label, title, example, body) {
  return `<svg class="led-diagram led-compact" viewBox="0 0 320 200" role="img" aria-label="${label}"><rect width="320" height="200" fill="var(--diag-bg)"/><g font-family="${M}" font-size="16"><text x="14" y="26" fill="var(--diag-amber)">${title.toUpperCase()}</text><text x="306" y="26" fill="var(--diag-muted)" text-anchor="end">${example.toUpperCase()}</text>${body}</g></svg>`;
}

function reserveCoreCompact(t, label) {
  let g = '';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const w = r === 3 && c === 5;
      g += `<rect x="${22 + c * 13}" y="${58 + r * 13}" width="9" height="4" fill="var(${w ? '--diag-hot' : '--diag-ink'})" opacity="${w ? 1 : 0.35}"/>`;
    }
  }
  return compact(label, t.rcT, t.rcE, `${g}<path d="M104 99H134M186 99H236" stroke="var(--diag-amber)" stroke-width="2" stroke-dasharray="7 4" fill="none"/><circle cx="160" cy="99" r="25" fill="none" stroke="var(--diag-line)"/><path d="M149 96h22v17h-22zM153 96v-6a7 7 0 0 1 14 0v6" fill="none" stroke="var(--diag-hot)" stroke-width="2"/><path d="M242 70h52v58h-52z" fill="none" stroke="var(--diag-line)" stroke-width="1.5"/><path d="M255 100l9 9l18-20" fill="none" stroke="var(--diag-hot)" stroke-width="3"/><g text-anchor="middle"><text x="59" y="156" fill="var(--diag-ink)">100</text><text x="262" y="156" fill="var(--diag-ink)">${t.rcS}</text><text x="160" y="186" fill="var(--diag-hot)" font-weight="600">${t.rcO}</text></g>`);
}

function skyRecoverCompact(t, label) {
  return compact(label, t.srT, t.srE, `<path d="M40 126H280" stroke="var(--diag-warn)" stroke-width="2" stroke-dasharray="6 7"/><path d="M152 118l16 16M168 118l-16 16" stroke="var(--diag-warn)" stroke-width="3"/><path d="M40 126Q85 68 160 68" fill="none" stroke="var(--diag-amber)" stroke-width="3" stroke-dasharray="10 5"/><path d="M160 68Q235 68 280 126" fill="none" stroke="var(--diag-cyan)" stroke-width="3" stroke-dasharray="10 5"/><g fill="var(--diag-bg)" stroke="var(--diag-hot)" stroke-width="3"><circle cx="40" cy="126" r="7"/><circle cx="160" cy="68" r="7"/><circle cx="280" cy="126" r="7"/></g><g text-anchor="middle" font-weight="600"><text x="40" y="156" fill="var(--diag-hot)">PTY</text><text x="160" y="52" fill="var(--diag-cyan)">BOG</text><text x="280" y="156" fill="var(--diag-hot)">MIA</text><text x="160" y="186" fill="var(--diag-warn)">${t.srC}</text></g>`);
}

export function reserveCoreSvg(l = 'es') {
  const t = T[l] || T.es;
  let g = '', k = '';
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const w = r === 4 && c === 9;
      g += `<rect x="${64 + c * 15}" y="${116 + r * 14}" width="11" height="3.2" fill="var(${w ? '--diag-hot' : '--diag-ink'})" opacity="${w ? 1 : (0.16 + ((r * 7 + c * 13) % 11) * 0.032).toFixed(2)}"/>`;
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    k += `<line x1="${(340 + Math.cos(a) * 44).toFixed(1)}" y1="${(180 + Math.sin(a) * 44).toFixed(1)}" x2="${(340 + Math.cos(a) * 52).toFixed(1)}" y2="${(180 + Math.sin(a) * 52).toFixed(1)}" stroke="var(${i >= 10 && i <= 14 ? '--diag-amber' : '--diag-line'})" stroke-width="2.2"/>`;
  }
  return `<svg class="led-diagram led-full" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${t.rcT}: 100 ${t.rcR}, ${t.rcA1} ${t.rcA2}, ${t.rcS} ${t.rcH}, ${t.rcN}, ${t.rcO}"><rect width="640" height="400" fill="var(--diag-bg)"/><line x1="40" y1="60" x2="600" y2="60" stroke="var(--diag-line)"/><line x1="40" y1="340" x2="600" y2="340" stroke="var(--diag-line)"/><text x="40" y="42" fill="var(--diag-amber)" font-family="${M}" font-size="14" letter-spacing="1.4">${t.rcT.toUpperCase()}</text><text x="600" y="42" fill="var(--diag-muted)" text-anchor="end" font-family="${M}" font-size="14" letter-spacing="1">${t.rcE.toUpperCase()}</text>${g}<path d="M218 122C264 122 256 180 292 180M218 148C260 148 262 180 292 180M218 212C260 212 262 180 292 180M218 240C264 240 256 180 292 180" fill="none" stroke="var(--diag-dim)" stroke-width="1.2" stroke-dasharray="5 5"/><line x1="218" y1="173" x2="288" y2="173" stroke="var(--diag-amber)" stroke-width="2" stroke-dasharray="8 4"/><line x1="394" y1="180" x2="478" y2="180" stroke="var(--diag-hot)" stroke-width="2.2" stroke-dasharray="10 4"/><path d="M470 172L482 180L470 188" fill="none" stroke="var(--diag-hot)" stroke-width="2.2"/><circle cx="340" cy="180" r="36" fill="none" stroke="var(--diag-line)"/>${k}<rect x="323" y="176" width="34" height="24" fill="none" stroke="var(--diag-hot)" stroke-width="2"/><path d="M330 176v-8a10 10 0 0 1 20 0v8" fill="none" stroke="var(--diag-hot)" stroke-width="2"/><line x1="340" y1="185" x2="340" y2="192" stroke="var(--diag-amber)" stroke-width="2.4"/><rect x="500" y="140" width="76" height="80" fill="none" stroke="var(--diag-line)" stroke-width="1.5"/><rect x="510" y="150" width="56" height="4" fill="var(--diag-amber)"/><rect x="510" y="162" width="38" height="3" fill="var(--diag-dim)"/><rect x="510" y="172" width="46" height="3" fill="var(--diag-dim)"/><path d="M524 194l9 9l18-20" fill="none" stroke="var(--diag-hot)" stroke-width="2.6"/><g text-anchor="middle" font-family="${M}"><text x="137" y="286" fill="var(--diag-amber)" font-size="18" font-weight="600">100</text><text x="137" y="308" fill="var(--diag-ink)" font-size="14">${t.rcR}</text><text x="340" y="286" fill="var(--diag-ink)" font-size="14">${t.rcA1}</text><text x="340" y="308" fill="var(--diag-muted)" font-size="14">${t.rcA2}</text><text x="538" y="286" fill="var(--diag-amber)" font-size="15" font-weight="600">${t.rcS}</text><text x="538" y="308" fill="var(--diag-ink)" font-size="14">${t.rcH}</text></g><text x="40" y="368" fill="var(--diag-muted)" font-family="${M}" font-size="14">${t.rcN}</text><text x="600" y="368" fill="var(--diag-hot)" text-anchor="end" font-family="${M}" font-size="14" font-weight="600">${t.rcO}</text></svg>` + reserveCoreCompact(t, `${t.rcT}: 100 ${t.rcR}, ${t.rcA1} ${t.rcA2}, ${t.rcS} ${t.rcH}, ${t.rcN}, ${t.rcO}`);
}

export function skyRecoverSvg(l = 'es') {
  const t = T[l] || T.es;
  let a = '';
  for (let r = 80; r <= 224; r += 36) {
    a += `<circle cx="320" cy="200" r="${r}" fill="none" stroke="var(--diag-dim)" stroke-dasharray="${r > 150 ? '4 10' : '3 7'}"/>`;
  }
  return `<svg class="led-diagram led-full" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${t.srT}: PTY, BOG, MIA — ${t.srC}, ${t.srV}, ${t.srS}"><rect width="640" height="400" fill="var(--diag-bg)"/><line x1="40" y1="60" x2="600" y2="60" stroke="var(--diag-line)"/><line x1="40" y1="340" x2="600" y2="340" stroke="var(--diag-line)"/><text x="40" y="42" fill="var(--diag-amber)" font-family="${M}" font-size="14" letter-spacing="1.4">${t.srT.toUpperCase()}</text><text x="600" y="42" fill="var(--diag-muted)" text-anchor="end" font-family="${M}" font-size="14" letter-spacing="1">${t.srE.toUpperCase()}</text><g clip-path="inset(60px 40px 60px 40px)">${a}</g><line x1="92" y1="234" x2="548" y2="234" stroke="var(--diag-warn)" stroke-width="1.8" stroke-dasharray="6 8" opacity="0.72"/><circle cx="320" cy="234" r="14" fill="var(--diag-bg)" stroke="var(--diag-warn)" stroke-width="1.5"/><path d="M314 228L326 240M326 228L314 240" stroke="var(--diag-warn)" stroke-width="2.2"/><path d="M92 234Q190 132 320 132" fill="none" stroke="var(--diag-amber)" stroke-width="2.6" stroke-dasharray="11 5"/><path d="M320 132Q450 132 548 234" fill="none" stroke="var(--diag-cyan)" stroke-width="2.6" stroke-dasharray="11 5"/><circle cx="92" cy="234" r="16" fill="none" stroke="var(--diag-amber)" stroke-dasharray="4 4"/><circle cx="92" cy="234" r="7" fill="var(--diag-bg)" stroke="var(--diag-hot)" stroke-width="2.6"/><circle cx="320" cy="132" r="18" fill="none" stroke="var(--diag-cyan)" stroke-width="1.2" stroke-dasharray="5 4"/><circle cx="320" cy="132" r="7" fill="var(--diag-bg)" stroke="var(--diag-cyan)" stroke-width="2.6"/><circle cx="548" cy="234" r="16" fill="none" stroke="var(--diag-cyan)" stroke-dasharray="4 4"/><circle cx="548" cy="234" r="7" fill="var(--diag-bg)" stroke="var(--diag-hot)" stroke-width="2.6"/><g text-anchor="middle" font-family="${M}"><text x="92" y="278" fill="var(--diag-hot)" font-size="18" font-weight="600">PTY</text><text x="320" y="106" fill="var(--diag-cyan)" font-size="18" font-weight="600">BOG</text><text x="548" y="278" fill="var(--diag-hot)" font-size="18" font-weight="600">MIA</text><text x="320" y="276" fill="var(--diag-warn)" font-size="14">${t.srC}</text></g><text x="40" y="368" fill="var(--diag-muted)" font-family="${M}" font-size="14">${t.srV}</text><text x="600" y="368" fill="var(--diag-ink)" text-anchor="end" font-family="${M}" font-size="14">${t.srS}</text></svg>` + skyRecoverCompact(t, `${t.srT}: PTY, BOG, MIA — ${t.srC}, ${t.srV}, ${t.srS}`);
}
