/* Trening: plan tygodnia, trening dnia, sprzęt, baza ćwiczeń, historia. */

const isCardioLike = ex => ex && ['walk', 'cardio', 'mobility'].includes(ex.pattern);
const isTimeReps = reps => /sek|min|\bs\b/i.test(String(reps));
let restTimer = null;

Views.trening = {
  render(p) {
    const tab = p[0] || 'dzis';
    const tabs = UI.tabs([['dzis', '▶ Trening dziś'], ['plan', '🗓️ Plan tygodnia'], ['sprzet', '🧰 Mój sprzęt'], ['cwiczenia', '📚 Ćwiczenia'], ['historia', '🕑 Historia']], tab, 'trening');
    const head = `<div class="page-head"><div><h1>🏋️ Trening</h1><p>Plan dopasowany do Twojego sprzętu. Dodaj nowy sprzęt, a pojawią się nowe ćwiczenia.</p></div></div>`;
    const body = { dzis: () => this.session(), plan: () => this.plan(), sprzet: () => this.equipment(), cwiczenia: () => this.library(), historia: () => this.history() }[tab] || (() => this.session());
    return head + tabs + body();
  },

  /* ---------- Trening dziś ---------- */
  draft() {
    const st = Store.state;
    const today = D.today();
    if (st.workoutDraft && (st.workoutDraft.date === today || st.workoutDraft.past)) return st.workoutDraft;
    const logged = st.workouts.find(w => w.date === today);
    if (logged) return null;
    return null;
  },

  newDraft(dayIndex, date) {
    const st = Store.state;
    const pd = st.workoutPlan.days[dayIndex];
    const dk = date || D.today();
    // lżejszy tydzień: ok. 60% ciężaru i o 1 serię mniej (przy 3+ seriach)
    const deload = Training.deloadActive(dk);
    const light = v => (deload && v !== '' && v != null && +v > 0 ? Math.max(1, Math.round(+v * 0.6 * 2) / 2) : v);
    st.workoutDraft = {
      date: dk, past: dk !== D.today(), dayIndex, name: pd.name, focus: pd.focus, startedAt: Date.now(), deload,
      items: pd.items.map(it => {
        const last = Training.lastFor(it.exId, dk);
        const n0 = Math.max(1, it.sets || 1);
        const n = deload && n0 >= 3 ? n0 - 1 : n0;
        return { exId: it.exId, reps: it.reps, rest: it.rest, tip: it.tip, sets: Array.from({ length: n }, (_, i) => ({
          kg: light(last && last.sets[i] ? last.sets[i].kg : (last && last.sets[0] ? last.sets[0].kg : '')), reps: '', done: false })) };
      })
    };
    Store.saveSoon();
    return st.workoutDraft;
  },

  /* Poprawa dowolnego zapisanego treningu (także z wcześniejszych dni) */
  editWorkout(id) {
    const st = Store.state;
    const w = st.workouts.find(x => x.id === id);
    if (!w) return;
    st.workoutDraft = { ...JSON.parse(JSON.stringify(w)), past: w.date !== D.today(), startedAt: Date.now() - (w.durationMin || 0) * 60000, editingId: w.id };
    Store.saveSoon();
    if (location.hash === '#/trening/dzis') App.refresh(); else location.hash = '#/trening/dzis';
  },

  /* Czy można zastąpić trwający trening innym (pyta, gdy są już odhaczone serie) */
  async replaceDraftOk() {
    const d = Store.state.workoutDraft;
    if (!d || !d.items.some(it => it.sets.some(s => s.done))) return true;
    return UI.confirm(`Masz niezakończony trening z dnia ${D.short(d.date)}. Zastąpić go? Odhaczone serie zostaną usunięte.`, 'Zastąp');
  },

  session() {
    const st = Store.state;
    if (!st.workoutPlan) return `<div class="card"><p>Brak planu. Przejdź do zakładki Plan tygodnia.</p></div>`;
    const today = D.today();
    const di = D.dow(today);
    const logged = st.workouts.find(w => w.date === today);
    const draft = this.draft();
    const pd = st.workoutPlan.days[di];
    const daySelect = `<select id="pickDay">${st.workoutPlan.days.map((d, i) => `<option value="${i}" ${i === (draft ? draft.dayIndex : di) ? 'selected' : ''}>${DAY_NAMES[i]} – ${esc(d.name)}</option>`).join('')}</select>`;

    if (!draft) {
      if (logged) {
        return `<div class="card body"><div class="card-head"><h2>✅ Dzisiejszy trening zapisany</h2><span class="badge ok">${esc(logged.name)}</span></div>
          ${this.workoutSummary(logged)}
          <div class="row mt"><button class="btn" data-edit-logged>✏️ Popraw</button><a class="btn ghost" href="#/trening/historia">Historia</a></div></div>`;
      }
      if (pd.kind === 'recovery') {
        const day = Store.day(today);
        return `<div class="card body"><div class="card-head"><h2>🌿 ${esc(pd.name)}</h2><span class="badge">${DAY_NAMES[di]}</span></div>
          <p class="muted">Dziś dzień regeneracji. Odhacz, co zrobisz:</p>
          ${pd.items.map((it, i) => { const ex = Exercises.get(it.exId) || {}; return `<div class="ex"><div class="ex-head"><div class="row nowrap"><button class="tick ${day.recoveryDone[i] ? 'on' : ''}" data-rec="${i}"></button>
            <div><div class="ex-name">${esc(Training.exName(it.exId))}</div><div class="ex-meta">${it.sets} × ${esc(it.reps)}</div></div></div></div>
            ${it.tip || ex.tip ? `<div class="ex-tip">${esc(it.tip || ex.tip)}</div>` : ''}</div>`; }).join('')}
          <hr class="sep"><div class="row"><span class="muted">Chcesz jednak zrobić trening siłowy?</span>${daySelect}<button class="btn" data-start>▶ Start</button></div></div>`;
      }
      const dlS = Training.deloadSuggest();
      return `${dlS ? `<div class="card tight coach body mb">${deloadHtml(dlS)}</div>` : ''}<div class="card body"><div class="card-head"><h2>💪 ${esc(pd.name)}</h2><span class="badge">${DAY_NAMES[di]}</span></div>
        ${pd.focus ? `<p class="muted">${esc(pd.focus)}</p>` : ''}
        ${Training.deloadActive(today) ? '<div class="past-note">🪶 Ten tydzień jest <b>lżejszy</b>: trening ustawię na ok. 60% ciężaru i o 1 serię mniej. Skup się na technice.</div>' : ''}
        ${pd.items.map(it => { const last = Training.lastFor(it.exId); return `<div class="ex"><div class="ex-name">${esc(Training.exName(it.exId))}</div>
          <div class="ex-meta">${it.sets} × ${esc(it.reps)} · przerwa ${it.rest ? it.rest + ' s' : '–'}${last ? ' · ostatnio: ' + esc(lastTxt(last)) : ''}</div></div>`; }).join('')}
        <div class="row mt"><button class="btn primary big" data-start>▶ Rozpocznij trening</button><span class="muted">lub wybierz inny dzień:</span>${daySelect}</div></div>`;
    }

    const doneSets = draft.items.reduce((a, it) => a + it.sets.filter(s => s.done).length, 0);
    const allSets = draft.items.reduce((a, it) => a + it.sets.length, 0);
    const pastNote = (draft.past ? `<div class="past-note">📅 Uzupełniasz trening z dnia <b>${esc(D.nice(draft.date))}</b>. Wpisz serie i ciężary, które wtedy zrobiłeś. <a href="#/dzis/${draft.date}">Wróć do tego dnia</a></div>` : '')
      + (draft.deload ? '<div class="past-note">🪶 <b>Lżejszy tydzień</b> – ciężary ustawione na ok. 60%, o 1 serię mniej. Zostaw 3–4 powtórzenia w zapasie i skup się na technice.</div>' : '');
    return `<div class="card body">${pastNote}<div class="card-head"><div><h2>💪 ${esc(draft.name)}</h2><span class="muted">${esc(draft.focus || '')}</span></div>
        <div class="row"><span class="badge ok">${doneSets}/${allSets} serii</span><button class="btn small ghost" data-cancel>Anuluj</button></div></div>
      ${UI.bar(doneSets, allSets)}
      <div class="mt">${draft.items.map((it, idx) => this.exBlock(it, idx)).join('')}</div>
      <div class="row mt"><button class="btn small" data-add-ex>+ Dodaj ćwiczenie</button></div>
      <div class="row mt" style="align-items:flex-end">${draft.past ? `<label class="field" style="margin:0"><span>Czas (min)</span><input class="num" type="number" min="1" max="300" id="wDur" value="${draft.durationMin ?? ''}" placeholder="np. 50"></label>` : ''}
        <label class="field grow" style="margin:0"><span>Notatka (opcjonalnie)</span><input type="text" id="wNote" value="${esc(draft.note || '')}" placeholder="np. lepsza technika na przysiadzie"></label></div>
      <div class="row end"><button class="btn primary big" data-finish>✔ Zakończ i zapisz trening</button></div></div>`;
  },

  exBlock(it, idx) {
    const ex = Exercises.get(it.exId) || { name: it.exId };
    const last = Training.lastFor(it.exId, (Store.state.workoutDraft || {}).date || D.today());
    if (isCardioLike(ex)) {
      const s = it.sets[0];
      return `<div class="ex"><div class="ex-head"><div class="row nowrap"><button class="tick ${s.done ? 'on' : ''}" data-set="${idx}:0"></button>
        <div><div class="ex-name">${esc(ex.name)}</div><div class="ex-meta">${esc(it.reps)}</div></div></div>
        <input class="mini" type="number" placeholder="min" data-reps="${idx}:0" value="${esc(s.reps)}" title="Minuty"></div>
        ${it.tip || ex.tip ? `<div class="ex-tip">${esc(it.tip || ex.tip)}</div>` : ''}</div>`;
    }
    const time = isTimeReps(it.reps);
    const draft = Store.state.workoutDraft || {};
    // rozgrzewka: przed dwoma pierwszymi ciężkimi ćwiczeniami wielostawowymi, dopóki pierwsza seria nie jest odhaczona
    const COMPOUND = ['squat', 'hinge', 'hinge_uni', 'push_h', 'push_v', 'pull_h', 'pull_v', 'lunge'];
    const workKg = x => +(x.sets[0] && x.sets[0].kg) || 0;
    const heavy = (draft.items || []).map((x, i) => [x, i]).filter(([x]) => COMPOUND.includes((Exercises.get(x.exId) || {}).pattern) && !isTimeReps(x.reps) && workKg(x) >= 8).slice(0, 2).map(a => a[1]);
    const wu = !time && !draft.past && heavy.includes(idx) && !it.sets[0].done ? Training.warmup(workKg(it)) : null;
    const tipLine = draft.deload ? '🪶 Lżejszy tydzień: ten sam ruch, mniejszy ciężar – zostaw 3–4 powtórzenia w zapasie.' : last ? '💡 ' + Training.suggestion(it, last) : '';
    return `<div class="ex"><div class="ex-head"><div><div class="ex-name">${idx + 1}. ${esc(ex.name)}</div>
        <div class="ex-meta">Cel: ${it.sets.length} × ${esc(it.reps)} · przerwa ${it.rest || 60} s${last ? ' · ostatnio: ' + esc(lastTxt(last)) : ''}</div></div>
        <div class="row nowrap"><button class="btn small ghost" data-swap="${idx}" title="Zamień na inne ćwiczenie">⇄</button><button class="btn small ghost" data-del-ex="${idx}" title="Usuń z dzisiejszego treningu">✕</button></div></div>
      <div class="ex-tip">${esc(it.tip || ex.tip || '')}${tipLine ? `<br><b style="color:var(--text)">${esc(tipLine)}</b>` : ''}</div>
      ${wu && wu.length ? `<div class="warmup">🔥 <b>Rozgrzewka</b> przed 1. serią (${fmt(workKg(it), 1)} kg): ${wu.map(s => `${s.reps} × ${fmt(s.kg, 1)} kg`).join(' → ')} <span class="faint">· bez odhaczania, krótkie przerwy</span></div>` : ''}
      <div class="sets ${time ? 'time' : ''}"><span class="hdr">Seria</span>${time ? '' : '<span class="hdr">Ciężar (kg)</span>'}<span class="hdr">${time ? 'Czas (s)' : 'Powtórzenia'}</span><span class="hdr">✓</span>
        ${it.sets.map((s, si) => `<span class="muted">#${si + 1}</span>${time ? '' : `<input type="number" step="0.5" min="0" data-kg="${idx}:${si}" value="${esc(s.kg)}" placeholder="kg">`}
          <input type="number" min="0" data-reps="${idx}:${si}" value="${esc(s.reps)}" placeholder="${esc(String(it.reps).split(' ')[0])}">
          <button class="tick ${s.done ? 'on' : ''}" data-set="${idx}:${si}"></button>`).join('')}
      </div>
      <div class="row mt"><button class="btn small ghost" data-add-set="${idx}">+ seria</button>${it.sets.length > 1 ? `<button class="btn small ghost" data-rm-set="${idx}">− seria</button>` : ''}</div></div>`;
  },

  workoutSummary(w) {
    return `<div class="list">${w.items.map(it => {
      const done = it.sets.filter(s => s.done);
      const ex = Exercises.get(it.exId);
      const txt = isCardioLike(ex) ? (done.length ? `✓ ${done[0].reps ? done[0].reps + ' min' : 'zrobione'}` : '—') : done.map(s => (s.kg ? s.kg + ' kg × ' : '') + (s.reps || '?')).join(', ') || '—';
      return `<div class="li"><div class="grow"><span>${esc(Training.exName(it.exId))}</span><small>${esc(txt)}</small></div></div>`;
    }).join('')}</div>${w.note ? `<p class="muted mt">📝 ${esc(w.note)}</p>` : ''}<p class="faint" style="font-size:13px">Czas: ${w.durationMin || '?'} min</p>`;
  },

  /* ---------- Plan tygodnia ---------- */
  plan() {
    const st = Store.state;
    const p = st.workoutPlan;
    const sel = Views.trening._selDay != null ? Views.trening._selDay : D.dow(D.today());
    if (!p) return '';
    const today = D.dow(D.today());
    const week = p.days.map((d, i) => `<div class="wday ${i === today ? 'today' : ''} ${d.kind === 'recovery' ? 'rec' : ''}" data-day="${i}" style="cursor:pointer;${i === sel ? 'outline:2px solid var(--blue);' : ''}">
        <h4>${DAY_NAMES[i]}</h4><div class="t">${esc(d.name)}</div>
        <ul>${d.items.map(it => `<li>${esc(shortName(Training.exName(it.exId)))}</li>`).join('')}</ul></div>`).join('');
    const d = p.days[sel];
    const unavailable = d.items.filter(it => { const ex = Exercises.get(it.exId); return ex && !Exercises.available(ex, st.equipment); });
    return `<div class="card mb"><div class="row between"><div><h2 style="margin:0">${esc((PLAN_TYPES[p.type] || {}).name || 'Mój plan')}</h2><span class="muted">${esc((PLAN_TYPES[p.type] || {}).desc || 'Plan ułożony ręcznie.')}</span></div>
        <div class="row"><select id="planType">${Object.entries(PLAN_TYPES).map(([k, v]) => `<option value="${k}" ${k === p.type ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
        <button class="btn primary" data-regen>↻ Ułóż plan</button></div></div></div>
      <div class="week">${week}</div>
      <div class="card mt"><div class="card-head"><h2>✏️ ${DAY_NAMES[sel]}: ${esc(d.name)}</h2>
        <div class="row"><button class="btn small" data-rename="${sel}">Zmień nazwę</button><button class="btn small" data-kind="${sel}">${d.kind === 'recovery' ? 'Zmień na dzień siłowy' : 'Zmień na regenerację'}</button></div></div>
        ${unavailable.length ? `<p class="badge bad">Uwaga: ${unavailable.length} ${plural(unavailable.length, 'ćwiczenie wymaga', 'ćwiczenia wymagają', 'ćwiczeń wymaga')} sprzętu, którego nie masz zaznaczonego.</p>` : ''}
        ${d.items.length ? d.items.map((it, i) => { const ex = Exercises.get(it.exId) || {}; return `<div class="ex"><div class="ex-head"><div class="grow"><div class="ex-name">${i + 1}. ${esc(ex.name || it.exId)}</div>
            <div class="row mt" style="gap:6px"><span class="muted" style="font-size:13px">Serie</span><input class="mini" type="number" min="1" max="10" data-pset="${i}" value="${it.sets}">
            <span class="muted" style="font-size:13px">Powt./czas</span><input type="text" style="width:120px;padding:6px 8px" data-preps="${i}" value="${esc(it.reps)}">
            <span class="muted" style="font-size:13px">Przerwa (s)</span><input class="mini" type="number" min="0" step="15" data-prest="${i}" value="${it.rest || 0}"></div></div>
            <div class="row nowrap"><button class="btn small ghost" data-up="${i}" title="Wyżej">↑</button><button class="btn small ghost" data-pswap="${i}" title="Zamień">⇄</button><button class="btn small ghost" data-pdel="${i}" title="Usuń">✕</button></div></div></div>`; }).join('') : '<p class="muted">Brak ćwiczeń tego dnia.</p>'}
        <div class="row mt"><button class="btn" data-padd>+ Dodaj ćwiczenie</button></div></div>`;
  },

  /* ---------- Sprzęt ---------- */
  equipment() {
    const st = Store.state;
    const owned = Exercises.ownedSet(st.equipment);
    const count = Exercises.availableList(st.equipment).length;
    const all = [...EQUIPMENT, ...st.customEquipment.map(c => ({ ...c, custom: true }))];
    return `<div class="card mb"><div class="row between"><div><h2 style="margin:0">Masz dostęp do ${count} z ${Exercises.all().length} ćwiczeń</h2>
      <span class="muted">Kliknij sprzęt, który masz. Po dodaniu nowego aplikacja pokaże odblokowane ćwiczenia i zaproponuje lepszy plan.</span></div>
      <button class="btn" data-add-eq>+ Własny sprzęt</button></div></div>
      <div class="grid g4">${all.map(e => {
        const on = e.locked || owned.has(e.id);
        const n = Exercises.all().filter(x => (x.eq || []).includes(e.id)).length;
        return `<div class="eq-card ${on ? 'on' : ''} ${e.locked ? 'locked' : ''}" data-eq="${e.id}"><span class="e-ico">${e.icon || '🧩'}</span>
          <div class="grow"><b>${esc(e.name)}</b><br><small>${esc(e.desc || '')}</small><br><small class="faint">${n} ${plural(n, 'ćwiczenie', 'ćwiczenia', 'ćwiczeń')}${e.id === 'gym' ? ' · odblokowuje wszystko' : ''}</small></div>
          ${e.custom ? `<button class="btn small ghost" data-del-eq="${e.id}" title="Usuń">✕</button>` : `<span class="tick ${on ? 'on' : ''}"></span>`}</div>`;
      }).join('')}</div>`;
  },

  /* ---------- Biblioteka ćwiczeń ---------- */
  library() {
    const st = Store.state;
    const f = this._lib || (this._lib = { group: 'all', onlyAvail: true, q: '' });
    const owned = Exercises.ownedSet(st.equipment);
    let list = Exercises.all();
    if (f.group !== 'all') list = list.filter(e => (MUSCLE_GROUPS[f.group] || []).includes(e.pattern));
    if (f.onlyAvail) list = list.filter(e => Exercises.available(e, owned));
    if (f.q) list = list.filter(e => plain(e.name).includes(plain(f.q)));
    const eqName = id => { const e = EQUIPMENT.find(x => x.id === id) || st.customEquipment.find(x => x.id === id); return e ? e.name : id; };
    return `<div class="card mb"><div class="row between">
        <div class="row"><div class="search"><input type="search" id="libQ" value="${esc(f.q)}" placeholder="Szukaj ćwiczenia…"></div>
        <label class="check"><input type="checkbox" id="libAvail" ${f.onlyAvail ? 'checked' : ''}> Tylko z moim sprzętem</label></div>
        <button class="btn" data-new-ex>+ Własne ćwiczenie</button></div>
        <div class="chips mt">${['all', ...Object.keys(MUSCLE_GROUPS)].map(g => `<span class="chip ${f.group === g ? 'on' : ''}" data-group="${g}">${g === 'all' ? 'Wszystkie' : g}</span>`).join('')}</div></div>
      <div class="grid">${list.map(e => {
        const av = Exercises.available(e, owned);
        return `<div class="recipe"><div class="row between nowrap"><span class="r-name">${esc(e.name)}</span>${e.custom ? '<span class="badge mind">własne</span>' : ''}</div>
          <div class="row" style="gap:6px"><span class="badge">${esc(PATTERNS[e.pattern] || e.pattern)}</span><span class="badge">${e.sets} × ${esc(e.reps)}</span></div>
          <div class="chips">${(e.eq.length ? e.eq : ['bodyweight']).map(id => `<span class="chip ${owned.has(id) || id === 'bodyweight' ? 'have' : 'miss'}" style="cursor:default;font-size:12px;padding:3px 9px">${esc(eqName(id))}</span>`).join('')}</div>
          <div class="r-desc">${esc(e.tip || '')}</div>
          <div class="row">${av ? `<button class="btn small" data-to-plan="${e.id}">+ Do planu</button>` : '<span class="badge bad">Brak sprzętu</span>'}${e.custom && !e.fromExcel ? `<button class="btn small ghost" data-del-custom="${e.id}">Usuń</button>` : ''}</div></div>`;
      }).join('') || '<p class="muted">Brak ćwiczeń dla tych filtrów.</p>'}</div>`;
  },

  /* ---------- Historia ---------- */
  history() {
    const ws = [...Store.state.workouts].sort((a, b) => (a.date < b.date ? 1 : -1));
    if (!ws.length) return `<div class="card empty-state"><span class="big">🗒️</span>Tu pojawią się Twoje zapisane treningi.</div>`;
    return `<div class="grid g2">${ws.map(w => `<div class="card"><div class="card-head"><div><h3>${esc(w.name)}</h3><span class="muted">${esc(cap(D.nice(w.date)))}</span></div>
      <div class="row nowrap"><button class="btn small" data-edit-w="${w.id}">✏️ Popraw</button><button class="btn small ghost" data-del-w="${w.id}">Usuń</button></div></div>${this.workoutSummary(w)}</div>`).join('')}</div>`;
  },

  bind(el, p) {
    const tab = p[0] || 'dzis';
    const st = Store.state;
    const today = D.today();
    const refresh = () => App.refresh();

    el.addEventListener('click', async e => {
      const t = e.target.closest('[data-start],[data-cancel],[data-finish],[data-set],[data-add-set],[data-rm-set],[data-swap],[data-del-ex],[data-add-ex],[data-edit-logged],[data-rec],[data-day],[data-regen],[data-rename],[data-kind],[data-up],[data-pswap],[data-pdel],[data-padd],[data-eq],[data-del-eq],[data-add-eq],[data-group],[data-new-ex],[data-to-plan],[data-del-custom],[data-del-w],[data-edit-w]');
      if (!t) return;
      const ds = t.dataset;
      if (ds.start != null) {
        const di = +(el.querySelector('#pickDay') || {}).value;
        this.newDraft(isNaN(di) ? D.dow(today) : di); refresh();
      } else if (ds.cancel != null) {
        if (await UI.confirm('Anulować trening? Wpisane serie zostaną usunięte.', 'Anuluj trening')) { st.workoutDraft = null; Store.save(); refresh(); }
      } else if (ds.finish != null) {
        this.finish(el);
      } else if (ds.set) {
        const [i, s] = ds.set.split(':').map(Number);
        const it = st.workoutDraft.items[i];
        const set = it.sets[s];
        set.done = !set.done;
        if (set.done && !set.reps) { const n = parseInt(String(it.reps), 10); if (!isNaN(n) && !isCardioLike(Exercises.get(it.exId))) set.reps = String(n); }
        const next = it.sets[s + 1];
        if (set.done && next && !next.kg && set.kg) next.kg = set.kg;
        Store.saveSoon();
        if (set.done && !st.workoutDraft.past && !isCardioLike(Exercises.get(it.exId)) && it.rest) startRest(it.rest);
        refresh();
      } else if (ds.addSet != null) {
        const it = st.workoutDraft.items[+ds.addSet];
        const last = it.sets[it.sets.length - 1];
        it.sets.push({ kg: last ? last.kg : '', reps: '', done: false }); Store.saveSoon(); refresh();
      } else if (ds.rmSet != null) {
        st.workoutDraft.items[+ds.rmSet].sets.pop(); Store.saveSoon(); refresh();
      } else if (ds.swap != null) {
        const it = st.workoutDraft.items[+ds.swap];
        pickExercise('Zamień ćwiczenie', Exercises.alternatives(it.exId, st.equipment), id => { const ex = Exercises.get(id); it.exId = id; it.tip = ex.tip; Store.saveSoon(); refresh(); });
      } else if (ds.delEx != null) {
        st.workoutDraft.items.splice(+ds.delEx, 1); Store.saveSoon(); refresh();
      } else if (ds.addEx != null) {
        pickExercise('Dodaj ćwiczenie', Exercises.availableList(st.equipment), id => {
          const ex = Exercises.get(id);
          st.workoutDraft.items.push({ exId: id, reps: ex.reps, rest: ex.rest, tip: ex.tip, sets: Array.from({ length: ex.sets }, () => ({ kg: '', reps: '', done: false })) });
          Store.saveSoon(); refresh();
        });
      } else if (ds.editLogged != null) {
        const w = st.workouts.find(x => x.date === today);
        st.workoutDraft = { ...JSON.parse(JSON.stringify(w)), startedAt: Date.now() - (w.durationMin || 0) * 60000, editingId: w.id };
        Store.saveSoon(); refresh();
      } else if (ds.rec != null) {
        const day = Store.day(today);
        day.recoveryDone[ds.rec] = !day.recoveryDone[ds.rec]; Store.saveSoon(); refresh();
      } else if (ds.day != null) {
        this._selDay = +ds.day; refresh();
      } else if (ds.regen != null) {
        const type = el.querySelector('#planType').value;
        if (!(await UI.confirm('Ułożyć plan od nowa? Twoje ręczne zmiany w planie zostaną zastąpione.', 'Ułóż plan'))) return;
        st.workoutPlan = type === 'excel' ? PlanGen.fromExcel(st.excel.planRows) : PlanGen.generate(type, st.equipment);
        Training.rebuildExercises(); Store.save(); UI.toast('Nowy plan gotowy!'); refresh();
      } else if (ds.rename != null) {
        const d = st.workoutPlan.days[+ds.rename];
        const v = await UI.prompt('Nazwa dnia', 'Nazwa', d.name);
        if (v) { d.name = v; Store.saveSoon(); refresh(); }
      } else if (ds.kind != null) {
        const d = st.workoutPlan.days[+ds.kind];
        d.kind = d.kind === 'recovery' ? 'strength' : 'recovery'; Store.saveSoon(); refresh();
      } else if (ds.up != null) {
        const items = st.workoutPlan.days[this._selDay ?? D.dow(today)].items;
        const i = +ds.up; if (i > 0) { [items[i - 1], items[i]] = [items[i], items[i - 1]]; Store.saveSoon(); refresh(); }
      } else if (ds.pswap != null) {
        const it = st.workoutPlan.days[this._selDay ?? D.dow(today)].items[+ds.pswap];
        pickExercise('Zamień ćwiczenie', Exercises.alternatives(it.exId, st.equipment), id => {
          const ex = Exercises.get(id); Object.assign(it, { exId: id, sets: ex.sets, reps: ex.reps, rest: ex.rest, tip: ex.tip });
          st.workoutPlan.type = st.workoutPlan.type || 'custom'; Store.saveSoon(); refresh();
        });
      } else if (ds.pdel != null) {
        st.workoutPlan.days[this._selDay ?? D.dow(today)].items.splice(+ds.pdel, 1); Store.saveSoon(); refresh();
      } else if (ds.padd != null) {
        const items = st.workoutPlan.days[this._selDay ?? D.dow(today)].items;
        pickExercise('Dodaj ćwiczenie do planu', Exercises.availableList(st.equipment), id => {
          const ex = Exercises.get(id); items.push({ exId: id, sets: ex.sets, reps: ex.reps, rest: ex.rest, tip: ex.tip }); Store.saveSoon(); refresh();
        });
      } else if (ds.delEq) {
        e.stopPropagation();
        st.customEquipment = st.customEquipment.filter(x => x.id !== ds.delEq);
        st.equipment = st.equipment.filter(x => x !== ds.delEq); Store.save(); refresh();
      } else if (ds.eq) {
        const eq = EQUIPMENT.find(x => x.id === ds.eq);
        if (eq && eq.locked) return;
        toggleEquipment(ds.eq);
      } else if (ds.addEq != null) {
        const name = await UI.prompt('Nowy sprzęt', 'Nazwa sprzętu (np. kamizelka obciążeniowa)', '');
        if (!name) return;
        const id = uid('eq');
        st.customEquipment.push({ id, name, icon: '🧩', desc: 'Twój sprzęt – dodaj do niego własne ćwiczenia w zakładce Ćwiczenia.' });
        st.equipment.push(id); Store.save(); refresh();
      } else if (ds.group) {
        this._lib.group = ds.group; refresh();
      } else if (ds.newEx != null) {
        customExerciseModal();
      } else if (ds.toPlan) {
        const m = UI.modal(`<h3>Do którego dnia dodać?</h3><div class="stack">${st.workoutPlan.days.map((d, i) => `<button class="btn" data-d="${i}">${DAY_NAMES[i]} – ${esc(d.name)}</button>`).join('')}</div>`);
        m.el.addEventListener('click', ev => {
          const b = ev.target.closest('[data-d]'); if (!b) return;
          const ex = Exercises.get(ds.toPlan);
          const d = st.workoutPlan.days[+b.dataset.d];
          d.items.push({ exId: ex.id, sets: ex.sets, reps: ex.reps, rest: ex.rest, tip: ex.tip });
          if (!isCardioLike(ex)) d.kind = 'strength';
          Store.save(); m.close(); UI.toast(`Dodano do: ${DAY_NAMES[+b.dataset.d]}`);
        });
      } else if (ds.delCustom) {
        if (!(await UI.confirm('Usunąć to ćwiczenie?', 'Usuń'))) return;
        st.customExercises = st.customExercises.filter(x => x.id !== ds.delCustom);
        Training.rebuildExercises(); Store.save(); refresh();
      } else if (ds.editW) {
        if (await this.replaceDraftOk()) this.editWorkout(ds.editW);
      } else if (ds.delW) {
        if (!(await UI.confirm('Usunąć ten trening z historii?', 'Usuń'))) return;
        st.workouts = st.workouts.filter(w => w.id !== ds.delW); Store.save(); refresh();
      }
    });

    el.addEventListener('input', e => {
      const t = e.target;
      if (t.dataset.kg || t.dataset.reps) {
        const [i, s] = (t.dataset.kg || t.dataset.reps).split(':').map(Number);
        const set = st.workoutDraft.items[i].sets[s];
        if (t.dataset.kg) set.kg = t.value; else set.reps = t.value;
        Store.saveSoon();
      } else if (t.id === 'wNote' && st.workoutDraft) { st.workoutDraft.note = t.value; Store.saveSoon(); }
      else if (t.id === 'wDur' && st.workoutDraft) { st.workoutDraft.durationMin = t.value === '' ? null : Math.max(1, Math.round(+t.value) || 1); Store.saveSoon(); }
      else if (t.id === 'libQ') { this._lib.q = t.value; clearTimeout(this._qt); this._qt = setTimeout(() => { refresh(); const q = document.getElementById('libQ'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 300); }
    });

    el.addEventListener('change', e => {
      const t = e.target;
      const items = st.workoutPlan && st.workoutPlan.days[this._selDay ?? D.dow(today)].items;
      if (t.dataset.pset) { items[+t.dataset.pset].sets = Math.max(1, +t.value || 1); Store.saveSoon(); }
      else if (t.dataset.preps) { items[+t.dataset.preps].reps = t.value; Store.saveSoon(); }
      else if (t.dataset.prest) { items[+t.dataset.prest].rest = +t.value || 0; Store.saveSoon(); }
      else if (t.id === 'libAvail') { this._lib.onlyAvail = t.checked; refresh(); }
    });
  },

  finish(el) {
    const st = Store.state;
    const d = st.workoutDraft;
    const done = d.items.reduce((a, it) => a + it.sets.filter(s => s.done).length, 0);
    if (!done) { UI.toast('Odhacz przynajmniej jedną serię ✓', 'info'); return; }
    const w = {
      id: d.editingId || uid('w'), date: d.date, dayIndex: d.dayIndex, name: d.name, focus: d.focus,
      items: d.items.map(it => ({ exId: it.exId, reps: it.reps, sets: it.sets.map(s => ({ kg: s.kg === '' ? null : +s.kg, reps: s.reps === '' ? null : +s.reps, done: !!s.done })) })),
      durationMin: d.past ? (d.durationMin || null) : Math.max(1, Math.round((Date.now() - d.startedAt) / 60000)), note: d.note || ''
    };
    // rekordy: lepsza seria niż kiedykolwiek wcześniej
    const prs = [];
    for (const it of w.items) {
      const done = it.sets.filter(s => s.done);
      if (!done.length) continue;
      const top = done.reduce((a, s) => (setScore(s) > setScore(a) ? s : a));
      const before = Growth.bestBefore(it.exId, w.date, w.id);
      if (before > 0 && setScore(top) > before + 1e-9) prs.push(`${Training.exName(it.exId)} ${top.kg ? fmt(top.kg, 1) + ' kg × ' : ''}${top.reps || 0}`);
    }
    st.workouts = st.workouts.filter(x => x.id !== w.id);
    st.workouts.push(w);
    st.workoutDraft = null;
    stopRest();
    Store.save();
    if (prs.length) {
      UI.toast(`🍎 ${prs.length > 1 ? 'Nowe rekordy' : 'Nowy rekord'}: ${prs.join(', ')}! Na Twoim drzewie ${prs.length > 1 ? 'wyrosły owoce' : 'wyrósł owoc'}.`);
      Sound.bell();
    } else {
      UI.toast(d.past ? `Trening z dnia ${D.short(w.date)} zapisany 💪` : 'Trening zapisany! Świetna robota 💪');
      Sound.beep();
    }
    if (d.past && typeof canEditDay === 'function' && canEditDay(w.date)) location.hash = '#/dzis/' + w.date;
    else App.refresh();
  }
};

function lastTxt(last) {
  const done = last.sets.filter(s => s.done);
  if (!done.length) return '';
  const kg = done.map(s => s.kg).filter(Boolean);
  const reps = done.map(s => s.reps).filter(x => x != null && x !== '');
  return `${D.short(last.date)}: ${done.length}×${reps.length ? Math.max(...reps.map(Number)) : '?'}${kg.length ? ' @ ' + Math.max(...kg.map(Number)) + ' kg' : ''}`;
}

function shortName(n) { return String(n).replace(/\s*\(.*?\)\s*/g, ' ').trim(); }

function pickExercise(title, list, onPick) {
  if (!list.length) { UI.toast('Brak pasujących ćwiczeń dla Twojego sprzętu.', 'info'); return; }
  const m = UI.modal(`<h3>${esc(title)}</h3><div class="search mb"><input type="search" id="pkQ" placeholder="Szukaj…"></div><div class="scroll" id="pkL"></div>`, { wide: true });
  const L = m.el.querySelector('#pkL');
  const draw = q => {
    L.innerHTML = list.filter(e => !q || plain(e.name).includes(plain(q))).map(e => `<div class="li"><div class="grow"><span>${esc(e.name)}</span><small>${esc(PATTERNS[e.pattern] || '')} · ${e.sets} × ${esc(e.reps)}</small></div><button class="btn small primary" data-pk="${e.id}">Wybierz</button></div>`).join('');
  };
  draw('');
  m.el.querySelector('#pkQ').addEventListener('input', e => draw(e.target.value));
  L.addEventListener('click', e => { const b = e.target.closest('[data-pk]'); if (b) { m.close(); onPick(b.dataset.pk); } });
}

function toggleEquipment(id) {
  const st = Store.state;
  const before = new Set(Exercises.availableList(st.equipment).map(e => e.id));
  const i = st.equipment.indexOf(id);
  if (i >= 0) st.equipment.splice(i, 1); else st.equipment.push(id);
  Store.save();
  const after = Exercises.availableList(st.equipment);
  const added = after.filter(e => !before.has(e.id));
  const afterSet = new Set(after.map(e => e.id));
  const lost = st.workoutPlan ? st.workoutPlan.days.flatMap(d => d.items).filter(it => !afterSet.has(it.exId) && Exercises.get(it.exId)) : [];
  App.refresh();
  if (added.length) {
    const type = st.workoutPlan && st.workoutPlan.type !== 'excel' && PLAN_TYPES[st.workoutPlan.type] ? st.workoutPlan.type : 'upper_lower';
    const m = UI.modal(`<h3>🎉 Odblokowano ${added.length} ${plural(added.length, 'nowe ćwiczenie', 'nowe ćwiczenia', 'nowych ćwiczeń')}!</h3>
      <div class="scroll" style="max-height:260px"><div class="list">${added.map(e => `<div class="li"><span class="ico">✨</span><div class="grow"><span>${esc(e.name)}</span><small>${esc(PATTERNS[e.pattern] || '')}</small></div></div>`).join('')}</div></div>
      <p class="muted mt">Chcesz, żebym przebudował plan tygodnia z użyciem nowego sprzętu? (układ: ${esc(PLAN_TYPES[type].name)})</p>
      <div class="row end"><button class="btn ghost" data-close>Tylko zapisz sprzęt</button><button class="btn primary" data-upd>Zaktualizuj mój plan</button></div>`, { wide: true });
    m.el.querySelector('[data-upd]').onclick = () => {
      st.workoutPlan = PlanGen.generate(type, st.equipment);
      Training.rebuildExercises(); Store.save(); m.close(); UI.toast('Plan zaktualizowany – zobacz Plan tygodnia'); App.refresh();
    };
  } else if (lost.length) {
    UI.confirm(`${lost.length} ${plural(lost.length, 'ćwiczenie', 'ćwiczenia', 'ćwiczeń')} w Twoim planie ${plural(lost.length, 'wymaga', 'wymagają', 'wymaga')} tego sprzętu. Zamienić na inne?`, 'Zamień automatycznie').then(ok => {
      if (!ok) return;
      for (const d of st.workoutPlan.days) for (const it of d.items) {
        if (afterSet.has(it.exId) || !Exercises.get(it.exId)) continue;
        const alt = Exercises.alternatives(it.exId, st.equipment)[0];
        if (alt) Object.assign(it, { exId: alt.id, sets: alt.sets, reps: alt.reps, rest: alt.rest, tip: alt.tip });
      }
      for (const d of st.workoutPlan.days) d.items = d.items.filter(it => afterSet.has(it.exId) || !Exercises.get(it.exId));
      Store.save(); App.refresh();
    });
  }
}

function customExerciseModal() {
  const st = Store.state;
  const eqs = [...EQUIPMENT.filter(e => !e.locked && e.id !== 'gym'), ...st.customEquipment];
  const m = UI.modal(`<h3>Nowe ćwiczenie</h3>
    <label class="field"><span>Nazwa</span><input type="text" id="ceName" placeholder="np. Wyciskanie z kamizelką"></label>
    <div class="grid g4" style="grid-template-columns:1fr 1fr">
      <label class="field"><span>Partia / ruch</span><select id="cePat">${Object.entries(PATTERNS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
      <label class="field"><span>Serie</span><input type="number" id="ceSets" value="3" min="1"></label>
      <label class="field"><span>Powtórzenia / czas</span><input type="text" id="ceReps" value="8–12"></label>
      <label class="field"><span>Przerwa (s)</span><input type="number" id="ceRest" value="90" step="15"></label>
    </div>
    <div class="field"><span>Potrzebny sprzęt (zaznacz)</span><div class="chips" id="ceEq">${eqs.map(e => `<span class="chip" data-ce="${e.id}">${esc(e.name)}</span>`).join('')}</div></div>
    <label class="field"><span>Wskazówka techniczna</span><textarea id="ceTip" rows="2"></textarea></label>
    <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn primary" id="ceSave">Zapisz</button></div>`, { wide: true });
  m.el.querySelector('#ceEq').addEventListener('click', e => { const c = e.target.closest('[data-ce]'); if (c) c.classList.toggle('on'); });
  m.el.querySelector('#ceSave').onclick = () => {
    const name = m.el.querySelector('#ceName').value.trim();
    if (!name) { UI.toast('Podaj nazwę ćwiczenia', 'info'); return; }
    st.customExercises.push({
      id: uid('ex'), name, pattern: m.el.querySelector('#cePat').value, eq: [...m.el.querySelectorAll('#ceEq .chip.on')].map(c => c.dataset.ce),
      sets: +m.el.querySelector('#ceSets').value || 3, reps: m.el.querySelector('#ceReps').value || '8–12', rest: +m.el.querySelector('#ceRest').value || 60,
      prio: 6, tip: m.el.querySelector('#ceTip').value.trim()
    });
    Training.rebuildExercises(); Store.save(); m.close(); UI.toast('Ćwiczenie dodane'); App.refresh();
  };
}

/* Minutnik przerwy między seriami */
function startRest(sec) {
  stopRest();
  const end = Date.now() + sec * 1000;
  const box = document.createElement('div');
  box.className = 'rest-pop';
  box.innerHTML = `<div><small class="muted">Przerwa</small><div class="t" id="restT"></div></div><div class="stack" style="gap:6px"><button class="btn small" data-plus>+15 s</button><button class="btn small ghost" data-skip>Pomiń</button></div>`;
  document.body.appendChild(box);
  let target = end;
  const tick = () => {
    const left = Math.max(0, Math.round((target - Date.now()) / 1000));
    const t = box.querySelector('#restT');
    if (t) t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left <= 0) { Sound.beep(); stopRest(); UI.toast('Koniec przerwy – następna seria! 💪'); }
  };
  box.querySelector('[data-plus]').onclick = () => { target += 15000; tick(); };
  box.querySelector('[data-skip]').onclick = stopRest;
  tick();
  restTimer = { box, iv: setInterval(tick, 250) };
}
function stopRest() {
  if (!restTimer) return;
  clearInterval(restTimer.iv);
  restTimer.box.remove();
  restTimer = null;
}
