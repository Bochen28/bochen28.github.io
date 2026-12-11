/* Tryb gotowania: przepis na cały ekran, jeden krok naraz, minutniki z czasów w krokach.
   Wspólny dla aplikacji i planera online – korzysta tylko z Food, recipeSteps, Ingredients, esc, fmt, plural. */

/* Czasy w tekście kroku: „10 min”, „8–10 minut”, „30 sekund”, „minutę”, „godzinę”, „pół godziny”.
   Zwraca [{ start, end, sec, label }] – przy zakresie minutnik startuje od dolnej wartości. */
const cap1 = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
function cookTimes(text) {
  const out = [];
  const t = String(text || '');
  const re = /(\d+(?:[.,]\d+)?)(?:\s*[–—-]\s*(\d+(?:[.,]\d+)?))?\s*(godz(?:in[aęy]?|\.)?|min(?:ut[aęy]?|\.)?|sek(?:und[aęy]?|\.)?)(?![a-ząćęłńóśźż])/gi;
  let m;
  while ((m = re.exec(t))) {
    const a = parseFloat(m[1].replace(',', '.'));
    const u = m[3].toLowerCase();
    const mult = u.startsWith('godz') ? 3600 : u.startsWith('sek') ? 1 : 60;
    const sec = Math.round(a * mult);
    if (sec >= 5 && sec <= 12 * 3600) out.push({ start: m.index, end: m.index + m[0].length, sec, label: m[0].trim() });
  }
  const L = 'a-ząćęłńóśźż';
  const word = (w, sec) => [new RegExp(`(?<![${L}])(?<![\\d–—-]\\s*)${w}(?![${L}])`, 'gi'), sec];
  const words = [[/pół godziny/gi, 1800], [/około minuty/gi, 60], word('kwadrans', 900), word('godzinę', 3600), word('minutę', 60)];
  for (const [rw, sec] of words) {
    rw.lastIndex = 0;
    while ((m = rw.exec(t))) {
      if (out.some(o => m.index < o.end && m.index + m[0].length > o.start)) continue;
      out.push({ start: m.index, end: m.index + m[0].length, sec, label: m[0] });
    }
  }
  return out.sort((x, y) => x.start - y.start);
}

function cookClock(sec) {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
  return (h ? h + ':' + String(mm).padStart(2, '0') : mm) + ':' + String(ss).padStart(2, '0');
}

const Cook = {
  r: null, portion: 1, step: 0, el: null, timers: [], _iv: null, _lock: null, _got: {},

  open(id, portion) {
    const r = typeof id === 'string' ? Food.get(id) : id;
    if (!r) return;
    const steps = recipeSteps(r);
    if (!steps.length) return;
    // inny przepis niż ostatnio – zaczynamy od składników; ten sam (np. powrót z minutnika) – ten sam krok
    if (!this.r || this.r.id !== r.id || this.portion !== (+portion || 1)) { this._got = {}; this.step = 0; }
    this.r = r; this.portion = +portion || 1; this.steps = steps;
    if (!this.el) {
      this.el = document.createElement('div');
      this.el.className = 'cook';
      this.el.setAttribute('role', 'dialog');
      this.el.setAttribute('aria-modal', 'true');
      this.el.setAttribute('aria-label', 'Tryb gotowania: ' + r.name);
      document.body.appendChild(this.el);
      document.body.classList.add('cook-on');
      this.el.addEventListener('click', e => this.onClick(e));
      this._key = e => this.onKey(e);
      document.addEventListener('keydown', this._key, true);
      this._vis = () => { if (document.visibilityState === 'visible' && this.el) this.wake(); };
      document.addEventListener('visibilitychange', this._vis);
      let x0 = null;
      this.el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      this.el.addEventListener('touchend', e => {
        if (x0 == null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 70 && !e.target.closest('input, button')) this.go(dx < 0 ? 1 : -1);
      });
    }
    this.hidePill();
    this.wake();
    this.draw();
    this.tick();
  },

  close() {
    if (!this.el) return;
    document.removeEventListener('keydown', this._key, true);
    document.removeEventListener('visibilitychange', this._vis);
    this.el.remove();
    this.el = null;
    document.body.classList.remove('cook-on');
    this.unwake();
    if (this.timers.some(t => !t.done)) this.showPill();
    else { this.timers = []; this.r = null; this.step = 0; this._got = {}; }
  },

  /* Ekran nie gaśnie w trakcie gotowania (tam, gdzie przeglądarka na to pozwala) */
  async wake() {
    try { if ('wakeLock' in navigator && !this._lock) { this._lock = await navigator.wakeLock.request('screen'); this._lock.addEventListener('release', () => { this._lock = null; }); } } catch (e) { this._lock = null; }
  },
  unwake() { try { if (this._lock) this._lock.release(); } catch (e) { /* nic */ } this._lock = null; },

  go(d) {
    const n = this.steps.length;
    this.step = Math.max(0, Math.min(n + 1, this.step + d));
    this.draw();
  },

  ingRows() {
    const r = this.r, k = this.portion;
    if (!r.ings || !r.ings.length) return String(r.desc || '').split('+').map(s => s.trim()).filter(Boolean).map(s => ({ name: s, qty: '', opt: false }));
    const extras = typeof recipeExtras === 'function' ? recipeExtras(r) : [];
    const basics = typeof recipeBasics === 'function' ? recipeBasics(r).filter(b => !extras.some(t => plain(t).includes(plain(b)))) : [];
    return r.ings.map(it => ({
      name: Ingredients.name(it.id) + (it.alt.length ? ' / ' + it.alt.map(a => Ingredients.name(a)).join(' / ') : ''),
      qty: it.qty != null ? Ingredients.fmtQty(it.qty * k, it.unit) : '',
      opt: it.optional
    })).concat(extras.map(t => ({ name: t, qty: '', opt: false })), basics.length ? [{ name: cap1(basics.join(' i ')), qty: 'do smaku', opt: false }] : []);
  },

  stepHtml(text, si) {
    const times = cookTimes(text);
    let html = '', pos = 0;
    times.forEach((tm, ti) => {
      html += esc(text.slice(pos, tm.start));
      html += `<button class="cook-time" data-ctimer="${si}|${ti}" title="Włącz minutnik">⏱ ${esc(tm.label)} <b>▶</b></button>`;
      pos = tm.end;
    });
    return html + esc(text.slice(pos));
  },

  draw() {
    if (!this.el) return;
    const r = this.r, n = this.steps.length, s = this.step;
    const k = this.portion;
    const porTxt = k === 1 ? '1 porcja' : `${fmt(k, 1)} ${Number.isInteger(k) ? plural(k, 'porcja', 'porcje', 'porcji') : 'porcji'}`;
    const dots = Array.from({ length: n + 2 }, (_, i) => `<button class="${i === s ? 'on' : i < s ? 'past' : ''}" data-cgo="${i}" aria-label="${i === 0 ? 'Składniki' : i > n ? 'Koniec' : 'Krok ' + i}"></button>`).join('');
    let body;
    if (s === 0) {
      const rows = this.ingRows();
      body = `<div class="cook-kicker">Zanim zaczniesz · ${esc(porTxt)}</div><h2 class="cook-h">🧺 Przygotuj składniki</h2>
        <div class="cook-ings">${rows.map((x, i) => `<label class="cook-ing ${this._got[i] ? 'got' : ''}"><input type="checkbox" data-cing="${i}" ${this._got[i] ? 'checked' : ''}><span>${esc(x.name)}${x.opt ? ' <small>(opcjonalnie)</small>' : ''}</span><b>${esc(x.qty)}</b></label>`).join('')}</div>
        ${r.time ? `<p class="cook-note">⏱ Całość zajmie ok. ${esc(r.time)}.</p>` : ''}`;
    } else if (s <= n) {
      const text = this.steps[s - 1];
      body = `<div class="cook-kicker">Krok ${s} z ${n}</div><p class="cook-step">${this.stepHtml(text, s - 1)}</p>
        ${k !== 1 ? `<p class="cook-note">Ilości w krokach są na 1 porcję – Ty robisz ${esc(porTxt)} (zobacz składniki ←).</p>` : ''}`;
    } else {
      body = `<div class="cook-kicker">Gotowe</div><h2 class="cook-h">🍽️ Smacznego!</h2><p class="cook-note">Zrobione wszystkie ${n} ${plural(n, 'krok', 'kroki', 'kroków')}.</p>${typeof tipsHtml === 'function' ? tipsHtml(r).replace('ri-tips', 'ri-tips cook-tips') : ''}
        <div class="row" style="justify-content:center"><button class="btn primary big" data-cclose>Zamknij tryb gotowania</button></div>`;
    }
    this.el.innerHTML = `<div class="cook-top"><div class="cook-title"><small>👨‍🍳 Tryb gotowania</small><b>${esc(r.name)}</b></div>
        <button class="cook-x" data-cclose aria-label="Zamknij">✕</button></div>
      <div class="cook-timers" id="cookTimers"></div>
      <div class="cook-body">${body}</div>
      <div class="cook-nav">
        <button class="btn big" data-cgo="${s - 1}" ${s === 0 ? 'disabled' : ''}>← Wstecz</button>
        <div class="cook-dots">${dots}</div>
        ${s <= n ? `<button class="btn primary big" data-cgo="${s + 1}">${s === 0 ? 'Zaczynamy →' : s === n ? 'Koniec ✓' : 'Dalej →'}</button>` : '<span class="cook-gap"></span>'}
      </div>
      <p class="cook-hint">Strzałki ← → lub spacja · Esc zamyka${('wakeLock' in navigator) ? ' · ekran nie zgaśnie' : ''}</p>`;
    this.drawTimers();
  },

  drawTimers() {
    const box = this.el && this.el.querySelector('#cookTimers');
    if (!box) return;
    box.innerHTML = this.timers.map((t, i) => {
      const left = t.done ? 0 : (t.end - Date.now()) / 1000;
      return `<div class="cook-tm ${t.done ? 'done' : ''}"><span>${esc(t.name)}</span><b>${t.done ? 'Czas minął!' : cookClock(left)}</b>
        ${t.done ? `<button class="btn small" data-ctok="${i}">OK</button>` : `<button class="btn small ghost" data-ctplus="${i}" title="Dodaj minutę">+1 min</button><button class="btn small ghost icon" data-ctstop="${i}" title="Zatrzymaj">✕</button>`}</div>`;
    }).join('');
  },

  startTimer(si, ti) {
    const tm = cookTimes(this.steps[si])[ti];
    if (!tm) return;
    const name = `Krok ${si + 1}: ${tm.label}`;
    if (this.timers.some(t => t.name === name && !t.done)) return;
    this.timers.push({ name, end: Date.now() + tm.sec * 1000, done: false });
    if (typeof Sound !== 'undefined') Sound.soft(); else cookBeep(1);
    this.tick();
  },

  tick() {
    clearInterval(this._iv);
    if (!this.timers.length) return;
    const step = () => {
      for (const t of this.timers) {
        if (!t.done && Date.now() >= t.end) {
          t.done = true;
          if (typeof Sound !== 'undefined') { Sound.beep(); setTimeout(() => Sound.beep(), 900); setTimeout(() => Sound.beep(), 1800); } else cookBeep(3);
          if (typeof UI !== 'undefined' && UI.toast) UI.toast(`⏱ ${t.name} – czas minął!`);
          if (!this.el) this.showPill();
        }
      }
      if (this.el) this.drawTimers(); else this.updatePill();
      if (!this.timers.length) clearInterval(this._iv);
    };
    step();
    this._iv = setInterval(step, 250);
  },

  /* Minutniki działają dalej po zamknięciu – mała „pigułka” w rogu wraca do gotowania */
  showPill() {
    if (!this.timers.length) return;
    if (!this._pill) {
      this._pill = document.createElement('button');
      this._pill.className = 'cook-pill';
      this._pill.addEventListener('click', () => { if (this.r) this.open(this.r, this.portion); });
      document.body.appendChild(this._pill);
    }
    this.updatePill();
  },
  updatePill() {
    if (!this._pill) return;
    const live = this.timers.filter(t => !t.done).sort((a, b) => a.end - b.end);
    const done = this.timers.filter(t => t.done).length;
    if (!live.length && !done) { this.hidePill(); return; }
    this._pill.classList.toggle('done', !!done);
    this._pill.innerHTML = done ? `⏱ <b>Czas minął!</b> <small>wróć do gotowania</small>` : `⏱ <b>${cookClock((live[0].end - Date.now()) / 1000)}</b> <small>${esc(live[0].name)}</small>`;
  },
  hidePill() { if (this._pill) { this._pill.remove(); this._pill = null; } },

  onClick(e) {
    const b = e.target.closest('[data-cgo],[data-cclose],[data-ctimer],[data-ctok],[data-ctstop],[data-ctplus],[data-cing]');
    if (!b) return;
    const ds = b.dataset;
    if (ds.cgo != null) this.go(+ds.cgo - this.step);
    else if (ds.cclose != null) this.close();
    else if (ds.ctimer) { const [si, ti] = ds.ctimer.split('|').map(Number); this.startTimer(si, ti); }
    else if (ds.ctok != null) { this.timers.splice(+ds.ctok, 1); this.drawTimers(); }
    else if (ds.ctstop != null) { this.timers.splice(+ds.ctstop, 1); this.drawTimers(); }
    else if (ds.ctplus != null) { const t = this.timers[+ds.ctplus]; if (t) { t.end += 60000; this.drawTimers(); } }
    else if (ds.cing != null) { this._got[ds.cing] = b.checked; b.closest('.cook-ing').classList.toggle('got', b.checked); }
  },

  onKey(e) {
    if (!this.el) return;
    if (e.target.closest && e.target.closest('input[type=text], textarea')) return;
    if (e.key === 'Escape') { e.stopPropagation(); this.close(); }
    else if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.target.closest('button, input'))) { e.preventDefault(); this.go(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); this.go(-1); }
  }
};

/* Dźwięk dla planera online (aplikacja ma własny moduł Sound) */
function cookBeep(n) {
  try {
    const ctx = cookBeep.ctx || (cookBeep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === 'suspended') ctx.resume();
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + i * 0.9;
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
      o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + 0.55);
    }
  } catch (e) { /* bez dźwięku */ }
}

/* Przycisk „Gotuj krok po kroku” działa w każdym miejscu aplikacji */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cook]');
  if (!b) return;
  e.preventDefault();
  Cook.open(b.dataset.cook, +b.dataset.cpor || 1);
});
