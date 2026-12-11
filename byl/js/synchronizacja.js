/* Synchronizacja komputer ↔ telefon przez prywatne repozytorium na GitHubie.
   Klucz dostępu ma prawo tylko do tego jednego repozytorium i zostaje na urządzeniu.

   Stan dzielimy na małe „kawałki” (np. jedno ustawienie, jedno pole dnia, cały plan treningowy).
   Każdy kawałek ma czas ostatniej zmiany – przy łączeniu wygrywa nowszy. Dzięki temu zmiany
   z telefonu i z komputera nie nadpisują się nawzajem, nawet gdy telefon był chwilę bez internetu. */

const SYNC_KEY = 'byl.sync.v1';
const BYL_ONLINE = 'https://bochen28.github.io/byl/';
const SYNC_DIR = 'byl';
/* Te obiekty dzielimy na pola (każde pole osobno); dni – aż do pojedynczego pola dnia */
const SYNC_SPLIT = new Set(['settings', 'targets', 'profile', 'pantry', 'favorites', 'hiddenRecipes', 'measurements', 'tree', 'reviews']);
/* Wersja na komputer ma wbudowany plik Excel; wersja online (telefon) – nie */
const PC_APP = typeof EXCEL_WBUDOWANY !== 'undefined';

function hashStr(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

function b64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function unb64Utf8(b64) {
  const bin = atob(String(b64).replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

const Sync = {
  meta: null,          // { cfg: {repo, token, api}, mod, hash, files, dirty, seq, lastOk }
  status: 'off',       // off | ok | busy | offline | error
  error: '',
  _busy: false,
  _pushT: null,
  _bound: false,
  _shownErr: {},

  /* ---------- konfiguracja ---------- */
  loadMeta() {
    try { this.meta = JSON.parse(localStorage.getItem(SYNC_KEY) || 'null'); } catch (e) { this.meta = null; }
    if (this.meta) {
      const m = this.meta;
      m.mod = m.mod || {}; m.hash = m.hash || {}; m.files = m.files || {}; m.dirty = m.dirty || {}; m.seq = m.seq || 0;
      this.status = 'ok';
    }
  },
  saveMeta() { if (this.meta) try { localStorage.setItem(SYNC_KEY, JSON.stringify(this.meta)); } catch (e) { console.error(e); } },
  on() { return !!(this.meta && this.meta.cfg && this.meta.cfg.token && this.meta.cfg.repo); },
  repo() { return this.meta.cfg.repo; },
  device() { return PC_APP ? 'komputer' : (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ? 'telefon' : 'przeglądarka'); },
  pending() { return !!(this.meta && Object.keys(this.meta.dirty).length); },

  /* Link do połączenia telefonu (klucz jest w części po „#”, której przeglądarka nie wysyła do serwera) */
  connectCode() {
    const j = JSON.stringify({ r: this.meta.cfg.repo, t: this.meta.cfg.token });
    return b64Utf8(j).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  connectUrl() { return BYL_ONLINE + '#/polacz/' + this.connectCode(); },
  parseCode(txt) {
    const s = String(txt || '').trim();
    const m = /#\/polacz\/([A-Za-z0-9_-]+)/.exec(s) || /^([A-Za-z0-9_-]{40,})$/.exec(s);
    if (!m) return null;
    try {
      const b = m[1].replace(/-/g, '+').replace(/_/g, '/');
      const j = JSON.parse(unb64Utf8(b + '==='.slice((b.length + 3) % 4)));
      return j && j.r && j.t ? { repo: j.r, token: j.t } : null;
    } catch (e) { return null; }
  },

  /* ---------- podział stanu na kawałki ---------- */
  units(st) {
    const out = new Map();
    for (const k of Object.keys(st)) {
      const v = st[k];
      if (v === undefined) continue;
      if (k === 'days' && v && typeof v === 'object') {
        for (const d of Object.keys(v)) {
          const day = v[d];
          if (!day || typeof day !== 'object') continue;
          for (const f of Object.keys(day)) if (day[f] !== undefined) out.set('days/' + d + '/' + f, day[f]);
        }
      } else if (SYNC_SPLIT.has(k) && v && typeof v === 'object' && !Array.isArray(v)) {
        for (const c of Object.keys(v)) if (v[c] !== undefined) out.set(k + '/' + c, v[c]);
      } else out.set(k, v);
    }
    return out;
  },

  fileOf(u) {
    if (u.startsWith('days/')) return /^days\/\d{4}-\d{2}-/.test(u) ? 'dni-' + u.slice(5, 12) + '.json' : 'dni-inne.json';
    if (u === 'excel') return 'excel.json';
    if (u === 'workoutDraft') return 'trening-teraz.json';
    if (u === 'workouts' || u === 'workoutPlan') return 'trening.json';
    if (u.startsWith('pantry/') || u === 'shopping' || u === 'mealPlan') return 'kuchnia.json';
    return 'stan.json';
  },

  apply(st, u, val, del) {
    const p = u.split('/');
    if (p[0] === 'days' && p.length >= 3) {
      const d = p[1], f = p.slice(2).join('/');
      if (!st.days || typeof st.days !== 'object') st.days = {};
      if (!st.days[d]) { if (del) return; st.days[d] = Store.blankDay(); }
      if (del) delete st.days[d][f]; else st.days[d][f] = val;
      return;
    }
    if (p.length === 1) { if (del) delete st[u]; else st[u] = val; return; }
    const k = p[0], c = p.slice(1).join('/');
    if (!st[k] || typeof st[k] !== 'object' || Array.isArray(st[k])) st[k] = {};
    if (del) delete st[k][c]; else st[k][c] = val;
  },

  _blankJson() {
    if (!this._blank) this._blank = Object.fromEntries(Object.entries(Store.blankDay()).map(([k, v]) => [k, JSON.stringify(v)]));
    return this._blank;
  },

  /* Po każdym zapisie: które kawałki się zmieniły? Dostają czas zmiany i trafią do wysłania. */
  noteChanges() {
    if (!this.on() || !Store.state) return false;
    const m = this.meta, now = Date.now(), U = this.units(Store.state), blank = this._blankJson();
    let changed = false;
    for (const [u, v] of U) {
      if (u === 'excel' && v === this._excelRef && m.hash.excel != null) continue; // duży i niezmienny – nie licz za każdym razem
      const s = JSON.stringify(v);
      if (s === undefined) continue;
      const h = hashStr(s);
      if (m.hash[u] === h) { if (u === 'excel') this._excelRef = v; continue; }
      // nowy, pusty dzień (np. tylko otwarty w kalendarzu) nie może nadpisać danych z drugiego urządzenia
      const isNew = !(u in m.hash);
      const emptyDayField = isNew && u.startsWith('days/') && blank[u.slice(u.lastIndexOf('/') + 1)] === s;
      m.hash[u] = h; m.mod[u] = emptyDayField ? 1 : now;
      m.dirty[this.fileOf(u)] = ++m.seq;
      if (u === 'excel') this._excelRef = v;
      changed = true;
    }
    for (const u of Object.keys(m.hash)) {
      if (m.hash[u] !== null && !U.has(u)) { m.hash[u] = null; m.mod[u] = now; m.dirty[this.fileOf(u)] = ++m.seq; changed = true; }
    }
    if (changed) { this.saveMeta(); this.schedulePush(); this.paint(); }
    return changed;
  },

  /* Połącz plik z drugiego urządzenia z danymi tutaj. Zwraca true, jeśli coś się tu zmieniło. */
  mergeFile(file, F) {
    const m = this.meta, st = Store.state;
    const rm = (F && F.mod) || {}, rd = (F && F.data) || {};
    let applied = false, localNewer = false;
    for (const u of Object.keys(rm)) {
      const tr = +rm[u] || 0, tl = m.mod[u] || 0;
      if (tr > tl) {
        const has = Object.prototype.hasOwnProperty.call(rd, u);
        this.apply(st, u, has ? rd[u] : undefined, !has);
        m.mod[u] = tr;
        m.hash[u] = has ? hashStr(JSON.stringify(rd[u])) : null;
        if (u === 'excel') this._excelRef = has ? rd[u] : null;
        applied = true;
      } else if (tl > tr) localNewer = true;
    }
    if (!localNewer) {
      for (const u of Object.keys(m.mod)) if (!(u in rm) && this.fileOf(u) === file) { localNewer = true; break; }
    }
    if (localNewer) m.dirty[file] = ++m.seq;
    this._localNewer = localNewer;
    return applied;
  },

  fileBody(file, U) {
    const m = this.meta, mod = {}, data = {};
    for (const u of Object.keys(m.mod)) {
      if (this.fileOf(u) !== file) continue;
      mod[u] = m.mod[u];
      if (m.hash[u] !== null && U.has(u)) data[u] = U.get(u);
    }
    return { v: 1, app: 'Better Your Life', file, mod, data };
  },

  /* ---------- GitHub ---------- */
  async api(method, path, body) {
    const c = this.meta.cfg;
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 25000);
    const txt = body ? JSON.stringify(body) : undefined;
    let r;
    try {
      r = await fetch((c.api || 'https://api.github.com') + path, {
        method, cache: 'no-store', signal: ctl.signal,
        keepalive: !!(txt && this._leaving && txt.length < 60000),
        headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + c.token }, txt ? { 'Content-Type': 'application/json' } : {}),
        body: txt
      });
    } catch (e) {
      throw Object.assign(new Error('Brak połączenia z internetem'), { offline: true });
    } finally { clearTimeout(tm); }
    if (r.status === 404 && method === 'GET') return null;
    const j = await r.json().catch(() => null);
    if (!r.ok) throw Object.assign(new Error((j && j.message) || 'HTTP ' + r.status), { status: r.status });
    return j;
  },

  async getBlob(sha) {
    const j = await this.api('GET', `/repos/${this.repo()}/git/blobs/${sha}`);
    if (!j || j.content == null) throw new Error('Nie udało się pobrać pliku z danymi');
    return JSON.parse(unb64Utf8(j.content));
  },

  async listRemote() {
    const list = await this.api('GET', `/repos/${this.repo()}/contents/${SYNC_DIR}`);
    const out = {};
    if (Array.isArray(list)) for (const f of list) if (f.type === 'file' && /\.json$/.test(f.name)) out[f.name] = f.sha;
    return out;
  },

  /* ---------- pobieranie i wysyłanie – po kolei, nigdy dwie operacje naraz ---------- */
  _queue: Promise.resolve(),
  _enqueue(kind, fn) {
    const key = '_q' + kind;
    if (this[key]) return this[key];   // ta sama operacja już czeka w kolejce
    const p = this._queue.then(() => { this[key] = null; return fn(); });
    this[key] = p;
    this._queue = p.catch(() => {});
    return p;
  },
  pull() { return this.on() ? this._enqueue('pull', () => this._pull()) : Promise.resolve(false); },
  push() { return this.on() ? this._enqueue('push', () => this._push()) : Promise.resolve(); },

  async _pull() {
    if (!this.on()) return false;
    this._busy = true; this._lastPull = Date.now(); this.setStatus('busy');
    let changed = false;
    try {
      this.noteChanges();
      const remote = await this.listRemote();
      for (const [name, sha] of Object.entries(remote)) {
        if (this.meta.files[name] === sha) continue;
        const F = await this.getBlob(sha);
        if (this.mergeFile(name, F)) changed = true;
        this.meta.files[name] = sha;
      }
      const localFiles = new Set(Object.keys(this.meta.mod).map(u => this.fileOf(u)));
      for (const f of localFiles) if (!remote[f]) { delete this.meta.files[f]; this.meta.dirty[f] = ++this.meta.seq; }
      this.meta.lastOk = Date.now();
      this.saveMeta();
      this.setStatus('ok');
    } catch (e) { this.fail(e); }
    finally { this._busy = false; }
    if (changed) this.afterRemote();
    if (this.status === 'ok' && this.pending()) await this._push();
    return changed;
  },

  /* Wysyłka kilka sekund po ostatniej zmianie, ale nie częściej niż co 15 s (GitHub ogranicza liczbę zapisów) */
  schedulePush(ms) {
    clearTimeout(this._pushT);
    const wait = Math.max(ms == null ? 5000 : ms, (this._lastPush || 0) + 15000 - Date.now());
    this._pushT = setTimeout(() => this.push(), wait);
  },

  async _push() {
    if (!this.on() || !this.pending()) return;
    this._busy = true; this._lastPush = Date.now(); this.setStatus('busy');
    clearTimeout(this._pushT);
    let changed = false;
    try {
      const m = this.meta;
      for (const file of Object.keys(m.dirty)) {
        for (let attempt = 0; ; attempt++) {
          const ver = m.dirty[file];
          if (ver == null) break;
          const body = this.fileBody(file, this.units(Store.state));
          const sha = m.files[file];
          const path = `/repos/${this.repo()}/contents/${SYNC_DIR}/${file}`;
          try {
            const j = await this.api('PUT', path, Object.assign({ message: `${this.device()}: ${file}`, content: b64Utf8(JSON.stringify(body)) }, sha ? { sha } : {}));
            m.files[file] = j && j.content && j.content.sha;
            if (m.dirty[file] === ver) delete m.dirty[file];
            break;
          } catch (e) {
            // plik zmienił się w międzyczasie na drugim urządzeniu – pobierz, połącz i spróbuj jeszcze raz
            if ((e.status === 409 || e.status === 422) && attempt < 3) {
              const cur = await this.api('GET', path);
              if (cur && cur.sha) {
                if (this.mergeFile(file, await this.getBlob(cur.sha))) changed = true;
                m.files[file] = cur.sha;
                // w repozytorium jest już wszystko, co tutaj – nie ma czego wysyłać
                if (!this._localNewer && m.dirty[file] === ver) { delete m.dirty[file]; break; }
              } else delete m.files[file];
              continue;
            }
            throw e;
          }
        }
      }
      m.lastOk = Date.now();
      this.saveMeta();
      this.setStatus('ok');
    } catch (e) { this.saveMeta(); this.fail(e); }
    finally { this._busy = false; this._leaving = false; }
    if (changed) this.afterRemote();
  },

  /* Przyszły zmiany z drugiego urządzenia – zapisz i odśwież widok (ale nie przerywaj pisania) */
  afterRemote() {
    Store.save();
    if (typeof Food !== 'undefined') Food.invalidate();
    if (typeof Ingredients !== 'undefined') Ingredients.build(Store.state.customIngredients || []);
    if (typeof Training !== 'undefined' && Training.rebuildExercises) Training.rebuildExercises();
    if (!App._ready) return;
    App.applyTheme();
    const a = document.activeElement;
    if (a && a.closest && a.closest('#view') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) {
      this._refreshLater = true;
      return;
    }
    App.refresh();
  },

  fail(e) {
    console.warn('Synchronizacja:', e);
    if (e.offline) { this.setStatus('offline'); return; }
    // GitHub prosi o przerwę (zbyt wiele zapisów naraz) – spróbuj ponownie za minutę
    if ((e.status === 403 || e.status === 429) && /rate limit/i.test(e.message || '')) { this.setStatus('wait'); this.schedulePush(60000); return; }
    let msg = e.message || String(e);
    if (e.status === 401) msg = 'klucz dostępu jest nieprawidłowy albo wygasł. Utwórz nowy (Ustawienia → Telefon i synchronizacja).';
    else if (e.status === 403) msg = 'klucz nie ma prawa zapisu w repozytorium (potrzebne „Contents: Read and write”).';
    else if (e.status === 404) msg = 'nie widzę repozytorium – sprawdź jego nazwę i czy klucz ma do niego dostęp.';
    this.setStatus('error', msg);
    if (!this._shownErr[msg]) { this._shownErr[msg] = 1; if (App._ready) UI.toast('Synchronizacja nie działa: ' + msg, 'error'); }
  },

  setStatus(s, err) {
    this.status = s; this.error = err || '';
    this.paint();
  },

  statusText() {
    if (!this.on()) return '';
    const t = this.meta.lastOk ? new Date(this.meta.lastOk).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }) : null;
    if (this.status === 'busy') return '⏳ Synchronizuję…';
    if (this.status === 'offline') return '📴 Brak internetu – wyślę zmiany, gdy wróci';
    if (this.status === 'wait') return '⏳ GitHub prosi o chwilę przerwy – wyślę zmiany za minutę';
    if (this.status === 'error') return '⚠️ Synchronizacja nie działa: ' + this.error;
    if (this.pending()) return '⏳ Zaraz wyślę zmiany…';
    return t ? `☁️ Zsynchronizowano o ${t}` : '☁️ Synchronizacja włączona';
  },

  paint() {
    const f = document.getElementById('sideFoot');
    if (f) f.innerHTML = this.on() ? `${esc(this.statusText())}<br><small>komputer ↔ telefon</small>`
      : (PC_APP ? 'Dane zapisują się automatycznie<br>na tym komputerze.' : 'Dane zapisują się automatycznie<br>na tym urządzeniu.');
    document.querySelectorAll('[data-sync-status]').forEach(el => { el.textContent = this.statusText(); });
  },

  /* ---------- start i zdarzenia ---------- */
  bindEvents() {
    if (this._bound) return;
    this._bound = true;
    const soon = () => { if (Date.now() - (this._lastPull || 0) > 12000) this.pull(); };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') soon();
      else this.flush();
    });
    window.addEventListener('focus', soon);
    window.addEventListener('online', () => this.pull());
    window.addEventListener('pagehide', () => this.flush());
    // odświeżenie odłożone na czas pisania – zrób je, gdy pole straci fokus
    const later = () => {
      if (!this._refreshLater || !App._ready) return;
      const a = document.activeElement;
      if (a && a.closest && a.closest('#view') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      this._refreshLater = false; App.refresh();
    };
    document.addEventListener('focusout', () => setTimeout(later, 300));
    setInterval(later, 2000);
    setInterval(() => { if (this.on() && document.visibilityState === 'visible') this.pull(); }, 90000);
  },

  flush() {
    if (!this.on() || !this.pending()) return;
    this._leaving = true;
    this.push();
  },

  /* Przy starcie: pobierz najnowsze dane, ale nie czekaj dłużej niż kilka sekund (np. bez internetu) */
  async start() {
    if (!this.on()) return;
    this.bindEvents();
    await Promise.race([this.pull(), new Promise(r => setTimeout(r, 7000))]);
  },

  /* Przejmij wszystkie dane z repozytorium (nowe urządzenie) */
  async adopt(remote) {
    const st = defaultState();
    const m = this.meta;
    m.mod = {}; m.hash = {}; m.files = {}; m.dirty = {};
    for (const [name, sha] of Object.entries(remote)) {
      const F = await this.getBlob(sha);
      const rd = F.data || {};
      for (const u of Object.keys(F.mod || {})) {
        const has = Object.prototype.hasOwnProperty.call(rd, u);
        if (has) this.apply(st, u, rd[u], false);
        m.mod[u] = +F.mod[u] || 0;
        m.hash[u] = has ? hashStr(JSON.stringify(rd[u])) : null;
      }
      m.files[name] = sha;
    }
    if (!Object.keys(m.mod).length) throw new Error('W repozytorium nie ma jeszcze danych. Najpierw włącz synchronizację na komputerze.');
    localStorage.setItem(STORE_KEY, JSON.stringify(st));
    Store.load();
    this._excelRef = null;
    m.lastOk = Date.now();
    this.saveMeta();
    this.noteChanges();
  },

  /* Połączenie urządzenia z repozytorium.
     mode: 'auto' (komputer: dane tutaj + to, czego tu brak) albo 'adopt' (telefon: weź dane z repozytorium) */
  async connect(repo, token, mode) {
    repo = String(repo || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
    token = String(token || '').trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Nazwa repozytorium ma mieć postać: nazwa-konta/nazwa-repozytorium (np. moje-konto/byl-dane).');
    if (token.length < 20) throw new Error('Wklej cały klucz dostępu (zaczyna się zwykle od „github_pat_”).');
    const prev = this.meta;
    const api = localStorage.getItem('byl.sync.api') || undefined; // tylko do testów
    this.meta = { cfg: { repo, token, api }, mod: {}, hash: {}, files: {}, dirty: {}, seq: 0 };
    try {
      let info;
      try { info = await this.api('GET', `/repos/${repo}`); }
      catch (e) { if (e.status === 401) throw new Error('GitHub nie przyjął klucza – sprawdź, czy skopiowano go w całości i czy nie wygasł.'); throw e; }
      if (!info) throw new Error('Nie widzę repozytorium „' + repo + '”. Sprawdź nazwę i czy przy tworzeniu klucza wybrano to repozytorium.');
      if (info.private === false) throw new Error('To repozytorium jest publiczne – każdy mógłby zobaczyć Twoje dane. Ustaw je jako prywatne (Settings → Danger Zone → Change visibility) i spróbuj ponownie.');
      if (info.permissions && info.permissions.push === false) throw new Error('Klucz może tylko czytać. Przy tworzeniu klucza ustaw „Contents: Read and write”.');
      const remote = await this.listRemote();
      const hasRemote = Object.keys(remote).length > 0;
      if (mode === 'adopt' || (hasRemote && !Store.state.onboarded)) {
        if (!hasRemote) throw new Error('W repozytorium nie ma jeszcze danych. Najpierw włącz synchronizację na komputerze (Ustawienia → Telefon i synchronizacja).');
        await this.adopt(remote);
      } else {
        this.noteChanges();         // wszystko stąd dostaje dzisiejszą datę zmiany…
        this.saveMeta();
        this.bindEvents();
        await this.pull();          // …a z repozytorium dochodzi to, czego tu nie ma
        if (this.status === 'error') throw new Error(this.error);
      }
      this.saveMeta();
      this.bindEvents();
      this.setStatus('ok');
    } catch (e) {
      this.meta = prev;
      if (e.offline) throw new Error('Brak połączenia z internetem.');
      throw e;
    }
  },

  disconnect() {
    localStorage.removeItem(SYNC_KEY);
    this.meta = null; this.status = 'off';
    clearTimeout(this._pushT);
    this.paint();
  },

  /* Nowy klucz (np. gdy stary wygasł) – zmiany czekające na wysłanie zostają */
  async updateToken(text) {
    let token = String(text || '').trim();
    const c = this.parseCode(token);
    if (c) {
      if (c.repo.toLowerCase() !== this.repo().toLowerCase()) throw new Error('Ten link dotyczy innego repozytorium (' + c.repo + ').');
      token = c.token;
    }
    if (token.length < 20) throw new Error('Wklej cały klucz dostępu (zaczyna się zwykle od „github_pat_”).');
    const old = this.meta.cfg.token;
    this.meta.cfg.token = token;
    try {
      const info = await this.api('GET', `/repos/${this.repo()}`);
      if (!info) throw new Error('Nowy klucz nie ma dostępu do repozytorium ' + this.repo() + '.');
    } catch (e) {
      this.meta.cfg.token = old;
      if (e.status === 401) throw new Error('GitHub nie przyjął klucza – sprawdź, czy skopiowano go w całości i czy nie wygasł.');
      if (e.offline) throw new Error('Brak połączenia z internetem.');
      throw e;
    }
    this._shownErr = {};
    this.saveMeta();
    await this.pull();
  }
};
