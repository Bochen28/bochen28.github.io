/* Pomocnicze elementy interfejsu. */

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d) => (n == null || isNaN(n) ? '–' : Number(n).toLocaleString('pl-PL', { maximumFractionDigits: d == null ? 0 : d, minimumFractionDigits: 0 }));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
/* Odmiana: plural(5, 'przepis', 'przepisy', 'przepisów') -> 'przepisów' */
const plural = (n, one, few, many) => { n = Math.abs(n); if (n === 1) return one; const d = n % 10, t = n % 100; return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many; };

/* Rozwijane kroki przygotowania przepisu. Które są otwarte, pamiętamy, żeby odświeżenie widoku ich nie zwijało. */
const OpenSteps = new Set();
/* Wskazówki 💡 pod krokami (przechowywanie, zamienniki) */
function tipsHtml(r) {
  const tips = typeof recipeTips === 'function' ? recipeTips(r) : [];
  return tips.length ? `<ul class="ri-tips">${tips.map(t => `<li>💡 ${esc(t)}</li>`).join('')}</ul>` : '';
}
function stepsBox(r, key, note, portion) {
  const steps = recipeSteps(r);
  if (!steps.length) return '';
  return `<details class="steps-x" data-sx="${esc(key)}"${OpenSteps.has(key) ? ' open' : ''}><summary>👨‍🍳 Jak zrobić · ${steps.length} ${plural(steps.length, 'krok', 'kroki', 'kroków')}</summary>`
    + `${note ? `<p class="faint steps-note">${esc(note)}</p>` : ''}<ol class="ri-steps">${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` + tipsHtml(r)
    + `<button class="btn small diet cook-btn" data-cook="${esc(r.id)}" data-cpor="${portion || 1}">▶ Gotuj krok po kroku</button></details>`;
}

const UI = {
  toast(msg, type) {
    const box = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.innerHTML = esc(msg);
    box.appendChild(el);
    setTimeout(() => el.classList.add('out'), 3600);
    setTimeout(() => el.remove(), 4200);
  },

  modal(html, opts) {
    const o = opts || {};
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.innerHTML = `<div class="modal ${o.wide ? 'wide' : ''}" role="dialog" aria-modal="true">
      <button class="modal-x" data-close aria-label="Zamknij">✕</button>${html}</div>`;
    document.body.appendChild(wrap);
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); if (o.onClose) o.onClose(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('mousedown', e => { if (e.target === wrap) close(); });
    wrap.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
    const first = wrap.querySelector('input, textarea, select');
    if (first && !o.noFocus && matchMedia('(pointer: fine)').matches) setTimeout(() => first.focus(), 30);
    return { el: wrap.querySelector('.modal'), close };
  },

  confirm(msg, okText) {
    return new Promise(res => {
      const m = UI.modal(`<h3>Potwierdź</h3><p>${esc(msg)}</p>
        <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn danger" data-ok>${esc(okText || 'Tak')}</button></div>`, { onClose: () => res(false) });
      m.el.querySelector('[data-ok]').onclick = () => { res(true); m.close(); };
    });
  },

  bar(value, target, cls) {
    const pct = target ? clamp(value / target * 100, 0, 100) : 0;
    const over = target && value > target * 1.1;
    return `<div class="bar ${cls || ''} ${over ? 'over' : ''}"><i style="width:${pct}%"></i></div>`;
  },

  download(filename, content, type) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: type || 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  },

  pickFile(accept) {
    return new Promise(res => {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = accept || '';
      inp.onchange = () => res(inp.files[0] || null);
      inp.click();
    });
  }
};
