/* Postępy: waga, jedzenie, treningi, nastrój, nawyki, pomiary ciała. */

Views.postepy = {
  render() {
    const st = Store.state;
    const range = this._range || 30;
    const to = D.today();
    const from = D.add(to, -(range - 1));
    const keys = Array.from({ length: range }, (_, i) => D.add(from, i));
    const c = Charts.colors();

    const weights = keys.map(k => ({ x: k, y: (st.days[k] || {}).weight })).filter(p => p.y);
    const avg7 = weights.map(p => {
      const win = weights.filter(q => D.diff(p.x, q.x) >= 0 && D.diff(p.x, q.x) < 7);
      return { x: p.x, y: win.reduce((a, q) => a + q.y, 0) / win.length };
    });
    const firstW = weights[0], lastW = weights[weights.length - 1];
    const wkGain = firstW && lastW && D.diff(lastW.x, firstW.x) >= 7 ? (avg7[avg7.length - 1].y - avg7[0].y) / (D.diff(lastW.x, firstW.x) / 7) : null;

    const foods = keys.map(k => ({ k, t: Food.dayTotals(k) }));
    const kcalPts = foods.map(f => ({ x: f.k, y: Math.round(f.t.kcal) }));
    const protPts = foods.map(f => ({ x: f.k, y: Math.round(f.t.p) }));

    const weeks = 12;
    const wStart = D.add(D.weekStart(to), -7 * (weeks - 1));
    const wPts = Array.from({ length: weeks }, (_, i) => {
      const s = D.add(wStart, i * 7), e = D.add(s, 6);
      const n = st.workouts.filter(w => w.date >= s && w.date <= e).length;
      return { x: s, y: n, label: D.short(s), tip: `Tydzień od ${D.short(s)}` };
    });
    const moods = keys.map(k => ({ x: k, y: (st.days[k] || {}).mood })).filter(p => p.y);
    const sleep = keys.map(k => ({ x: k, y: (st.days[k] || {}).sleepH })).filter(p => p.y);

    const heatStart = D.add(D.weekStart(to), -7 * 15);
    const heatCells = [];
    for (let k = heatStart; k <= to; k = D.add(k, 1)) {
      const has = st.days[k];
      heatCells.push({ x: k, v: has ? st.habits.filter(h => Habits.done(h, k)).length / Math.max(1, st.habits.length) : null });
    }

    const exIds = [...new Set(st.workouts.flatMap(w => w.items.filter(i => i.sets.some(s => s.done && s.kg)).map(i => i.exId)))];
    const selEx = this._ex && exIds.includes(this._ex) ? this._ex : exIds[0];
    const exPts = selEx ? st.workouts.filter(w => w.items.some(i => i.exId === selEx)).map(w => {
      const it = w.items.find(i => i.exId === selEx);
      const kg = Math.max(0, ...it.sets.filter(s => s.done && s.kg).map(s => +s.kg));
      return kg ? { x: w.date, y: kg } : null;
    }).filter(Boolean) : [];

    const workoutsInRange = st.workouts.filter(w => w.date >= from).length;
    const daysTracked = keys.filter(k => st.days[k]).length;
    const proteinOk = foods.filter(f => f.t.p >= st.targets.protein * 0.9).length;
    const mindMin = keys.reduce((a, k) => a + ((st.days[k] || {}).mindMin || 0), 0);

    return `<div class="page-head"><div><h1>📈 Postępy</h1><p>Patrz na trendy, nie na pojedyncze dni.</p></div>
      <div class="chips">${[[14, '2 tygodnie'], [30, '30 dni'], [90, '3 miesiące'], [365, 'Rok']].map(([n, l]) => `<span class="chip ${range === n ? 'on' : ''}" data-range="${n}">${l}</span>`).join('')}</div></div>
      <div class="kpis mb">
        <div class="card"><div class="kpi"><small>Waga (średnia 7 dni)</small><b>${avg7.length ? fmt(avg7[avg7.length - 1].y, 1) + ' kg' : '—'}</b><small>${wkGain != null ? (wkGain >= 0 ? '+' : '') + fmt(wkGain, 2) + ' kg/tydz. (cel +' + String(st.targets.weeklyGain).replace('.', ',') + ')' : 'wpisuj wagę rano'}</small></div></div>
        <div class="card"><div class="kpi"><small>Treningi</small><b>${workoutsInRange}</b><small>w ostatnich ${range} dniach</small></div></div>
        <div class="card"><div class="kpi"><small>Dni z dobitym białkiem</small><b>${proteinOk}</b><small>z ${range} dni</small></div></div>
        <div class="card"><div class="kpi"><small>Oddech i medytacja</small><b>${mindMin} min</b><small>łącznie</small></div></div>
        <div class="card"><div class="kpi"><small>Dni z wpisami</small><b>${daysTracked}</b><small>z ${range}</small></div></div>
      </div>
      ${(() => { const a = kcalAdvice(); return a ? `<div class="card diet tight mb">${kcalAdviceHtml(a)}</div>` : ''; })()}
      <div class="grid g2">
        <div class="card body"><div class="card-head"><h2>⚖️ Masa ciała (kg)</h2><button class="btn small" data-weight>+ Wpisz wagę</button></div>
          ${Charts.line({ title: 'Masa ciała', from, to, series: [{ name: 'Pomiar poranny', color: c.s1, points: weights, dots: true, line: false, label: false }, { name: 'Średnia z 7 dni', color: c.s2, points: avg7 }], yFmt: v => fmt(v, 1), empty: 'Wpisuj wagę rano na czczo (ekran „Dziś”), a zobaczysz trend.' })}</div>
        <div class="card diet"><h2>🔥 Kalorie dziennie</h2>${Charts.bars({ title: 'Kalorie', points: kcalPts, color: c.s1, target: st.targets.kcal, targetLabel: 'cel', unit: ' kcal', empty: 'Odhaczaj zjedzone posiłki, a pojawi się wykres.' })}</div>
        <div class="card diet"><h2>🥩 Białko dziennie (g)</h2>${Charts.bars({ title: 'Białko', points: protPts, color: c.s1, target: st.targets.protein, targetLabel: 'cel', unit: ' g' })}</div>
        <div class="card body"><h2>🏋️ Treningi w tygodniu</h2>${Charts.bars({ title: 'Treningi w tygodniu', points: wPts, color: c.s1, target: (st.workoutPlan ? st.workoutPlan.days.filter(d => d.kind === 'strength').length : 4), targetLabel: 'plan', yFmt: v => fmt(v) })}</div>
        <div class="card body"><div class="card-head"><h2>💪 Progres w ćwiczeniu</h2>
          ${exIds.length ? `<select id="exSel" style="max-width:260px">${exIds.map(id => `<option value="${id}" ${id === selEx ? 'selected' : ''}>${esc(Training.exName(id))}</option>`).join('')}</select>` : ''}</div>
          ${Charts.line({ title: 'Najcięższa seria', series: [{ name: 'Najcięższa seria (kg)', color: c.s1, points: exPts, dots: true }], yFmt: v => fmt(v, 1) + ' kg', empty: 'Zapisuj ciężary w treningach, a zobaczysz progres.' })}</div>
        <div class="card body"><div class="card-head"><h2>🏆 Rekordy osobiste</h2><span class="muted" style="font-size:13px">każdy nowy rekord = 🍎 na drzewie</span></div>
          ${(() => {
            const recs = Growth.records();
            if (!recs.length) return '<p class="muted">Zapisuj treningi z ciężarem i powtórzeniami – tu pojawią się Twoje najlepsze serie.</p>';
            return `<div class="list pr-list scroll" style="max-height:330px">${recs.map(r => `<div class="li"><div class="grow"><span>${esc(Training.exName(r.exId))}${D.diff(D.today(), r.date) <= 7 && r.score > r.first ? ' <span class="badge ok">NOWY</span>' : ''}</span>
              <small>${esc(D.short(r.date))} · ${r.sessions} ${plural(r.sessions, 'trening', 'treningi', 'treningów')}${r.gain > 0 ? ` · <b>+${r.gain}%</b> od pierwszego razu` : ''}</small></div>
              <span class="badge">${r.kg ? fmt(r.kg, 1) + ' kg × ' : ''}${r.reps || 0}${r.kg ? '' : ' powt.'}</span></div>`).join('')}</div>`;
          })()}
          <p class="faint" style="font-size:12.5px;margin:8px 0 0">Rekord = najlepsza seria liczona jako ciężar × (1 + powtórzenia/30), więc liczy się też więcej powtórzeń tym samym ciężarem.</p></div>
        <div class="card mind"><h2>🙂 Nastrój i sen</h2>
          ${Charts.line({ title: 'Nastrój', from, to, height: 160, yMin: 1, yMax: 5, series: [{ name: 'Nastrój (1–5)', color: c.s1, points: moods, dots: true }], yFmt: v => fmt(v, 1), empty: 'Zaznaczaj nastrój codziennie na ekranie „Dziś”.' })}
          ${Charts.line({ title: 'Sen', from, to, height: 160, target: st.targets.sleepH, targetLabel: 'cel', series: [{ name: 'Sen (h)', color: c.s2, points: sleep, dots: true }], yFmt: v => fmt(v, 1) + ' h', empty: 'Wpisuj godziny snu, a zobaczysz wykres.' })}</div>
        <div class="card mind"><h2>✅ Nawyki – ostatnie 16 tygodni</h2><p class="muted" style="font-size:13px">Każdy kwadrat to dzień (kolumna = tydzień, od poniedziałku). Im ciemniej, tym więcej zrobionych nawyków.</p>${Charts.heat(heatCells)}</div>
        <div class="card body"><div class="card-head"><h2>📏 Obwody ciała (cm)</h2><button class="btn small" data-meas>+ Dodaj pomiar</button></div>${this.measTable()}</div>
      </div>`;
  },

  measTable() {
    const m = Store.state.measurements;
    const keys = Object.keys(m).sort().reverse().slice(0, 8);
    if (!keys.length) return '<p class="muted">Mierz się raz na 2–4 tygodnie: klatka, talia, biodra, ramię, udo.</p>';
    const cols = [['chest', 'Klatka'], ['waist', 'Talia'], ['hips', 'Biodra'], ['arm', 'Ramię'], ['thigh', 'Udo']];
    return `<table class="tracker"><thead><tr><th>Data</th>${cols.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr></thead><tbody>${keys.map(k => `<tr><td>${esc(D.short(k))}</td>${cols.map(c => `<td>${m[k][c[0]] ?? '–'}</td>`).join('')}<td><button class="btn small ghost icon" data-mdel="${k}">✕</button></td></tr>`).join('')}</tbody></table>`;
  },

  bind(el) {
    Charts.bind(el);
    const st = Store.state;
    el.addEventListener('click', async e => {
      const t = e.target.closest('[data-range],[data-weight],[data-meas],[data-mdel]');
      if (!t) return;
      if (t.dataset.range) { this._range = +t.dataset.range; App.refresh(); }
      else if (t.dataset.weight != null) {
        const v = await UI.prompt('Waga dziś rano', 'Waga (kg)', Store.day().weight || st.profile.weight);
        const n = parseFloat(String(v).replace(',', '.'));
        if (n) { Store.day().weight = n; st.profile.weight = n; Store.save(); App.refresh(); }
      } else if (t.dataset.meas != null) {
        const cols = [['chest', 'Klatka'], ['waist', 'Talia'], ['hips', 'Biodra'], ['arm', 'Ramię'], ['thigh', 'Udo']];
        const m = UI.modal(`<h3>Pomiar obwodów (cm)</h3><div class="grid g4" style="grid-template-columns:repeat(3,1fr)">${cols.map(c => `<label class="field"><span>${c[1]}</span><input type="number" step="0.5" data-mc="${c[0]}"></label>`).join('')}</div>
          <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn primary" id="msave">Zapisz</button></div>`);
        m.el.querySelector('#msave').onclick = () => {
          const rec = {};
          m.el.querySelectorAll('[data-mc]').forEach(i => { if (i.value) rec[i.dataset.mc] = +i.value; });
          if (Object.keys(rec).length) { st.measurements[D.today()] = rec; Store.save(); }
          m.close(); App.refresh();
        };
      } else if (t.dataset.mdel) {
        if (await UI.confirm('Usunąć ten pomiar?', 'Usuń')) { delete st.measurements[t.dataset.mdel]; Store.save(); App.refresh(); }
      }
    });
    el.addEventListener('change', e => { if (e.target.id === 'exSel') { this._ex = e.target.value; App.refresh(); } });
  }
};

/* Podpowiedź korekty kalorii na podstawie trendu wagi (średnia z ostatnich 7 dni vs 2 tygodnie wcześniej) */
function kcalAdvice() {
  const st = Store.state;
  const today = D.today();
  const adj = st.targets.kcalAdjust;
  // świeża zmiana celu: pokaż ją (z możliwością cofnięcia) i poczekaj 2 tygodnie na efekt
  if (st.targets.kcalAdjustedAt && D.diff(today, st.targets.kcalAdjustedAt) < 14) {
    return adj && adj.date === st.targets.kcalAdjustedAt ? { recent: true, ok: true, delta: adj.delta, date: adj.date, next: D.add(adj.date, 14) } : null;
  }
  const avgW = (a, b) => { const v = []; for (let k = a; k <= b; k = D.add(k, 1)) { const d = Store.peekDay(k); if (d && d.weight) v.push(+d.weight); } return v.length >= 3 ? v.reduce((x, y) => x + y, 0) / v.length : null; };
  const recent = avgW(D.add(today, -6), today);
  const earlier = avgW(D.add(today, -20), D.add(today, -14));
  if (recent == null || earlier == null) return null;
  const perWeek = (recent - earlier) / 2;
  const target = +st.targets.weeklyGain || 0;
  const diff = perWeek - target;
  if (Math.abs(diff) < 0.15) return { ok: true, perWeek, target, delta: 0 };
  let delta = clamp(Math.round(-diff * 1100 / 50) * 50, -250, 250);
  if (Math.abs(delta) < 100) delta = Math.sign(delta) * 100;
  // czy obecny cel jest w ogóle dobijany? (min. 5 dni z wpisanym jedzeniem w ostatnich 14)
  const eaten = [];
  for (let k = D.add(today, -14); k < today; k = D.add(k, 1)) { const t = Food.dayTotals(k); if (t.kcal > 0) eaten.push(t.kcal); }
  const avgEaten = eaten.length >= 5 ? eaten.reduce((a, b) => a + b, 0) / eaten.length : null;
  const tk = st.targets.kcal;
  const notHitting = avgEaten != null && ((delta > 0 && avgEaten < tk * 0.92) || (delta < 0 && avgEaten > tk * 1.08));
  const snoozed = st.targets.kcalSnooze && D.diff(today, st.targets.kcalSnooze) < 7;
  return { ok: false, perWeek, target, delta, newKcal: tk + delta, avgEaten, loggedDays: eaten.length, notHitting, snoozed };
}

function kcalAdviceHtml(a, opts) {
  const sg = v => (v >= 0 ? '+' : '') + fmt(v, 2);
  const st = Store.state;
  if (a.recent) return `<div class="row between"><div>⚖️ Cel kalorii zmieniony ${esc(D.short(a.date))} o <b>${a.delta > 0 ? '+' : ''}${a.delta} kcal</b> (teraz ${fmt(st.targets.kcal)} kcal). Sprawdzę wagę znowu ${esc(D.short(a.next))} – zmiana potrzebuje ok. 2 tygodni, żeby było ją widać.</div>
    <button class="btn small ghost" data-kcalundo>↺ Cofnij zmianę</button></div>`;
  if (a.ok) return `⚖️ Waga zmienia się o <b>${sg(a.perWeek)} kg/tydz.</b> – zgodnie z celem (${sg(a.target)}). Kalorie są dobrze ustawione 👍`;
  const later = opts && opts.snooze ? '<button class="btn small ghost" data-kcalsnooze>Nie teraz</button>' : '';
  if (a.notHitting) {
    return `<div class="row between"><div>⚖️ Waga zmienia się o <b>${sg(a.perWeek)} kg/tydz.</b>, a cel to <b>${sg(a.target)}</b>. Ale w ostatnich 2 tygodniach jesz średnio <b>${fmt(a.avgEaten)} kcal</b>, a cel to ${fmt(st.targets.kcal)} kcal –
      ${a.delta > 0 ? 'najpierw spróbuj przez tydzień dobijać obecny cel (np. szejk ok. 500 kcal). Zmiana celu niewiele da, jeśli go nie dobijasz.' : 'najpierw spróbuj trzymać się obecnego celu. Obniżanie go niewiele da, jeśli jesz więcej.'}</div>${later}</div>`;
  }
  return `<div class="row between"><div>⚖️ Waga zmienia się o <b>${sg(a.perWeek)} kg/tydz.</b>, a cel to <b>${sg(a.target)}</b>.
    Proponuję ${a.delta > 0 ? 'dodać' : 'odjąć'} <b>${Math.abs(a.delta)} kcal</b> dziennie (nowy cel: ${fmt(a.newKcal)} kcal).${a.avgEaten != null ? ` Jesz średnio ${fmt(a.avgEaten)} kcal, więc cel jest dobijany.` : ''}</div>
    <div class="row nowrap"><button class="btn diet small" data-kcaladj="${a.delta}">Zmień cel na ${fmt(a.newKcal)} kcal</button>${later}</div></div>`;
}