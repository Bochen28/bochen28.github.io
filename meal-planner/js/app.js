/* Start aplikacji, nawigacja, pierwsze uruchomienie. */

const App = {
  tab: 'plan',

  init() {
    Store.load();
    this.applyTheme();
    Ingredients.build(Store.state.customIngredients);
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => this.applyTheme());

    document.getElementById('nav').innerHTML = TABS.map(([id, icon, name]) => `<a href="#/${id}" data-r="${id}"><span>${icon}</span>${name}</a>`).join('');
    window.addEventListener('hashchange', () => this.render());
    // rozwijane kroki przepisu – zapamiętaj, które są otwarte
    document.addEventListener('toggle', e => {
      const d = e.target;
      if (d.matches && d.matches('details[data-sx]')) { if (d.open) OpenSteps.add(d.dataset.sx); else OpenSteps.delete(d.dataset.sx); }
    }, true);
    // szczegóły przepisu – kliknięcie nazwy posiłku w dowolnym miejscu
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-rinfo]');
      if (b) { e.preventDefault(); recipeInfoModal(b.dataset.rinfo, +b.dataset.rpor || 1); }
    });
    const incoming = /^#\/lista\/(.+)$/.exec(location.hash);
    if (incoming) this.receiveList(incoming[1]);
    else this.render();
    if (!Store.state.onboarded && !incoming && !/^#\/lista/.test(location.hash)) setTimeout(() => this.onboarding(), 150);

    // praca offline i instalacja jako aplikacja (tylko przez https / localhost)
    if ('serviceWorker' in navigator && /^https:|^http:\/\/localhost/.test(location.href)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  },

  /* Lista zakupów z komputera: zapisana w adresie (po „#”), więc nie trafia na serwer */
  async receiveList(code) {
    try {
      const list = await ListaTel.decode(decodeURIComponent(code));
      if (!list.items.length) throw new Error('pusta lista');
      Store.state.phoneList = { ...list, receivedAt: new Date().toISOString() };
      Store.save();
      UI.toast(`📱 Lista odebrana: ${list.items.length} ${plural(list.items.length, 'produkt', 'produkty', 'produktów')}. Zostaje w telefonie – działa też bez internetu.`);
    } catch (e) {
      console.error(e);
      UI.toast('Nie udało się odczytać listy z kodu. Spróbuj zeskanować go jeszcze raz.', 'error');
    }
    history.replaceState(null, '', location.pathname + location.search + '#/lista');
    this.render();
  },

  applyTheme() {
    const t = Store.state.settings.theme;
    const light = t === 'light' || (t !== 'dark' && matchMedia('(prefers-color-scheme: light)').matches);
    document.documentElement.classList.toggle('light', light);
    document.querySelector('meta[name="theme-color"]').content = light ? '#f3f5f8' : '#0e1116';
  },

  render(keepScroll) {
    let h = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    if (h === 'lista') {
      // nowa lista w adresie (np. drugi skan, gdy planer jest już otwarty)
      const m = /^#\/lista\/(.+)$/.exec(location.hash);
      if (m) { this.receiveList(m[1]); return; }
      h = 'zakupy';
    }
    const tab = TABS.some(x => x[0] === h) ? h : 'plan';
    this.tab = tab;
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === tab));
    const cur = document.querySelector(`#nav a[data-r="${tab}"]`);
    if (cur && !keepScroll) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const old = document.getElementById('view');
    const fresh = old.cloneNode(false);
    const y = window.scrollY;
    // przewijane listy wewnątrz widoku (np. produkty w kuchni) – zapamiętaj ich pozycję
    const inner = keepScroll ? [...old.querySelectorAll('.scroll')].map(s => s.scrollTop) : [];
    try {
      fresh.innerHTML = Planer.render(tab);
    } catch (e) {
      console.error(e);
      fresh.innerHTML = `<div class="card"><h2>Ups, coś poszło nie tak</h2><p class="muted">${esc(e.message)}</p></div>`;
    }
    old.replaceWith(fresh);
    Planer.bind(fresh);
    window.scrollTo(0, keepScroll ? y : 0);
    if (inner.length) fresh.querySelectorAll('.scroll').forEach((s, i) => { if (inner[i]) s.scrollTop = inner[i]; });
  },

  refresh() { this.render(true); },

  /* Pierwsze uruchomienie – 2 krótkie kroki: cele i kuchnia */
  onboarding() {
    const st = Store.state;
    let step = 0;
    const m = UI.modal('<div id="ob"></div>', { wide: true, noFocus: true, onClose: () => { st.onboarded = true; Store.save(); this.refresh(); } });
    const box = m.el.querySelector('#ob');
    const p = st.profile;
    const opt = (v, n, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${n}</option>`;
    const draw = () => {
      const dots = `<div class="steps-dots">${[0, 1].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;
      if (step === 0) {
        box.innerHTML = `${dots}<h2>👋 Planer posiłków</h2>
          <p class="muted">Wpisujesz, co masz w kuchni, a planer układa posiłki na 1–7 dni pod Twoje kalorie i białko – z ${fmt(builtInRecipeCount())} przepisów, także w trybie gotowania na zapas, z gotową listą zakupów. Najpierw policzmy Twój dzienny cel.</p>
          <div class="grid g4" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px">
            <label class="field"><span>Wzrost (cm)</span><input type="number" inputmode="numeric" id="obH" value="${p.height}"></label>
            <label class="field"><span>Waga (kg)</span><input type="number" step="0.1" inputmode="decimal" id="obW" value="${p.weight}"></label>
            <label class="field"><span>Wiek</span><input type="number" inputmode="numeric" id="obA" value="${p.age}"></label>
          </div>
          <div class="grid g4" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px">
            <label class="field"><span>Płeć</span><select id="obS">${opt('m', 'Mężczyzna', p.sex)}${opt('f', 'Kobieta', p.sex)}</select></label>
            <label class="field"><span>Cel</span><select id="obG">${opt('cut', 'Redukcja (chudnięcie)', p.goal)}${opt('keep', 'Utrzymanie wagi', p.goal)}${opt('mass', 'Budowa masy', p.goal)}</select></label>
          </div>
          <label class="field"><span>Aktywność</span><select id="obAct">${[[1.2, 'Mało ruchu (praca siedząca)'], [1.375, 'Lekka (1–3 treningi w tygodniu)'], [1.55, 'Średnia (3–5 treningów)'], [1.725, 'Wysoka (6–7 treningów)'], [1.9, 'Bardzo wysoka (praca fizyczna + treningi)']].map(([v, l]) => opt(v, l, p.activity)).join('')}</select></label>
          <p class="faint" style="font-size:12.5px">Znasz już swoje liczby? Wpiszesz je później w zakładce „Cele i ustawienia”. Dane zostają tylko w tej przeglądarce.</p>
          <div class="row end"><button class="btn diet big" data-next>Dalej →</button></div>`;
      } else {
        const t = st.targets;
        box.innerHTML = `${dots}<h2>🧺 Co masz teraz w kuchni?</h2>
          <p class="muted">Twój cel: <b>${fmt(t.kcal)} kcal</b>, <b>${t.protein} g białka</b>, ${t.carbs} g węglowodanów, ${t.fat} g tłuszczu dziennie.</p>
          <p class="muted">Wpisz produkty po przecinku – ilości są opcjonalne. Możesz to też pominąć i uzupełnić później w zakładce „Moja kuchnia”.</p>
          <textarea id="obPantry" rows="4" placeholder="np. jajka 10, mleko 2l, płatki owsiane, banany 4, pierś z kurczaka 500g, ryż, twaróg, chleb"></textarea>
          <div class="row between mt"><button class="btn ghost" data-back>← Wstecz</button><button class="btn diet big" data-finish>Ułóż mój plan 🎲</button></div>`;
      }
      const next = box.querySelector('[data-next]');
      if (next) next.onclick = () => {
        p.height = +box.querySelector('#obH').value || p.height;
        p.weight = +box.querySelector('#obW').value || p.weight;
        p.age = +box.querySelector('#obA').value || p.age;
        p.sex = box.querySelector('#obS').value;
        p.goal = box.querySelector('#obG').value;
        p.activity = +box.querySelector('#obAct').value;
        Object.assign(st.targets, targetsFromProfile(p));
        Store.save();
        step = 1; draw();
      };
      const back = box.querySelector('[data-back]');
      if (back) back.onclick = () => { step = 0; draw(); };
      const fin = box.querySelector('[data-finish]');
      if (fin) fin.onclick = () => {
        const txt = box.querySelector('#obPantry').value;
        if (txt.trim()) {
          const res = Ingredients.parseList(txt);
          for (const r of res.recognized) st.pantry[r.id] = { qty: r.qty };
          if (res.unknown.length) UI.toast('Nie rozpoznano: ' + res.unknown.join(', ') + ' – dodasz je w „Moja kuchnia”.', 'info');
        }
        if (!Object.keys(st.pantry).length) st.settings.allowMissing = 9;
        st.mealPlan = planFromSettings();
        st.onboarded = true;
        Store.save();
        m.close();
        location.hash = '#/plan';
        UI.toast('Plan gotowy! 🎲 Kliknij nazwę posiłku, żeby zobaczyć przepis.');
      };
    };
    draw();
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
