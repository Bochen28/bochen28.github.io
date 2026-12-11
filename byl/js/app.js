/* Start aplikacji, nawigacja, pierwsze uruchomienie, przypomnienia. */

const TIPS = [
  ['Nie opuszczaj 2 dni z rzędu', 'Jeden gorszy dzień to nic. Ważne, żeby jutro wrócić na 100% – bez odrabiania na siłę i bez poczucia winy.'],
  ['Zrób mniej, ale codziennie', 'Pięć minut każdego dnia buduje nawyk szybciej niż godzina raz w tygodniu.'],
  ['Najpierw najtrudniejsze', 'Zrób najważniejszą rzecz dnia, zanim otworzysz media społecznościowe.'],
  ['Patrz na średnią, nie na jeden dzień', 'Waga, nastrój i energia skaczą. Liczy się trend z całego tygodnia.'],
  ['Przygotuj otoczenie', 'Hantle na widoku, woda na biurku, telefon w drugim pokoju – łatwiej o dobre wybory.'],
  ['Sen to trening', 'Mięśnie i głowa regenerują się w nocy. 7–8 godzin snu to część planu, nie luksus.'],
  ['Zapisuj, co działa', 'Krótki wpis w dzienniku wieczorem pokazuje postęp, którego na co dzień nie widać.'],
  ['Oddech na stres', 'Kiedy rośnie napięcie: 4 sekundy wdech, 4 pauza, 4 wydech, 4 pauza. Trzy minuty wystarczą.'],
  ['Białko w każdym posiłku', 'Łatwiej dobić cel dzienny, gdy każdy posiłek ma porządne źródło białka.'],
  ['Postęp > perfekcja', 'Jedno powtórzenie więcej niż w zeszłym tygodniu to wygrana.'],
  ['Wdzięczność zmienia perspektywę', 'Trzy małe rzeczy, za które jesteś wdzięczny, przestawiają uwagę na to, co dobre.'],
  ['Ruch poprawia głowę', 'Szybki spacer to jeden z najprostszych sposobów na lepszy nastrój i koncentrację.'],
  ['Zostaw 2 powtórzenia w zapasie', 'Nie musisz trenować do upadku. Regularność i technika budują siłę bezpieczniej.'],
  ['Planuj jedzenie z wyprzedzeniem', 'Gdy plan posiłków jest gotowy, nie musisz codziennie podejmować decyzji, co zjeść.'],
  ['Jedna rzecz naraz', 'Wielozadaniowość męczy. Wybierz jedno zadanie i daj mu pełne 25 minut.']
];

const App = {
  route: ['dzis'],

  async init() {
    Store.load();
    this.applyTheme();
    Sync.loadMeta();
    Sync.paint();
    // wersja online (telefon) zapamiętuje się jako aplikacja i działa bez internetu
    if (!PC_APP && 'serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
    const first = this.parseHash();
    let code = null;
    if (first[0] === 'polacz') {
      if (!Sync.on()) { this.connectScreen(first[1]); return; }
      // już połączone – nowy kod QR może mieć nowy klucz dostępu
      code = first[1];
      history.replaceState(null, '', location.pathname + location.search + '#/dzis');
    }
    if (Sync.on()) {
      this.loadingScreen('☁️ Pobieram najnowsze dane…');
      await Sync.start();
    } else if (!PC_APP && !Store.state.onboarded && !localStorage.getItem('byl.bezSync')) {
      this.connectScreen();
      return;
    }
    const st = Store.state;
    if (!st.excel && typeof EXCEL_WBUDOWANY !== 'undefined') {
      try {
        st.excel = await Excel.importFile(Excel.base64ToBuffer(EXCEL_WBUDOWANY.dane), EXCEL_WBUDOWANY.nazwa);
        this.applyExcel(st.excel, true);
        if (EXCEL_WBUDOWANY.cele) Object.assign(st.targets, EXCEL_WBUDOWANY.cele);
        if (EXCEL_WBUDOWANY.profil) Object.assign(st.profile, EXCEL_WBUDOWANY.profil);
      } catch (e) {
        console.error(e);
        UI.toast('Nie udało się wczytać danych z Excela: ' + e.message, 'error');
      }
    }
    if (!st.workoutPlan && st.excel) st.workoutPlan = PlanGen.fromExcel(st.excel.planRows);
    Training.rebuildExercises();
    Ingredients.build(st.customIngredients);
    Store.save();

    window.addEventListener('hashchange', () => this.render());
    // rozwijane kroki przepisu – zapamiętaj, które są otwarte
    document.addEventListener('toggle', e => {
      const d = e.target;
      if (d.matches && d.matches('details[data-sx]')) { if (d.open) OpenSteps.add(d.dataset.sx); else OpenSteps.delete(d.dataset.sx); }
    }, true);
    // szczegóły przepisu – kliknięcie nazwy posiłku w dowolnym miejscu
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-rinfo]');
      if (b) { e.preventDefault(); recipeInfoModal(b.dataset.rinfo, +b.dataset.rpor || 1); return; }
      const k = e.target.closest('[data-kcaladj]');
      if (k) {
        const st = Store.state, delta = +k.dataset.kcaladj;
        st.targets.kcalAdjust = { date: D.today(), delta, kcal: st.targets.kcal, carbs: st.targets.carbs };
        st.targets.kcal += delta;
        st.targets.carbs = Math.max(50, st.targets.carbs + Math.round(delta / 4));
        st.targets.kcalAdjustedAt = D.today();
        Store.save(); UI.toast(`Nowy cel: ${fmt(st.targets.kcal)} kcal dziennie (węglowodany ${delta > 0 ? '+' : ''}${Math.round(delta / 4)} g). Sprawdzę znowu za 2 tygodnie.`);
        this.refresh();
      }
      if (e.target.closest('[data-kcalundo]')) {
        const st = Store.state, a = st.targets.kcalAdjust;
        if (a) { st.targets.kcal = a.kcal; st.targets.carbs = a.carbs; }
        delete st.targets.kcalAdjust; delete st.targets.kcalAdjustedAt;
        Store.save(); UI.toast(`Przywrócono cel ${fmt(st.targets.kcal)} kcal.`); this.refresh();
      }
      if (e.target.closest('[data-kcalsnooze]')) {
        Store.state.targets.kcalSnooze = D.today(); Store.save();
        UI.toast('Dobrze – przypomnę za tydzień. Podpowiedź zostaje w zakładce Postępy.', 'info'); this.refresh();
      }
    });
    this._ready = true;
    this.render();
    if (!st.onboarded) setTimeout(() => this.onboarding(), 200);
    this.startTicker();
    Sync.paint();
    if (code) this.applyCode(code);
  },

  /* Kod QR otwarty na urządzeniu, które już jest połączone: zaktualizuj klucz dostępu */
  async applyCode(code) {
    const c = Sync.parseCode('#/polacz/' + code);
    if (!c) { UI.toast('Ten kod jest niepełny albo uszkodzony – zeskanuj go jeszcze raz.', 'error'); return; }
    if (c.repo.toLowerCase() !== Sync.repo().toLowerCase()) { UI.toast('To urządzenie jest połączone z innym repozytorium. Odłącz je w Ustawieniach, żeby połączyć z nowym.', 'error'); return; }
    if (c.token === Sync.meta.cfg.token) { UI.toast('To urządzenie jest już połączone z Twoimi danymi.', 'info'); return; }
    try { await Sync.updateToken(c.token); UI.toast('Zaktualizowano klucz dostępu 🔑'); this.refresh(); }
    catch (e) { UI.toast(e.message, 'error'); }
  },

  loadingScreen(msg) {
    document.getElementById('view').innerHTML = `<div class="connect"><div class="card center"><img class="connect-logo" src="img/ikona.png" alt=""><p>${esc(msg)}</p></div></div>`;
  },

  /* Telefon: połączenie z danymi z komputera (kod QR z Ustawień na komputerze albo ręcznie) */
  connectScreen(code) {
    document.body.classList.add('connect-only');
    if (!this._connHash) {
      this._connHash = true;
      window.addEventListener('hashchange', () => { const r = this.parseHash(); if (!this._ready && r[0] === 'polacz' && r[1]) this.connectScreen(r[1]); });
    }
    // klucz z linku nie powinien zostać w pasku adresu
    history.replaceState(null, '', location.pathname + location.search + '#/polacz');
    const view = document.getElementById('view');
    const iosApp = /iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.standalone;
    const show = err => {
      view.innerHTML = `<div class="connect"><div class="card">
        <div class="connect-head"><img class="connect-logo" src="img/ikona.png" alt=""><div><h1>Better Your Life</h1><p class="muted">ciało · dieta · umysł</p></div></div>
        <h2>📱 Połącz z komputerem</h2>
        ${err ? `<div class="exp-warn">⚠️ ${esc(err)}</div>` : ''}
        ${iosApp ? `<p class="muted">Na iPhonie aplikacja z ekranu początkowego ma osobną pamięć niż Safari. Otwórz Better Your Life w Safari → <b>Ustawienia → Telefon i synchronizacja → „Kopiuj link połączenia”</b> i wklej go poniżej.</p>`
          : `<ol class="qr-how">
          <li>Na komputerze otwórz Better Your Life → <b>Ustawienia → 📱 Telefon i synchronizacja</b>.</li>
          <li>Kliknij <b>„Pokaż kod QR”</b> i zeskanuj go aparatem telefonu.</li>
          <li>Twoje dane pojawią się tutaj. Potem dodaj stronę do ekranu głównego – będzie jak aplikacja.</li></ol>`}
        <details class="mt" ${iosApp || err ? 'open' : ''}><summary>Wpisz dane ręcznie</summary>
          <label class="field mt"><span>Link połączenia albo klucz dostępu</span><input id="cTok" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://…#/polacz/… albo github_pat_…"></label>
          <label class="field"><span>Repozytorium (gdy wklejasz sam klucz)</span><input id="cRepo" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="nazwa-konta/byl-dane"></label>
          <button class="btn primary" data-cgo>Połącz</button>
        </details>
        <p class="faint mt" style="font-size:12.5px">Nie masz komputera z aplikacją? <button class="linkbtn" data-cskip>Używaj tylko na tym urządzeniu</button></p>
      </div></div>`;
      view.querySelector('[data-cgo]').onclick = () => {
        const tok = view.querySelector('#cTok').value.trim();
        const c = Sync.parseCode(tok);
        go(c ? c.repo : view.querySelector('#cRepo').value, c ? c.token : tok);
      };
      view.querySelector('[data-cskip]').onclick = () => { localStorage.setItem('byl.bezSync', '1'); history.replaceState(null, '', location.pathname + location.search + '#/dzis'); location.reload(); };
    };
    const go = async (repo, token) => {
      if (Store.state.onboarded && !(await UI.confirm('Na tym urządzeniu są już jakieś dane. Zastąpić je danymi z komputera?', 'Zastąp'))) { show(); return; }
      this.loadingScreen('☁️ Łączę i pobieram Twoje dane…');
      try {
        await Sync.connect(repo, token, 'adopt');
        localStorage.removeItem('byl.bezSync');
        history.replaceState(null, '', location.pathname + location.search + '#/dzis');
        location.reload();
      } catch (e) { console.error(e); show(e.message); }
    };
    const c = code ? Sync.parseCode('#/polacz/' + code) : null;
    if (code && !c) show('Ten kod jest niepełny albo uszkodzony. Zeskanuj go jeszcze raz.');
    else if (c) go(c.repo, c.token);
    else show();
  },

  /* Pierwsze wczytanie Excela: cele, profil, ulubione */
  applyExcel(x, first) {
    const st = Store.state;
    if (x.targets && x.targets.kcal) Object.assign(st.targets, x.targets);
    if (first && x.profile) {
      if (x.profile.height) st.profile.height = x.profile.height;
      if (x.profile.weight) st.profile.weight = x.profile.weight;
    }
    for (const r of x.recipes) if (r.fav) st.favorites[r.id] = true;
    Food.invalidate();
  },

  applyTheme() {
    document.documentElement.classList.toggle('light', Store.state.settings.theme === 'light');
  },

  parseHash() {
    const h = (location.hash || '#/drzewo').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    return parts.length ? parts : ['drzewo'];
  },

  render(keepScroll) {
    const r = this.parseHash();
    // link z kodu QR otwarty w działającej aplikacji
    if (r[0] === 'polacz') {
      if (r[1] && !Sync.on()) { this._ready = false; this.connectScreen(r[1]); return; }
      history.replaceState(null, '', location.pathname + location.search + '#/dzis');
      if (r[1]) this.applyCode(r[1]);
      return this.render(keepScroll);
    }
    this.route = r;
    const name = Views[r[0]] ? r[0] : 'drzewo';
    const view = Views[name];
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === name));
    const old = document.getElementById('view');
    const fresh = old.cloneNode(false);
    const y = window.scrollY;
    // przewijane listy wewnątrz widoku (np. produkty w kuchni) – zapamiętaj ich pozycję
    const inner = keepScroll ? [...old.querySelectorAll('.scroll')].map(s => s.scrollTop) : [];
    try {
      fresh.innerHTML = view.render(r.slice(1));
    } catch (e) {
      console.error(e);
      fresh.innerHTML = `<div class="card"><h2>Ups, coś poszło nie tak</h2><p class="muted">${esc(e.message)}</p></div>`;
    }
    old.replaceWith(fresh);
    if (view.bind) view.bind(fresh, r.slice(1));
    window.scrollTo(0, keepScroll ? y : 0);
    if (inner.length) fresh.querySelectorAll('.scroll').forEach((s, i) => { if (inner[i]) s.scrollTop = inner[i]; });
    this.checkStage();
  },

  /* Powiadomienie, gdy drzewo wejdzie w nowy etap */
  checkStage() {
    try {
      const tr = Growth.tree();
      const G = Growth.compute();
      const S = Growth.stage(G.total);
      // kamienie milowe: przy pierwszym uruchomieniu tylko zapamiętaj stan, potem gratuluj nowych
      const MS = Growth.milestones(G);
      if (tr.ms == null) { tr.ms = MS.series.map(s => s.key + ':' + s.reached); Store.saveSoon(); }
      else {
        const was = Object.fromEntries(tr.ms.map(x => { const [k, n] = x.split(':'); return [k, +n]; }));
        const fresh = MS.series.filter(s => s.reached > (was[s.key] || 0));
        if (fresh.length) {
          tr.ms = MS.series.map(s => s.key + ':' + Math.max(s.reached, was[s.key] || 0)); Store.saveSoon();
          const s = fresh[0], lv = s.levels[s.reached - 1];
          setTimeout(() => { UI.toast(`✦ Kamień milowy: ${s.icon} ${s.say(lv)}! Nad drzewem zapaliła się nowa gwiazda.`); Sound.bell(); }, 900);
        }
      }
      if (tr.stage == null) { tr.stage = S.i; Store.saveSoon(); return; }
      if (S.i > tr.stage) {
        tr.stage = S.i; Store.saveSoon();
        setTimeout(() => { UI.toast(`${S.cur.icon} Twoje drzewo weszło w nowy etap: ${S.cur.name}!`); Sound.bell(); }, 500);
      }
    } catch (e) { console.error(e); }
  },

  refresh() { this.render(true); },

  tipOfDay() {
    const st = Store.state;
    const rules = (st.excel && st.excel.rules) || [];
    const all = [...rules.map(r => [r.title.replace(/^Zasada\s*/i, '').replace(/^['"„]|['"”]$/g, ''), r.text]), ...TIPS];
    const n = Math.floor(D.parse(D.today()).getTime() / 86400000);
    return all[n % all.length];
  },

  /* Kreator pierwszego uruchomienia – 3 proste kroki */
  onboarding() {
    const st = Store.state;
    let step = 0;
    const m = UI.modal('<div id="ob"></div>', { wide: true, noFocus: true, onClose: () => { st.onboarded = true; Store.save(); this.refresh(); } });
    const box = m.el.querySelector('#ob');
    const draw = () => {
      const dots = `<div class="steps-dots">${[0, 1, 2].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;
      if (step === 0) {
        box.innerHTML = `${dots}<h2>👋 Witaj w Better Your Life</h2>
          <p class="muted">${st.excel ? `Twój plik Excel został wczytany: ${st.excel.recipes.length} posiłków, plan treningowy na 7 dni i Twoje cele. Do tego aplikacja ma ${appRecipes().length} własnych przepisów.` : `Aplikacja ma ${appRecipes().length} przepisów, plany treningowe i proste nawyki na co dzień.`} Ustawmy jeszcze kilka rzeczy – zajmie to minutę.</p>
          <div class="grid g4">
            <label class="field"><span>Jak masz na imię?</span><input type="text" id="obName" value="${esc(st.profile.name)}" placeholder="np. Ania"></label>
            <label class="field"><span>Wzrost (cm)</span><input type="number" id="obH" value="${st.profile.height}"></label>
            <label class="field"><span>Waga (kg)</span><input type="number" step="0.1" id="obW" value="${st.profile.weight}"></label>
            <label class="field"><span>Cel</span><select id="obGoal">
              <option value="mass" ${st.profile.goal === 'mass' ? 'selected' : ''}>Budowa masy mięśniowej</option>
              <option value="keep" ${st.profile.goal === 'keep' ? 'selected' : ''}>Utrzymanie formy</option>
              <option value="cut" ${st.profile.goal === 'cut' ? 'selected' : ''}>Redukcja tkanki tłuszczowej</option></select></label>
          </div>
          <p class="muted">${st.excel ? 'Cele dzienne z Excela' : 'Cele dzienne na start'}: <b>${st.targets.kcal} kcal</b>, <b>${st.targets.protein} g białka</b>, ${st.targets.carbs} g węglowodanów, ${st.targets.fat} g tłuszczu. Zmienisz je w Ustawieniach.</p>
          <div class="row end"><button class="btn primary big" data-next>Dalej →</button></div>`;
      } else if (step === 1) {
        box.innerHTML = `${dots}<h2>🏋️ Jaki masz sprzęt?</h2>
          <p class="muted">Zaznacz wszystko, co masz. Gdy kupisz coś nowego, dodasz to w zakładce Trening → Sprzęt, a aplikacja dobierze nowe ćwiczenia.</p>
          <div class="grid g4" id="obEq">${EQUIPMENT.filter(e => !e.locked).map(e => `<div class="eq-card ${st.equipment.includes(e.id) ? 'on' : ''}" data-eq="${e.id}"><span class="e-ico">${e.icon}</span><div><b>${esc(e.name)}</b></div></div>`).join('')}</div>
          <div class="row between mt"><button class="btn ghost" data-back>← Wstecz</button><button class="btn primary big" data-next>Dalej →</button></div>`;
        box.querySelectorAll('[data-eq]').forEach(c => c.onclick = () => {
          const id = c.dataset.eq;
          const i = st.equipment.indexOf(id);
          if (i >= 0) st.equipment.splice(i, 1); else st.equipment.push(id);
          c.classList.toggle('on');
        });
      } else {
        box.innerHTML = `${dots}<h2>🥗 Co masz teraz w kuchni?</h2>
          <p class="muted">Wpisz produkty po przecinku – ilości są opcjonalne. Na tej podstawie ułożę plan posiłków. Możesz to też pominąć i uzupełnić później w zakładce Dieta → Moja kuchnia.</p>
          <textarea id="obPantry" rows="4" placeholder="np. jajka 10, mleko 2l, płatki owsiane, banany 4, pierś z kurczaka 500g, ryż, twaróg, chleb"></textarea>
          <p class="muted" style="font-size:13px">${PC_APP ? 'Aplikacja włączy się sama po uruchomieniu komputera. ' : ''}Dane zapisują się automatycznie.</p>
          <div class="row between mt"><button class="btn ghost" data-back>← Wstecz</button><button class="btn primary big" data-finish>Zaczynamy! 🚀</button></div>`;
      }
      const next = box.querySelector('[data-next]');
      if (next) next.onclick = () => {
        if (step === 0) {
          st.profile.name = box.querySelector('#obName').value.trim();
          st.profile.height = +box.querySelector('#obH').value || st.profile.height;
          st.profile.weight = +box.querySelector('#obW').value || st.profile.weight;
          st.profile.goal = box.querySelector('#obGoal').value;
        }
        step++; draw();
      };
      const back = box.querySelector('[data-back]');
      if (back) back.onclick = () => { step--; draw(); };
      const fin = box.querySelector('[data-finish]');
      if (fin) fin.onclick = () => {
        const txt = box.querySelector('#obPantry').value;
        if (txt.trim()) {
          const res = Ingredients.parseList(txt);
          for (const r of res.recognized) st.pantry[r.id] = { qty: r.qty };
          if (res.unknown.length) UI.toast('Nie rozpoznano: ' + res.unknown.join(', ') + ' – dodasz je w Moja kuchnia.', 'info');
          if (res.recognized.length) {
            st.mealPlan = Food.generatePlan({ days: st.settings.planDays, allowMissing: st.settings.allowMissing });
          }
        }
        if (st.workoutPlan && st.workoutPlan.type === 'excel') {
          const extra = st.equipment.filter(e => !['household', 'dumbbells', 'mat'].includes(e));
          if (extra.length) st.workoutPlan = PlanGen.generate('upper_lower', st.equipment);
        }
        st.onboarded = true;
        Store.save();
        m.close();
        UI.toast('Gotowe! Miłego dnia 💪');
      };
    };
    draw();
  },

  /* Przypomnienia raz dziennie: pora snu (30 min wcześniej) i niedzielne podsumowanie tygodnia */
  dailyReminders() {
    const st = Store.state, s = st.settings, today = D.today();
    const tb = minutesToBed();
    if (s.bedReminder && tb != null && tb <= 30 && tb > -60 && s.lastBedRemind !== today) {
      s.lastBedRemind = today; Store.saveSoon();
      UI.notice(`🌙 <b>${tb > 0 ? `Za ${tb} min pora snu (${esc(s.bedtime)}).` : 'Pora snu.'}</b><br>Odłóż telefon, przygaś światło. Spokojny oddech 4-7-8 pomaga zasnąć.`,
        [{ label: '🌙 Oddech 4-7-8', href: '#/umysl/oddech/sen', cls: 'mind' }], `Za ${Math.max(0, tb)} min pora snu – odłóż telefon i przygaś światło.`);
      Sound.soft();
      return;
    }
    const h = new Date().getHours();
    const ws = D.weekStart(today);
    if (s.sundayReminder && D.dow(today) === 6 && h >= 18 && h < 23 && !(st.reviews[ws] && st.reviews[ws].savedAt) && s.lastReviewRemind !== today) {
      s.lastReviewRemind = today; Store.saveSoon();
      UI.notice('📅 <b>Niedziela wieczór – podsumuj tydzień.</b><br>Liczby są już policzone, Ty odpowiadasz na 3 pytania (ok. 3 minuty, +2 pkt dla korzeni drzewa).',
        [{ label: 'Podsumuj tydzień →', href: '#/umysl/tydzien', cls: 'mind' }], 'Niedziela wieczór – czas na podsumowanie tygodnia (3 minuty).');
      Sound.soft();
    }
  },

  /* Co minutę: zmiana dnia, przypomnienia o wodzie, śnie i podsumowaniu tygodnia */
  startTicker() {
    let lastDay = D.today();
    let lastRemind = Date.now();
    setTimeout(() => this.dailyReminders(), 4000);
    setInterval(() => {
      const st = Store.state;
      if (D.today() !== lastDay) { lastDay = D.today(); this.refresh(); }
      this.dailyReminders();
      if (!st.settings.waterReminder) return;
      const h = new Date().getHours();
      if (h < 8 || h >= 22) return;
      if (Date.now() - lastRemind < st.settings.reminderEveryMin * 60000) return;
      const day = Store.day();
      const expected = st.targets.waterMl * clamp((h - 7) / 14, 0, 1);
      if ((day.waterMl || 0) < expected - 200) {
        lastRemind = Date.now();
        UI.toast(`💧 Czas na szklankę wody! Dziś: ${fmt((day.waterMl || 0) / 1000, 1)} / ${fmt(st.targets.waterMl / 1000, 1)} l`, 'info');
        sysNotify(`💧 Czas na szklankę wody! Dziś: ${fmt((day.waterMl || 0) / 1000, 1)} / ${fmt(st.targets.waterMl / 1000, 1)} l`);
        Sound.soft();
      }
    }, 60000);
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
