/* Widoki: plan posiłków, moja kuchnia, przepisy, zakupy, cele i ustawienia. */

const TABS = [
  ['plan', '🗓️', 'Plan posiłków'],
  ['kuchnia', '🧺', 'Moja kuchnia'],
  ['przepisy', '📖', 'Przepisy'],
  ['zakupy', '🛒', 'Zakupy'],
  ['cele', '🎯', 'Cele i ustawienia']
];

const Planer = {
  render(tab) {
    const st = Store.state;
    const t = st.targets;
    const head = tab === 'cele' ? `<div class="page-head"><div><h1>🎯 Cele i ustawienia</h1><p>Plan dobiera posiłki tak, żeby trafić w te liczby.</p></div></div>`
      : `<div class="page-head"><div><h1>${TABS.find(x => x[0] === tab)[1]} ${TABS.find(x => x[0] === tab)[2]}</h1>
        <p>Cel dzienny: <b>${fmt(t.kcal)} kcal</b> · ${t.protein} g białka · ${t.carbs} g węglowodanów · ${t.fat} g tłuszczu · <a href="#/cele">zmień</a></p></div></div>`;
    const fn = { plan: () => this.plan(), kuchnia: () => this.pantry(), przepisy: () => this.recipes(), zakupy: () => this.shopping(), cele: () => this.goals() }[tab];
    return head + fn();
  },

  /* ---------- Plan posiłków ---------- */
  plan() {
    const st = Store.state;
    const s = st.settings;
    const mode = s.planMode || 'unique';
    const prepSlots = s.prepSlots || ['lunch', 'dinner'];
    const cooks = String(s.prepCooks || 'auto');
    const mp = st.mealPlan;
    const cm = Food.canMakeCount();
    const pantryN = Object.keys(st.pantry).length;
    const opt = (v, n, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${n}</option>`;
    const controls = `<div class="card diet mb">
      <div><h2 style="margin:0">Plan z tego, co masz w kuchni</h2>
      <span class="muted">Masz ${pantryN} ${plural(pantryN, 'produkt', 'produkty', 'produktów')} → od ręki zrobisz <b>${cm.ok}</b> ${plural(cm.ok, 'przepis', 'przepisy', 'przepisów')}${cm.almost ? `, a <b>${cm.almost}</b> z jednym brakującym składnikiem` : ''}.</span></div>
      <div class="seg mt" role="radiogroup" aria-label="Rodzaj planu">
        <button class="seg-btn ${mode === 'unique' ? 'on' : ''}" data-pmode="unique" role="radio" aria-checked="${mode === 'unique'}"><b>🎲 Różne posiłki</b><small>Codziennie coś innego</small></button>
        <button class="seg-btn ${mode === 'prep' ? 'on' : ''}" data-pmode="prep" role="radio" aria-checked="${mode === 'prep'}"><b>🍱 Gotuję na zapas</b><small>Gotujesz raz, jesz przez kilka dni (meal prep)</small></button>
      </div>
      ${mode === 'prep' ? `<div class="prep-opts mt"><span class="muted" style="font-size:13.5px">Które posiłki gotujesz z góry?</span>
        <div class="chips">${SLOTS.map(x => `<span class="chip ${prepSlots.includes(x.id) ? 'on' : ''}" data-pslot="${x.id}">${x.icon} ${x.name}</span>`).join('')}</div>
        <span class="faint" style="font-size:12.5px">Pozostałe posiłki będą codziennie inne.</span></div>` : ''}
      <div class="row mt" style="align-items:flex-end">
        <label class="field" style="margin:0"><span>Na ile dni</span><select id="mpDays">${[1, 2, 3, 4, 5, 6, 7].map(n => opt(n, n + ' ' + (n === 1 ? 'dzień' : 'dni'), s.planDays)).join('')}</select></label>
        ${mode === 'prep' ? `<label class="field" style="margin:0"><span>Ile razy gotujesz</span><select id="mpCooks">
          ${opt('auto', 'Automatycznie (co 3–4 dni)', cooks)}${opt(1, 'Raz – jedno danie na cały okres', cooks)}${opt(2, '2 razy – zmiana dania w połowie', cooks)}${opt(3, '3 razy', cooks)}</select></label>` : ''}
        <label class="field" style="margin:0"><span>Braki</span><select id="mpMiss">
          ${opt(0, 'Tylko z tego, co mam', s.allowMissing)}${opt(1, 'Max 1 produkt do kupienia', s.allowMissing)}${opt(2, 'Max 2 produkty do kupienia', s.allowMissing)}${opt(9, 'Dowolne (zrobię zakupy)', s.allowMissing)}</select></label>
        <button class="btn diet big" data-gen>${mode === 'prep' ? '🍱 Ułóż plan na zapas' : '🎲 Ułóż plan'}</button></div></div>`;
    if (!pantryN && !mp) return controls + `<div class="card empty-state"><span class="big">🧺</span>Najpierw powiedz mi, co masz w kuchni – albo wybierz „Dowolne (zrobię zakupy)” i ułóż plan od razu.<div class="mt"><a class="btn diet" href="#/kuchnia">Przejdź do „Moja kuchnia”</a></div></div>`;
    if (!mp) return controls + `<div class="card empty-state"><span class="big">${mode === 'prep' ? '🍱' : '🎲'}</span>Kliknij „${mode === 'prep' ? 'Ułóż plan na zapas' : 'Ułóż plan'}”, a dobiorę posiłki pod Twoje cele.</div>`;
    const days = mp.days.filter(d => d.date >= D.today());
    if (!days.length) return controls + `<div class="card empty-state"><span class="big">📅</span>Twój plan się skończył – ułóż nowy.</div>`;
    const dayGrid = `<h3 class="mt" style="margin-bottom:10px">${mp.mode === 'prep' ? '🗓️ Dzień po dniu' : ''}</h3><div class="grid g2">${days.map(d => this.planDayCard(d)).join('')}</div>`;
    if (mp.mode === 'prep') return controls + `<div class="grid g2">${this.prepCards(mp)}${this.planShopping(mp)}</div>` + dayGrid;
    return controls + `<div class="grid g2">${days.map(d => this.planDayCard(d)).join('')}</div><div class="mt">${this.planShopping(mp)}</div>`;
  },

  /* Karty „co ugotować” dla meal prepu */
  prepCards(mp) {
    const st = Store.state;
    const today = D.today();
    return (mp.batches || []).map((b, bi) => {
      const last = b.dates[b.dates.length - 1];
      if (last < today) return '';
      const n = b.dates.length;
      let fish = false;
      const meals = b.meals.map(pm => {
        const r = Food.get(pm.recipeId);
        if (!r) return '';
        if (hasFish(r)) fish = true;
        const s = SLOTS.find(x => x.id === pm.slot);
        const por = Food.prepPortions(b, pm.slot);
        const por2 = Math.round(por * 2) / 2;
        const ings = r.ings.filter(it => !it.optional).map(it => {
          const id = [it.id, ...it.alt].find(x => st.pantry[x]) || it.id;
          const ing = Ingredients.get(id);
          let unit = it.unit, q = it.qty != null ? it.qty * por : null;
          // w gramach/ml produktu (np. „ryż z woreczka” → gramy), żeby łatwo odmierzyć całość
          if (q != null && ing && ing.unit !== unit) { const c = Ingredients.convert(q, unit, ing.unit, id); if (c != null) { q = c; unit = ing.unit; } }
          if (q != null) q = unit === 'szt' ? Math.ceil(q * 2) / 2 : Math.round(q / 5) * 5;
          return `<span>${esc(Ingredients.name(id))}${q ? ' <b>' + esc(Ingredients.fmtQty(q, unit)) + '</b>' : ''}</span>`;
        }).join(' · ');
        return `<div class="meal prep-meal"><span class="m-ico">${s.icon}</span><div class="grow">
          <div class="row between nowrap"><small class="muted">${s.name} na ${n} ${n === 1 ? 'dzień' : 'dni'}</small>
            <div class="row nowrap" style="gap:4px"><button class="btn small ghost icon" data-fav="${r.id}" title="Ulubione">${Food.isFav(r.id) ? '⭐' : '☆'}</button>
            <button class="btn small ghost icon" data-prep-reroll="${bi}|${pm.slot}" title="Wylosuj inne danie">🎲</button>
            <button class="btn small ghost icon" data-prep-choose="${bi}|${pm.slot}" title="Wybierz z listy">☰</button></div></div>
          <button class="linkbtn m-title" data-rinfo="${r.id}" data-rpor="${por2}">${esc(r.name)}</button>
          <div class="row" style="gap:8px;margin:4px 0 6px"><span class="badge ok">Ugotuj ${porcjeTxt(por2)}</span><span class="faint" style="font-size:12.5px">${fmt(r.kcal * por / n)} kcal · ${fmt(r.p * por / n)} g białka na dzień</span></div>
          <div class="m-desc prep-ings">${ings}</div>${stepsBox(r, `b${bi}|${pm.slot}|${r.id}`, 'Kroki opisują 1 porcję – ilości na cały zapas masz wyżej.', por2)}</div></div>`;
      }).join('');
      const when = b.dates[0] <= today ? 'dziś' : D.nice(b.dates[0]);
      const tips = [n > 4 ? '🧊 W lodówce danie wytrzyma do 4 dni – porcje na kolejne dni zamroź od razu po ostygnięciu i przełóż do lodówki dzień wcześniej.' : '🧊 Przechowuj w zamkniętych pojemnikach w lodówce (do 4 dni). Szybko wystudź przed schowaniem.'];
      if (fish) tips.push('🐟 Ryby i owoce morza najlepiej zjeść w ciągu 2 dni.');
      return `<div class="card prep-card"><div class="card-head"><div><h2>🍱 Gotowanie${mp.batches.length > 1 ? ' ' + (bi + 1) : ''}: ${esc(when)}</h2>
        <span class="muted">Na ${n} ${n === 1 ? 'dzień' : 'dni'}: ${esc(D.short(b.dates[0]))}${n > 1 ? ' – ' + esc(D.short(last)) : ''}</span></div></div>
        ${meals || '<p class="muted">Brak dań do przygotowania – wybierz posiłki wyżej i ułóż plan ponownie.</p>'}
        <p class="faint" style="font-size:12.5px;margin:10px 0 0">${tips.join('<br>')}</p></div>`;
    }).join('');
  },

  /* Zakupy na cały plan (wszystkie dni od dziś) */
  planShopping(mp) {
    const tot = Food.planTotals();
    if (!tot.length) return '';
    const days = mp.days.filter(d => d.date >= D.today()).length;
    const buy = tot.filter(x => x.buy);
    const list = this._shopAll ? tot : buy;
    const q = x => (x.qty ? Ingredients.fmtQty(x.qty, x.unit) : 'ilość wg przepisu');
    return `<div class="card diet"><div class="card-head"><div><h2>🛒 Zakupy na ${days} ${days === 1 ? 'dzień' : 'dni'}</h2>
        <span class="muted">${buy.length ? `Do kupienia: ${buy.length} ${plural(buy.length, 'produkt', 'produkty', 'produktów')} z ${tot.length}` : 'Masz wszystko, czego potrzeba 🎉'}</span></div>
        <div class="seg small"><button class="seg-btn ${this._shopAll ? '' : 'on'}" data-shopall="0">Do kupienia</button><button class="seg-btn ${this._shopAll ? 'on' : ''}" data-shopall="1">Wszystko</button></div></div>
      <div class="list scroll">${list.map(x => `<div class="li"><span class="ico">${x.buy ? '🛒' : '✅'}</span><div class="grow"><span>${esc(Ingredients.name(x.id))}</span>
        <small>${x.buy ? `${x.have ? 'dokup' : 'kup'} ${x.buy.qty ? esc(Ingredients.fmtQty(x.buy.qty, x.buy.unit)) : 'wg przepisu'}${x.have && x.qty ? ' · łącznie potrzeba ' + esc(q(x)) : ''}` : 'masz · potrzeba ' + esc(q(x))}</small></div></div>`).join('') || '<p class="muted">Niczego nie brakuje – kliknij „Wszystko”, żeby zobaczyć pełną listę.</p>'}</div>
      <div class="row mt">${buy.length ? '<button class="btn diet" data-sfromplan>+ Dodaj braki do listy zakupów</button>' : ''}<button class="btn small ghost" data-sallplan>+ Dodaj całą listę</button>${list.length ? '<button class="btn small" data-pphone>📱 Na telefon</button>' : ''}<a class="btn small ghost" href="#/zakupy">Lista zakupów →</a></div></div>`;
  },

  planDayCard(d) {
    const st = Store.state;
    const day = Store.peekDay(d.date) || { eaten: {} };
    let k = 0, p = 0, c = 0, f = 0;
    const meals = d.meals.map(m => {
      const s = SLOTS.find(x => x.id === m.slot);
      if (!m.recipeId) {
        return `<div class="meal empty"><span class="m-ico">${s.icon}</span><div class="grow"><div class="m-title">${s.name}: brak przepisu z Twoich produktów</div>
          <div class="m-desc">Najbliżej: ${(m.suggestions || []).map(id => { const r = Food.get(id); if (!r) return ''; const stt = Food.status(r); return `<button class="linkbtn" data-set-meal="${d.date}|${m.slot}|${id}">${esc(r.name)}</button> <span class="faint">(brakuje: ${esc(stt.missing.map(x => Ingredients.name(x.id)).join(', '))})</span>`; }).join('<br>')}</div></div></div>`;
      }
      const r = Food.get(m.recipeId);
      if (!r) return '';
      const por = d.portion || 1;
      k += r.kcal * por; p += r.p * por; c += r.c * por; f += r.f * por;
      const stt = Food.status(r);
      const eaten = !!(day.eaten || {})[m.slot];
      const miss = [...stt.missing, ...stt.short];
      return `<div class="meal ${eaten ? 'eaten' : ''}"><span class="m-ico">${s.icon}</span><div class="grow">
        <div class="row between nowrap"><small class="muted">${s.name}${m.prep != null ? ' · <span class="prep-tag" title="Z gotowania na zapas – zmiana dotyczy wszystkich dni tego gotowania">🍱 na zapas</span>' : r.time ? ' · ⏱ ' + esc(r.time) : ''}</small>
          <div class="row nowrap" style="gap:4px"><button class="btn small ghost icon" data-fav="${r.id}" title="Ulubione">${Food.isFav(r.id) ? '⭐' : '☆'}</button>
          ${m.prep != null ? `<button class="btn small ghost icon" data-prep-reroll="${m.prep}|${m.slot}" title="Wylosuj inne danie na zapas">🎲</button>
          <button class="btn small ghost icon" data-prep-choose="${m.prep}|${m.slot}" title="Wybierz z listy">☰</button>` : `<button class="btn small ghost icon" data-reroll="${d.date}|${m.slot}" title="Wylosuj inny">🎲</button>
          <button class="btn small ghost icon" data-choose="${d.date}|${m.slot}" title="Wybierz z listy">☰</button>`}</div></div>
        <button class="linkbtn m-title" data-rinfo="${r.id}" data-rpor="${por}">${esc(r.name)}</button>
        <div class="m-desc">${esc(r.desc)}</div>
        <div class="m-mac mac"><span><b>${fmt(r.kcal * por)}</b> kcal</span><span>B <b>${fmt(r.p * por)}</b> g</span><span>W <b>${fmt(r.c * por)}</b> g</span><span>T <b>${fmt(r.f * por)}</b> g</span></div>
        ${stepsBox(r, `d${d.date}|${m.slot}|${r.id}`, por !== 1 ? `Kroki opisują 1 porcję – tego dnia porcje × ${String(por).replace('.', ',')}.` : '', por)}
        ${miss.length ? `<div class="chips mt">${miss.map(x => `<span class="chip miss" style="cursor:default;font-size:12px;padding:3px 9px">${x.short ? 'za mało: ' : 'kup: '}${esc(Ingredients.name(x.ownedId || x.id))}</span>`).join('')}</div>` : ''}
        ${d.date === D.today() ? `<label class="check mt" style="font-size:13.5px" title="Składniki tego posiłku znikną z Twojej kuchni"><input type="checkbox" data-eat="${m.slot}" ${eaten ? 'checked' : ''}> Zjedzone</label>` : ''}
      </div></div>`;
    }).join('');
    const t = st.targets;
    return `<div class="card"><div class="card-head"><h2>${d.date === D.today() ? 'Dziś' : esc(cap(D.nice(d.date)))}</h2>
      ${d.portion && d.portion !== 1 ? `<span class="badge warn" title="Zwiększ/zmniejsz porcje, żeby trafić w kalorie">Porcje × ${String(d.portion).replace('.', ',')}</span>` : ''}</div>
      <div class="macro"><span>Kalorie</span>${UI.bar(k, t.kcal, 'diet')}<b>${fmt(k)} / ${fmt(t.kcal)}</b></div>
      <div class="macro"><span>Białko</span>${UI.bar(p, t.protein)}<b>${fmt(p)} / ${t.protein} g</b></div>
      <div class="macro"><span>Węgle</span>${UI.bar(c, t.carbs, 'blue')}<b>${fmt(c)} / ${t.carbs} g</b></div>
      <div class="macro"><span>Tłuszcz</span>${UI.bar(f, t.fat, 'mind')}<b>${fmt(f)} / ${t.fat} g</b></div>
      <div class="mt">${meals}</div></div>`;
  },

  /* ---------- Moja kuchnia ---------- */
  pantry() {
    const st = Store.state;
    const q = this._pq || '';
    const owned = Object.keys(st.pantry);
    const cats = ING_CATS.map(([id, icon, name]) => {
      let items = Ingredients.all().filter(i => i.cat === id);
      if (q) items = items.filter(i => plain(i.name).includes(plain(q)));
      if (!items.length) return '';
      return `<div class="cat-block"><h4>${icon} ${esc(name)}</h4><div class="chips">${items.map(i => `<span class="chip ${st.pantry[i.id] ? 'on' : ''} ${i.optional ? 'opt' : ''}" data-ping="${i.id}">${esc(i.name)}</span>`).join('')}</div></div>`;
    }).join('');
    const ownedList = owned.map(id => {
      const ing = Ingredients.get(id);
      if (!ing) return '';
      const e = st.pantry[id];
      return `<div class="pantry-row"><span>${esc(ing.name)}</span>
        <input type="number" min="0" step="${ing.unit === 'szt' ? 1 : 50}" data-pqty="${id}" value="${e.qty ?? ''}" placeholder="ilość (opcj.)" inputmode="decimal">
        <span class="muted" style="font-size:13px">${ing.unit === 'szt' ? 'szt.' : ing.unit}</span>
        <button class="btn small ghost icon" data-pdel="${id}" title="Usuń">✕</button></div>`;
    }).join('');
    return `<div class="grid g2">
      <div class="card diet"><h2>✍️ Wpisz, co masz</h2>
        <p class="muted" style="font-size:13.5px">Po przecinku, ilości opcjonalne – np. <i>jajka 10, mleko 2l, 500g płatków owsianych, banany 4, kurczak 600g, ryż</i></p>
        <textarea id="pList" rows="3" placeholder="jajka 10, mleko 2l, twaróg, chleb…"></textarea>
        <div class="row mt"><button class="btn diet" data-padd>Dodaj do kuchni</button><button class="btn ghost small" data-pclear>Wyczyść kuchnię</button></div>
        <hr class="sep">
        <div class="card-head"><h3>🧺 W kuchni masz (${owned.length})</h3></div>
        <p class="faint" style="font-size:12.5px;margin-top:-6px">Ilość jest opcjonalna. Jeśli ją wpiszesz, plan posiłków nie zaplanuje więcej, niż masz, a odhaczone posiłki ją zmniejszą.</p>
        <div class="scroll" id="pOwned">${ownedList || '<p class="muted">Pusto – wpisz produkty powyżej albo klikaj na liście.</p>'}</div>
        ${owned.length ? `<div class="row mt"><a class="btn diet" href="#/plan">🎲 Ułóż plan posiłków →</a></div>` : ''}
      </div>
      <div class="card"><div class="card-head"><h2>📋 Kliknij, co masz</h2><div class="search"><input type="search" id="pQ" value="${esc(q)}" placeholder="Szukaj produktu…"></div></div>
        <div class="scroll" style="max-height:620px">${cats}</div>
        <div class="row mt"><button class="btn small" data-pcustom>+ Produktu nie ma na liście</button></div></div></div>`;
  },

  /* ---------- Przepisy ---------- */
  recipes() {
    const st = Store.state;
    const f = this._rf || (this._rf = { cat: 'all', mode: 'all', q: '', limit: 40, tags: {}, sort: 'match' });
    let list = Food.recipes().map(r => ({ r, s: Food.status(r) }));
    if (f.cat !== 'all') list = list.filter(x => x.r.cat === f.cat);
    if (f.mode === 'can') list = list.filter(x => x.s.lacking === 0);
    else if (f.mode === 'almost') list = list.filter(x => x.s.lacking <= 1);
    else if (f.mode === 'fav') list = list.filter(x => Food.isFav(x.r.id));
    else if (f.mode === 'mine') list = list.filter(x => x.r.src === 'user');
    else if (f.mode === 'plan') list = list.filter(x => x.r.src === 'plan');
    else if (f.mode === 'hidden') list = list.filter(x => st.hiddenRecipes[x.r.id]);
    for (const t of Object.keys(f.tags)) list = list.filter(x => x.r.tags.includes(t));
    if (f.q) { const q = plain(f.q); list = list.filter(x => plain(x.r.name + ' ' + x.r.desc).includes(q)); }
    const fav = x => (Food.isFav(x.r.id) ? 1 : 0);
    const sorts = {
      match: (a, b) => a.s.lacking - b.s.lacking || fav(b) - fav(a),
      protein: (a, b) => b.r.p / Math.max(1, b.r.kcal) - a.r.p / Math.max(1, a.r.kcal),
      kcalLow: (a, b) => a.r.kcal - b.r.kcal,
      kcalHigh: (a, b) => b.r.kcal - a.r.kcal,
      time: (a, b) => (a.r.minutes || 99) - (b.r.minutes || 99) || a.s.lacking - b.s.lacking
    };
    list.sort(sorts[f.sort] || sorts.match);
    const total = list.length;
    list = list.slice(0, f.limit);
    const opt = (v, n, cur) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${n}</option>`;
    return `<div class="card mb"><div class="row between"><div class="row">
        <div class="search"><input type="search" id="rQ" value="${esc(f.q)}" placeholder="Szukaj (np. owsianka, kurczak)…"></div>
        <select id="rMode" title="Które przepisy" style="width:auto">${opt('all', 'Wszystkie', f.mode)}${opt('can', 'Mogę zrobić teraz', f.mode)}${opt('almost', 'Brakuje max 1 składnika', f.mode)}${opt('fav', '⭐ Ulubione', f.mode)}${opt('plan', '⚡ Szybkie posiłki z planu', f.mode)}${opt('mine', '✍️ Moje własne', f.mode)}${opt('hidden', '🙈 Oznaczone „Nie lubię”', f.mode)}</select>
        <select id="rSort" title="Kolejność" style="width:auto">${opt('match', 'Najpierw te, które mogę zrobić', f.sort)}${opt('protein', 'Najwięcej białka na kcal', f.sort)}${opt('time', 'Najszybsze', f.sort)}${opt('kcalLow', 'Najmniej kalorii', f.sort)}${opt('kcalHigh', 'Najwięcej kalorii', f.sort)}</select></div>
        <button class="btn diet" data-rnew>+ Własny przepis</button></div>
        <div class="chips mt">${[['all', 'Wszystkie'], ...SLOTS.map(s => [s.id, s.icon + ' ' + s.name])].map(([id, n]) => `<span class="chip ${f.cat === id ? 'on' : ''}" data-rcat="${id}">${n}</span>`).join('')}
          <span class="chip-sep"></span>${RECIPE_TAGS.map(([id, n]) => `<span class="chip ${f.tags[id] ? 'on' : ''}" data-rtag="${id}">${n}</span>`).join('')}</div>
        <p class="muted" style="margin:10px 0 0;font-size:13px">Znaleziono ${total} ${plural(total, 'przepis', 'przepisy', 'przepisów')}${total > f.limit ? ` (pokazuję ${f.limit})` : ''}. Kliknij nazwę, żeby zobaczyć ilości i sposób przygotowania.</p></div>
      <div class="grid">${list.map(({ r, s }) => `<div class="recipe">
        <div class="row between nowrap"><span class="badge ${s.lacking === 0 ? 'ok' : s.lacking === 1 ? 'warn' : ''}">${s.lacking === 0 ? '✓ Masz wszystko' : 'Brakuje: ' + s.lacking}</span>
          <div class="row nowrap" style="gap:4px"><span class="faint" style="font-size:12px" title="${esc(slotName(r.cat))}">${r.tags.map(t => (RECIPE_TAGS.find(x => x[0] === t) || [, ''])[1].split(' ')[0]).join(' ')} ${SLOTS.find(x => x.id === r.cat).icon}</span><button class="btn small ghost icon" data-fav="${r.id}" title="Ulubione">${Food.isFav(r.id) ? '⭐' : '☆'}</button></div></div>
        <button class="linkbtn r-name" data-rinfo="${r.id}">${esc(r.name)}</button>
        <div class="r-desc">${esc(r.desc)}</div>
        <div class="chips">${r.ings.map(it => { const have = s.have.find(h => h.id === it.id); const miss = s.missing.find(h => h.id === it.id) || s.short.find(h => h.id === it.id); return `<span class="chip ${have ? 'have' : miss ? 'miss' : 'opt'}" style="cursor:default;font-size:12px;padding:3px 9px">${esc(Ingredients.name(it.id))}${it.alt.length ? ' / ' + it.alt.map(a => esc(Ingredients.name(a))).join(' / ') : ''}</span>`; }).join('')}</div>
        <div class="mac m-mac" style="font-size:12.5px;color:var(--muted)"><span><b>${r.autoMacro ? '≈' : ''}${fmt(r.kcal)}</b> kcal</span><span>B <b>${fmt(r.p)}</b></span><span>W <b>${fmt(r.c)}</b></span><span>T <b>${fmt(r.f)}</b></span>${r.time ? `<span>⏱ ${esc(r.time)}</span>` : ''}</div>
        ${stepsBox(r, 'r|' + r.id)}
        <div class="row"><button class="btn small" data-rplan="${r.id}">📅 Do planu dziś</button>${r.src === 'user' ? `<button class="btn small ghost" data-rdel="${r.id}">Usuń</button>` : `<button class="btn small ghost" data-rhide="${r.id}" title="Nie proponuj tego w planie">${st.hiddenRecipes[r.id] ? 'Przywróć' : 'Nie lubię'}</button>`}</div>
      </div>`).join('') || '<p class="muted">Brak przepisów dla tych filtrów.</p>'}</div>
      ${total > f.limit ? `<div class="row mt" style="justify-content:center"><button class="btn" data-rmore>Pokaż więcej</button></div>` : ''}`;
  },

  /* ---------- Zakupy ---------- */
  /* Lista odebrana z komputera przez kod QR – do odhaczania w sklepie */
  phoneList() {
    const L = Store.state.phoneList;
    if (!L || !L.items || !L.items.length) return '';
    const done = L.items.filter(i => i.done).length;
    const groups = new Map();
    L.items.forEach((it, i) => { const c = it.cat >= 0 && ING_CATS[it.cat] ? it.cat : -1; if (!groups.has(c)) groups.set(c, []); groups.get(c).push([it, i]); });
    const order = [...groups.keys()].sort((a, b) => (a < 0 ? 99 : a) - (b < 0 ? 99 : b));
    return `<div class="card diet mb phone-list"><div class="card-head"><div><h2>📱 ${esc(L.title)}</h2>
        <span class="muted">z komputera${L.date ? ' · ' + esc(D.short(L.date)) : ''} · w koszyku ${done} z ${L.items.length}</span></div>
        <button class="btn small ghost" data-pldel>Usuń listę</button></div>
      ${UI.bar(done, L.items.length, 'diet')}
      ${order.map(c => `<h4 class="pl-cat">${c < 0 ? '🛒 Inne' : ING_CATS[c][1] + ' ' + esc(ING_CATS[c][2])}</h4><div class="list">${groups.get(c).map(([it, i]) => `<button class="li pl-item" data-pltog="${i}" aria-pressed="${it.done}"><span class="tick ${it.done ? 'on' : ''}"></span><span class="grow"><span class="${it.done ? 'done-txt' : ''}">${esc(it.name)}</span>${it.qty ? `<small>${esc(it.qty)}</small>` : ''}</span></button>`).join('')}</div>`).join('')}
      ${done === L.items.length ? '<p style="margin:12px 0 0">🎉 Wszystko w koszyku!</p>' : ''}</div>`;
  },

  shopping() {
    const st = Store.state;
    const fromPlan = Food.shoppingFromPlan();
    const open = st.shopping.filter(s => !s.done);
    return `${this.phoneList()}<div class="grid g2"><div class="card diet"><div class="card-head"><h2>🛒 Lista zakupów</h2><div class="row nowrap">${open.length ? '<button class="btn small" data-sphone>📱 Na telefon</button>' : ''}<button class="btn small ghost" data-sclear>Usuń kupione</button></div></div>
      <div class="row nowrap mb"><input type="text" id="sNew" placeholder="Dodaj produkt, np. banany 6"><button class="btn diet" data-sadd>Dodaj</button></div>
      <div class="list">${st.shopping.map(s => `<div class="li"><button class="tick ${s.done ? 'on' : ''}" data-stog="${s.id}" aria-label="Kupione"></button><div class="grow"><span class="${s.done ? 'done-txt' : ''}">${esc(s.name)}</span>${s.qty ? `<small>${esc(Ingredients.fmtQty(s.qty, s.unit))}</small>` : ''}</div><button class="btn small ghost icon" data-sdel="${s.id}" aria-label="Usuń">✕</button></div>`).join('') || '<p class="muted">Lista jest pusta.</p>'}</div>
      ${st.shopping.some(s => s.done) ? `<div class="row mt"><button class="btn primary" data-sbought>✓ Kupione → dodaj do kuchni</button></div>` : ''}</div>
      <div class="card"><h2>📋 Brakuje do Twojego planu posiłków</h2>
      ${fromPlan.length ? `<div class="list">${fromPlan.map(n => `<div class="li"><div class="grow"><span>${esc(Ingredients.name(n.id))}</span><small>${n.qty ? 'ok. ' + esc(Ingredients.fmtQty(n.qty, n.unit)) : 'ilość wg przepisu'}</small></div></div>`).join('')}</div>
        <div class="row mt"><button class="btn diet" data-sfromplan>+ Dodaj wszystko do listy zakupów</button></div>` : `<p class="muted">${st.mealPlan ? 'Niczego nie brakuje – masz wszystko do zaplanowanych posiłków 🎉' : 'Ułóż plan posiłków, a pokażę tu, czego brakuje.'}</p>`}</div></div>`;
  },

  /* ---------- Cele i ustawienia ---------- */
  goals() {
    const st = Store.state;
    const p = st.profile, t = st.targets, s = st.settings;
    const opt = (v, n, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${n}</option>`;
    return `<div class="grid g2">
      <div class="card diet"><h2>🎯 Cele dzienne</h2>
        <div class="grid g4" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px">
          <label class="field"><span>Kalorie (kcal)</span><input type="number" inputmode="numeric" data-t="kcal" value="${t.kcal}"></label>
          <label class="field"><span>Białko (g)</span><input type="number" inputmode="numeric" data-t="protein" value="${t.protein}"></label>
          <label class="field"><span>Węglowodany (g)</span><input type="number" inputmode="numeric" data-t="carbs" value="${t.carbs}"></label>
          <label class="field"><span>Tłuszcz (g)</span><input type="number" inputmode="numeric" data-t="fat" value="${t.fat}"></label>
        </div>
        <p class="faint" style="font-size:12.5px;margin:0">Nie znasz swoich liczb? Policz je obok z wagi, wzrostu i aktywności.</p></div>
      <div class="card"><div class="card-head"><h2>🧮 Policz z profilu</h2></div>
        <div class="grid g4" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px">
          <label class="field"><span>Wzrost (cm)</span><input type="number" inputmode="numeric" data-p="height" value="${p.height}"></label>
          <label class="field"><span>Waga (kg)</span><input type="number" step="0.1" inputmode="decimal" data-p="weight" value="${p.weight}"></label>
          <label class="field"><span>Wiek</span><input type="number" inputmode="numeric" data-p="age" value="${p.age}"></label>
        </div>
        <div class="grid g4" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px">
          <label class="field"><span>Płeć</span><select data-p="sex">${opt('m', 'Mężczyzna', p.sex)}${opt('f', 'Kobieta', p.sex)}</select></label>
          <label class="field"><span>Cel</span><select data-p="goal">${opt('cut', 'Redukcja (chudnięcie)', p.goal)}${opt('keep', 'Utrzymanie wagi', p.goal)}${opt('mass', 'Budowa masy', p.goal)}</select></label>
        </div>
        <label class="field"><span>Aktywność</span><select data-p="activity">${[[1.2, 'Mało ruchu (praca siedząca)'], [1.375, 'Lekka (1–3 treningi w tygodniu)'], [1.55, 'Średnia (3–5 treningów)'], [1.725, 'Wysoka (6–7 treningów)'], [1.9, 'Bardzo wysoka (praca fizyczna + treningi)']].map(([v, l]) => opt(v, l, p.activity)).join('')}</select></label>
        <button class="btn diet" data-calc>🧮 Przelicz i ustaw cele</button></div>
      <div class="card"><h2>🎨 Wygląd</h2>
        <label class="field"><span>Motyw</span><select id="theme">${opt('auto', 'Jak w systemie', s.theme)}${opt('light', 'Jasny', s.theme)}${opt('dark', 'Ciemny', s.theme)}</select></label></div>
      <div class="card"><h2>💾 Twoje dane</h2>
        <p class="muted" style="font-size:13.5px">Kuchnia, plan, ulubione i własne przepisy zapisują się tylko w tej przeglądarce, na tym urządzeniu – nic nie jest wysyłane. Żeby przenieść je na inne urządzenie, zapisz kopię i wczytaj ją tam.</p>
        <div class="row"><button class="btn primary" data-backup>⬇ Zapisz kopię (plik)</button><button class="btn" data-restore>⬆ Wczytaj kopię…</button></div>
        <hr class="sep"><button class="btn small danger" data-reset>Usuń wszystkie dane</button></div>
      <div class="card"><h2>📲 Zainstaluj jako aplikację</h2>
        <p class="muted" style="font-size:13.5px"><b>iPhone:</b> otwórz w Safari, stuknij Udostępnij ⬆︎, potem <b>Do ekranu początkowego</b>.<br>
        <b>Android:</b> otwórz w Chrome, stuknij ⋮, potem <b>Zainstaluj aplikację</b>.<br>
        <b>Komputer:</b> w Chrome lub Edge kliknij ikonę instalacji na pasku adresu.</p>
        <p class="faint" style="font-size:12.5px;margin:0">Po pierwszym otwarciu planer działa też bez internetu. ${fmt(builtInRecipeCount())} przepisów i ${Ingredients.all().length} rozpoznawanych produktów.</p></div>
    </div>`;
  },

  bind(el) {
    const st = Store.state;
    const refresh = () => App.refresh();
    el.addEventListener('click', async e => {
      const t = e.target.closest('button, .chip[data-ping], .chip[data-rcat], .chip[data-rtag], .chip[data-pslot]');
      if (!t) return;
      const ds = t.dataset;
      if (ds.gen != null) {
        st.settings.planDays = +el.querySelector('#mpDays').value;
        st.settings.allowMissing = +el.querySelector('#mpMiss').value;
        const ck = el.querySelector('#mpCooks'); if (ck) st.settings.prepCooks = ck.value === 'auto' ? 'auto' : +ck.value;
        if (!Object.keys(st.pantry).length && st.settings.allowMissing < 9) { UI.toast('Kuchnia jest pusta – dodaj produkty albo wybierz „Dowolne”.', 'info'); return; }
        st.mealPlan = planFromSettings();
        Store.save(); UI.toast(st.mealPlan.mode === 'prep' ? 'Plan na zapas gotowy! 🍱 Obok masz listę zakupów.' : 'Plan posiłków gotowy! 🎲'); refresh();
      } else if (ds.pmode) {
        st.settings.planMode = ds.pmode; Store.saveSoon(); refresh();
      } else if (ds.pslot) {
        const cur = st.settings.prepSlots || ['lunch', 'dinner'];
        const next = cur.includes(ds.pslot) ? cur.filter(x => x !== ds.pslot) : [...cur, ds.pslot];
        if (!next.length) { UI.toast('Wybierz przynajmniej jeden posiłek do gotowania na zapas.', 'info'); return; }
        st.settings.prepSlots = next; Store.saveSoon(); refresh();
      } else if (ds.prepReroll) {
        const [bi, slot] = ds.prepReroll.split('|');
        rerollPrep(+bi, slot);
      } else if (ds.prepChoose) {
        const [bi, slot] = ds.prepChoose.split('|');
        chooseRecipeModal(slot, id => setPrepMeal(+bi, slot, id), { prep: true });
      } else if (ds.shopall != null) {
        this._shopAll = ds.shopall === '1'; refresh();
      } else if (ds.sallplan != null) {
        let n = 0;
        for (const x of Food.planTotals()) {
          if (st.shopping.some(s => s.ingId === x.id && !s.done)) continue;
          st.shopping.push({ id: uid('s'), name: Ingredients.name(x.id), ingId: x.id, qty: x.qty, unit: x.unit, done: false }); n++;
        }
        Store.save(); UI.toast(n ? `Dodano ${n} ${plural(n, 'produkt', 'produkty', 'produktów')} do listy zakupów 🛒` : 'Wszystko już jest na liście zakupów'); refresh();
      } else if (ds.reroll) {
        const [date, slot] = ds.reroll.split('|');
        const d = st.mealPlan.days.find(x => x.date === date);
        const m = d.meals.find(x => x.slot === slot);
        const used = new Set(st.mealPlan.days.flatMap(x => x.meals.map(y => y.recipeId)));
        let c = Food.candidates(slot, st.mealPlan.allowMissing ?? st.settings.allowMissing).filter(x => !used.has(x.r.id));
        if (!c.length) c = Food.candidates(slot, 9).filter(x => x.r.id !== m.recipeId).slice(0, 10);
        const best = c.filter(x => x.st.lacking === c[0].st.lacking);
        const pick = weightedPick(best, x => (Food.isFav(x.r.id) ? 3 : 1));
        if (pick) { m.recipeId = pick.r.id; m.missing = pick.st.missing.map(x => x.id); Store.save(); refresh(); }
      } else if (ds.choose) {
        const [date, slot] = ds.choose.split('|');
        chooseRecipeModal(slot, id => setMeal(date, slot, id));
      } else if (ds.setMeal) {
        const [date, slot, id] = ds.setMeal.split('|');
        setMeal(date, slot, id);
      } else if (ds.fav) {
        if (st.favorites[ds.fav]) delete st.favorites[ds.fav]; else st.favorites[ds.fav] = true;
        Store.saveSoon(); refresh();
      } else if (ds.ping) {
        if (st.pantry[ds.ping]) delete st.pantry[ds.ping]; else st.pantry[ds.ping] = { qty: null };
        Store.saveSoon(); refresh();
      } else if (ds.padd != null) {
        const txt = el.querySelector('#pList').value;
        const res = Ingredients.parseList(txt);
        for (const r of res.recognized) st.pantry[r.id] = { qty: r.qty != null ? (st.pantry[r.id] && st.pantry[r.id].qty != null ? st.pantry[r.id].qty + r.qty : r.qty) : (st.pantry[r.id] ? st.pantry[r.id].qty : null) };
        Store.save();
        if (res.recognized.length) UI.toast(`Dodano: ${res.recognized.map(r => Ingredients.name(r.id)).join(', ')}`);
        refresh();
        // zostań w polu, żeby od razu wpisać kolejne produkty; pokaż nowo dodane na dole listy
        const own = document.getElementById('pOwned'); if (own && res.recognized.length) own.scrollTop = own.scrollHeight;
        const pl = document.getElementById('pList'); if (pl && matchMedia('(pointer: fine)').matches) pl.focus({ preventScroll: true });
        if (res.unknown.length) unknownIngredientsModal(res.unknown);
      } else if (ds.pclear != null) {
        if (await UI.confirm('Wyczyścić całą kuchnię?', 'Wyczyść')) { st.pantry = {}; Store.save(); refresh(); }
      } else if (ds.pdel) {
        delete st.pantry[ds.pdel]; Store.saveSoon(); refresh();
      } else if (ds.pcustom != null) {
        unknownIngredientsModal(['']);
      } else if (ds.rcat) {
        this._rf.cat = ds.rcat; this._rf.limit = 40; refresh();
      } else if (ds.rtag) {
        if (this._rf.tags[ds.rtag]) delete this._rf.tags[ds.rtag]; else this._rf.tags[ds.rtag] = true;
        this._rf.limit = 40; refresh();
      } else if (ds.rmore != null) {
        this._rf.limit += 40; refresh();
      } else if (ds.rplan) {
        const r = Food.get(ds.rplan);
        setMeal(D.today(), r.cat, r.id, true);
      } else if (ds.rhide) {
        if (st.hiddenRecipes[ds.rhide]) delete st.hiddenRecipes[ds.rhide]; else st.hiddenRecipes[ds.rhide] = true;
        Store.saveSoon(); refresh();
      } else if (ds.rdel) {
        if (!(await UI.confirm('Usunąć ten przepis?', 'Usuń'))) return;
        st.customRecipes = st.customRecipes.filter(r => r.id !== ds.rdel); Food.invalidate(); Store.save(); refresh();
      } else if (ds.rnew != null) {
        recipeModal();
      } else if (ds.sadd != null) {
        const v = el.querySelector('#sNew').value.trim();
        if (!v) return;
        const pr = Ingredients.parseList(v).recognized[0];
        st.shopping.push({ id: uid('s'), name: v, ingId: pr ? pr.id : null, qty: null, unit: null, done: false });
        Store.save(); refresh();
        const sn = document.getElementById('sNew'); if (sn && matchMedia('(pointer: fine)').matches) sn.focus({ preventScroll: true });
      } else if (ds.stog) {
        const s = st.shopping.find(x => x.id === ds.stog); s.done = !s.done; Store.saveSoon(); refresh();
      } else if (ds.sdel) {
        st.shopping = st.shopping.filter(x => x.id !== ds.sdel); Store.saveSoon(); refresh();
      } else if (ds.sclear != null) {
        st.shopping = st.shopping.filter(x => !x.done); Store.save(); refresh();
      } else if (ds.pltog != null) {
        const it = st.phoneList && st.phoneList.items[+ds.pltog];
        if (it) { it.done = !it.done; Store.saveSoon(); refresh(); }
      } else if (ds.pldel != null) {
        if (await UI.confirm('Usunąć listę odebraną z komputera?', 'Usuń')) { delete st.phoneList; Store.save(); refresh(); }
      } else if (ds.sphone != null) {
        const items = st.shopping.filter(s => !s.done).map(s => ({ name: s.name, qty: s.qty ? Ingredients.fmtQty(s.qty, s.unit) : '', cat: catIndex(s.ingId) }));
        items.sort((a, b) => (a.cat < 0 ? 99 : a.cat) - (b.cat < 0 ? 99 : b.cat));
        ListaTel.modal(items, 'Lista zakupów');
      } else if (ds.pphone != null) {
        const tot = Food.planTotals();
        const list = this._shopAll ? tot : tot.filter(x => x.buy);
        const days = st.mealPlan ? st.mealPlan.days.filter(d => d.date >= D.today()).length : 0;
        const items = list.map(x => { const q = x.buy || x; return { name: Ingredients.name(x.id), qty: q.qty ? Ingredients.fmtQty(q.qty, q.unit) : '', cat: catIndex(x.id) }; });
        items.sort((a, b) => (a.cat < 0 ? 99 : a.cat) - (b.cat < 0 ? 99 : b.cat));
        ListaTel.modal(items, `Zakupy na ${days} ${days === 1 ? 'dzień' : 'dni'}`);
      } else if (ds.sbought != null) {
        let n = 0;
        for (const s of st.shopping.filter(x => x.done)) {
          if (!s.ingId) continue;
          const cur = st.pantry[s.ingId];
          st.pantry[s.ingId] = { qty: cur && cur.qty != null && s.qty ? cur.qty + s.qty : (cur && cur.qty == null ? null : s.qty || null) };
          n++;
        }
        st.shopping = st.shopping.filter(x => !x.done);
        Store.save(); UI.toast(`Dodano ${n} ${plural(n, 'produkt', 'produkty', 'produktów')} do kuchni 🧺`); refresh();
      } else if (ds.sfromplan != null) {
        let n = 0;
        for (const x of Food.shoppingFromPlan()) {
          if (st.shopping.some(s => s.ingId === x.id && !s.done)) continue;
          st.shopping.push({ id: uid('s'), name: Ingredients.name(x.id), ingId: x.id, qty: x.qty, unit: x.unit, done: false }); n++;
        }
        Store.save(); UI.toast(n ? `Dodano ${n} ${plural(n, 'produkt', 'produkty', 'produktów')} do listy zakupów 🛒` : 'Wszystko już jest na liście zakupów'); refresh();
      } else if (ds.calc != null) {
        const nt = targetsFromProfile(st.profile);
        if (await UI.confirm(`Proponowane cele: ${nt.kcal} kcal, ${nt.protein} g białka, ${nt.carbs} g węglowodanów, ${nt.fat} g tłuszczu. Ustawić?`, 'Ustaw')) {
          Object.assign(st.targets, nt); Store.save(); UI.toast('Cele zapisane 🎯'); refresh();
        }
      } else if (ds.backup != null) {
        UI.download(`planer-posilkow-kopia-${D.today()}.json`, JSON.stringify({ app: 'planer-posilkow', savedAt: new Date().toISOString(), state: st }, null, 1));
      } else if (ds.restore != null) {
        const file = await UI.pickFile('.json,application/json');
        if (!file) return;
        try {
          const data = JSON.parse(await file.text());
          const s = data && data.app === 'planer-posilkow' ? data.state : null;
          if (!s || !s.targets || !s.pantry) throw new Error('to nie jest kopia planera');
          if (!(await UI.confirm('Zastąpić obecne dane danymi z kopii?', 'Wczytaj'))) return;
          localStorage.setItem(STORE_KEY, JSON.stringify(s));
          Store.load(); Food.invalidate(); App.applyTheme();
          UI.toast('Kopia wczytana ✅'); refresh();
        } catch (err) { UI.toast('Nie udało się wczytać pliku: ' + err.message, 'error'); }
      } else if (ds.reset != null) {
        if (!(await UI.confirm('Usunąć kuchnię, plan, listę zakupów, ulubione i własne przepisy z tej przeglądarki? Tego nie da się cofnąć (chyba że masz kopię).', 'Usuń wszystko'))) return;
        localStorage.removeItem(STORE_KEY);
        Store.load(); Food.invalidate(); App.applyTheme();
        location.hash = '#/plan';
        App.onboarding();
      }
    });
    el.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.eat) {
        Food.toggleEaten(D.today(), t.dataset.eat);
        if (t.checked) UI.toast('Smacznego! Składniki odjęte z kuchni 🍽️');
        refresh();
      }
      else if (t.dataset.pqty) { st.pantry[t.dataset.pqty].qty = t.value === '' ? null : Math.max(0, +t.value); Store.saveSoon(); }
      else if (t.id === 'mpDays') { st.settings.planDays = +t.value; Store.saveSoon(); }
      else if (t.id === 'mpMiss') { st.settings.allowMissing = +t.value; Store.saveSoon(); }
      else if (t.id === 'mpCooks') { st.settings.prepCooks = t.value === 'auto' ? 'auto' : +t.value; Store.saveSoon(); }
      else if (t.id === 'rMode') { this._rf.mode = t.value; this._rf.limit = 40; refresh(); }
      else if (t.id === 'rSort') { this._rf.sort = t.value; this._rf.limit = 40; refresh(); }
      else if (t.dataset.t) { const v = Math.round(+t.value); if (v > 0) { st.targets[t.dataset.t] = v; Store.saveSoon(); } }
      else if (t.dataset.p) { const k = t.dataset.p; st.profile[k] = ['sex', 'goal'].includes(k) ? t.value : +t.value; Store.saveSoon(); }
      else if (t.id === 'theme') { st.settings.theme = t.value; App.applyTheme(); Store.saveSoon(); }
    });
    el.addEventListener('input', e => {
      const t = e.target;
      const refocus = id => { const q = document.getElementById(id); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } };
      if (t.id === 'pQ') { this._pq = t.value; clearTimeout(this._t); this._t = setTimeout(() => { refresh(); refocus('pQ'); }, 250); }
      if (t.id === 'rQ') { this._rf.q = t.value; this._rf.limit = 40; clearTimeout(this._t); this._t = setTimeout(() => { refresh(); refocus('rQ'); }, 300); }
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.id === 'sNew') el.querySelector('[data-sadd]').click();
      if (e.key === 'Enter' && e.target.id === 'pList' && !e.shiftKey) { e.preventDefault(); el.querySelector('[data-padd]').click(); }
    });
  }
};

function setMeal(date, slot, recipeId, toast) {
  const st = Store.state;
  if (!st.mealPlan) st.mealPlan = { createdAt: new Date().toISOString(), allowMissing: st.settings.allowMissing, mode: 'unique', days: [] };
  let d = st.mealPlan.days.find(x => x.date === date);
  if (!d) {
    d = { date, portion: 1, meals: SLOTS.map(s => ({ slot: s.id, recipeId: null, suggestions: [] })) };
    st.mealPlan.days.push(d);
    st.mealPlan.days.sort((a, b) => (a.date < b.date ? -1 : 1));
  }
  const m = d.meals.find(x => x.slot === slot);
  const r = Food.get(recipeId);
  m.recipeId = recipeId;
  m.missing = r ? Food.status(r).missing.map(x => x.id) : [];
  delete m.suggestions;
  delete m.prep; // ręczna zmiana jednego dnia odłącza go od gotowania na zapas
  Store.save();
  if (toast) UI.toast(`Ustawiono jako ${slotName(slot).toLowerCase()} na dziś`);
  App.refresh();
}

function chooseRecipeModal(slot, onPick, opts) {
  const prep = !!(opts && opts.prep);
  const m = UI.modal(`<h3>${esc(slotName(slot))} – wybierz ${prep ? 'danie na zapas' : 'przepis'}</h3>${prep ? '<p class="muted" style="font-size:13px;margin-top:-6px">Pokazuję dania, które dobrze znoszą kilka dni w lodówce.</p>' : ''}<div class="search mb"><input type="search" id="crQ" placeholder="Szukaj…"></div><div class="scroll" id="crL" style="max-height:60vh"></div>`, { wide: true });
  const L = m.el.querySelector('#crL');
  const all = Food.candidates(slot).filter(x => !prep || x.r.tags.includes('prep'));
  const draw = q => {
    const ql = plain(q);
    L.innerHTML = all.filter(x => !ql || plain(x.r.name + ' ' + x.r.desc).includes(ql)).slice(0, 80).map(x => `<div class="li"><div class="grow"><span>${Food.isFav(x.r.id) ? '⭐ ' : ''}${esc(x.r.name)}</span>
      <small>${fmt(x.r.kcal)} kcal · B ${fmt(x.r.p)} g · ${x.st.lacking ? '<span style="color:var(--danger)">brakuje: ' + esc([...x.st.missing, ...x.st.short].map(i => Ingredients.name(i.ownedId || i.id)).join(', ')) + '</span>' : '<span style="color:var(--accent)">masz wszystko</span>'}</small></div>
      <button class="btn small diet" data-cr="${x.r.id}">Wybierz</button></div>`).join('');
  };
  draw('');
  m.el.querySelector('#crQ').addEventListener('input', e => draw(e.target.value));
  L.addEventListener('click', e => { const b = e.target.closest('[data-cr]'); if (b) { m.close(); onPick(b.dataset.cr); } });
}

/* Szczegóły przepisu: makro na porcję, składniki z ilościami, sposób przygotowania */
function recipeInfoModal(id, portion) {
  const st = Store.state;
  const r = Food.get(id);
  if (!r) return;
  let k = portion || 1;
  const src = r.src === 'user' ? '✍️ Twój przepis' : r.src === 'plan' ? '⚡ Szybki posiłek z planu – kalorie i makro z planu' : '';
  const m = UI.modal('<div id="riBody"></div>', { wide: true, noFocus: true });
  const body = m.el.querySelector('#riBody');
  const steps = recipeSteps(r);
  const extras = recipeExtras(r);
  const basics = recipeBasics(r).filter(b => !extras.some(t => plain(t).includes(plain(b))));
  const draw = () => {
    const s = Food.status(r, null, k);
    const lacking = [...s.missing, ...s.short];
    const mac = { kcal: r.kcal * k, p: r.p * k, c: r.c * k, f: r.f * k };
    const ingRow = it => {
      const has = s.have.find(h => h.id === it.id);
      const sh = s.short.find(h => h.id === it.id);
      const mi = s.missing.find(h => h.id === it.id);
      const [ico, note] = has ? ['✅', 'masz'] : sh ? ['⚠️', `za mało – masz ${Ingredients.fmtQty(sh.have, (Ingredients.get(sh.ownedId) || {}).unit || sh.unit)}`] : mi ? ['🛒', 'brakuje'] : ['➖', 'opcjonalnie'];
      const name = Ingredients.name(it.id) + (it.alt.length ? ' / ' + it.alt.map(a => Ingredients.name(a)).join(' / ') : '');
      return `<div class="li"><span class="ico">${ico}</span><div class="grow"><span>${esc(name)}</span><small>${esc(note)}</small></div>
        <span class="badge">${it.qty != null ? esc(Ingredients.fmtQty(it.qty * k, it.unit)) : 'wg uznania'}</span></div>`;
    };
    body.innerHTML = `<h3 style="margin-right:30px">${esc(r.name)}</h3>
      <div class="row" style="gap:6px;margin:-4px 0 12px">
        <span class="badge diet">${SLOTS.find(x => x.id === r.cat).icon} ${esc(slotName(r.cat))}</span>${r.time ? `<span class="badge">⏱ ${esc(r.time)}</span>` : ''}
        ${r.tags.map(t => `<span class="badge ok">${esc((RECIPE_TAGS.find(x => x[0] === t) || [, t])[1])}</span>`).join('')}<span class="faint" style="font-size:12.5px">${src}</span></div>
      <div class="row between"><div class="chips">${[[0.5, '½ porcji'], [1, '1 porcja'], [1.5, '1,5 porcji'], [2, '2 porcje']].map(([v, n]) => `<span class="chip ${k === v ? 'on' : ''}" data-rip="${v}">${n}</span>`).join('')}</div>
        <button class="btn small ghost" data-rifav>${Food.isFav(r.id) ? '⭐ W ulubionych' : '☆ Do ulubionych'}</button></div>
      <div class="ri-mac mt"><div><b>${r.autoMacro ? '≈' : ''}${fmt(mac.kcal)}</b><span>kcal</span></div><div><b>${fmt(mac.p)} g</b><span>białko</span></div><div><b>${fmt(mac.c)} g</b><span>węglowodany</span></div><div><b>${fmt(mac.f)} g</b><span>tłuszcz</span></div></div>
      ${r.autoMacro ? '<p class="faint" style="font-size:12.5px;margin:6px 0 0">Kalorie i makro wyliczone ze składników – to szacunek (zwykle ±15%).</p>' : ''}
      <div class="grid g2 mt" style="align-items:start">
        <div><h4 style="margin:0 0 6px">🧺 Składniki</h4><div class="list">${r.ings.map(ingRow).join('')}${extras.map(t => `<div class="li"><span class="ico">▫️</span><div class="grow"><span>${esc(t)}</span><small>sprawdź, czy masz</small></div></div>`).join('')}</div>${!r.ings.length && !extras.length ? `<p class="muted">${esc(r.desc)}</p>` : ''}${basics.length ? `<p class="faint" style="font-size:12.5px;margin:8px 0 0">Do doprawienia: ${esc(basics.join(' i '))}.</p>` : ''}
          ${lacking.length ? `<button class="btn small mt" data-rishop>🛒 Dodaj brakujące do zakupów (${lacking.length})</button>` : ''}</div>
        <div><div class="row between" style="margin:0 0 6px"><h4 style="margin:0">👨‍🍳 Jak zrobić</h4>${steps.length ? `<button class="btn small diet" data-cook="${esc(r.id)}" data-cpor="${k}">▶ Gotuj krok po kroku</button>` : ''}</div>
          ${steps.length ? `<ol class="ri-steps">${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${tipsHtml(r)}` : `<p class="muted" style="font-size:14px">${esc(r.desc)}</p>`}</div>
      </div>
      <div class="row end mt"><button class="btn ghost" data-close>Zamknij</button><button class="btn diet" data-riplan>📅 Do planu dziś</button></div>`;
  };
  draw();
  body.addEventListener('click', e => {
    const t = e.target.closest('[data-rip],[data-rifav],[data-rishop],[data-riplan]');
    if (!t) return;
    const ds = t.dataset;
    if (ds.rip) { k = +ds.rip; draw(); }
    else if (ds.rifav != null) { if (st.favorites[r.id]) delete st.favorites[r.id]; else st.favorites[r.id] = true; Store.saveSoon(); draw(); App.refresh(); }
    else if (ds.rishop != null) {
      const s = Food.status(r, null, k);
      let n = 0;
      for (const it of [...s.missing, ...s.short]) {
        const ingId = it.ownedId || it.id;
        if (st.shopping.some(x => x.ingId === ingId && !x.done)) continue;
        const ing = Ingredients.get(ingId);
        let qty = it.qty != null && ing ? Ingredients.convert(it.qty * k, it.unit, ing.unit, ingId) : null;
        if (it.need != null) qty = Math.max(0, it.need - it.have);
        st.shopping.push({ id: uid('s'), name: Ingredients.name(ingId), ingId, qty: qty != null ? Math.round(qty) : null, unit: ing ? ing.unit : null, done: false });
        n++;
      }
      Store.save(); UI.toast(n ? `Dodano ${n} ${plural(n, 'produkt', 'produkty', 'produktów')} do listy zakupów 🛒` : 'Wszystko już jest na liście zakupów');
    }
    else if (ds.riplan != null) { m.close(); setMeal(D.today(), r.cat, r.id, true); }
  });
}

function unknownIngredientsModal(names) {
  const st = Store.state;
  const m = UI.modal(`<h3>Nowe produkty</h3><p class="muted">${names[0] ? 'Tych produktów nie rozpoznałem. Dodać je jako Twoje własne składniki?' : 'Dodaj produkt, którego nie ma na liście.'}</p>
    <div id="unk">${names.map((n, i) => `<div class="row nowrap mb"><input type="text" data-un="${i}" value="${esc(n.replace(/\d+[\s,.]*(kg|g|ml|l|szt\.?)?/gi, '').trim())}" placeholder="Nazwa produktu">
      <select data-uu="${i}" style="width:110px"><option value="g">gramy</option><option value="ml">ml</option><option value="szt">sztuki</option></select></div>`).join('')}</div>
    <div class="row end"><button class="btn ghost" data-close>Pomiń</button><button class="btn diet" id="unkSave">Dodaj do kuchni</button></div>`);
  m.el.querySelector('#unkSave').onclick = () => {
    m.el.querySelectorAll('[data-un]').forEach(inp => {
      const name = inp.value.trim();
      if (!name) return;
      const unit = m.el.querySelector(`[data-uu="${inp.dataset.un}"]`).value;
      const id = 'c_' + plain(name).replace(/[^a-z0-9]+/g, '_').slice(0, 30);
      if (!st.customIngredients.find(c => c.id === id)) st.customIngredients.push({ id, name: name[0].toUpperCase() + name.slice(1), unit, pieceG: 100 });
      st.pantry[id] = { qty: null };
    });
    Ingredients.build(st.customIngredients); Food.invalidate(); Store.save(); m.close(); App.refresh();
  };
}

function recipeModal() {
  const st = Store.state;
  const m = UI.modal(`<h3>Nowy przepis</h3>
    <label class="field"><span>Nazwa</span><input type="text" id="rnName" placeholder="np. Jajecznica z pomidorami"></label>
    <div class="grid g4" style="grid-template-columns:1fr 1fr">
      <label class="field"><span>Posiłek</span><select id="rnCat">${SLOTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label>
      <label class="field"><span>Czas</span><input type="text" id="rnTime" placeholder="np. 10 min"></label></div>
    <label class="field"><span>Składniki z ilościami (oddzielaj znakiem „+”)</span><textarea id="rnDesc" rows="3" placeholder="4 jajka + 2 pomidory + 10g masła + 2 kromki chleba"></textarea></label>
    <div class="chips mb" id="rnIngs"></div>
    <label class="field"><span>Jak zrobić (opcjonalnie) – każdy krok w osobnej linii</span><textarea id="rnSteps" rows="4" placeholder="Roztrzep jajka ze szczyptą soli.
Podsmaż pomidory na maśle 2 min.
Wlej jajka i mieszaj na małym ogniu, aż się zetną."></textarea></label>
    <p class="faint" style="font-size:12.5px;margin:0 0 6px">Kalorie i makro policzę sam ze składników – wpisz je tylko, jeśli znasz dokładne wartości.</p>
    <div class="grid g4" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <label class="field"><span>Kcal</span><input type="number" id="rnK" placeholder="auto"></label><label class="field"><span>Białko</span><input type="number" id="rnP" placeholder="auto"></label>
      <label class="field"><span>Węgle</span><input type="number" id="rnC" placeholder="auto"></label><label class="field"><span>Tłuszcz</span><input type="number" id="rnF" placeholder="auto"></label></div>
    <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn diet" id="rnSave">Zapisz przepis</button></div>`, { wide: true });
  const ings = m.el.querySelector('#rnIngs');
  m.el.querySelector('#rnDesc').addEventListener('input', e => {
    const list = Ingredients.parse(e.target.value);
    ings.innerHTML = list.length ? '<span class="muted" style="font-size:12.5px">Rozpoznane składniki:</span> ' + list.map(i => `<span class="chip ${st.pantry[i.id] ? 'have' : ''}" style="cursor:default;font-size:12px;padding:3px 9px">${esc(Ingredients.name(i.id))}${i.qty != null ? ' · ' + esc(Ingredients.fmtQty(i.qty, i.unit)) : ''}</span>`).join('') : '';
    const mac = Ingredients.macros(list);
    [['#rnK', mac.kcal], ['#rnP', mac.p], ['#rnC', mac.c], ['#rnF', mac.f]].forEach(([sel, v]) => { m.el.querySelector(sel).placeholder = list.length ? '≈ ' + v : 'auto'; });
  });
  m.el.querySelector('#rnSave').onclick = () => {
    const name = m.el.querySelector('#rnName').value.trim();
    const desc = m.el.querySelector('#rnDesc').value.trim();
    if (!name || !desc) { UI.toast('Podaj nazwę i składniki', 'info'); return; }
    st.customRecipes.push({ id: uid('r'), cat: m.el.querySelector('#rnCat').value, name, desc, time: m.el.querySelector('#rnTime').value.trim(), steps: m.el.querySelector('#rnSteps').value.trim() || null,
      kcal: +m.el.querySelector('#rnK').value || 0, p: +m.el.querySelector('#rnP').value || 0, c: +m.el.querySelector('#rnC').value || 0, f: +m.el.querySelector('#rnF').value || 0, src: 'user' });
    Food.invalidate(); Store.save(); m.close(); UI.toast('Przepis zapisany'); App.refresh();
  };
}

/* Plan posiłków wg ustawień (różne posiłki albo gotowanie na zapas) */
function planFromSettings() {
  const s = Store.state.settings;
  return Food.generatePlan({ days: s.planDays, allowMissing: s.allowMissing, mode: s.planMode || 'unique', prepSlots: s.prepSlots || ['lunch', 'dinner'], cooks: s.prepCooks || 'auto' });
}

/* Ustaw danie dla całego gotowania na zapas (wszystkie dni tego bloku) */
function setPrepMeal(bi, slot, recipeId) {
  const mp = Store.state.mealPlan;
  const b = mp && mp.batches && mp.batches[bi];
  if (!b) return;
  const r = Food.get(recipeId);
  let pm = b.meals.find(x => x.slot === slot);
  if (pm) pm.recipeId = recipeId; else b.meals.push(pm = { slot, recipeId });
  for (const dt of b.dates) {
    const d = mp.days.find(x => x.date === dt);
    const m = d && d.meals.find(x => x.slot === slot);
    if (!m) continue;
    m.recipeId = recipeId; m.prep = bi;
    m.missing = r ? Food.status(r).missing.map(x => x.id) : [];
    delete m.suggestions;
  }
  Store.save(); App.refresh();
}

/* Wylosuj inne danie na zapas */
function rerollPrep(bi, slot) {
  const mp = Store.state.mealPlan;
  if (!mp || !mp.batches || !mp.batches[bi]) return;
  const used = new Set(mp.batches.flatMap(x => x.meals.map(y => y.recipeId)));
  const long = mp.batches[bi].dates.length > 2;
  let c = Food.candidates(slot, 9).filter(x => x.r.tags.includes('prep') && !used.has(x.r.id) && !(long && hasFish(x.r)));
  const ok = c.filter(x => x.st.lacking <= (mp.allowMissing ?? 1));
  c = ok.length ? ok : c.slice(0, 12);
  const pick = weightedPick(c, x => (Food.isFav(x.r.id) ? 3 : 1) / (1 + x.st.lacking));
  if (pick) setPrepMeal(bi, slot, pick.r.id);
  else UI.toast('Nie ma innych dań na zapas dla tego posiłku.', 'info');
}

/* „2 porcje”, „4,5 porcji” */
function porcjeTxt(x) {
  const n = Number.isInteger(x) ? plural(x, 'porcja', 'porcje', 'porcji') : 'porcji';
  return `${fmt(x, 1)} ${n}`;
}
