/* Umysł: nawyki, dziennik, oddech i medytacja, cele, zasady. */

const BREATH = {
  box: { name: 'Oddech pudełkowy 4-4-4-4', desc: 'Uspokaja przy stresie i przed ważnym zadaniem.', phases: [['Wdech', 4, 1], ['Zatrzymaj', 4, 1], ['Wydech', 4, 0], ['Zatrzymaj', 4, 0]] },
  sleep: { name: 'Oddech 4-7-8 (na sen)', desc: 'Wydłużony wydech wycisza – dobry wieczorem.', phases: [['Wdech nosem', 4, 1], ['Zatrzymaj', 7, 1], ['Wydech ustami', 8, 0]] },
  coherent: { name: 'Spokojny oddech 5-5', desc: 'Równy rytm ok. 6 oddechów na minutę – na co dzień.', phases: [['Wdech', 5, 1], ['Wydech', 5, 0]] },
  silent: { name: 'Medytacja w ciszy', desc: 'Skup uwagę na oddechu. Gdy myśli odpłyną – łagodnie wróć.', phases: null }
};
let breathRun = null;

Views.umysl = {
  render(p) {
    const tab = p[0] || 'nawyki';
    const tabs = UI.tabs([['nawyki', '✅ Nawyki'], ['dziennik', '✍️ Dziennik'], ['czytanie', '📚 Czytanie'], ['oddech', '🧘 Oddech i medytacja'], ['cele', '🎯 Cele'], ['tydzien', '📅 Podsumowanie tygodnia'], ['zasady', '💡 Zasady']], tab, 'umysl');
    const head = `<div class="page-head"><div><h1>🧠 Umysł</h1><p>Małe codzienne kroki: nawyki, spokój, wdzięczność i jasne cele.</p></div></div>`;
    if (tab !== 'oddech') stopBreath();
    // #/umysl/oddech/sen – od razu oddech 4-7-8 na wieczór
    if (tab === 'oddech' && p[1] === 'sen' && !breathRun) { this._bSel = 'sleep'; this._bMin = this._bMin || 5; }
    const fn = { nawyki: () => this.habits(), dziennik: () => this.journal(), czytanie: () => this.reading(), oddech: () => this.breath(), cele: () => this.goals(), tydzien: () => this.review(), zasady: () => this.rules() }[tab] || (() => this.habits());
    return head + tabs + fn();
  },

  habits() {
    const st = Store.state;
    const off = this._wOff || 0;
    const anchor = D.add(D.today(), off * 7);
    const days = D.weekDays(anchor);
    const today = D.today();
    const status = (n, h) => n >= 6 ? ['ŚWIETNIE', 'ok'] : n >= 4 ? ['DOBRZE', 'warn'] : ['TRZYMAJ RYTM', 'bad'];
    return `<div class="card mb"><div class="row between"><div class="row"><button class="btn small" data-wk="-1">←</button>
        <b>${D.short(days[0])} – ${D.short(days[6])}</b><button class="btn small" data-wk="1" ${off >= 0 ? 'disabled' : ''}>→</button>${off ? '<button class="btn small ghost" data-wk="0">Ten tydzień</button>' : ''}</div>
        <button class="btn mind" data-hadd>+ Nowy nawyk</button></div>
      <table class="tracker mt"><thead><tr><th>Nawyk</th>${days.map((d, i) => `<th class="${d === today ? 'is-today' : ''}">${DAY_SHORT[i]}<br><span class="faint">${D.parse(d).getDate()}</span></th>`).join('')}<th>Wynik</th><th>Status</th><th>Seria</th><th></th></tr></thead>
      <tbody>${st.habits.map(h => {
        const n = days.filter(d => d <= today && Habits.done(h, d)).length;
        const elapsed = Math.max(1, days.filter(d => d <= today).length);
        const [s, c] = status(Math.round(n / elapsed * 7), h);
        return `<tr><td>${h.icon} ${esc(h.name)} ${h.auto ? '<span class="badge" title="Zaznacza się automatycznie na podstawie Twoich danych">auto</span>' : ''}</td>
          ${days.map(d => `<td class="${d === today ? 'is-today' : ''}">${d > today ? '<span class="faint">·</span>' : `<button class="tick ${Habits.done(h, d) ? 'on' : ''} ${h.auto ? 'auto' : ''}" data-ht="${h.id}|${d}"></button>`}</td>`).join('')}
          <td class="res">${n}/7</td><td><span class="badge ${c}">${s}</span></td><td class="res">🔥 ${Habits.streak(h)}</td>
          <td><button class="btn small ghost icon" data-hedit="${h.id}" title="Zmień nazwę">✏️</button><button class="btn small ghost icon" data-hdel="${h.id}" title="Usuń">✕</button></td></tr>`;
      }).join('')}</tbody></table>
      <p class="faint" style="font-size:12.5px">Nawyki „auto” zaznaczają się same: trening – gdy zapiszesz trening lub odhaczysz regenerację; białko i kalorie – gdy dobijesz 90% celu; woda – cel wody + kreatyna; sen – min. 7 h; oddech – min. 5 min ćwiczeń; czytanie – 20 min albo 10 stron (zakładka Czytanie); dziennik – gdy coś zapiszesz. Kliknięciem możesz to zmienić.</p></div>`;
  },

  journal() {
    const date = this._jDate || D.today();
    const day = Store.day(date);
    const st = Store.state;
    const past = Object.keys(st.days).filter(k => k <= D.today() && k !== date).sort().reverse()
      .filter(k => { const d = st.days[k]; return d.mood || (d.gratitude || []).some(Boolean) || Object.values(d.journal || {}).some(Boolean); }).slice(0, 20);
    return `<div class="grid g2"><div class="card mind">
      <div class="row between"><div class="row"><button class="btn small" data-jd="-1">←</button><b>${esc(cap(D.nice(date)))}</b><button class="btn small" data-jd="1" ${date >= D.today() ? 'disabled' : ''}>→</button></div>
        ${date !== D.today() ? '<button class="btn small ghost" data-jd="0">Dziś</button>' : ''}</div>
      <h3 class="mt">Nastrój</h3><div class="mood">${MOODS.map(([e, l], i) => `<button class="${day.mood === i + 1 ? 'on' : ''}" data-jm="${i + 1}" title="${l}">${e}</button>`).join('')}</div>
      <h3 class="mt">Energia</h3><div class="chips">${[1, 2, 3, 4, 5].map(n => `<span class="chip ${day.energy === n ? 'on' : ''}" data-je="${n}">${'⚡'.repeat(n)}</span>`).join('')}</div>
      <h3 class="mt">🙏 3 rzeczy, za które jestem wdzięczny</h3>
      ${[0, 1, 2].map(i => `<input type="text" class="mb" data-jg="${i}" value="${esc(day.gratitude[i] || '')}" placeholder="${['np. dobra rozmowa z przyjacielem', 'np. udany trening', 'np. smaczne śniadanie'][i]}">`).join('')}
      <label class="field"><span>🎯 Na czym dziś się skupiam?</span><input type="text" data-jj="focus" value="${esc(day.journal.focus)}"></label>
      <label class="field"><span>✨ Co dziś poszło dobrze?</span><textarea data-jj="good" rows="2">${esc(day.journal.good)}</textarea></label>
      <label class="field"><span>📚 Czego się nauczyłem / co jutro zrobię lepiej?</span><textarea data-jj="learn" rows="2">${esc(day.journal.learn)}</textarea></label>
      <label class="field"><span>📝 Wolne notatki</span><textarea data-jj="note" rows="4">${esc(day.journal.note)}</textarea></label>
      <p class="faint" style="font-size:12.5px;margin:0">Zapisuje się automatycznie.</p></div>
      <div class="card"><h2>📖 Poprzednie wpisy</h2>${past.length ? `<div class="list">${past.map(k => { const d = st.days[k]; return `<div class="li" style="cursor:pointer" data-jopen="${k}"><span class="ico">${d.mood ? MOODS[d.mood - 1][0] : '📄'}</span><div class="grow"><span>${esc(cap(D.nice(k)))}</span><small>${esc((d.gratitude || []).filter(Boolean).join(' · ') || d.journal.good || d.journal.note || '').slice(0, 120)}</small></div></div>`; }).join('')}</div>` : '<p class="muted">Tu pojawią się Twoje wpisy. Wystarczą 2 minuty wieczorem.</p>'}</div></div>`;
  },

  /* Czytanie: książki, strony, minuty, cel na rok */
  reading() {
    const st = Store.state;
    const today = D.today();
    const day = Store.peekDay(today) || {};
    const books = st.books || (st.books = []);
    const now = books.filter(b => !b.finishedAt);
    const year = today.slice(0, 4);
    const doneYear = books.filter(b => b.finishedAt && b.finishedAt.startsWith(year));
    const finished = books.filter(b => b.finishedAt).sort((a, b) => (a.finishedAt < b.finishedAt ? 1 : -1));
    const goal = st.settings.readGoal || 12;
    const dayOfYear = D.diff(today, year + '-01-01') + 1;
    const due = goal * dayOfYear / 365;
    const daysLeft = D.diff(year + '-12-31', today);
    const pace = doneYear.length >= goal ? 'cel osiągnięty 🎉' : doneYear.length >= Math.floor(due) ? 'idziesz zgodnie z planem 👍' : `zostało ${goal - doneYear.length} ${plural(goal - doneYear.length, 'książka', 'książki', 'książek')} i ${daysLeft} ${plural(daysLeft, 'dzień', 'dni', 'dni')} do końca roku`;
    const habit = st.habits.find(h => h.auto === 'reading');
    const doneToday = habit ? Habits.done(habit, today) : false;
    const last = Array.from({ length: 14 }, (_, i) => D.add(today, i - 13)).map(k => { const d = Store.peekDay(k) || {}; return { k, p: d.readPages || 0, m: d.readMin || 0 }; });
    const maxP = Math.max(10, ...last.map(x => x.p));
    const bookCard = b => {
      const pct = b.pages ? Math.round(clamp((b.page || 0) / b.pages, 0, 1) * 100) : null;
      return `<div class="book"><div class="row between nowrap"><div class="grow"><b>${esc(b.title)}</b>${b.author ? `<br><small>${esc(b.author)}</small>` : ''}</div>
          <button class="btn small ghost icon" data-bdel="${b.id}" title="Usuń">✕</button></div>
        ${b.pages ? `${UI.bar(b.page || 0, b.pages, 'mind')}<small class="muted">${fmt(b.page || 0)} / ${fmt(b.pages)} str. · ${pct}%</small>` : ''}
        <div class="row mt" style="align-items:flex-end"><label class="field" style="margin:0"><span>Jestem na stronie</span><input class="num" type="number" min="0" data-bpage="${b.id}" value="${b.page || ''}"></label>
          <button class="btn small mind" data-bsave="${b.id}">Zapisz</button><button class="btn small ghost" data-bdone="${b.id}">✓ Skończona</button></div></div>`;
    };
    return `<div class="grid g2">
      <div class="card mind"><div class="card-head"><h2>📖 Teraz czytam</h2><button class="btn small mind" data-badd>+ Książka</button></div>
        <p style="margin:0 0 8px">Dziś: <b>${day.readPages || 0} str.</b> · <b>${day.readMin || 0} min</b> ${doneToday ? '<span class="badge ok">✓ nawyk zaliczony</span>' : '<span class="faint" style="font-size:13px">(nawyk: 20 min albo 10 stron)</span>'}</p>
        <div class="row mb"><button class="btn small" data-rmin="10">+10 min czytania</button><button class="btn small" data-rmin="20">+20 min</button>${day.readMin ? '<button class="btn small ghost" data-rmin="-10">−10 min</button>' : ''}</div>
        ${now.length ? `<div class="stack">${now.map(bookCard).join('')}</div>` : '<div class="empty-state" style="padding:14px"><span class="big">📚</span>Dodaj książkę, którą teraz czytasz. Wpisuj stronę, na której jesteś – aplikacja sama policzy, ile przeczytałeś dziś.</div>'}
        <p class="faint" style="font-size:12.5px;margin:10px 0 0">Strony przeczytane dziś liczą się, gdy zapiszesz nową stronę. Nawyk „Czytanie” zaznacza się sam, a korzenie drzewa rosną.</p></div>
      <div class="card"><h2>🎯 Cel na ${year}: ${goal} ${plural(goal, 'książka', 'książki', 'książek')}</h2>
        ${UI.bar(doneYear.length, goal, 'mind')}
        <p class="muted" style="margin:6px 0 14px">Przeczytane: <b>${doneYear.length} / ${goal}</b> – ${pace}. Cel zmienisz w Ustawieniach.</p>
        <h3>Ostatnie 2 tygodnie (strony)</h3>
        <div class="read-bars">${last.map(x => `<div title="${esc(D.short(x.k))}: ${x.p} str., ${x.m} min"><i style="height:${Math.round(x.p / maxP * 100)}%"></i><small>${D.parse(x.k).getDate()}</small></div>`).join('')}</div>
        <h3 class="mt">📚 Przeczytane</h3>
        ${finished.length ? `<div class="list">${finished.slice(0, 20).map(b => `<div class="li"><span class="ico">📘</span><div class="grow"><span>${esc(b.title)}</span><small>${b.author ? esc(b.author) + ' · ' : ''}${esc(D.nice(b.finishedAt, { day: 'numeric', month: 'long', year: 'numeric' }))}${b.pages ? ' · ' + fmt(b.pages) + ' str.' : ''}</small></div><button class="btn small ghost icon" data-bdel="${b.id}" title="Usuń">✕</button></div>`).join('')}</div>` : '<p class="muted">Tu pojawią się skończone książki.</p>'}
      </div></div>`;
  },

  bookPage(id, val) {
    const st = Store.state;
    const b = (st.books || []).find(x => x.id === id);
    if (!b) return;
    const page = Math.max(0, Math.round(+val || 0));
    const delta = page - (b.page || 0);
    const d = Store.day();
    if (delta > 0) d.readPages = (d.readPages || 0) + delta;
    else if (delta < 0) d.readPages = Math.max(0, (d.readPages || 0) + delta); // poprawka pomyłki
    b.page = page;
    if (b.pages && page >= b.pages) this.bookDone(b);
    else { Store.save(); if (delta > 0) UI.toast(`+${delta} ${plural(delta, 'strona', 'strony', 'stron')} 📖`); }
    App.refresh();
  },

  bookDone(b) {
    b.finishedAt = D.today();
    if (b.pages) b.page = b.pages;
    Store.save();
    UI.toast(`📚 Brawo! Przeczytana: „${b.title}”.`);
    Sound.bell();
  },

  breath() {
    const sel = this._bSel || 'box';
    const min = this._bMin || 3;
    const b = BREATH[sel];
    const todayMin = Store.day().mindMin || 0;
    return `<div class="grid g2"><div class="card mind center">
      <div class="breath"><div class="orb" id="orb"></div><div class="lbl" id="bLbl">${breathRun ? '' : 'Gotowy?'}<small id="bCnt"></small></div></div>
      <div class="timer-big" id="bTime" style="font-size:34px">${min}:00</div>
      <div class="row" style="justify-content:center;margin-top:12px">${breathRun ? '<button class="btn danger big" data-bstop>■ Zakończ</button>' : '<button class="btn mind big" data-bstart>▶ Start</button>'}</div>
      <p class="muted mt">Dziś: <b>${todayMin} min</b> praktyki</p></div>
      <div class="card"><h2>Wybierz ćwiczenie</h2><div class="stack">${Object.entries(BREATH).map(([k, v]) => `<div class="eq-card ${k === sel ? 'on' : ''}" data-bsel="${k}"><span class="e-ico">${k === 'silent' ? '🕯️' : k === 'sleep' ? '🌙' : k === 'box' ? '🟪' : '🌊'}</span><div><b>${esc(v.name)}</b><br><small>${esc(v.desc)}</small></div></div>`).join('')}</div>
      <h3 class="mt">Czas</h3><div class="chips">${[1, 3, 5, 10, 15, 20].map(n => `<span class="chip ${n === min ? 'on' : ''}" data-bmin="${n}">${n} min</span>`).join('')}</div>
      <p class="faint mt" style="font-size:12.5px">Usiądź wygodnie, rozluźnij barki. Jeśli zakręci Ci się w głowie – wróć do normalnego oddechu.</p></div></div>`;
  },

  goals() {
    const st = Store.state;
    const active = st.goals.filter(g => !g.done);
    const done = st.goals.filter(g => g.done);
    const card = g => {
      const n = g.steps.filter(s => s.done).length;
      const days = g.deadline ? D.diff(g.deadline, D.today()) : null;
      return `<div class="card ${g.area === 'body' ? 'body' : g.area === 'diet' ? 'diet' : 'mind'}"><div class="card-head"><h3>${esc(g.title)}</h3>
        <div class="row nowrap"><button class="btn small ghost" data-gdone="${g.id}">${g.done ? '↺ Przywróć' : '🏆 Osiągnięty'}</button><button class="btn small ghost icon" data-gdel="${g.id}">✕</button></div></div>
        ${g.why ? `<p class="muted" style="font-size:13.5px">Dlaczego: ${esc(g.why)}</p>` : ''}
        ${g.deadline ? `<p class="faint" style="font-size:13px">Termin: ${esc(D.nice(g.deadline, { day: 'numeric', month: 'long', year: 'numeric' }))}${days != null && !g.done ? ` · ${days >= 0 ? 'zostało ' + days + ' dni' : 'po terminie'}` : ''}</p>` : ''}
        ${g.steps.length ? `${UI.bar(n, g.steps.length, 'mind')}<div class="list mt">${g.steps.map((s, i) => `<div class="li"><button class="tick ${s.done ? 'on' : ''}" data-gs="${g.id}|${i}"></button><span class="${s.done ? 'done-txt' : ''}">${esc(s.text)}</span></div>`).join('')}</div>` : ''}
        <div class="row mt"><button class="btn small ghost" data-gstep="${g.id}">+ krok</button></div></div>`;
    };
    return `<div class="row between mb"><p class="muted" style="margin:0">Duży cel rozbij na małe kroki. Odhaczaj je, gdy je zrobisz.</p><button class="btn mind" data-gadd>+ Nowy cel</button></div>
      ${active.length ? `<div class="grid">${active.map(card).join('')}</div>` : '<div class="card empty-state"><span class="big">🎯</span>Nie masz jeszcze celów. Dodaj pierwszy – np. „Podciągnąć się 10 razy” albo „Przeczytać 12 książek w roku”.</div>'}
      ${done.length ? `<h2 class="mt2">🏆 Osiągnięte</h2><div class="grid">${done.map(card).join('')}</div>` : ''}`;
  },

  /* Podsumowanie tygodnia: liczby same się liczą, Ty odpowiadasz na 3 pytania */
  review() {
    const st = Store.state;
    const today = D.today();
    if (this._rOff == null) this._rOff = new Date().getDay() === 0 ? 0 : -1;
    const ws = D.add(D.weekStart(today), this._rOff * 7);
    const we = D.add(ws, 6);
    const cur = weekStats(ws), prev = weekStats(D.add(ws, -7));
    const { keys, workouts, avgK, protOk, avgSleep, waterOk, mindMin, habitsPct, readPages } = cur;
    const planned = st.workoutPlan ? st.workoutPlan.days.filter(d => d.kind === 'strength').length : 4;
    const G = Growth.compute();
    const sumPts = (a, b) => G.hist.filter(h => h.date >= a && h.date <= b).reduce((x, h) => x + h.crown + h.roots, 0);
    const pts = sumPts(ws, we), prevPts = sumPts(D.add(ws, -7), D.add(ws, -1));
    const ach = Growth.achievements(G).filter(a => a.date >= ws && a.date <= we);
    const w1 = cur.weight, w0 = prev.weight;
    const rv = st.reviews[ws] || {};
    const adv = kcalAdvice();
    const tile = (label, val, sub, good) => `<div class="card"><div class="kpi"><small>${label}</small><b style="${good === true ? 'color:var(--accent)' : ''}">${val}</b><small>${sub}</small></div></div>`;
    const q = (key, label, ph) => `<label class="field"><span>${label}</span><textarea rows="2" data-rv="${key}" placeholder="${esc(ph)}">${esc(rv[key] || '')}</textarea></label>`;
    // porównanie z poprzednim tygodniem (dla trwającego tygodnia – liczone na dzień, żeby było uczciwie)
    const was = (v, f) => (prev.n && v != null ? ` · tydz. wcześniej: ${f ? f(v) : v}` : '');
    const rated = cur.habitRates.filter(x => x.of > 0);
    const best = rated.length ? rated.reduce((a, x) => (x.n / x.of > a.n / a.of ? x : a)) : null;
    const worst = rated.length ? rated.reduce((a, x) => (x.n / x.of < a.n / a.of ? x : a)) : null;
    const sugg = weekFocusIdeas(cur, planned, worst);
    return `<div class="card mb"><div class="row between"><div class="row"><button class="btn small" data-rw="-1">←</button>
        <b>${D.short(ws)} – ${D.short(we)}</b><button class="btn small" data-rw="1" ${this._rOff >= 0 ? 'disabled' : ''}>→</button>
        ${this._rOff === 0 ? '<span class="badge">ten tydzień (w trakcie)</span>' : ''}</div>
        ${rv.savedAt ? '<span class="badge ok">✓ Podsumowanie zapisane</span>' : '<span class="badge mind">+2 pkt dla korzeni drzewa za podsumowanie</span>'}</div></div>
      <div class="kpis mb">
        ${tile('Treningi', `${workouts} / ${planned}`, 'w tym tygodniu' + was(prev.workouts), workouts >= planned)}
        ${tile('Białko dobite', `${protOk} / ${keys.length}`, 'dni' + was(prev.protOk), protOk >= keys.length - 1 && keys.length > 0)}
        ${tile('Średnio kalorii', avgK != null ? fmt(avgK) : '—', `cel ${fmt(st.targets.kcal)} kcal` + was(prev.avgK, v => fmt(v)))}
        ${tile('Sen', avgSleep != null ? fmt(avgSleep, 1) + ' h' : '—', `cel ${String(st.targets.sleepH).replace('.', ',')} h` + was(prev.avgSleep, v => fmt(v, 1) + ' h'), avgSleep != null && avgSleep >= st.targets.sleepH - 0.25)}
        ${tile('Woda', `${waterOk} / ${keys.length}`, 'dni z celem' + was(prev.waterOk))}
        ${tile('Oddech / medytacja', mindMin + ' min', 'łącznie' + was(prev.mindMin, v => v + ' min'))}
        ${tile('Czytanie', readPages ? fmt(readPages) + ' str.' : (cur.readMin ? cur.readMin + ' min' : '—'), (cur.readMin && readPages ? cur.readMin + ' min · ' : '') + (prev.readPages ? 'tydz. wcześniej: ' + fmt(prev.readPages) + ' str.' : 'zakładka Czytanie'))}
        ${tile('Nawyki', habitsPct + '%', 'zrobionych' + was(prev.habitsPct, v => v + '%'), habitsPct >= 70)}
        ${tile('Drzewo', '+' + pts + ' pkt', prevPts ? `tydzień wcześniej: ${prevPts}` : 'punktów wzrostu', pts >= prevPts && pts > 0)}
        ${tile('Waga (średnia)', w1 != null ? fmt(w1, 1) + ' kg' : '—', w1 != null && w0 != null ? `${w1 - w0 >= 0 ? '+' : ''}${fmt(w1 - w0, 2)} kg vs poprz. tydzień` : 'wpisuj wagę rano')}
      </div>
      ${best && worst && best !== worst ? `<div class="card tight mb">🏅 Najlepiej szło: <b>${best.h.icon} ${esc(best.h.name)}</b> (${best.n}/${best.of}) · 🔧 Do poprawy: <b>${worst.h.icon} ${esc(worst.h.name)}</b> (${worst.n}/${worst.of})</div>` : ''}
      ${ach.length ? `<div class="card tight mb"><b>Na drzewie w tym tygodniu:</b> ${Object.entries(ach.reduce((o, a) => { const key = a.icon + ' ' + a.label; o[key] = (o[key] || 0) + 1; return o; }, {})).map(([key, c]) => esc(key) + (c > 1 ? ` <b>×${c}</b>` : '')).join(' · ')}</div>` : ''}
      ${adv && !adv.ok ? `<div class="card diet tight mb">${kcalAdviceHtml(adv)}</div>` : ''}
      <div class="grid g2">
        <div class="card mind"><h2>✍️ Trzy pytania</h2>
          <div class="chips mb"><span class="muted" style="font-size:13.5px;align-self:center">Jak oceniasz ten tydzień?</span>${[1, 2, 3, 4, 5].map(v => `<span class="chip ${rv.rate === v ? 'on' : ''}" data-rrate="${v}">${['😣', '😕', '😐', '🙂', '😄'][v - 1]}</span>`).join('')}</div>
          ${q('good', '✅ Co poszło dobrze?', 'np. 4 treningi, codziennie śniadanie z białkiem')}
          ${q('hard', '🧱 Co było trudne? Co mnie zatrzymało?', 'np. późne chodzenie spać w weekend')}
          ${q('next', '🎯 Jedna rzecz, na której skupię się w przyszłym tygodniu', 'np. światło zgaszone o 23:00')}
          ${sugg.length ? `<div class="chips" style="margin:-4px 0 10px"><span class="faint" style="font-size:12.5px;align-self:center">Podpowiedzi z liczb:</span>${sugg.map(s => `<span class="chip" data-rsug="${esc(s)}">${esc(s)}</span>`).join('')}</div>` : ''}
          <p class="faint" style="font-size:12.5px;margin:0">Zapisuje się samo. Twoje „skupienie” pokaże się na ekranie „Dziś” przez cały kolejny tydzień.</p></div>
        <div class="card"><h2>📜 Poprzednie podsumowania</h2>
          ${Object.keys(st.reviews).filter(k => k !== ws && (st.reviews[k].good || st.reviews[k].next)).sort().reverse().slice(0, 6).map(k => { const r = st.reviews[k]; return `<div class="li"><span class="ico">${r.rate ? ['😣', '😕', '😐', '🙂', '😄'][r.rate - 1] : '📅'}</span><div class="grow"><span>${esc(D.short(k))} – ${esc(D.short(D.add(k, 6)))}</span><small>${r.next ? '🎯 ' + esc(r.next) : esc(r.good || '')}</small></div></div>`; }).join('') || '<p class="muted">Tu pojawią się Twoje wcześniejsze tygodnie. Najlepiej robić podsumowanie w niedzielę wieczorem – zajmuje 3 minuty.</p>'}</div>
      </div>`;
  },

  rules() {
    const st = Store.state;
    const rules = (st.excel && st.excel.rules) || [];
    return `${rules.length ? `<h2>⭐ Twoje złote zasady (z Excela)</h2><div class="grid">${rules.map((r, i) => `<div class="card body"><h3>${i + 1}. ${esc(r.title.replace(/^Zasada\s*/i, '').replace(/^['"„]|['"”]$/g, ''))}</h3><p class="muted" style="margin:0">${esc(r.text)}</p></div>`).join('')}</div>` : ''}
      <h2 class="mt2">💡 Wskazówki na co dzień</h2><div class="grid">${TIPS.map(([t, x]) => `<div class="card mind"><h3>${esc(t)}</h3><p class="muted" style="margin:0">${esc(x)}</p></div>`).join('')}</div>`;
  },

  bind(el, p) {
    const st = Store.state;
    const refresh = () => App.refresh();
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.bpage) this.bookPage(e.target.dataset.bpage, e.target.value); });
    el.addEventListener('click', async e => {
      const t = e.target.closest('button, .chip, [data-jopen], [data-bsel]');
      if (!t) return;
      const ds = t.dataset;
      if (ds.wk != null) { this._wOff = ds.wk === '0' ? 0 : (this._wOff || 0) + +ds.wk; refresh(); }
      else if (ds.rw != null) { this._rOff = Math.min(0, (this._rOff || 0) + +ds.rw); refresh(); }
      else if (ds.rrate) { const r = this.reviewRec(); r.rate = r.rate === +ds.rrate ? null : +ds.rrate; Store.saveSoon(); refresh(); }
      else if (ds.rsug) { const r = this.reviewRec(); r.next = ds.rsug; Store.saveSoon(); refresh(); }
      else if (ds.rmin) { const d = Store.day(); d.readMin = Math.max(0, (d.readMin || 0) + +ds.rmin); Store.save(); refresh(); }
      else if (ds.bsave) { const i = el.querySelector(`[data-bpage="${ds.bsave}"]`); this.bookPage(ds.bsave, i ? i.value : 0); }
      else if (ds.bdone) { const b = st.books.find(x => x.id === ds.bdone); if (b) { this.bookDone(b); refresh(); } }
      else if (ds.bdel) { if (await UI.confirm('Usunąć tę książkę z listy?', 'Usuń')) { st.books = st.books.filter(x => x.id !== ds.bdel); Store.save(); refresh(); } }
      else if (ds.badd != null) {
        const m = UI.modal(`<h3>📖 Nowa książka</h3>
          <label class="field"><span>Tytuł</span><input type="text" id="bkT" placeholder="np. Atomowe nawyki"></label>
          <label class="field"><span>Autor (opcjonalnie)</span><input type="text" id="bkA"></label>
          <div class="grid g4" style="grid-template-columns:1fr 1fr"><label class="field"><span>Liczba stron</span><input type="number" min="1" id="bkP" placeholder="np. 320"></label>
          <label class="field"><span>Jestem na stronie</span><input type="number" min="0" id="bkC" value="0"></label></div>
          <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn mind" id="bkS">Dodaj</button></div>`);
        m.el.querySelector('#bkS').onclick = () => {
          const title = m.el.querySelector('#bkT').value.trim();
          if (!title) { UI.toast('Podaj tytuł', 'info'); return; }
          (st.books = st.books || []).push({ id: uid('b'), title, author: m.el.querySelector('#bkA').value.trim(), pages: Math.max(0, Math.round(+m.el.querySelector('#bkP').value || 0)) || null, page: Math.max(0, Math.round(+m.el.querySelector('#bkC').value || 0)), startedAt: D.today(), finishedAt: null });
          Store.save(); m.close(); refresh();
        };
      }
      else if (ds.ht) { const [id, d] = ds.ht.split('|'); Habits.toggle(st.habits.find(h => h.id === id), d); refresh(); }
      else if (ds.hadd != null) {
        const m = UI.modal(`<h3>Nowy nawyk</h3><label class="field"><span>Nazwa</span><input type="text" id="hn" placeholder="np. 10 min nauki angielskiego"></label>
          <label class="field"><span>Ikona (emoji)</span><input type="text" id="hi" value="⭐" style="width:80px"></label>
          <label class="field"><span>Obszar</span><select id="ha"><option value="mind">Umysł</option><option value="body">Ciało</option></select></label>
          <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn mind" id="hs">Dodaj</button></div>`);
        m.el.querySelector('#hs').onclick = () => {
          const name = m.el.querySelector('#hn').value.trim(); if (!name) return;
          st.habits.push({ id: uid('h'), name, icon: m.el.querySelector('#hi').value.trim() || '⭐', area: m.el.querySelector('#ha').value, auto: null });
          Store.save(); m.close(); refresh();
        };
      } else if (ds.hedit) {
        const h = st.habits.find(x => x.id === ds.hedit);
        const v = await UI.prompt('Zmień nazwę nawyku', 'Nazwa', h.name);
        if (v) { h.name = v; Store.save(); refresh(); }
      } else if (ds.hdel) {
        if (await UI.confirm('Usunąć ten nawyk? Historia jego odhaczeń zniknie z tabeli.', 'Usuń')) { st.habits = st.habits.filter(h => h.id !== ds.hdel); Store.save(); refresh(); }
      } else if (ds.jd != null) {
        const cur = this._jDate || D.today();
        this._jDate = ds.jd === '0' ? D.today() : D.add(cur, +ds.jd);
        if (this._jDate > D.today()) this._jDate = D.today();
        refresh();
      } else if (ds.jopen) { this._jDate = ds.jopen; refresh(); }
      else if (ds.jm) { const d = Store.day(this._jDate || D.today()); d.mood = d.mood === +ds.jm ? null : +ds.jm; Store.saveSoon(); refresh(); }
      else if (ds.je) { const d = Store.day(this._jDate || D.today()); d.energy = d.energy === +ds.je ? null : +ds.je; Store.saveSoon(); refresh(); }
      else if (ds.bsel) { if (!breathRun) { this._bSel = ds.bsel; refresh(); } }
      else if (ds.bmin) { if (!breathRun) { this._bMin = +ds.bmin; refresh(); } }
      else if (ds.bstart != null) { startBreath(this._bSel || 'box', this._bMin || 3); }
      else if (ds.bstop != null) { finishBreath(true); }
      else if (ds.gadd != null) { goalModal(); }
      else if (ds.gs) { const [id, i] = ds.gs.split('|'); const g = st.goals.find(x => x.id === id); g.steps[+i].done = !g.steps[+i].done; if (g.steps.every(s => s.done) && !g.done) UI.toast('Wszystkie kroki zrobione! Oznacz cel jako osiągnięty 🏆'); Store.saveSoon(); refresh(); }
      else if (ds.gstep) { const g = st.goals.find(x => x.id === ds.gstep); const v = await UI.prompt('Nowy krok', 'Co konkretnie zrobisz?', ''); if (v) { g.steps.push({ text: v, done: false }); Store.save(); refresh(); } }
      else if (ds.gdone) { const g = st.goals.find(x => x.id === ds.gdone); g.done = !g.done; g.doneAt = g.done ? D.today() : null; if (g.done) { UI.toast('Gratulacje! Na Twoim drzewie wyrósł owoc 🍊'); Sound.bell(); } Store.save(); refresh(); }
      else if (ds.gdel) { if (await UI.confirm('Usunąć ten cel?', 'Usuń')) { st.goals = st.goals.filter(g => g.id !== ds.gdel); Store.save(); refresh(); } }
    });
    el.addEventListener('input', e => {
      const t = e.target;
      const d = Store.day(this._jDate || D.today());
      if (t.dataset.jg != null) { d.gratitude[+t.dataset.jg] = t.value; Store.saveSoon(); }
      else if (t.dataset.jj) { d.journal[t.dataset.jj] = t.value; Store.saveSoon(); }
      else if (t.dataset.rv) { const r = this.reviewRec(); r[t.dataset.rv] = t.value; Store.saveSoon(); }
    });
    if ((p[0] || 'nawyki') === 'oddech' && breathRun) attachBreathUI();
  },

  /* Wpis podsumowania wybranego tygodnia; pierwszy wpis daje punkty korzeniom */
  reviewRec() {
    const st = Store.state;
    const ws = D.add(D.weekStart(D.today()), (this._rOff || 0) * 7);
    const r = st.reviews[ws] || (st.reviews[ws] = {});
    if (!r.savedAt) { r.savedAt = D.today(); UI.toast('Podsumowanie zapisuje się samo · korzenie drzewa +2 pkt 🌱'); }
    return r;
  }
};

/* Liczby jednego tygodnia (od poniedziałku ws, tylko dni do dziś) */
function weekStats(ws) {
  const st = Store.state, today = D.today(), we = D.add(ws, 6);
  const keys = Array.from({ length: 7 }, (_, i) => D.add(ws, i)).filter(k => k <= today);
  const n = keys.length;
  const days = keys.map(k => Store.peekDay(k)).filter(Boolean);
  const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const foods = keys.map(k => Food.dayTotals(k)).filter(t => t.kcal > 0);
  const habitRates = st.habits.map(h => ({ h, n: keys.filter(k => Habits.done(h, k)).length, of: n }));
  return {
    keys, n,
    workouts: st.workouts.filter(w => w.date >= ws && w.date <= we).length,
    avgK: avg(foods.map(t => t.kcal)),
    protOk: foods.filter(t => t.p >= st.targets.protein * 0.9).length,
    foodDays: foods.length,
    avgSleep: avg(days.filter(d => d.sleepH).map(d => +d.sleepH)),
    waterOk: days.filter(d => (d.waterMl || 0) >= st.targets.waterMl).length,
    mindMin: days.reduce((a, d) => a + (d.mindMin || 0), 0),
    readPages: days.reduce((a, d) => a + (d.readPages || 0), 0),
    readMin: days.reduce((a, d) => a + (d.readMin || 0), 0),
    habitRates,
    habitsPct: n ? Math.round(habitRates.reduce((a, x) => a + x.n, 0) / (n * Math.max(1, st.habits.length)) * 100) : 0,
    weight: avg(days.filter(d => d.weight).map(d => +d.weight))
  };
}

/* Propozycje „jednej rzeczy na przyszły tydzień” na podstawie najsłabszych liczb */
function weekFocusIdeas(s, planned, worst) {
  const st = Store.state, out = [];
  if (!s.n) return out;
  if (s.avgSleep != null && s.avgSleep < st.targets.sleepH - 0.25) out.push('Światło zgaszone o stałej porze, np. 23:00');
  if (s.workouts < planned && s.n >= 5) out.push(`Wpisać ${planned} ${plural(planned, 'trening', 'treningi', 'treningów')} w kalendarz – konkretne dni i godziny`);
  if (s.foodDays && s.protOk < s.foodDays - 1) out.push('Białko w każdym posiłku + szejk po treningu');
  if (s.waterOk < s.n * 0.6) out.push('Butelka wody zawsze na biurku');
  if (s.mindMin < 15) out.push('3 minuty oddechu zaraz po przebudzeniu');
  if (worst && worst.of && worst.n / worst.of < 0.5) out.push(`${worst.h.name} – codziennie, choćby w małej wersji`);
  return [...new Set(out)].slice(0, 3);
}

function goalModal() {
  const st = Store.state;
  const m = UI.modal(`<h3>Nowy cel</h3>
    <label class="field"><span>Cel (konkretnie)</span><input type="text" id="gt" placeholder="np. Ważyć 72 kg do czerwca"></label>
    <label class="field"><span>Dlaczego to dla mnie ważne?</span><input type="text" id="gw" placeholder="np. więcej siły i pewności siebie"></label>
    <div class="grid g4" style="grid-template-columns:1fr 1fr"><label class="field"><span>Termin (opcjonalnie)</span><input type="date" id="gd"></label>
    <label class="field"><span>Obszar</span><select id="ga"><option value="body">Ciało</option><option value="diet">Dieta</option><option value="mind">Umysł</option></select></label></div>
    <label class="field"><span>Kroki – każdy w nowej linii</span><textarea id="gs" rows="4" placeholder="Trenować 4× w tygodniu&#10;Dobijać 145 g białka&#10;Ważyć się co rano"></textarea></label>
    <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn mind" id="gsave">Zapisz cel</button></div>`);
  m.el.querySelector('#gsave').onclick = () => {
    const title = m.el.querySelector('#gt').value.trim();
    if (!title) return;
    st.goals.push({ id: uid('g'), title, why: m.el.querySelector('#gw').value.trim(), deadline: m.el.querySelector('#gd').value || null, area: m.el.querySelector('#ga').value,
      steps: m.el.querySelector('#gs').value.split('\n').map(s => s.trim()).filter(Boolean).map(text => ({ text, done: false })), done: false, createdAt: new Date().toISOString() });
    Store.save(); m.close(); App.refresh();
  };
}

/* ----- Ćwiczenia oddechowe ----- */
function startBreath(kind, minutes) {
  stopBreath();
  breathRun = { kind, total: minutes * 60, start: Date.now(), phaseIdx: -1, phaseEnd: 0, iv: null };
  Sound.bell();
  App.refresh();
}

function attachBreathUI() {
  if (!breathRun) return;
  clearInterval(breathRun.iv);
  const b = BREATH[breathRun.kind];
  const orb = document.getElementById('orb');
  const lbl = document.getElementById('bLbl');
  const time = document.getElementById('bTime');
  breathRun.phaseIdx = -1;
  breathRun.phaseEnd = 0;
  const tick = () => {
    if (!document.getElementById('orb')) return;
    const el = (Date.now() - breathRun.start) / 1000;
    const left = Math.max(0, Math.ceil(breathRun.total - el));
    time.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left <= 0) { finishBreath(false); return; }
    if (!b.phases) {
      lbl.innerHTML = 'Oddychaj spokojnie<small></small>';
      orb.style.transition = 'transform 6s ease-in-out';
      orb.style.transform = Math.floor(el / 6) % 2 ? 'scale(.6)' : 'scale(.85)';
      return;
    }
    const now = Date.now();
    if (now >= breathRun.phaseEnd) {
      breathRun.phaseIdx = (breathRun.phaseIdx + 1) % b.phases.length;
      const [name, sec, big] = b.phases[breathRun.phaseIdx];
      breathRun.phaseEnd = now + sec * 1000;
      breathRun.phaseName = name;
      const prev = b.phases[(breathRun.phaseIdx + b.phases.length - 1) % b.phases.length];
      const scale = name.startsWith('Wdech') ? 1 : name.startsWith('Wydech') ? 0.45 : (prev[2] ? 1 : 0.45);
      orb.style.transition = `transform ${sec}s ${name.startsWith('Zatrzymaj') ? 'linear' : 'ease-in-out'}`;
      orb.style.transform = `scale(${scale})`;
      Sound.tone(name.startsWith('Wdech') ? 440 : name.startsWith('Wydech') ? 330 : 392, 0.25, 0.06);
    }
    const sLeft = Math.ceil((breathRun.phaseEnd - now) / 1000);
    lbl.innerHTML = `${esc(breathRun.phaseName)}<small>${sLeft}</small>`;
  };
  tick();
  breathRun.iv = setInterval(tick, 200);
}

function finishBreath(early) {
  if (!breathRun) return;
  const mins = Math.round((Date.now() - breathRun.start) / 60000);
  clearInterval(breathRun.iv);
  breathRun = null;
  Sound.bell();
  if (mins >= 1) {
    const d = Store.day();
    d.mindMin = (d.mindMin || 0) + mins;
    Store.save();
    UI.toast(`Brawo! +${mins} min spokoju 🧘`);
  } else if (early) UI.toast('Zakończono');
  App.refresh();
}

function stopBreath() {
  if (breathRun && breathRun.iv) clearInterval(breathRun.iv);
}
