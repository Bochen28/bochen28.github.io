/* Proste wykresy SVG z podpowiedziami po najechaniu myszą. */

const Charts = {
  _reg: {},
  _n: 0,
  colors() {
    const dark = Store.state.settings.theme !== 'light';
    return dark
      ? { s1: '#338ced', s2: '#e76624', s3: '#00a888', seq: ['#2a3140', '#0f4a96', '#1b64be', '#338ced', '#84b9f3'] }
      : { s1: '#257de0', s2: '#f47230', s3: '#00b894', seq: ['#e9edf2', '#b6d5f8', '#84b9f3', '#338ced', '#1757ac'] };
  },

  /* Wykres liniowy. series: [{name, color, points:[{x:'YYYY-MM-DD', y}], dots, line}] */
  line(opts) {
    const id = 'ch' + (++this._n);
    const W = 480, H = opts.height || 210, L = 40, R = 52, T = 14, B = 26;
    const all = opts.series.flatMap(s => s.points);
    if (all.length < 1) return `<div class="empty-state"><span class="big">📉</span>${esc(opts.empty || 'Za mało danych – wpisuj regularnie, a wykres się pojawi.')}</div>`;
    const xs = [...new Set(all.map(p => p.x))].sort();
    const x0 = D.parse(opts.from || xs[0]).getTime(), x1 = D.parse(opts.to || xs[xs.length - 1]).getTime();
    let ys = all.map(p => p.y);
    if (opts.target != null) ys.push(opts.target);
    let y0 = opts.yMin != null ? opts.yMin : Math.min(...ys), y1 = opts.yMax != null ? opts.yMax : Math.max(...ys);
    if (y0 === y1) { y0 -= 1; y1 += 1; }
    const pad = (y1 - y0) * 0.12;
    if (opts.yMin == null) y0 -= pad;
    if (opts.yMax == null) y1 += pad;
    const sx = x => L + (x1 === x0 ? (W - L - R) / 2 : (D.parse(x).getTime() - x0) / (x1 - x0) * (W - L - R));
    const sy = y => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
    const ticks = niceTicks(y0, y1, 4);
    const fy = opts.yFmt || (v => fmt(v, 1));
    let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}" id="${id}" role="img" aria-label="${esc(opts.title || 'wykres')}">`;
    for (const t of ticks) svg += `<line class="grid-l" x1="${L}" x2="${W - R}" y1="${sy(t)}" y2="${sy(t)}"/><text x="${L - 6}" y="${sy(t) + 4}" text-anchor="end">${esc(fy(t))}</text>`;
    const xl = xLabels(opts.from || xs[0], opts.to || xs[xs.length - 1], 5);
    for (const k of xl) svg += `<text x="${sx(k)}" y="${H - 6}" text-anchor="middle">${esc(D.short(k))}</text>`;
    if (opts.target != null) svg += `<line x1="${L}" x2="${W - R}" y1="${sy(opts.target)}" y2="${sy(opts.target)}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W - R + 6}" y="${sy(opts.target) + 4}">${esc(opts.targetLabel || 'cel')}</text>`;
    for (const s of opts.series) {
      const pts = [...s.points].sort((a, b) => (a.x < b.x ? -1 : 1));
      if (s.line !== false && pts.length > 1) svg += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + sx(p.x).toFixed(1) + ' ' + sy(p.y).toFixed(1)).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      if (s.dots || pts.length === 1) for (const p of pts) svg += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="4" fill="${s.color}" stroke="var(--panel)" stroke-width="2"/>`;
      const last = pts[pts.length - 1];
      if (last && s.label !== false) svg += `<text x="${sx(last.x) + 8}" y="${sy(last.y) + 4}" style="fill:var(--text)">${esc(fy(last.y))}</text>`;
    }
    svg += `<line class="xh" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="var(--faint)" stroke-width="1" visibility="hidden"/>`;
    svg += `<rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent" data-hover="${id}"/></svg>`;
    this._reg[id] = { type: 'line', W, L, R, sx, xs, series: opts.series, fy, x0, x1 };
    const legend = opts.series.length > 1 ? `<div class="legend">${opts.series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
    return legend + svg;
  },

  /* Wykres słupkowy: points [{x:'YYYY-MM-DD' lub etykieta, y, label}] */
  bars(opts) {
    const id = 'ch' + (++this._n);
    const W = 480, H = opts.height || 190, L = 40, R = 40, T = 12, B = 26;
    const pts = opts.points;
    if (!pts.length || pts.every(p => !p.y)) return `<div class="empty-state"><span class="big">📊</span>${esc(opts.empty || 'Brak danych do pokazania.')}</div>`;
    const ymax = Math.max(...pts.map(p => p.y), opts.target || 0) * 1.12 || 1;
    const sy = y => T + (1 - y / ymax) * (H - T - B);
    const bw = (W - L - R) / pts.length;
    const fy = opts.yFmt || (v => fmt(v));
    let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}" id="${id}" role="img" aria-label="${esc(opts.title || 'wykres')}">`;
    for (const t of niceTicks(0, ymax, 4)) svg += `<line class="grid-l" x1="${L}" x2="${W - R}" y1="${sy(t)}" y2="${sy(t)}"/><text x="${L - 6}" y="${sy(t) + 4}" text-anchor="end">${esc(fy(t))}</text>`;
    const every = Math.ceil(pts.length / 7);
    pts.forEach((p, i) => {
      const x = L + i * bw + 1, w = Math.max(2, bw - 2);
      const y = sy(p.y), h = H - B - y;
      const r = Math.min(4, w / 2, h);
      if (p.y > 0) svg += `<path d="M${x} ${H - B} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${H - B} Z" fill="${p.color || opts.color}" data-tip="${esc((p.tip || p.label || p.x) + ': ' + fy(p.y) + (opts.unit || ''))}"/>`;
      svg += `<rect x="${L + i * bw}" y="${T}" width="${bw}" height="${H - T - B}" fill="transparent" data-tip="${esc((p.tip || p.label || p.x) + ': ' + fy(p.y) + (opts.unit || ''))}"/>`;
      if (i % every === 0) svg += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${esc(p.label || D.short(p.x))}</text>`;
    });
    if (opts.target) svg += `<line x1="${L}" x2="${W - R}" y1="${sy(opts.target)}" y2="${sy(opts.target)}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W - R + 6}" y="${sy(opts.target) + 4}">${esc(opts.targetLabel || 'cel')}</text>`;
    svg += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="var(--line)"/></svg>`;
    return svg;
  },

  /* Mapa kalendarza (np. nawyki): cells [{x:'YYYY-MM-DD', v:0..1}] */
  heat(cells) {
    const c = this.colors().seq;
    const first = cells.length ? D.dow(cells[0].x) : 0;
    const pad = Array.from({ length: first }, () => '<i style="visibility:hidden"></i>').join('');
    return `<div class="heat">${pad}${cells.map(p => {
      const step = p.v == null ? -1 : p.v <= 0 ? 0 : p.v < 0.34 ? 1 : p.v < 0.67 ? 2 : p.v < 1 ? 3 : 4;
      return `<i style="background:${step < 0 ? 'transparent' : c[step]};${step < 0 ? 'border:1px dashed var(--line)' : ''}" data-tip="${esc(D.short(p.x) + ': ' + (p.v == null ? 'brak danych' : Math.round(p.v * 100) + '% nawyków'))}"></i>`;
    }).join('')}</div>
    <div class="legend mt"><span>Mniej</span>${c.map(col => `<span><i style="background:${col};width:14px;height:14px;border-radius:3px"></i></span>`).join('')}<span>Więcej</span></div>`;
  },

  /* Podpowiedzi po najechaniu */
  bind(root) {
    let tip = document.querySelector('.chart-tip');
    if (!tip) { tip = document.createElement('div'); tip.className = 'chart-tip hidden'; document.body.appendChild(tip); }
    const show = (html, e) => { tip.innerHTML = html; tip.classList.remove('hidden'); tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY + 14) + 'px'; };
    const hide = () => tip.classList.add('hidden');
    root.addEventListener('mousemove', e => {
      const t = e.target;
      if (t.dataset && t.dataset.tip) { show(esc(t.dataset.tip), e); return; }
      if (t.dataset && t.dataset.hover) {
        const reg = this._reg[t.dataset.hover];
        const svg = t.ownerSVGElement;
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        let best = null, bd = 1e9;
        for (const x of reg.xs) { const d = Math.abs(reg.sx(x) - p.x); if (d < bd) { bd = d; best = x; } }
        const xh = svg.querySelector('.xh');
        xh.setAttribute('x1', reg.sx(best)); xh.setAttribute('x2', reg.sx(best)); xh.setAttribute('visibility', 'visible');
        const rows = reg.series.map(s => { const v = s.points.find(q => q.x === best); return v ? `<div><i style="display:inline-block;width:10px;height:3px;background:${s.color};vertical-align:middle;margin-right:6px"></i>${esc(s.name)}: <b>${esc(reg.fy(v.y))}</b></div>` : ''; }).join('');
        show(`<b>${esc(D.nice(best, { weekday: 'short', day: 'numeric', month: 'short' }))}</b>${rows}`, e);
        return;
      }
      hide();
      root.querySelectorAll('.xh').forEach(l => l.setAttribute('visibility', 'hidden'));
    });
    root.addEventListener('mouseleave', hide);
  }
};

function niceTicks(a, b, n) {
  const span = b - a;
  const step0 = span / n;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) || step0;
  const out = [];
  for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Math.round(v * 1000) / 1000);
  return out;
}

function xLabels(from, to, n) {
  const days = Math.max(0, D.diff(to, from));
  if (days === 0) return [from];
  const step = Math.max(1, Math.ceil(days / n));
  const out = [];
  for (let i = 0; i <= days; i += step) out.push(D.add(from, i));
  return out;
}
