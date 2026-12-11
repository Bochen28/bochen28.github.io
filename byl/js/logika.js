/* Logika: przepisy, kuchnia, planowanie posiłków, nawyki, treningi. */

const SLOTS = [
  { id: 'breakfast', name: 'Śniadanie', icon: '🍳' },
  { id: 'lunch', name: 'Obiad', icon: '🍛' },
  { id: 'dinner', name: 'Kolacja', icon: '🥗' },
  { id: 'snack', name: 'Przekąska / szejk', icon: '🥤' }
];
const slotName = id => (SLOTS.find(s => s.id === id) || { name: id }).name;

const Food = {
  _cache: null,
  _cacheKey: '',

  recipes() {
    const st = Store.state;
    const extra = st.settings.extraRecipes !== false;
    const key = (st.excel ? st.excel.importedAt : '') + '|' + st.customRecipes.length + '|' + (st.customRecipes[st.customRecipes.length - 1] || {}).id + '|' + st.customIngredients.length + '|' + extra;
    if (this._cache && this._cacheKey === key) return this._cache;
    Ingredients.build(st.customIngredients);
    const all = [...(st.excel ? st.excel.recipes : []), ...(extra ? appRecipes() : []), ...st.customRecipes];
    this._cache = all.map(r => {
      const x = { ...r, ings: Ingredients.parse(r.desc + (r.extraIngredients ? ' + ' + r.extraIngredients : '')), base: baseName(r.name) };
      const full = fullSteps(r);
      if (full) x.steps = full;
      else if (!x.steps && typeof KROKI_PLANU !== 'undefined' && KROKI_PLANU[r.id]) x.steps = KROKI_PLANU[r.id];
      if (!r.kcal) {
        const m = Ingredients.macros(x.ings);
        Object.assign(x, { kcal: m.kcal, p: m.p, c: m.c, f: m.f, autoMacro: true });
      }
      x.minutes = parseMinutes(r.time);
      x.tags = recipeTags(x);
      x.cost = recipeCost(x);
      return x;
    });
    this._byId = Object.fromEntries(this._cache.map(r => [r.id, r]));
    this._cacheKey = key;
    return this._cache;
  },
  invalidate() { this._cache = null; },
  get(id) { this.recipes(); return this._byId[id]; },
  isFav(id) { return !!Store.state.favorites[id]; },

  /* Sprawdza przepis względem kuchni. pantry = {id: {qty}} */
  status(recipe, pantry, portion) {
    const p = pantry || Store.state.pantry;
    const missing = [];
    const short = [];
    const optionalMissing = [];
    const have = [];
    const k = portion || 1;
    for (const it of recipe.ings) {
      const ids = [it.id, ...it.alt];
      const owned = ids.find(id => p[id]);
      if (!owned) {
        (it.optional ? optionalMissing : missing).push(it);
        continue;
      }
      const entry = p[owned];
      if (entry.qty != null && it.qty != null) {
        const ing = Ingredients.get(owned);
        const need = Ingredients.convert(it.qty * k, it.unit, ing ? ing.unit : it.unit, owned);
        if (need != null && entry.qty < need * 0.9) { short.push({ ...it, ownedId: owned, need, have: entry.qty }); continue; }
      }
      have.push({ ...it, ownedId: owned });
    }
    return { missing, short, optionalMissing, have, lacking: missing.length + short.length };
  },

  /* Zużycie składników przepisu z kuchni (lub zwrot, gdy sign = -1) */
  consume(recipe, pantry, portion, sign) {
    const s = sign || 1;
    for (const it of recipe.ings) {
      const ids = [it.id, ...it.alt];
      const owned = ids.find(id => pantry[id]);
      if (!owned) continue;
      const entry = pantry[owned];
      if (entry.qty == null) continue;
      const ing = Ingredients.get(owned);
      let need = it.qty != null ? Ingredients.convert(it.qty * (portion || 1), it.unit, ing ? ing.unit : it.unit, owned) : (ing && ing.unit === 'szt' ? 1 : null);
      if (need == null) continue;
      entry.qty = Math.max(0, Math.round((entry.qty - s * need) * 10) / 10);
    }
  },

  canMakeCount() {
    const rs = this.recipes();
    let ok = 0, almost = 0;
    for (const r of rs) {
      if (Store.state.hiddenRecipes[r.id]) continue;
      const st = this.status(r);
      if (st.lacking === 0) ok++; else if (st.lacking === 1) almost++;
    }
    return { ok, almost, total: rs.length };
  },

  /* Ile razy gotować przy meal prepie: 'auto' = co ok. 3–4 dni (świeżość w lodówce) */
  prepCookCount(days, cooks) {
    const n = cooks === 'auto' || cooks == null ? (days <= 4 ? 1 : 2) : +cooks || 1;
    return Math.max(1, Math.min(days, n));
  },

  /* Generator planu posiłków.
     mode 'unique' – co dzień inne posiłki; mode 'prep' – wybrane posiłki (prepSlots) gotujesz raz na kilka dni. */
  generatePlan({ days = 3, allowMissing = 0, startDate, usePantryQty = true, mode = 'unique', prepSlots = [], cooks = 'auto' } = {}) {
    const st = Store.state;
    const t = st.targets;
    const pantry = JSON.parse(JSON.stringify(st.pantry));
    const recipes = this.recipes().filter(r => !st.hiddenRecipes[r.id]);
    const bySlot = {};
    SLOTS.forEach(s => { bySlot[s.id] = recipes.filter(r => r.cat === s.id); });
    const usedBase = {};
    const usedRecipe = {};
    const start = startDate || D.today();
    const out = { createdAt: new Date().toISOString(), allowMissing, mode: 'unique', days: [] };
    // „Taniej”: tańsze dania mają większą szansę (względem mediany ceny w danym posiłku)
    const cheap = !!st.settings.cheap;
    const medCost = {};
    SLOTS.forEach(s => { const c = bySlot[s.id].map(r => r.cost).filter(v => v != null).sort((a, b) => a - b); medCost[s.id] = c.length ? c[Math.floor(c.length / 2)] : 0; });
    const cheapW = r => (cheap && r.cost != null && medCost[r.cat] ? clamp(medCost[r.cat] / Math.max(0.5, r.cost), 0.3, 3) : 1);
    const costOf = pick => Object.values(pick).reduce((a, x) => a + (x && x.r.cost ? x.r.cost : 0), 0);
    // produkty z krótkim terminem: w pierwszych dniach planu dania, które je zużyją, są wyżej
    const urgent = Expiry.urgentSet(3);
    const urgN = r => (urgent.size ? Expiry.recipeUrgent(r, urgent) : 0);
    const urgOf = pick => Object.values(pick).reduce((a, x) => a + (x ? urgN(x.r) : 0), 0);

    // --- meal prep: jedno danie na cały „blok” dni dla każdego wybranego posiłku ---
    const fixed = {}; // data -> slot -> {r, st, batch}
    const prep = mode === 'prep' ? SLOTS.map(s => s.id).filter(id => prepSlots.includes(id)) : [];
    if (prep.length) {
      const nB = this.prepCookCount(days, cooks);
      out.mode = 'prep'; out.prepSlots = prep; out.cooks = cooks; out.batches = [];
      let left = days, off = 0;
      for (let b = 0; b < nB; b++) {
        const size = Math.ceil(left / (nB - b)); left -= size;
        const dates = Array.from({ length: size }, (_, i) => D.add(start, off + i)); off += size;
        const pc = {};
        for (const sid of prep) {
          const list = bySlot[sid].filter(r => r.tags.includes('prep') && (size <= 2 || !hasFish(r))).map(r => ({ r, st: this.status(r, pantry, size) }));
          const ok = list.filter(x => x.st.lacking <= allowMissing);
          pc[sid] = ok.length ? ok : list.sort((a, c) => a.st.lacking - c.st.lacking).slice(0, 15);
        }
        const share = prep.reduce((a, sid) => a + SLOT_SHARE[sid], 0);
        let best = null;
        for (let i = 0; i < 300; i++) {
          const pick = {};
          let k = 0, p = 0, lack = 0, rep = 0;
          const bases = {}, prots = {};
          for (const sid of prep) {
            const x = pc[sid].length ? weightedPick(pc[sid], y => {
              let w = 1;
              if (st.favorites[y.r.id]) w *= 2.5;
              if (usedRecipe[y.r.id]) w *= 0.1;
              if (usedBase[y.r.base]) w *= 0.3;
              w *= cheapW(y.r);
              if (b === 0) w *= 1 + 1.2 * urgN(y.r);
              return w / (1 + y.st.lacking * 2);
            }) : null;
            pick[sid] = x;
            if (!x) continue;
            k += x.r.kcal; p += x.r.p; lack += x.st.lacking;
            if (usedRecipe[x.r.id]) rep += 0.8;
            if (bases[x.r.base] || usedBase[x.r.base]) rep += 0.5;
            bases[x.r.base] = 1;
            // różnorodność: dwa dania z tego samego mięsa/ryby w jednym gotowaniu to nuda
            const pr = mainProtein(x.r);
            if (pr && prots[pr]) rep += 0.45;
            if (pr) prots[pr] = 1;
          }
          let score = Math.abs(k - t.kcal * share) / (t.kcal * share) * 3 + Math.max(0, t.protein * share - p) / (t.protein * share) * 2 + lack * 0.35 + rep;
          if (cheap) score += costOf(pick) / 30;
          if (b === 0) score -= 0.2 * urgOf(pick);
          if (!best || score < best.score) best = { pick, score };
        }
        const batch = { dates, meals: [] };
        for (const sid of prep) {
          const x = best && best.pick[sid];
          if (!x) continue;
          batch.meals.push({ slot: sid, recipeId: x.r.id });
          usedRecipe[x.r.id] = (usedRecipe[x.r.id] || 0) + 1;
          usedBase[x.r.base] = (usedBase[x.r.base] || 0) + 1;
          for (const dt of dates) (fixed[dt] = fixed[dt] || {})[sid] = { ...x, batch: b };
        }
        out.batches.push(batch);
      }
    }

    for (let d = 0; d < days; d++) {
      const date = D.add(start, d);
      const fx = fixed[date] || {};
      const cands = {};
      for (const s of SLOTS) {
        if (fx[s.id]) continue;
        cands[s.id] = bySlot[s.id].map(r => ({ r, st: this.status(r, usePantryQty ? pantry : st.pantry) }))
          .filter(x => x.st.lacking <= allowMissing);
      }
      let best = null;
      const tries = 500;
      for (let i = 0; i < tries; i++) {
        const pick = {};
        let ok = true;
        for (const s of SLOTS) {
          if (fx[s.id]) { pick[s.id] = fx[s.id]; continue; }
          const list = cands[s.id];
          if (!list.length) { pick[s.id] = null; continue; }
          pick[s.id] = weightedPick(list, x => {
            let w = 1;
            if (st.favorites[x.r.id]) w *= 2.5;
            if (usedRecipe[x.r.id]) w *= 0.15;
            if (usedBase[x.r.base]) w *= 0.4;
            w *= 1 / (1 + x.st.lacking * 2);
            w *= cheapW(x.r);
            if (d < 3) w *= 1 + 1.2 * urgN(x.r);
            return w;
          });
        }
        if (!ok) continue;
        let score = scoreDay(pick, t, usedBase, usedRecipe);
        if (cheap) score += costOf(pick) / 30;
        if (d < 3) score -= 0.2 * urgOf(pick);
        if (!best || score < best.score) best = { pick, score };
      }
      const meals = [];
      let kcal = 0;
      for (const s of SLOTS) {
        const x = best && best.pick[s.id];
        if (!x) {
          const closest = bySlot[s.id].map(r => ({ r, st: this.status(r, pantry) })).sort((a, b) => a.st.lacking - b.st.lacking || (st.favorites[b.r.id] ? 1 : 0) - (st.favorites[a.r.id] ? 1 : 0)).slice(0, 3);
          meals.push({ slot: s.id, recipeId: null, suggestions: closest.map(c => c.r.id) });
          continue;
        }
        kcal += x.r.kcal;
        const meal = { slot: s.id, recipeId: x.r.id, missing: [...x.st.missing, ...x.st.short].map(m => m.ownedId || m.id) };
        if (fx[s.id]) { meal.prep = fx[s.id].batch; meals.push(meal); continue; }
        meals.push(meal);
        usedBase[x.r.base] = (usedBase[x.r.base] || 0) + 1;
        usedRecipe[x.r.id] = (usedRecipe[x.r.id] || 0) + 1;
      }
      let portion = kcal ? t.kcal / kcal : 1;
      portion = Math.min(1.4, Math.max(0.75, Math.round(portion * 20) / 20));
      if (Math.abs(portion - 1) < 0.08) portion = 1;
      for (const m of meals) if (m.recipeId) this.consume(this.get(m.recipeId), pantry, portion);
      out.days.push({ date, meals, portion });
    }
    return out;
  },

  /* Kandydaci do zamiany jednego posiłku */
  candidates(slot, allowMissing) {
    return this.recipes().filter(r => r.cat === slot && !Store.state.hiddenRecipes[r.id])
      .map(r => ({ r, st: this.status(r) }))
      .filter(x => allowMissing == null || x.st.lacking <= allowMissing)
      .sort((a, b) => a.st.lacking - b.st.lacking || (Store.state.favorites[b.r.id] ? 1 : 0) - (Store.state.favorites[a.r.id] ? 1 : 0));
  },

  planDay(date) {
    const mp = Store.state.mealPlan;
    if (!mp) return null;
    return mp.days.find(d => d.date === date) || null;
  },

  /* Lista zakupów z braków w planie */
  shoppingFromPlan() {
    const mp = Store.state.mealPlan;
    if (!mp) return [];
    const need = {};
    const pantry = JSON.parse(JSON.stringify(Store.state.pantry));
    for (const day of mp.days) {
      if (day.date < D.today()) continue;
      for (const m of day.meals) {
        if (!m.recipeId) continue;
        const r = this.get(m.recipeId);
        if (!r) continue;
        for (const it of r.ings) {
          if (it.optional) continue;
          const ids = [it.id, ...it.alt];
          const owned = ids.find(id => pantry[id]);
          const ing = Ingredients.get(it.id);
          const unit = ing ? ing.unit : (it.unit || 'g');
          const q = it.qty != null ? Ingredients.convert(it.qty * (day.portion || 1), it.unit, unit, it.id) : (unit === 'szt' ? 1 : null);
          if (!owned) {
            need[it.id] = need[it.id] || { id: it.id, qty: 0, unit, unknown: false };
            if (q == null) need[it.id].unknown = true; else need[it.id].qty += q;
          } else if (pantry[owned].qty != null && q != null) {
            const conv = Ingredients.convert(q, unit, (Ingredients.get(owned) || {}).unit || unit, owned);
            if (pantry[owned].qty >= conv) pantry[owned].qty -= conv;
            else {
              const lack = conv - pantry[owned].qty;
              pantry[owned].qty = 0;
              need[owned] = need[owned] || { id: owned, qty: 0, unit: (Ingredients.get(owned) || {}).unit || unit, unknown: false };
              need[owned].qty += lack;
            }
          }
        }
      }
    }
    return Object.values(need).map(n => ({ ...n, qty: n.qty ? roundNice(n.qty, n.unit) : null }));
  },

  /* Wszystkie składniki potrzebne do planu (od dziś) z łącznymi ilościami i informacją, co trzeba dokupić */
  planTotals() {
    const mp = Store.state.mealPlan;
    if (!mp) return [];
    const pantry = Store.state.pantry;
    const tot = {};
    for (const day of mp.days) {
      if (day.date < D.today()) continue;
      for (const m of day.meals) {
        const r = m.recipeId && this.get(m.recipeId);
        if (!r) continue;
        for (const it of r.ings) {
          if (it.optional) continue;
          const id = [it.id, ...it.alt].find(x => pantry[x]) || it.id;
          const ing = Ingredients.get(id);
          const unit = ing ? ing.unit : (it.unit || 'g');
          const q = it.qty != null ? Ingredients.convert(it.qty * (day.portion || 1), it.unit, unit, id) : (unit === 'szt' ? 1 : null);
          const e = tot[id] || (tot[id] = { id, qty: 0, unit, unknown: false });
          if (q == null) e.unknown = true; else e.qty += q;
        }
      }
    }
    const lack = Object.fromEntries(this.shoppingFromPlan().map(n => [n.id, n]));
    const catIdx = id => { const c = (Ingredients.get(id) || {}).cat; const i = ING_CATS.findIndex(x => x[0] === c); return i < 0 ? 99 : i; };
    return Object.values(tot).map(e => ({ ...e, qty: e.qty ? roundNice(e.qty, e.unit) : null, have: !!pantry[e.id], buy: lack[e.id] || null }))
      .sort((a, b) => catIdx(a.id) - catIdx(b.id) || Ingredients.name(a.id).localeCompare(Ingredients.name(b.id), 'pl'));
  },

  /* Ile porcji danego dania z meal prepu trzeba ugotować (suma porcji z dni bloku) */
  prepPortions(batch, slot) {
    const mp = Store.state.mealPlan;
    if (!mp) return 0;
    return batch.dates.reduce((a, dt) => {
      const d = mp.days.find(x => x.date === dt);
      const m = d && d.meals.find(x => x.slot === slot);
      return a + (m && m.recipeId ? (d.portion || 1) : 0);
    }, 0);
  },

  /* Oznacz posiłek z planu jako zjedzony (zużywa składniki z kuchni).
     opts.noPantry – przy uzupełnianiu wcześniejszych dni nie ruszamy obecnych zapasów. */
  toggleEaten(date, slot, opts) {
    const day = Store.day(date);
    const cur = day.eaten[slot];
    if (cur) {
      const r = this.get(cur.recipeId);
      if (r && cur.consumed) this.consume(r, Store.state.pantry, cur.portion, -1);
      delete day.eaten[slot];
    } else {
      const pd = this.planDay(date);
      const m = pd && pd.meals.find(x => x.slot === slot);
      if (!m || !m.recipeId) return;
      const r = this.get(m.recipeId);
      const portion = pd.portion || 1;
      const use = !!r && !(opts && opts.noPantry);
      if (use) this.consume(r, Store.state.pantry, portion);
      day.eaten[slot] = { recipeId: m.recipeId, portion, consumed: use };
    }
    Store.saveSoon();
  },

  eatRecipe(date, recipeId, portion, opts) {
    const day = Store.day(date);
    const r = this.get(recipeId);
    if (!r) return;
    const use = !(opts && opts.noPantry);
    if (use) this.consume(r, Store.state.pantry, portion || 1);
    day.eatenRecipes.push({ recipeId, portion: portion || 1, consumed: use });
    Store.saveSoon();
  },

  /* Usuń pozycję spoza planu (kind: 'r' = przepis, 'x' = wpis ręczny); oddaje składniki do kuchni, jeśli były zużyte */
  uneat(date, kind, idx) {
    const day = Store.peekDay(date);
    if (!day) return;
    if (kind === 'r') {
      const e = (day.eatenRecipes || [])[idx];
      if (!e) return;
      const r = this.get(e.recipeId);
      if (r && e.consumed !== false) this.consume(r, Store.state.pantry, e.portion || 1, -1);
      day.eatenRecipes.splice(idx, 1);
    } else if ((day.extraFood || [])[idx]) day.extraFood.splice(idx, 1);
    Store.saveSoon();
  },

  /* Podsumowanie jedzenia danego dnia */
  dayTotals(date) {
    const day = Store.peekDay(date);
    const tot = { kcal: 0, p: 0, c: 0, f: 0, items: [] };
    if (!day) return tot;
    for (const [slot, val] of Object.entries(day.eaten || {})) {
      if (!val) continue;
      const r = this.get(val.recipeId || val);
      if (!r) continue;
      const k = val.portion || 1;
      tot.kcal += r.kcal * k; tot.p += r.p * k; tot.c += r.c * k; tot.f += r.f * k;
      tot.items.push({ name: r.name, slot, kcal: r.kcal * k });
    }
    for (const e of day.eatenRecipes || []) {
      const r = this.get(e.recipeId);
      if (!r) continue;
      const k = e.portion || 1;
      tot.kcal += r.kcal * k; tot.p += r.p * k; tot.c += r.c * k; tot.f += r.f * k;
      tot.items.push({ name: r.name, kcal: r.kcal * k });
    }
    for (const e of day.extraFood || []) {
      tot.kcal += +e.kcal || 0; tot.p += +e.p || 0; tot.c += +e.c || 0; tot.f += +e.f || 0;
      tot.items.push({ name: e.name, kcal: +e.kcal || 0 });
    }
    return tot;
  }
};

/* Przepisy wbudowane w aplikację (js/przepisy.js) jako obiekty */
let _appRecipes = null;
function appRecipes() {
  if (_appRecipes) return _appRecipes;
  const seen = {};
  _appRecipes = (typeof PRZEPISY_APLIKACJI === 'undefined' ? [] : PRZEPISY_APLIKACJI).map(([cat, name, time, desc, steps]) => {
    let id = 'a-' + plain(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
    if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
    return { id, cat, name, time, desc, steps, src: 'app' };
  });
  return _appRecipes;
}

/* "1 h 15 min" -> 75 */
/* Sposób przygotowania jako lista kroków (jedno zdanie = jeden krok) */
/* Orientacyjny koszt produktu w PLN (ceny z ceny.js: za kg / litr / sztukę) */
function ingCost(id, qty, unit) {
  if (typeof CENY === 'undefined' || CENY[id] == null || qty == null) return null;
  const ing = Ingredients.get(id);
  const u = ing ? ing.unit : (unit || 'g');
  const q = Ingredients.convert(qty, unit || u, u, id);
  if (q == null) return null;
  return u === 'szt' ? q * CENY[id] : q / 1000 * CENY[id];
}

/* Suma kosztów listy [[id, ilość, jednostka], …] – 0, gdy nie znamy żadnej ceny */
function sumCost(rows) {
  let s = 0;
  for (const [id, q, u] of rows) { const c = ingCost(id, q, u); if (c != null) s += c; }
  return s;
}

/* Koszt 1 porcji przepisu; null, gdy brak cen dla większości składników */
function recipeCost(r) {
  if (typeof CENY === 'undefined') return null;
  let zl = 0, known = 0, n = 0;
  for (const it of r.ings) {
    if (it.optional) continue;
    n++;
    const ing = Ingredients.get(it.id);
    const unit = ing ? ing.unit : (it.unit || 'g');
    let qty = it.qty, u = it.unit || unit;
    if (qty == null) { qty = unit === 'szt' ? 1 : (ING_NUTR[it.id] ? ING_NUTR[it.id][4] : 100); u = unit; }
    const c = ingCost(it.id, qty, u);
    if (c == null) continue;
    zl += c; known++;
  }
  return n && known / n >= 0.6 ? Math.round(zl * 100) / 100 : null;
}

const fmtZl = v => (v == null ? '–' : v >= 100 ? fmt(v) + ' zł' : v.toFixed(2).replace('.', ',') + ' zł');

/* Terminy ważności produktów w kuchni (pantry[id].exp = 'RRRR-MM-DD', expEst = termin szacowany) */
const Expiry = {
  left(id) {
    const e = Store.state.pantry[id];
    return e && e.exp && e.qty !== 0 ? D.diff(e.exp, D.today()) : null;
  },
  soon(within) {
    const p = Store.state.pantry;
    return Object.keys(p).map(id => ({ id, d: this.left(id), est: !!p[id].expEst })).filter(x => x.d != null && x.d <= within).sort((a, b) => a.d - b.d);
  },
  /* produkty do zużycia w najbliższych dniach (te dawno po terminie pomijamy – pewnie już ich nie ma) */
  urgentSet(within) { return new Set(this.soon(within == null ? 3 : within).filter(x => x.d >= -2).map(x => x.id)); },
  recipeUrgent(r, set) { return r.ings.reduce((a, it) => a + (!it.optional && [it.id, ...it.alt].some(id => set.has(id)) ? 1 : 0), 0); },
  label(d) { return d < -1 ? `termin minął ${-d} dni temu` : d === -1 ? 'termin minął wczoraj' : d === 0 ? 'dziś' : d === 1 ? 'jutro' : `za ${d} dni`; },
  cls(d) { return d == null ? '' : d <= 1 ? 'bad' : d <= 3 ? 'warn' : 'ok'; },
  /* szacowany termin po zakupie (typowa trwałość z ceny.js) */
  estimate(id) { return typeof TRWALOSC !== 'undefined' && TRWALOSC[id] ? D.add(D.today(), TRWALOSC[id]) : null; }
};

function recipeSteps(r) {
  if (r && Array.isArray(r.steps)) return r.steps.filter(s => !isTip(s));
  const s = r && r.steps ? String(r.steps).trim() : '';
  if (!s) return [];
  // własny przepis wpisany w osobnych liniach – jedna linia = jeden krok (bez numeracji „1.”)
  if (/\n/.test(s)) return s.split(/\n+/).map(x => x.replace(/^\s*(\d+[.)]|[-–•*])\s*/, '').trim()).filter(Boolean);
  return s.split(/(?<=[.!])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/).filter(Boolean);
}

/* Pełne przepisy (kroki-pelne-*.js): klucz = id posiłku z planu albo nazwa przepisu z aplikacji.
   Ostatnie pozycje zaczynające się od 💡 to wskazówki (przechowywanie, zamienniki) – pokazujemy je osobno. */
function fullSteps(r) {
  if (typeof KROKI_PELNE === 'undefined' || !r || r.src === 'user') return null;
  if (r.src === 'app') return KROKI_PELNE[r.name] || null;
  // posiłki z planu (Excel): numer musi wskazywać ten sam posiłek – po wczytaniu zmienionego Excela kroki mogłyby nie pasować
  const k = KROKI_PELNE[r.id];
  if (!k) return null;
  const nm = typeof KROKI_PELNE_NAZWY !== 'undefined' ? KROKI_PELNE_NAZWY[r.id] : null;
  return !nm || plain(nm) === plain(r.name) ? k : null;
}
const isTip = s => /^💡/.test(s);
function recipeTips(r) {
  return r && Array.isArray(r.steps) ? r.steps.filter(isTip).map(s => s.replace(/^💡\s*/, '')) : [];
}

/* Składniki z listy, których aplikacja nie rozpoznaje (np. „szczypiorek”, „przyprawy”) – żeby lista była pełna */
function recipeExtras(r) {
  if (!r) return [];
  if (r._extras) return r._extras;
  const segs = [];
  let depth = 0, cur = '';
  for (const ch of String(r.desc || '')) {
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === '+' && !depth) { segs.push(cur); cur = ''; } else cur += ch;
  }
  segs.push(cur);
  r._extras = segs.map(s => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim()).filter(s => s && !Ingredients.parse(s).length);
  return r._extras;
}

/* Przyprawy, które przepis zakłada (sól, pieprz) – dopisujemy je pod składnikami */
function recipeBasics(r) {
  const t = recipeSteps(r).join(' ');
  const out = [];
  if (/(^|[^a-ząćęłńóśźż])(sól|soli|solą)(?![a-ząćęłńóśźż])/i.test(t)) out.push('sól');
  if (/pieprz/i.test(t)) out.push('pieprz');
  return out;
}

function parseMinutes(t) {
  const s = plain(t || '');
  const h = s.match(/(\d+)\s*h/);
  const m = s.match(/(\d+)\s*min/);
  if (!h && !m) return null;
  return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0);
}

const RECIPE_TAGS = [
  ['wege', '🌱 Wege'],
  ['szybkie', '⚡ Do 15 min'],
  ['bialko', '💪 Dużo białka'],
  ['prep', '🍱 Na zapas']
];

/* Czy danie dobrze znosi gotowanie na kilka dni (meal prep): duszone, pieczone, z ryżem/kaszą/makaronem…
   Odpadają rzeczy robione „na świeżo” (kanapki, sadzone jajka, sałatki, gotowce ze sklepu). */
const PREP_NO = /sadzon|sałat|salat|tost|kanapk|wrap|tortill|burger|pizz|sushi|smoothie|koktajl|shake|szejk|frytk|jajecznic|omlet|placki|placuszk|naleśnik|nalesnik|gofr|pancake|bajgl|bajgiel|bułk|bulk|croissant|grzank|tatar|tacos|halloumi|rożna|rozna|instant|ze sklepu|ze słoika|ze sloika|z kartonu|gotow|na szybko|w biegu|awokado|jajka po|szparag|śledz|sledz|sardyn|na ciepło|serniczk|racuch|kopytk|pierog/i;
const PREP_MAIN = /na zapas|gulasz|curry|chili|leczo|potrawk|dusz|pieczon|zapiek|risott|kaszott|bolo|klops|pulpet|bigos|gołąb|golab|po bretońsku|lasagne|zupa|krem z|teriyaki|smażony ryż|stir|z ryżem|ryżem|z kaszą|z kaszy|kaszą|makaron|penne|spaghetti|gnocchi|kuskus|bulgur|ziemniak|batat|pęczak|peczak/i;
const PREP_SMALL = /na zapas|nocna|chia|muffin|frittat|jaglank|owsiank|kulki mocy|baton|pudding|budyń|budyn/i;
function isPrepFriendly(r) {
  const n = r.name;
  if (/na zapas/i.test(n)) return true;
  if (PREP_NO.test(n)) return false;
  return (r.cat === 'lunch' || r.cat === 'dinner') ? PREP_MAIN.test(n) : PREP_SMALL.test(n);
}

function recipeTags(r) {
  const tags = [];
  const meat = r.ings.some(it => [it.id, ...it.alt].every(id => (Ingredients.get(id) || {}).cat === 'mieso'));
  if (!meat && !/mi[eę]s|boczk|boczek|kie[lł]bas/i.test(r.name + ' ' + r.desc)) tags.push('wege');
  if (r.minutes != null && r.minutes <= 15) tags.push('szybkie');
  if (r.kcal && (r.p * 4 / r.kcal >= 0.25 || r.p >= 45)) tags.push('bialko');
  if (isPrepFriendly(r)) tags.push('prep');
  return tags;
}

/* Jaką część dziennych kalorii zwykle daje dany posiłek */
const SLOT_SHARE = { breakfast: 0.25, lunch: 0.33, dinner: 0.27, snack: 0.15 };

/* Ryby i owoce morza – po ugotowaniu najlepiej zjeść w ciągu 2 dni */
const FISH_IDS = ['losos', 'losos_wedz', 'dorsz', 'krewetki', 'makrela', 'sledz', 'sardynki', 'paluszki_rybne', 'pstrag', 'ryba_inna', 'szprotki', 'mule', 'kalmary'];
const hasFish = r => r.ings.some(i => !i.optional && FISH_IDS.includes(i.id));

/* Główne źródło białka dania (pierwsze mięso/ryba w przepisie) – do urozmaicania meal prepu */
function mainProtein(r) {
  const it = r.ings.find(i => !i.optional && (Ingredients.get(i.id) || {}).cat === 'mieso');
  return it ? it.id : null;
}

function baseName(name) {
  return String(name).replace(/\([^)]*\)/g, '').split(' + ')[0].trim().toLowerCase();
}

function roundNice(q, unit) {
  if (unit === 'szt') return Math.max(1, Math.ceil(q - 0.01)); // w sklepie nie kupisz pół puszki
  if (q > 200) return Math.ceil(q / 50) * 50;
  return Math.ceil(q / 10) * 10;
}

function weightedPick(list, wfn) {
  let sum = 0;
  const ws = list.map(x => { const w = Math.max(0.0001, wfn(x)); sum += w; return w; });
  let r = Math.random() * sum;
  for (let i = 0; i < list.length; i++) { r -= ws[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}

function scoreDay(pick, t, usedBase, usedRecipe) {
  let kcal = 0, p = 0, lack = 0, rep = 0;
  const bases = {};
  let empty = 0;
  for (const x of Object.values(pick)) {
    if (!x) { empty++; continue; }
    kcal += x.r.kcal; p += x.r.p; lack += x.st.lacking;
    if (usedRecipe[x.r.id]) rep += 0.6;
    if (usedBase[x.r.base]) rep += 0.3 * usedBase[x.r.base];
    if (bases[x.r.base]) rep += 0.5;
    bases[x.r.base] = 1;
    if (Store.state.favorites[x.r.id]) rep -= 0.05;
  }
  const filled = 4 - empty;
  const targetK = t.kcal * (filled / 4 || 1);
  const targetP = t.protein * (filled / 4 || 1);
  return Math.abs(kcal - targetK) / targetK * 3 + Math.max(0, targetP - p) / targetP * 2 + lack * 0.35 + rep;
}

/* ---------- Nawyki ---------- */
const Habits = {
  autoValue(habit, date) {
    const st = Store.state;
    if (habit.auto === 'workout' && st.workouts.some(w => w.date === date)) return true;
    const day = Store.peekDay(date);
    if (!day) return false;
    switch (habit.auto) {
      case 'workout': return Object.values(day.recoveryDone || {}).some(Boolean);
      case 'protein': return Food.dayTotals(date).p >= st.targets.protein * 0.9;
      case 'kcal': return Food.dayTotals(date).kcal >= st.targets.kcal * 0.9;
      case 'water': return (day.waterMl || 0) >= st.targets.waterMl && !!day.creatine;
      case 'sleep': return (day.sleepH || 0) >= 7;
      case 'mind': return (day.mindMin || 0) >= 5;
      case 'journal': return (day.gratitude || []).some(g => g && g.trim()) || Object.values(day.journal || {}).some(v => v && v.trim());
      case 'reading': return (day.readMin || 0) >= 20 || (day.readPages || 0) >= 10;
      default: return false;
    }
  },
  done(habit, date) {
    const day = Store.peekDay(date);
    if (day && day.habits && day.habits[habit.id] !== undefined) return !!day.habits[habit.id];
    return habit.auto ? this.autoValue(habit, date) : false;
  },
  toggle(habit, date) {
    const day = Store.day(date);
    const cur = this.done(habit, date);
    const auto = habit.auto ? this.autoValue(habit, date) : false;
    if (!cur === auto && habit.auto) delete day.habits[habit.id];
    else day.habits[habit.id] = !cur;
    Store.saveSoon();
  },
  streak(habit) {
    let n = 0;
    let k = D.today();
    if (!this.done(habit, k)) k = D.add(k, -1);
    while (this.done(habit, k) && n < 3650) { n++; k = D.add(k, -1); }
    return n;
  },
  weekCount(habit, anyDate) {
    return D.weekDays(anyDate).filter(k => this.done(habit, k)).length;
  }
};

/* ---------- Treningi ---------- */
const Training = {
  plan() { return Store.state.workoutPlan; },
  todayPlan(date) {
    const p = this.plan();
    if (!p) return null;
    return p.days[D.dow(date || D.today())];
  },
  lastFor(exId, beforeDate) {
    const ws = Store.state.workouts.filter(w => (!beforeDate || w.date < beforeDate)).sort((a, b) => (a.date < b.date ? 1 : -1));
    for (const w of ws) {
      const it = w.items.find(i => i.exId === exId);
      if (it && it.sets.some(s => s.done)) return { date: w.date, sets: it.sets };
    }
    return null;
  },
  suggestion(item, last) {
    if (!last) return 'Pierwszy raz – wybierz ciężar, z którym zrobisz zakres z 2 powtórzeniami w zapasie.';
    const top = parseInt(String(item.reps).split(/[–-]/).pop(), 10);
    const done = last.sets.filter(s => s.done);
    const allTop = top && done.length >= item.sets && done.every(s => (+s.reps || 0) >= top);
    if (allTop) return `Ostatnio wszystkie serie po ${top}+ powt. – czas na progresję: zwolnij opuszczanie do 3 s albo dodaj ciężar.`;
    return 'Spróbuj dodać 1–2 powtórzenia względem ostatniego razu.';
  },
  exName(id) {
    const ex = Exercises.get(id);
    return ex ? ex.name : id;
  },

  /* Lżejszy tydzień (deload): po 6+ tygodniach regularnych treningów ok. 60% ciężaru i o 1 serię mniej */
  deloadActive(date) { const dl = Store.state.deload; return !!(dl && dl.week === D.weekStart(date || D.today())); },
  consistentWeeks() {
    const st = Store.state;
    const done = new Set(st.deloads || []);
    let n = 0, ws = D.add(D.weekStart(D.today()), -7);
    while (n < 104 && !done.has(ws)) {
      const we = D.add(ws, 6);
      if (st.workouts.filter(w => w.date >= ws && w.date <= we).length < 2) break;
      n++; ws = D.add(ws, -7);
    }
    return n;
  },
  deloadSuggest() {
    const st = Store.state, today = D.today();
    if (this.deloadActive(today) || (st.deloadSnooze && today < st.deloadSnooze)) return null;
    const n = this.consistentWeeks();
    return n >= 6 ? n : null;
  },
  startDeload() {
    const st = Store.state, week = D.weekStart(D.today());
    st.deload = { week };
    st.deloads = [...new Set([...(st.deloads || []), week])];
    Store.save();
  },
  /* Serie rozgrzewkowe przed pierwszą ciężką serią */
  warmup(kg) {
    kg = +kg;
    if (!kg || kg < 8) return null;
    const r = v => Math.max(1, Math.round(v * 2) / 2);
    const plan = kg >= 20 ? [[0.4, 10], [0.6, 5], [0.8, 3]] : [[0.5, 8], [0.75, 4]];
    return plan.map(([p, n]) => ({ kg: r(kg * p), reps: n })).filter((s, i, a) => s.kg < kg && (i === 0 || s.kg > a[i - 1].kg));
  },
  rebuildExercises() {
    const st = Store.state;
    const extra = st.workoutPlan && st.workoutPlan.extraExercises ? st.workoutPlan.extraExercises : [];
    Exercises.build([...extra, ...st.customExercises]);
  }
};
