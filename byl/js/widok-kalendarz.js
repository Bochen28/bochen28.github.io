/* Kalendarz: przegląd miesiąca i szybkie przejście do wcześniejszego dnia, żeby go uzupełnić. */

Views.kalendarz = {
  /* Najwcześniejszy miesiąc, do którego można się cofnąć */
  minMonth() {
    const st = Store.state;
    let k = D.add(D.today(), -BACKFILL_DAYS);
    for (const d of Object.keys(st.days)) if (d < k) k = d;
    for (const w of st.workouts) if (w.date < k) k = w.date;
    return k.slice(0, 7);
  },

  monthOf(p) {
    const cur = D.today().slice(0, 7);
    let m = p && /^\d{4}-\d{2}$/.test(p) ? p : cur;
    if (m > cur) m = cur;
    const min = this.minMonth();
    if (m < min) m = min;
    return m;
  },

  shiftMonth(m, n) {
    const [y, mo] = m.split('-').map(Number);
    const d = new Date(y, mo - 1 + n, 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  },

  /* Informacje o jednym dniu do kafelka */
  info(k) {
    const st = Store.state;
    const today = D.today();
    const has = !!Store.peekDay(k) || st.workouts.some(w => w.date === k);
    const pts = has ? Growth.dayPoints(k) : { crown: 0, roots: 0 };
    return { k, has, crown: pts.crown, roots: pts.roots, total: pts.crown + pts.roots, workout: st.workouts.some(w => w.date === k),
      future: k > today, today: k === today, open: k <= today && canEditDay(k) };
  },

  render(p) {
    const m = this.monthOf(p && p[0]);
    const cur = D.today().slice(0, 7);
    const prev = this.shiftMonth(m, -1), next = this.shiftMonth(m, 1);
    const canPrev = prev >= this.minMonth(), canNext = next <= cur;
    const first = m + '-01';
    const days = [];
    for (let k = first; k.slice(0, 7) === m; k = D.add(k, 1)) days.push(this.info(k));
    const lead = D.dow(first);
    const title = cap(D.parse(first).toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' }));
    const lvl = t => (t <= 0 ? 0 : t < 6 ? 1 : t < 11 ? 2 : t < 16 ? 3 : 4);

    const cells = Array.from({ length: lead }, () => '<span class="cal-day blank"></span>').join('') + days.map(d => {
      const n = +d.k.slice(8);
      const cls = ['cal-day', 'lvl' + lvl(d.total), d.today ? 'is-today' : '', d.future ? 'future' : '', !d.future && !d.open ? 'locked' : '', d.open && !d.has && !d.today ? 'empty' : ''].filter(Boolean).join(' ');
      const inner = `<span class="cal-top"><span class="cal-n">${n}</span>${d.workout ? '<span class="cal-ico" title="Trening zapisany">🏋️</span>' : ''}</span>
        ${d.future ? '' : `<span class="cal-bars" aria-hidden="true"><i class="c" style="width:${d.crown * 10}%"></i><i class="r" style="width:${d.roots * 10}%"></i></span>
        <span class="cal-pts">${d.has ? (d.total ? '+' + d.total + ' pkt' : '0 pkt') : d.open && !d.today ? 'uzupełnij' : ''}</span>`}`;
      const tip = d.future ? '' : d.open ? (d.has ? `${cap(D.nice(d.k))}: korona +${d.crown}, korzenie +${d.roots} pkt` : `${cap(D.nice(d.k))}: brak wpisów – kliknij, aby uzupełnić`) : 'Za dawno – można uzupełniać do 3 miesięcy wstecz';
      return d.open ? `<a class="${cls}" href="#/dzis/${d.today ? '' : d.k}" title="${esc(tip)}">${inner}</a>` : `<span class="${cls}" title="${esc(tip)}">${inner}</span>`;
    }).join('');

    const past = days.filter(d => !d.future);
    const sum = past.reduce((a, d) => a + d.total, 0);
    const wk = past.filter(d => d.workout).length;
    const good = past.filter(d => d.total >= 10).length;
    const empty = past.filter(d => d.open && !d.has && !d.today);
    const lastEmpty = empty.length ? empty[empty.length - 1] : null;

    return `<div class="page-head"><div><h1>📅 Kalendarz</h1><p>Zapomniałeś coś wpisać, a cele były zrobione? Kliknij dzień i uzupełnij go – drzewo doliczy punkty.</p></div></div>
      <div class="kpis mb">
        ${this.kpi('🌳', fmt(sum), 'Punkty wzrostu w miesiącu')}
        ${this.kpi('🏋️', wk, 'Treningi')}
        ${this.kpi('⭐', good, 'Dni z min. 10 pkt')}
        ${this.kpi('✏️', empty.length, 'Dni bez wpisów', lastEmpty ? `<a class="btn small diet" href="#/dzis/${lastEmpty.k}">Uzupełnij ${esc(D.short(lastEmpty.k))} →</a>` : '')}
      </div>
      <div class="card body cal-card">
        <div class="cal-head">
          ${canPrev ? `<a class="btn small" href="#/kalendarz/${prev}" title="Poprzedni miesiąc">←</a>` : '<span class="btn small disabled" aria-disabled="true">←</span>'}
          <h2>${esc(title)}</h2>
          ${canNext ? `<a class="btn small" href="#/kalendarz/${next}" title="Następny miesiąc">→</a>` : '<span class="btn small disabled" aria-disabled="true">→</span>'}
        </div>
        <div class="cal">${DAY_SHORT.map(d => `<span class="cal-dow">${d}</span>`).join('')}${cells}</div>
        <div class="cal-legend">
          <span><i class="c"></i> Korona – działanie (trening, jedzenie, kroki, priorytety)</span>
          <span><i class="r"></i> Korzenie – fundamenty (sen, woda, oddech, dziennik)</span>
          <span>🏋️ trening zapisany</span>
          <span><b class="cal-sw empty"></b> dzień bez wpisów</span>
        </div>
        ${m !== cur ? `<div class="row mt"><a class="btn small ghost" href="#/kalendarz">Wróć do bieżącego miesiąca</a></div>` : ''}
      </div>
      <p class="faint" style="font-size:12.5px;margin-top:10px">Wcześniejsze dni możesz uzupełniać do ${BACKFILL_DAYS} dni wstecz. Jedzenie dodane do starych dni nie zmienia zapasów w „Mojej kuchni”.</p>`;
  },

  kpi(icon, val, label, extra) {
    return `<div class="card"><div class="kpi"><small>${icon} ${label}</small><b>${val}</b>${extra ? `<div style="margin-top:6px">${extra}</div>` : ''}</div></div>`;
  }
};
