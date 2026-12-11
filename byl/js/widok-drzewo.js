/* Strona główna: drzewo, które rośnie razem z Tobą. */

Views.drzewo = {
  render() {
    const tr = Growth.tree();
    const G = Growth.compute();
    const S = Growth.stage(G.total);
    const td = Growth.dayPoints(D.today());
    const ach = Growth.achievements(G);
    const vit = Growth.vitality(G);
    const MS = Growth.milestones(G);
    const seen = tr.seen;
    const from = seen && seen.crown <= G.crown && seen.roots <= G.roots ? { crown: seen.crown, roots: seen.roots } : (seen ? { crown: G.crown, roots: G.roots } : { crown: 0, roots: 0 });
    this._anim = { from, to: { crown: G.crown, roots: G.roots } };
    this._opts = {
      seed: tr.seed, vitality: vit,
      fruits: ach.filter(a => a.type !== 'streak').length,
      flowers: ach.filter(a => a.type === 'streak').length,
      stars: MS.count,
      still: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    };
    const gc = Growth.g(G.crown), gr = Growth.g(G.roots);
    const todayPts = td.crown + td.roots;
    const avg = Growth.avgDaily(G);
    const eta = S.next && avg >= 1 ? Math.ceil(S.left / avg) : null;
    const name = Store.state.profile.name;

    const itemRow = it => {
      const tick = it.habitId
        ? `<button class="tick ${it.done ? 'on' : ''} ${it.href ? 'auto' : ''}" data-habit="${it.habitId}" title="${it.href ? 'Zaznacza się samo – możesz też kliknąć' : 'Kliknij, gdy zrobione'}"></button>`
        : `<span class="tick ${it.done ? 'on' : ''} auto" style="cursor:default" title="Zaznacza się samo"></span>`;
      return `<div class="li">${tick}<div class="grow"><span class="${it.done ? 'done-txt' : ''}">${it.icon} ${esc(it.label)}</span></div>
        <span class="pts ${it.done ? 'on' : ''}">+${it.pts}</span>${it.href ? `<a class="btn small ghost icon" href="${it.href}" title="Przejdź">→</a>` : '<span class="pts-gap"></span>'}</div>`;
    };

    let mood;
    if (vit < 1) mood = `🍂 Liście lekko przybladły – drzewo od kilku dni dostaje mało uwagi. Wystarczy jeden dobry dzień, żeby odzyskało kolor. <b>Nic, co urosło, nie przepada.</b>`;
    else if (todayPts >= 14) mood = `💚 Świetny dzień! Drzewo dostało dziś prawie wszystko, czego potrzebuje.`;
    else if (todayPts >= 6) mood = `🌿 Dobry kierunek. Jeszcze kilka małych rzeczy i dzień będzie pełny.`;
    else mood = `🌱 Zacznij od czegoś małego: szklanka wody, 3 minuty oddechu albo krótki wpis w dzienniku. Każdy punkt to kawałek wzrostu.`;

    const counts = { pr: 0, goal: 0, streak: 0 };
    ach.forEach(a => counts[a.type]++);

    return `
      <div class="page-head"><div><h1>🌳 ${name ? esc(name) + ', Twoje drzewo' : 'Twoje drzewo'}</h1>
        <p>${S.cur.icon} Etap: <b>${esc(S.cur.name)}</b> · dzień ${G.days} · ${fmt(G.total)} pkt wzrostu</p></div>
        <a class="btn primary" href="#/dzis">Plan na dziś →</a></div>
      <div class="tree-layout">
        <div class="card tree-card">
          <div class="tree-box" id="treeBox">${TreeArt.render(Growth.g(from.crown), Growth.g(from.roots), this._opts)}<div class="tree-plus" id="treePlus"></div></div>
          <div class="tree-legend">
            <div><span class="dot" style="background:var(--accent)"></span><b>Korona</b> · ${fmt(G.crown)} pkt · ${Math.round(gc * 100)}% dorosłości<small>trening, jedzenie, kroki, priorytety</small></div>
            <div><span class="dot" style="background:var(--diet)"></span><b>Korzenie</b> · ${fmt(G.roots)} pkt · ${Math.round(gr * 100)}% dorosłości<small>sen, woda, oddech, dziennik, czytanie</small></div>
          </div>
          <div class="stage-row">
            <div class="stages">${STAGES.map((s, i) => `<span class="${i < S.i ? 'past' : ''} ${i === S.i ? 'cur' : ''}" title="${esc(s.name)} – od ${s.at} pkt">${s.icon}</span>`).join('')}</div>
            <p style="margin:8px 0 6px"><b>${esc(S.cur.name)}</b> <span class="muted">– ${esc(S.cur.text)}</span></p>
            ${S.next ? `${UI.bar(S.frac, 1)}<p class="muted" style="font-size:13px;margin:6px 0 0">Do etapu „${esc(S.next.name)}”: <b>${fmt(S.left)} pkt</b>${eta ? ` · przy obecnym tempie ok. ${eta} ${plural(eta, 'dzień', 'dni', 'dni')}` : ''}</p>` : '<p class="muted">Najwyższy etap osiągnięty 🎉</p>'}
          </div>
        </div>
        <div class="stack">
          <div class="card">
            <div class="card-head"><h2>🌱 Dziś dla drzewa</h2><span class="badge ok">+${todayPts} / ${DAILY_CAP * 2} pkt</span></div>
            <div class="macro"><span>Korona</span>${UI.bar(td.crown, DAILY_CAP)}<b>${td.crown}/${DAILY_CAP}</b></div>
            <div class="macro"><span>Korzenie</span>${UI.bar(td.roots, DAILY_CAP, 'diet')}<b>${td.roots}/${DAILY_CAP}</b></div>
            <h4 class="tree-h4">🌳 Korona – działanie</h4>
            <div class="list">${td.items.filter(i => i.side === 'crown').map(itemRow).join('')}</div>
            <h4 class="tree-h4">🪵 Korzenie – fundamenty</h4>
            <div class="list">${td.items.filter(i => i.side === 'roots').map(itemRow).join('')}</div>
          </div>
          <div class="card tight tree-mood">${mood}</div>
        </div>
      </div>
      <div class="grid g2 mt">
        <div class="card"><div class="card-head"><h2>📊 Ostatnie 4 tygodnie</h2><span class="muted" style="font-size:13px">średnio ${fmt(avg, 1)} pkt/dzień</span></div>
          ${this.historyChart(G.hist)}
          <div class="legend mt"><span><i style="background:var(--accent)"></i>Korona</span><span><i style="background:var(--diet)"></i>Korzenie</span></div></div>
        <div class="card"><div class="card-head"><h2>🍎 Owoce i kwiaty</h2><span class="muted" style="font-size:13px">🍎 ${counts.pr} · 🍊 ${counts.goal} · 🌸 ${counts.streak}</span></div>
          ${ach.length ? `<div class="list">${ach.slice(0, 7).map(a => `<div class="li"><span class="ico">${a.icon}</span><div class="grow"><span>${esc(a.label)}</span><small>${a.date ? esc(D.nice(a.date, { day: 'numeric', month: 'long', year: 'numeric' })) : ''}</small></div></div>`).join('')}</div>`
            : `<div class="empty-state" style="padding:14px"><span class="big">🍎</span>Owoce wyrosną za rekordy w treningu (więcej kg lub powtórzeń niż kiedykolwiek) i osiągnięte cele. Kwiaty – za każde 7 dni z rzędu po min. 10 pkt.</div>`}
        </div>
      </div>
      <div class="card mt"><div class="card-head"><h2>🏅 Kamienie milowe</h2><span class="muted" style="font-size:13px">✦ ${MS.count} / ${MS.max} gwiazd nad drzewem</span></div>
        <div class="ms-grid">${MS.series.map(s => `<div class="ms ${s.reached ? 'on' : ''}"><div class="row between nowrap"><b>${s.icon} ${esc(s.name)}</b><span class="ms-stars">${s.levels.map((l, i) => `<i class="${i < s.reached ? 'on' : ''}" title="${l} ${esc(plural(l, ...s.unit))}"></i>`).join('')}</span></div>
          ${s.next ? `${UI.bar(s.value - s.prev, s.next - s.prev)}<small class="muted">${fmt(s.value)} / ${fmt(s.next)} ${esc(plural(s.next, ...s.unit))} · ${esc(s.hint)}</small>` : `<small class="muted">${fmt(s.value)} ${esc(plural(s.value, ...s.unit))} – wszystkie progi zdobyte 🎉</small>`}</div>`).join('')}</div>
        <p class="faint" style="font-size:12.5px;margin:10px 0 0">Każdy zdobyty próg zapala gwiazdę nad drzewem. To nagrody za wytrwałość – zbierają się miesiącami.</p></div>
      <details class="card mt tree-help"><summary><b>Jak rośnie drzewo?</b></summary>
        <ul>
          <li><b>Korzenie</b> rosną z fundamentów: sen, woda z kreatyną, oddech lub medytacja, dziennik, czytanie, poranek bez telefonu.</li>
          <li><b>Korona</b> rośnie z działania: trening (albo regeneracja w dzień wolny), dobite białko i kalorie, kroki, priorytety dnia.</li>
          <li>Dziennie możesz zdobyć maks. ${DAILY_CAP} pkt na korzenie i ${DAILY_CAP} na koronę. Dzięki temu drzewo rośnie powoli, ale stale – pełną dorosłość osiąga po mniej więcej roku regularności.</li>
          <li>Nic, co urosło, nie przepada. Gdy odpuszczasz kilka dni, liście tylko bledną – i wracają do koloru po jednym dobrym dniu.</li>
          <li>🍎 Owoce to rekordy w treningu, 🍊 – osiągnięte cele, 🌸 kwiaty – każde 7 dni z rzędu po min. 10 pkt.</li>
          <li>Nawyki dodane przez Ciebie też się liczą: „ciało” karmi koronę, „umysł” – korzenie (po 1 pkt).</li>
          <li>✦ Gwiazdy nad drzewem to kamienie milowe: 7, 30, 100… aktywnych dni, kolejne dziesiątki treningów, idealne dni, podsumowania tygodnia, minuty oddechu i przeczytane książki.</li>
        </ul></details>`;
  },

  historyChart(hist) {
    const n = 28;
    const days = [];
    const byDate = Object.fromEntries(hist.map(h => [h.date, h]));
    for (let i = n - 1; i >= 0; i--) { const k = D.add(D.today(), -i); days.push(byDate[k] || { date: k, crown: 0, roots: 0 }); }
    const W = 480, H = 170, L = 30, R = 8, T = 10, B = 24;
    const bw = (W - L - R) / n;
    const max = DAILY_CAP * 2;
    const sy = v => T + (H - T - B) * (1 - v / max);
    let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Punkty wzrostu z ostatnich 4 tygodni">`;
    for (const v of [0, 10, 20]) svg += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" class="grid-l"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end">${v}</text>`;
    days.forEach((d, i) => {
      const x = L + i * bw + bw * 0.16, w = bw * 0.68;
      const yR = sy(d.roots), yC = sy(d.roots + d.crown);
      const tip = `${D.nice(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}: korona ${d.crown}, korzenie ${d.roots} pkt`;
      if (d.roots) svg += `<rect x="${x.toFixed(1)}" y="${yR.toFixed(1)}" width="${w.toFixed(1)}" height="${(sy(0) - yR).toFixed(1)}" rx="2" fill="var(--diet)"/>`;
      if (d.crown) svg += `<rect x="${x.toFixed(1)}" y="${(yC + (d.roots ? 0 : 0)).toFixed(1)}" width="${w.toFixed(1)}" height="${(yR - yC - (d.roots ? 1.5 : 0)).toFixed(1)}" rx="2" fill="var(--accent)"/>`;
      svg += `<rect x="${(L + i * bw).toFixed(1)}" y="${T}" width="${bw.toFixed(1)}" height="${H - T - B}" fill="transparent" data-tip="${esc(tip)}"/>`;
      if (i % 7 === 0 || i === n - 1) svg += `<text x="${(L + i * bw + bw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(i === n - 1 ? 'dziś' : D.short(d.date))}</text>`;
    });
    return svg + '</svg>';
  },

  bind(el) {
    Charts.bind(el);
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-habit]');
      if (!b) return;
      const h = Store.state.habits.find(x => x.id === b.dataset.habit);
      if (h) { Habits.toggle(h, D.today()); App.refresh(); }
    });
    this.animate(el);
  },

  /* Wzrost od ostatniej wizyty – płynna animacja */
  animate(el) {
    const box = el.querySelector('#treeBox');
    const { from, to } = this._anim;
    const tr = Growth.tree();
    const save = () => { tr.seen = { crown: to.crown, roots: to.roots, date: D.today() }; Store.saveSoon(); };
    const gained = (to.crown - from.crown) + (to.roots - from.roots);
    if (gained <= 0) { save(); return; }
    const plus = el.querySelector('#treePlus');
    if (plus && tr.seen) { plus.textContent = `+${gained} pkt wzrostu 🌱`; plus.classList.add('show'); }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svgOnly = () => box.querySelector('svg');
    const draw = (c, r) => { const old = svgOnly(); if (!old) return; const tmp = document.createElement('div'); tmp.innerHTML = TreeArt.render(Growth.g(c), Growth.g(r), this._opts); old.replaceWith(tmp.firstElementChild); };
    if (reduce) { draw(to.crown, to.roots); save(); return; }
    const dur = tr.seen ? 1600 : 2600;
    const t0 = performance.now();
    const step = now => {
      if (!document.body.contains(box)) return;
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      draw(from.crown + (to.crown - from.crown) * e, from.roots + (to.roots - from.roots) * e);
      if (t < 1) requestAnimationFrame(step); else save();
    };
    requestAnimationFrame(step);
  }
};
