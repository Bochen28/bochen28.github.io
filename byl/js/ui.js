/* Pomocnicze elementy interfejsu. */

const Views = {};

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d) => (n == null || isNaN(n) ? '–' : Number(n).toLocaleString('pl-PL', { maximumFractionDigits: d == null ? 0 : d, minimumFractionDigits: 0 }));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* Odmiana: plural(5, 'ćwiczenie', 'ćwiczenia', 'ćwiczeń') -> 'ćwiczeń' */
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
    if (first && !o.noFocus) setTimeout(() => first.focus(), 30);
    return { el: wrap.querySelector('.modal'), close };
  },

  confirm(msg, okText) {
    return new Promise(res => {
      const m = UI.modal(`<h3>Potwierdź</h3><p>${esc(msg)}</p>
        <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn danger" data-ok>${esc(okText || 'Tak')}</button></div>`, { onClose: () => res(false) });
      m.el.querySelector('[data-ok]').onclick = () => { res(true); m.close(); };
    });
  },

  prompt(title, label, value) {
    return new Promise(res => {
      let done = false;
      const m = UI.modal(`<h3>${esc(title)}</h3><label class="field"><span>${esc(label)}</span><input type="text" value="${esc(value || '')}"></label>
        <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn primary" data-ok>Zapisz</button></div>`, { onClose: () => { if (!done) res(null); } });
      const inp = m.el.querySelector('input');
      const ok = () => { done = true; res(inp.value.trim()); m.close(); };
      m.el.querySelector('[data-ok]').onclick = ok;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
    });
  },

  bar(value, target, cls) {
    const pct = target ? clamp(value / target * 100, 0, 100) : 0;
    const over = target && value > target * 1.1;
    return `<div class="bar ${cls || ''} ${over ? 'over' : ''}"><i style="width:${pct}%"></i></div>`;
  },

  ring(value, target, label, sub, color) {
    const pct = target ? clamp(value / target, 0, 1) : 0;
    const r = 34, c = 2 * Math.PI * r;
    return `<div class="ring"><svg viewBox="0 0 80 80" width="88" height="88" aria-hidden="true">
      <circle cx="40" cy="40" r="${r}" class="ring-bg"/>
      <circle cx="40" cy="40" r="${r}" class="ring-fg" style="stroke:${color || 'var(--accent)'};stroke-dasharray:${c};stroke-dashoffset:${c * (1 - pct)}"/></svg>
      <div class="ring-txt"><b>${esc(label)}</b><small>${esc(sub || '')}</small></div></div>`;
  },

  tabs(items, active, base) {
    return `<nav class="tabs">${items.map(([id, label]) => `<a href="#/${base}/${id}" class="${id === active ? 'on' : ''}">${label}</a>`).join('')}</nav>`;
  },

  /* Przypomnienie, które zostaje na ekranie, aż je zamkniesz (np. pora snu).
     actions: [{ label, href, cls }] – msg to gotowy HTML. Gdy włączone, także powiadomienie systemowe. */
  notice(msg, actions, plainText) {
    document.querySelectorAll('.notice').forEach(n => n.remove());
    const el = document.createElement('div');
    el.className = 'notice';
    el.setAttribute('role', 'status');
    const acts = [...(actions || []), { label: 'OK', cls: 'ghost' }];
    el.innerHTML = `<div class="notice-msg">${msg}</div><div class="row end">${acts.map((a, i) => `<button class="btn small ${a.cls || ''}" data-na="${i}">${esc(a.label)}</button>`).join('')}</div>`;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-na]');
      if (!b) return;
      const a = acts[+b.dataset.na];
      el.remove();
      if (a.href) location.hash = a.href;
    });
    document.body.appendChild(el);
    sysNotify(plainText || el.querySelector('.notice-msg').textContent);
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

/* Powiadomienie systemowe (Windows albo telefon) – tylko gdy włączone w Ustawieniach i przeglądarka na nie pozwala */
function sysNotify(text) {
  try {
    if (!Store.state || !Store.state.settings.sysNotify || !('Notification' in window) || Notification.permission !== 'granted') return;
    if (document.visibilityState === 'visible' && document.hasFocus()) return; // okno jest na wierzchu – wystarczy komunikat w aplikacji
    const opts = { body: text, icon: 'img/ikona.png', silent: true };
    // telefon (Android) pozwala na powiadomienia tylko przez service workera
    if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(r => r.showNotification('Better Your Life', opts)).catch(() => {});
    else new Notification('Better Your Life', opts);
  } catch (e) { /* bez powiadomień */ }
}

/* Dźwięki (bez plików – generowane w przeglądarce) */
const Sound = {
  ctx: null,
  _get() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  tone(freq, dur, vol, type) {
    if (Store.state && !Store.state.settings.sound) return;
    try {
      const ctx = this._get();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(vol || 0.25, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + dur + 0.05);
    } catch (e) { /* brak dźwięku */ }
  },
  beep() { this.tone(880, 0.25, 0.3); setTimeout(() => this.tone(1175, 0.35, 0.3), 260); },
  bell() { this.tone(523, 2.8, 0.22); this.tone(1046, 2.2, 0.08); this.tone(1568, 1.6, 0.04); },
  soft() { this.tone(660, 0.5, 0.12); }
};
