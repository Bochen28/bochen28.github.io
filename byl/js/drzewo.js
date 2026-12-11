/* Drzewo postępów: punkty wzrostu, etapy, osiągnięcia i rysunek drzewa (SVG).
   Korzenie = fundamenty (sen, woda, oddech, dziennik, czytanie…)
   Korona   = działanie (trening, białko, kalorie, kroki, priorytety)
   Maks. 10 pkt dziennie na każdą część – drzewo rośnie powoli, ale stale. */

const DAILY_CAP = 10;

const STAGES = [
  { at: 0, name: 'Nasionko', icon: '🌰', text: 'Wszystko zaczyna się od jednego małego kroku.' },
  { at: 15, name: 'Kiełek', icon: '🌱', text: 'Pierwsze korzonki – nawyk zaczyna łapać grunt.' },
  { at: 60, name: 'Siewka', icon: '🌿', text: 'Pojawiają się pierwsze liście. Systematyczność zaczyna działać.' },
  { at: 180, name: 'Sadzonka', icon: '🪴', text: 'Rośniesz krok po kroku. Tak trzymaj.' },
  { at: 400, name: 'Młode drzewko', icon: '🌳', text: 'Korzenie coraz mocniejsze, korona coraz szersza.' },
  { at: 800, name: 'Drzewo', icon: '🌳', text: 'To już nie eksperyment – to Twój styl życia.' },
  { at: 1400, name: 'Dorodne drzewo', icon: '🌳', text: 'Mocne korzenie przetrwają gorsze dni.' },
  { at: 2200, name: 'Potężny dąb', icon: '🌳', text: 'Twoją konsekwencję widać z daleka.' },
  { at: 3300, name: 'Drzewo życia', icon: '✨', text: 'Najwyższy etap. Teraz pielęgnuj to, co zbudowałeś.' }
];

/* Które nawyki karmią którą część drzewa i ile są warte */
const HABIT_GROWTH = { workout: ['crown', 4], protein: ['crown', 2], kcal: ['crown', 2], sleep: ['roots', 2], water: ['roots', 2], mind: ['roots', 2], journal: ['roots', 2], reading: ['roots', 1] };
const HABIT_LINK = { workout: '#/trening/dzis', protein: '#/dieta/dzis', kcal: '#/dieta/dzis', sleep: '#/dzis', water: '#/dzis', mind: '#/umysl/oddech', journal: '#/umysl/dziennik', reading: '#/umysl/czytanie' };

function habitGrowth(h) {
  if (h.auto && HABIT_GROWTH[h.auto]) return HABIT_GROWTH[h.auto];
  return [h.area === 'mind' ? 'roots' : 'crown', 1];
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Wynik serii: ciężar × (1 + powt./30), a dla ćwiczeń bez ciężaru – liczba powtórzeń */
function setScore(s) {
  const kg = +s.kg || 0, reps = +s.reps || 0;
  return kg > 0 ? kg * (1 + reps / 30) : reps;
}

const Growth = {
  tree() {
    const st = Store.state;
    if (!st.tree) st.tree = {};
    if (!st.tree.seed) st.tree.seed = 1 + Math.floor(Math.random() * 1e9);
    return st.tree;
  },

  /* Punkty jednego dnia + lista rzeczy, które je dają */
  dayPoints(k) {
    const st = Store.state;
    const day = Store.peekDay(k);
    const items = [];
    for (const h of st.habits) {
      const [side, pts] = habitGrowth(h);
      items.push({ key: 'h:' + h.id, side, pts, done: Habits.done(h, k), label: h.name, icon: h.icon, habitId: h.id, href: HABIT_LINK[h.auto] || null });
    }
    const stepsOk = !!(day && day.steps != null && day.steps >= st.targets.steps);
    items.push({ key: 'steps', side: 'crown', pts: 1, done: stepsOk, label: `Kroki: ${fmt(st.targets.steps)}+`, icon: '👟', href: '#/dzis' });
    const prio = day ? day.priorities.filter(p => p.text.trim() && p.done).length : 0;
    items.push({ key: 'prio', side: 'crown', pts: 1, done: prio >= 2, label: 'Min. 2 z 3 priorytetów dnia', icon: '🎯', href: '#/dzis' });
    // podsumowanie tygodnia (pokazywane w niedzielę i poniedziałek albo gdy zrobione tego dnia)
    const rv = Object.values(st.reviews || {}).some(r => r.savedAt === k);
    const dow = new Date(k + 'T12:00:00').getDay();
    if (rv || dow === 0 || dow === 1) items.push({ key: 'review', side: 'roots', pts: 2, done: rv, label: 'Podsumowanie tygodnia', icon: '📅', href: '#/umysl/tydzien' });
    let crown = 0, roots = 0;
    for (const it of items) if (it.done) { if (it.side === 'crown') crown += it.pts; else roots += it.pts; }
    return { crown: Math.min(DAILY_CAP, crown), roots: Math.min(DAILY_CAP, roots), items };
  },

  /* Suma punktów od pierwszego dnia */
  compute() {
    const st = Store.state;
    const today = D.today();
    let start = D.key(new Date(st.createdAt || Date.now()));
    for (const k of Object.keys(st.days)) if (k < start) start = k;
    const wDates = new Set(st.workouts.map(w => w.date));
    for (const k of wDates) if (k < start) start = k;
    if (start > today) start = today;
    let crown = 0, roots = 0;
    const hist = [];
    for (let k = start; k <= today; k = D.add(k, 1)) {
      const p = Store.peekDay(k) || wDates.has(k) ? this.dayPoints(k) : { crown: 0, roots: 0 };
      crown += p.crown; roots += p.roots;
      hist.push({ date: k, crown: p.crown, roots: p.roots });
      if (hist.length > 4000) break;
    }
    return { crown, roots, total: crown + roots, hist, start, days: hist.length };
  },

  /* Krzywa wzrostu: szybki start, potem coraz wolniej (dorosłe drzewo po ok. roku regularności) */
  g(pts) { return 1 - Math.exp(-Math.max(0, pts) / 1100); },

  stage(total) {
    let i = 0;
    while (i + 1 < STAGES.length && total >= STAGES[i + 1].at) i++;
    const cur = STAGES[i], next = STAGES[i + 1] || null;
    const frac = next ? (total - cur.at) / (next.at - cur.at) : 1;
    return { i, cur, next, frac, left: next ? next.at - total : 0 };
  },

  /* Średnia dzienna z ostatnich 14 dni (do szacowania, kiedy kolejny etap) */
  avgDaily(G) {
    const last = G.hist.slice(-14);
    if (!last.length) return 0;
    return last.reduce((a, d) => a + d.crown + d.roots, 0) / last.length;
  },

  /* Ile dni z rzędu bez dbania o drzewo (mniej niż 4 pkt) – liście lekko bledną */
  vitality(G) {
    const h = G.hist;
    if (!h.length) return 1;
    const t = h[h.length - 1];
    if (t.crown + t.roots >= 4) return 1;
    let idle = 0;
    for (let i = h.length - 2; i >= 0; i--) { if (h[i].crown + h[i].roots >= 4) break; idle++; }
    if (idle >= h.length - 1 && h.length < 4) return 1;
    return idle <= 1 ? 1 : idle === 2 ? 0.8 : idle === 3 ? 0.62 : 0.45;
  },

  /* Owoce i kwiaty: rekordy w treningu, osiągnięte cele, serie 7 dobrych dni */
  achievements(G) {
    const st = Store.state;
    const list = [];
    const best = {};
    const ws = [...st.workouts].sort((a, b) => (a.date < b.date ? -1 : 1));
    for (const w of ws) {
      for (const it of w.items || []) {
        const done = (it.sets || []).filter(s => s.done);
        if (!done.length) continue;
        const sc = Math.max(...done.map(setScore));
        if (!sc) continue;
        if (best[it.exId] != null && sc > best[it.exId] + 1e-9) list.push({ type: 'pr', icon: '🍎', date: w.date, label: 'Rekord: ' + Training.exName(it.exId) });
        best[it.exId] = Math.max(best[it.exId] || 0, sc);
      }
    }
    for (const g of st.goals) if (g.done) list.push({ type: 'goal', icon: '🍊', date: (g.doneAt || g.createdAt || '').slice(0, 10), label: 'Cel osiągnięty: ' + g.title });
    let run = 0;
    for (const d of G.hist) {
      if (d.crown + d.roots >= 10) { run++; if (run % 7 === 0) list.push({ type: 'streak', icon: '🌸', date: d.date, label: `${run} dni z rzędu po min. 10 pkt` }); }
      else run = 0;
    }
    return list.sort((a, b) => (a.date < b.date ? 1 : -1));
  },

  /* Kamienie milowe: duże, długie liczniki. Każdy zdobyty próg = gwiazda nad drzewem */
  milestones(G) {
    const st = Store.state;
    const days = Object.values(st.days || {});
    const series = [
      { key: 'active', icon: '📆', name: 'Aktywne dni', unit: ['dzień', 'dni', 'dni'], say: n => `${n} aktywnych dni`, hint: 'dzień z min. 4 pkt dla drzewa', levels: [7, 30, 100, 200, 365], value: G.hist.filter(h => h.crown + h.roots >= 4).length },
      { key: 'workouts', icon: '🏋️', name: 'Treningi', unit: ['trening', 'treningi', 'treningów'], say: n => `${n} ${plural(n, 'trening', 'treningi', 'treningów')}`, hint: 'zapisane treningi', levels: [10, 25, 50, 100, 200], value: st.workouts.length },
      { key: 'perfect', icon: '💯', name: 'Idealne dni', unit: ['dzień', 'dni', 'dni'], say: n => (n === 1 ? 'pierwszy idealny dzień' : `${n} idealnych dni`), hint: `pełne ${DAILY_CAP * 2}/${DAILY_CAP * 2} pkt`, levels: [1, 10, 50], value: G.hist.filter(h => h.crown >= DAILY_CAP && h.roots >= DAILY_CAP).length },
      { key: 'reviews', icon: '📅', name: 'Podsumowania tygodnia', unit: ['tydzień', 'tygodnie', 'tygodni'], say: n => `${n} ${plural(n, 'podsumowanie', 'podsumowania', 'podsumowań')} tygodnia`, hint: 'zapisane podsumowania', levels: [4, 12, 26, 52], value: Object.values(st.reviews || {}).filter(r => r.savedAt).length },
      { key: 'mind', icon: '🧘', name: 'Minuty oddechu i medytacji', unit: ['min', 'min', 'min'], say: n => `${n} minut oddechu i medytacji`, hint: 'łącznie', levels: [60, 300, 1000], value: days.reduce((a, d) => a + (d.mindMin || 0), 0) },
      { key: 'books', icon: '📚', name: 'Przeczytane książki', unit: ['książka', 'książki', 'książek'], say: n => (n === 1 ? 'pierwsza przeczytana książka' : `${n} przeczytanych książek`), hint: 'zakładka Umysł → Czytanie', levels: [1, 5, 12, 25], value: (st.books || []).filter(b => b.finishedAt).length }
    ];
    for (const s of series) {
      s.reached = s.levels.filter(l => s.value >= l).length;
      s.next = s.levels[s.reached] || null;
      s.prev = s.reached ? s.levels[s.reached - 1] : 0;
    }
    return { series, count: series.reduce((a, s) => a + s.reached, 0), max: series.reduce((a, s) => a + s.levels.length, 0) };
  },

  /* Najlepszy wynik danego ćwiczenia przed daną datą (do wykrywania rekordów) */
  bestBefore(exId, date, exceptId) {
    let best = 0;
    for (const w of Store.state.workouts) {
      if (exceptId ? (w.id === exceptId || w.date > date) : w.date >= date) continue;
      const it = (w.items || []).find(i => i.exId === exId);
      if (!it) continue;
      for (const s of it.sets || []) if (s.done) best = Math.max(best, setScore(s));
    }
    return best;
  },

  /* Rekordy osobiste: najlepsza seria każdego ćwiczenia */
  records() {
    const rec = {};
    const ws = [...Store.state.workouts].sort((a, b) => (a.date < b.date ? -1 : 1));
    for (const w of ws) {
      for (const it of w.items || []) {
        for (const s of it.sets || []) {
          if (!s.done) continue;
          const sc = setScore(s);
          if (!sc) continue;
          const r = rec[it.exId] || (rec[it.exId] = { exId: it.exId, score: 0, first: sc, sessions: new Set() });
          r.sessions.add(w.id);
          if (sc > r.score + 1e-9) Object.assign(r, { score: sc, kg: s.kg, reps: s.reps, date: w.date });
        }
      }
    }
    return Object.values(rec).map(r => ({ ...r, sessions: r.sessions.size, gain: r.first ? Math.round((r.score / r.first - 1) * 100) : 0 }))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }
};

/* ---------- Rysunek drzewa: minimalistyczny, geometryczny, dwukolorowy ----------
   Ciemny motyw: białe drzewo na czarnym tle, jasny motyw: czarne na białym (kolory w CSS). */
const TreeArt = {
  W: 640, H: 520, GY: 350, CX: 320,
  _cache: {},

  build(seed) {
    if (this._cache[seed]) return this._cache[seed];
    const rnd = mulberry32(seed);
    const crown = this._grow(rnd, true);
    const roots = this._grow(rnd, false);
    // dopasowanie do pola rysunku
    crown.fit = Math.min((this.W / 2 - 40) / crown.halfW, (this.GY - 36) / crown.h);
    roots.fit = Math.min((this.W / 2 - 70) / roots.halfW, (this.H - this.GY - 24) / roots.h);
    return (this._cache[seed] = { crown, roots });
  },

  /* Fraktal z prostych odcinków; kąty rozgałęzień tylko z małego zestawu – stąd geometryczny wygląd */
  _grow(rnd, up) {
    const segs = [], leaves = [];
    const DEG = Math.PI / 180;
    const MAXD = up ? 8 : 6;
    const BASE = up ? -90 * DEG : 90 * DEG;
    const ANG = up ? [16, 20, 24, 28] : [26, 34, 42];
    const LIM = (up ? 100 : 72) * DEG;
    const pick = arr => arr[Math.floor(rnd() * arr.length)];
    const grow = (x, y, ang, len, w, d, birth) => {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      const s = { i: segs.length, x1: x, y1: y, x2, y2, w, d, birth, dur: d === 0 ? 0.16 : 0.1, kid: Infinity };
      segs.push(s);
      const end = birth + s.dur;
      if (up && d === MAXD - 1 && rnd() < 0.4) leaves.push({ x: x2, y: y2, r: pick([1.3, 1.7]), q: rnd(), birth: end, d });
      if (d >= MAXD) {
        if (up) leaves.push({ x: x2, y: y2, r: pick([1.7, 2.2, 2.7, 3.2]), q: rnd(), birth: end, d });
        return;
      }
      const kids = up || d > 0 ? [-1, 1] : [-1.4, -0.45, 0.45, 1.4];
      const spread = pick(ANG); // symetryczne rozwidlenie: ten sam kąt w obie strony
      for (const sg of kids) {
        const a = Math.max(BASE - LIM, Math.min(BASE + LIM, ang + sg * spread * DEG));
        const k = up ? pick([0.72, 0.76, 0.8]) : pick([0.66, 0.72, 0.78]);
        const cb = end + rnd() * 0.015;
        s.kid = Math.min(s.kid, cb);
        grow(x2, y2, a, len * k, w * (up ? 0.7 : 0.58), d + 1, cb);
      }
    };
    if (up) grow(0, 0, BASE, 62, 8.5, 0, 0);
    else grow(0, 0, BASE, 30, 7, 0, 0);
    // normalizacja czasu narodzin do [0; 0.94]
    let maxEnd = 0;
    for (const s of segs) maxEnd = Math.max(maxEnd, s.birth + s.dur);
    for (const l of leaves) maxEnd = Math.max(maxEnd, l.birth);
    const k = 0.94 / maxEnd;
    for (const s of segs) { s.birth *= k; s.dur *= k; s.kid *= k; }
    for (const l of leaves) l.birth *= k;
    let halfW = 1, h = 1;
    for (const s of segs) { halfW = Math.max(halfW, Math.abs(s.x2) + s.w / 2); h = Math.max(h, up ? -s.y2 : s.y2); }
    for (const l of leaves) { halfW = Math.max(halfW, Math.abs(l.x) + l.r); h = Math.max(h, -l.y + l.r); }
    return { segs, leaves, halfW, h, MAXD };
  },

  /* gc, gr: wzrost korony i korzeni (0–1); o: { seed, vitality, fruits, flowers, still } */
  render(gc, gr, o) {
    const T = this.build(o.seed);
    const { W, H, GY, CX } = this;
    const f2 = n => Math.round(n * 10) / 10;
    const f3 = n => Math.round(n * 1000) / 1000;
    // początek wzrostu jest bardziej widoczny, potem tempo zwalnia
    const vC = 0.05 + 0.95 * Math.pow(gc, 0.6), vR = 0.05 + 0.95 * Math.pow(gr, 0.6);
    const scC = (0.42 + 0.58 * Math.pow(gc, 0.6)) * T.crown.fit;
    const scR = (0.4 + 0.6 * Math.pow(gr, 0.6)) * T.roots.fit;
    const wfC = 0.35 + 0.65 * gc, wfR = 0.35 + 0.65 * gr;
    const boost = Math.pow(T.crown.fit / scC, 0.55);
    const wilt = 1 - (o.vitality == null ? 1 : o.vitality);
    // „kamera”: małe drzewko oglądamy z bliska, potem widok powoli się oddala
    const gm = Math.max(gc, gr), tz = Math.min(1, Math.max(0, (gm - 0.02) / 0.58));
    const zoom = 1 + 0.85 * (1 - tz * tz * (3 - 2 * tz));
    const cam = `translate(${CX} ${GY}) scale(${f3(zoom)}) translate(${-CX} ${-GY})`;

    let out = `<svg class="tree-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Drzewo postępów"><rect class="t-bg" width="${W}" height="${H}"/>`;
    // delikatna siatka kropek
    let grid = '';
    for (let y = 26; y < H; y += 26) for (let x = 22; x < W; x += 26) grid += `M${x} ${y}h.01`;
    out += `<path d="${grid}" class="t-grid"/>`;
    // kamienie milowe: gwiazdy-romby w górnych rogach, połączone w gwiazdozbiory
    if (o.stars) out += this._stars(o.seed, Math.min(o.stars, 30));

    // korzenie
    out += `<g transform="${cam}"><g transform="translate(${CX} ${GY}) scale(${f3(scR)})" class="t-roots">`;
    for (const s of T.roots.segs) out += this._seg(s, vR, wfR);
    out += `</g>`;
    // nasionko (na samym początku): mały romb pod ziemią
    if (gc < 0.06) out += `<rect x="${CX - 5}" y="${GY + 7}" width="10" height="10" transform="rotate(45 ${CX} ${GY + 12})" fill="currentColor" opacity="${f2(1 - gc / 0.06)}"/>`;
    out += `</g>`;
    // linia ziemi
    out += `<line x1="32" x2="${W - 32}" y1="${GY}" y2="${GY}" class="t-ground"/>`;

    // pień, gałęzie, liście
    out += `<g transform="${cam}"><g transform="translate(${CX} ${GY}) scale(${f3(scC)})">`;
    let body = `<g class="t-bark">`;
    const buds = [];
    for (const s of T.crown.segs) {
      const seg = this._seg(s, vC, wfC);
      if (!seg) continue;
      body += seg;
      const fr = Math.min(1, (vC - s.birth) / s.dur);
      if (fr < 1 || (vC <= s.kid && s.kid !== Infinity)) buds.push([s, fr]);
    }
    body += `</g><g class="t-leaves">`;
    const spots = [];
    let fallen = '';
    // pąki na rosnących końcówkach
    for (const [s, t] of buds) {
      const x = s.x1 + (s.x2 - s.x1) * t, y = s.y1 + (s.y2 - s.y1) * t;
      body += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(2.8 * boost)}" fill="currentColor"/>`;
      if (s.d >= 2) spots.push({ x, y, k: (s.i * 7919) % 1009 });
    }
    // liście: pełne kropki, część jako kółka; gdy drzewo zaniedbane – więcej pustych i kilka opadłych
    const hollowAt = 0.84 - wilt * 1.3, fallAt = 1 - wilt * 0.55;
    T.crown.leaves.forEach((l, i) => {
      if (vC <= l.birth) return;
      const k = Math.min(1, (vC - l.birth) / 0.03);
      const r = l.r * k * boost;
      if (l.q > fallAt) { fallen += `<circle cx="${f2(l.x)}" cy="${f2(-r - 0.6 * boost)}" r="${f2(r)}" class="t-ring" stroke-width="${f2(boost)}"/>`; return; }
      if (l.q > hollowAt) body += `<circle cx="${f2(l.x)}" cy="${f2(l.y)}" r="${f2(r * 0.85)}" class="t-ring" stroke-width="${f2(boost)}"/>`;
      else body += `<circle cx="${f2(l.x)}" cy="${f2(l.y)}" r="${f2(r)}" fill="currentColor"/>`;
      if (l.d >= T.crown.MAXD && k >= 1 && l.q <= hollowAt) spots.push({ x: l.x, y: l.y, k: (i * 104729) % 1013 });
    });
    body += `</g>`;
    // owoce (rekordy, cele) = kropka w pierścieniu; kwiaty (serie 7 dni) = gwiazdka
    spots.sort((a, b) => a.k - b.k);
    const room = Math.ceil(spots.length * 0.35);
    const nFruit = Math.min(o.fruits || 0, 40, room), nFlower = Math.min(o.flowers || 0, 30, Math.max(0, room - nFruit));
    let si = 0;
    for (let i = 0; i < nFruit && si < spots.length; i++, si++) {
      const p = spots[si], r = 3.6 * boost;
      body += `<circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="${f2(r * 2.3)}" class="t-knock"/><circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="${f2(r * 1.65)}" class="t-ring" stroke-width="${f2(1.1 * boost)}"/><circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="${f2(r)}" fill="currentColor"/>`;
    }
    for (let i = 0; i < nFlower && si < spots.length; i++, si++) {
      const p = spots[si], r = 6 * boost;
      let rays = '';
      for (let q = 0; q < 4; q++) { const a = q * Math.PI / 4, dx = Math.cos(a) * r, dy = Math.sin(a) * r; rays += `M${f2(p.x - dx)} ${f2(p.y - dy)}L${f2(p.x + dx)} ${f2(p.y + dy)}`; }
      body += `<circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="${f2(r * 1.3)}" class="t-knock"/><path d="${rays}" class="t-star" stroke-width="${f2(1.2 * boost)}"/>`;
    }
    const sway = o.still ? '' : '<animateTransform attributeName="transform" type="rotate" values="-0.5 0 0;0.5 0 0;-0.5 0 0" dur="10s" repeatCount="indefinite"/>';
    out += `<g>${body}${sway}</g>${fallen}</g></g></svg>`;
    return out;
  },

  /* Gwiazdy za kamienie milowe – na zmianę lewy i prawy róg, każda kolejna obok poprzedniej */
  _starPos(seed) {
    const key = 'stars' + seed;
    if (this._cache[key]) return this._cache[key];
    const rnd = mulberry32((seed ^ 0x5eed) >>> 0);
    const boxes = [[28, 40, 168, 140], [this.W - 168, 40, this.W - 28, 140]];
    const pts = [[], []];
    for (let i = 0; i < 30; i++) {
      const side = i % 2, b = boxes[side], arr = pts[side];
      let p = null;
      for (let t = 0; t < 40 && !p; t++) {
        let x, y;
        if (!arr.length) { x = b[0] + 30 + rnd() * (b[2] - b[0] - 60); y = b[1] + 20 + rnd() * 40; }
        else { const q = arr[arr.length - 1], a = rnd() * Math.PI * 2, d = 22 + rnd() * 18; x = q[0] + Math.cos(a) * d; y = q[1] + Math.sin(a) * d; }
        if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
        if (arr.some(q => Math.hypot(q[0] - x, q[1] - y) < 17)) continue;
        p = [x, y];
      }
      if (!p) p = [b[0] + rnd() * (b[2] - b[0]), b[1] + rnd() * (b[3] - b[1])];
      arr.push(p);
    }
    const order = [];
    for (let i = 0; i < 30; i++) order.push(pts[i % 2][i >> 1]);
    return (this._cache[key] = order);
  },

  _stars(seed, n) {
    const P = this._starPos(seed).slice(0, n);
    const f = v => Math.round(v * 10) / 10;
    let lines = '', stars = '';
    P.forEach((p, i) => {
      if (i >= 2) { const q = P[i - 2]; lines += `M${f(q[0])} ${f(q[1])}L${f(p[0])} ${f(p[1])}`; }
      const r = i === n - 1 ? 7.5 : 6;
      stars += `<path d="M${f(p[0])} ${f(p[1] - r)}L${f(p[0] + r * 0.42)} ${f(p[1])}L${f(p[0])} ${f(p[1] + r)}L${f(p[0] - r * 0.42)} ${f(p[1])}Z" fill="currentColor"/>`;
    });
    return `<g class="t-stars"><title>Kamienie milowe: ${n}</title>${lines ? `<path d="${lines}" class="t-const"/>` : ''}${stars}</g>`;
  },

  /* Odcinek gałęzi (prosta linia), narysowany do ułamka swojej długości */
  _seg(s, v, wf) {
    if (v <= s.birth) return '';
    const t = Math.min(1, (v - s.birth) / s.dur);
    const f2 = n => Math.round(n * 10) / 10;
    const ex = s.x1 + (s.x2 - s.x1) * t, ey = s.y1 + (s.y2 - s.y1) * t;
    return `<path d="M${f2(s.x1)} ${f2(s.y1)}L${f2(ex)} ${f2(ey)}" stroke-width="${f2(Math.max(0.7, s.w * wf))}"/>`;
  }
};
