/* Ustawienia: profil, cele, Excel, kopie zapasowe, wygląd. */

Views.ustawienia = {
  render() {
    const st = Store.state;
    const p = st.profile, t = st.targets, s = st.settings;
    const x = st.excel;
    const snaps = Store.snapshots();
    const lastB = s.lastBackup ? D.diff(D.today(), D.key(s.lastBackup)) : null;
    return `<div class="page-head"><div><h1>⚙️ Ustawienia</h1><p>Wszystko zapisuje się automatycznie ${PC_APP ? 'na tym komputerze' : 'na tym urządzeniu'}${Sync.on() ? ' i synchronizuje między komputerem a telefonem' : ''}.</p></div></div>
    <div class="grid g2">
      ${syncCard()}
      <div class="card body"><h2>👤 Profil</h2>
        <div class="grid g4" style="grid-template-columns:repeat(3,1fr)">
          <label class="field"><span>Imię</span><input type="text" data-p="name" value="${esc(p.name)}"></label>
          <label class="field"><span>Wzrost (cm)</span><input type="number" data-p="height" value="${p.height}"></label>
          <label class="field"><span>Waga (kg)</span><input type="number" step="0.1" data-p="weight" value="${p.weight}"></label>
          <label class="field"><span>Wiek</span><input type="number" data-p="age" value="${p.age}"></label>
          <label class="field"><span>Płeć</span><select data-p="sex"><option value="m" ${p.sex === 'm' ? 'selected' : ''}>Mężczyzna</option><option value="f" ${p.sex === 'f' ? 'selected' : ''}>Kobieta</option></select></label>
          <label class="field"><span>Aktywność</span><select data-p="activity">${[[1.4, 'Niska'], [1.55, 'Średnia (3–4 treningi)'], [1.7, 'Wysoka'], [1.85, 'Bardzo wysoka']].map(([v, l]) => `<option value="${v}" ${+p.activity === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        </div>
        <label class="field"><span>Cel</span><select data-p="goal"><option value="mass" ${p.goal === 'mass' ? 'selected' : ''}>Budowa masy mięśniowej</option><option value="keep" ${p.goal === 'keep' ? 'selected' : ''}>Utrzymanie</option><option value="cut" ${p.goal === 'cut' ? 'selected' : ''}>Redukcja</option></select></label>
      </div>
      <div class="card diet"><div class="card-head"><h2>🎯 Cele dzienne</h2><button class="btn small" data-calc>🧮 Przelicz z profilu</button></div>
        <div class="grid g4" style="grid-template-columns:repeat(4,1fr)">
          <label class="field"><span>Kcal</span><input type="number" data-t="kcal" value="${t.kcal}"></label>
          <label class="field"><span>Białko (g)</span><input type="number" data-t="protein" value="${t.protein}"></label>
          <label class="field"><span>Węgle (g)</span><input type="number" data-t="carbs" value="${t.carbs}"></label>
          <label class="field"><span>Tłuszcz (g)</span><input type="number" data-t="fat" value="${t.fat}"></label>
          <label class="field"><span>Woda (ml)</span><input type="number" step="250" data-t="waterMl" value="${t.waterMl}"></label>
          <label class="field"><span>Sen (h)</span><input type="number" step="0.5" data-t="sleepH" value="${t.sleepH}"></label>
          <label class="field"><span>Kroki</span><input type="number" step="500" data-t="steps" value="${t.steps}"></label>
          <label class="field"><span>Zmiana wagi / tydz. (kg)</span><input type="number" step="0.05" data-t="weeklyGain" value="${t.weeklyGain}"></label>
        </div>
        ${x && x.targets ? `<p class="faint" style="font-size:12.5px;margin:0">Z Excela: ${x.targets.kcal} kcal · ${x.targets.protein} g B · ${x.targets.carbs} g W · ${x.targets.fat} g T <button class="linkbtn" data-excel-targets>przywróć</button></p>` : ''}
      </div>
      <div class="card blue"><h2>📗 Twój plik Excel</h2>
        ${x ? `<p>Wczytany: <b>${esc(x.fileName)}</b><br><small>${x.recipes.length} posiłków · ${x.planRows.length} pozycji planu treningowego · ${x.rules.length} zasad · wczytano ${esc(D.short(D.key(x.importedAt)))}</small></p>` : '<p class="muted">Nie wczytano pliku.</p>'}
        <p class="muted" style="font-size:13.5px">Jeśli zmienisz coś w Excelu (np. dodasz posiłki), wczytaj plik ponownie. Ulubione, kuchnia i historia zostają.</p>
        <div class="row"><button class="btn primary" data-import>📂 Wczytaj plik Excel…</button><button class="btn" data-export-csv>⬇ Eksport historii do Excela (CSV)</button></div></div>
      <div class="card"><h2>💾 Kopia zapasowa</h2>
        <p class="muted" style="font-size:13.5px">${PC_APP ? 'Dane są na tym komputerze (folder aplikacji).' : 'Dane są w pamięci tej przeglądarki.'}${Sync.on() ? ' Kopia jest też w Twoim repozytorium na GitHubie.' : ''} Raz na jakiś czas zapisz kopię – np. na pendrive lub w chmurze.
        ${lastB == null ? '<b>Nie zrobiłeś jeszcze kopii.</b>' : `Ostatnia kopia: ${lastB === 0 ? 'dziś' : lastB + ' dni temu'}.`}</p>
        <div class="row"><button class="btn primary" data-backup>⬇ Zapisz kopię (plik)</button><button class="btn" data-restore>⬆ Przywróć z pliku…</button></div>
        ${snaps.length ? `<p class="muted mt" style="font-size:13px">Automatyczne kopie dzienne: ${snaps.map(d => `<button class="linkbtn" data-snap="${d}">${esc(D.short(d))}</button>`).join(' · ')}</p>` : ''}</div>
      <div class="card mind"><h2>🎨 Wygląd i dźwięki</h2>
        <div class="stack">
          <label class="check"><input type="checkbox" data-s="themeLight" ${s.theme === 'light' ? 'checked' : ''}> Jasny motyw</label>
          <label class="check"><input type="checkbox" data-s="sound" ${s.sound ? 'checked' : ''}> Dźwięki (koniec przerwy, medytacja)</label>
          <label class="check"><input type="checkbox" data-s="waterReminder" ${s.waterReminder ? 'checked' : ''}> Przypominaj o piciu wody (8:00–22:00)</label>
          <label class="row"><span class="muted">Co ile minut:</span><input class="num" type="number" min="15" step="15" data-s="reminderEveryMin" value="${s.reminderEveryMin}"></label>
          <label class="check"><input type="checkbox" data-s="extraRecipes" ${s.extraRecipes !== false ? 'checked' : ''}> Przepisy wbudowane w aplikację (${appRecipes().length}) – oprócz tych z Excela</label>
        </div></div>
      <div class="card mind"><h2>🔔 Sen i przypomnienia</h2>
        <div class="stack">
          <label class="row"><span class="muted">Pora snu:</span><input type="time" data-s="bedtime" value="${esc(s.bedtime || '23:00')}" style="width:auto"></label>
          <label class="check"><input type="checkbox" data-s="bedReminder" ${s.bedReminder ? 'checked' : ''}> Przypomnij 30 min przed snem, żeby się wyciszyć</label>
          <label class="check"><input type="checkbox" data-s="sundayReminder" ${s.sundayReminder ? 'checked' : ''}> W niedzielę wieczorem przypomnij o podsumowaniu tygodnia</label>
          <label class="check"><input type="checkbox" data-s="sysNotify" ${s.sysNotify ? 'checked' : ''}> Pokazuj też powiadomienia ${PC_APP ? 'Windows (gdy okno aplikacji jest w tle)' : 'systemowe (gdy aplikacja jest w tle)'}</label>
          <label class="row"><span class="muted">Cel czytania – książek w roku:</span><input class="num" type="number" min="1" max="200" data-s="readGoal" value="${s.readGoal || 12}"></label>
        </div>
        <p class="faint" style="font-size:12.5px;margin:10px 0 0">Przypomnienia działają, gdy aplikacja jest otwarta${PC_APP ? ' (włącza się sama po starcie komputera)' : ''}.</p></div>
      <div class="card">${PC_APP ? `<h2>🚀 Autostart</h2>
        <p class="muted" style="font-size:13.5px">Aplikacja uruchamia się sama po zalogowaniu do Windows. Aby to zmienić, otwórz folder <b>Better Your Life\\narzedzia</b> i kliknij dwukrotnie:</p>
        <ul class="muted" style="font-size:13.5px"><li><b>Wylacz autostart.cmd</b> – wyłącza autostart</li><li><b>Wlacz autostart i skroty.cmd</b> – włącza autostart i odtwarza skróty</li></ul>
        <hr class="sep">` : '<h2>🛠️ Inne</h2>'}<button class="btn small ghost" data-onboard>Pokaż ponownie kreator startowy</button>
        <button class="btn small danger" data-reset>Usuń wszystkie dane${Sync.on() ? ' z tego urządzenia' : ''}</button></div>
    </div>`;
  },

  bind(el) {
    const st = Store.state;
    el.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.p) {
        const k = t.dataset.p;
        st.profile[k] = ['name', 'sex', 'goal'].includes(k) ? t.value : +t.value;
        Store.saveSoon();
      } else if (t.dataset.t) {
        st.targets[t.dataset.t] = +t.value; Store.saveSoon();
      } else if (t.dataset.s) {
        const k = t.dataset.s;
        if (k === 'themeLight') { st.settings.theme = t.checked ? 'light' : 'dark'; App.applyTheme(); }
        else if (k === 'reminderEveryMin') st.settings[k] = Math.max(15, +t.value || 90);
        else if (k === 'bedtime') { st.settings.bedtime = t.value || '23:00'; st.settings.lastBedRemind = null; }
        else if (k === 'readGoal') st.settings.readGoal = clamp(Math.round(+t.value) || 12, 1, 200);
        else if (k === 'sysNotify' && t.checked) {
          st.settings.sysNotify = true;
          const no = () => { st.settings.sysNotify = false; Store.saveSoon(); UI.toast('Windows nie pozwolił na powiadomienia z aplikacji – przypomnienia będą widoczne tylko w jej oknie.', 'info'); App.refresh(); };
          if (!('Notification' in window)) no();
          else if (Notification.permission !== 'granted') Notification.requestPermission().then(p => { if (p === 'granted') UI.toast('Powiadomienia Windows włączone 🔔'); else no(); }).catch(no);
        }
        else st.settings[k] = t.checked;
        Store.saveSoon();
      }
    });
    el.addEventListener('click', async e => {
      const b = e.target.closest('button');
      if (!b) return;
      const ds = b.dataset;
      if (ds.calc != null) {
        const p = st.profile;
        const bmr = 10 * p.weight + 6.25 * p.height - 5 * (p.age || 25) + (p.sex === 'f' ? -161 : 5);
        const tdee = bmr * (+p.activity || 1.55);
        const kcal = Math.round((tdee + (p.goal === 'mass' ? 350 : p.goal === 'cut' ? -450 : 0)) / 10) * 10;
        const protein = Math.round(p.weight * (p.goal === 'cut' ? 2.3 : 2.2));
        const fat = Math.round(p.weight * (p.goal === 'cut' ? 0.9 : 1.2));
        const carbs = Math.max(50, Math.round((kcal - protein * 4 - fat * 9) / 4));
        if (await UI.confirm(`Proponowane cele: ${kcal} kcal, ${protein} g białka, ${carbs} g węgli, ${fat} g tłuszczu. Ustawić?`, 'Ustaw')) {
          Object.assign(st.targets, { kcal, protein, carbs, fat, weeklyGain: p.goal === 'mass' ? 0.35 : p.goal === 'cut' ? -0.5 : 0 });
          Store.save(); App.refresh();
        }
      } else if (ds.excelTargets != null) {
        Object.assign(st.targets, st.excel.targets); Store.save(); App.refresh();
      } else if (ds.import != null) {
        const f = await UI.pickFile('.xlsx');
        if (!f) return;
        try {
          const x = await Excel.importFile(await f.arrayBuffer(), f.name);
          if (!x.recipes.length && !x.planRows.length) { UI.toast('W tym pliku nie znalazłem posiłków ani planu treningowego.', 'error'); return; }
          st.excel = x;
          App.applyExcel(x, false);
          Store.save();
          UI.toast(`Wczytano: ${x.recipes.length} posiłków, ${x.planRows.length} pozycji treningu`);
          if (x.planRows.length && await UI.confirm('Zastąpić Twój obecny plan treningowy planem z tego pliku?', 'Tak, użyj planu z Excela')) {
            st.workoutPlan = PlanGen.fromExcel(x.planRows);
            Training.rebuildExercises(); Store.save();
          }
          App.refresh();
        } catch (err) { console.error(err); UI.toast('Nie udało się odczytać pliku: ' + err.message, 'error'); }
      } else if (ds.exportCsv != null) {
        exportCsv();
      } else if (ds.backup != null) {
        st.settings.lastBackup = new Date().toISOString();
        Store.save();
        UI.download(`better-your-life-kopia-${D.today()}.json`, JSON.stringify(Store.state, null, 1));
        UI.toast('Kopia zapisana w folderze Pobrane');
        App.refresh();
      } else if (ds.restore != null) {
        const f = await UI.pickFile('.json');
        if (!f) return;
        try {
          const data = JSON.parse(await f.text());
          if (!data || !data.days || !data.profile) throw new Error('To nie jest kopia Better Your Life');
          if (!(await UI.confirm('Zastąpić obecne dane danymi z kopii?', 'Przywróć'))) return;
          localStorage.setItem(STORE_KEY, JSON.stringify(data));
          location.reload();
        } catch (err) { UI.toast('Błąd: ' + err.message, 'error'); }
      } else if (ds.snap) {
        if (await UI.confirm(`Przywrócić dane z automatycznej kopii z ${D.short(ds.snap)}? Zmiany od tamtej pory znikną.`, 'Przywróć')) { Store.restoreSnapshot(ds.snap); location.reload(); }
      } else if (ds.onboard != null) {
        App.onboarding();
      } else if (ds.reset != null) {
        if (Sync.on()) {
          // usunięcie na jednym urządzeniu nie kasuje danych w repozytorium ani na drugim urządzeniu
          if (!(await UI.confirm('Usunąć dane z TEGO urządzenia i odłączyć je od synchronizacji? Dane w repozytorium na GitHubie i na drugim urządzeniu zostaną.', 'Usuń z tego urządzenia'))) return;
          Sync.disconnect();
        } else if (!(await UI.confirm('Na pewno usunąć WSZYSTKIE dane (treningi, dziennik, kuchnię)? Tego nie da się cofnąć – zrób najpierw kopię.', 'Usuń wszystko'))) return;
        localStorage.removeItem(STORE_KEY);
        location.reload();
      } else if (ds.syncGo != null) {
        const repo = el.querySelector('#syRepo').value, tok = el.querySelector('#syTok').value;
        const c = Sync.parseCode(tok);
        b.disabled = true; b.textContent = '⏳ Łączę…';
        try {
          await Sync.connect(c ? c.repo : repo, c ? c.token : tok, 'auto');
          UI.toast('Połączono! Dane są w Twoim repozytorium – teraz połącz telefon kodem QR.');
          App.refresh();
          syncQrModal();
        } catch (err) {
          console.error(err);
          b.disabled = false; b.textContent = '🔗 Połącz';
          const box = el.querySelector('#syErr');
          if (box) { box.textContent = '⚠️ ' + err.message; box.classList.remove('hidden'); }
        }
      } else if (ds.syncQr != null) {
        syncQrModal();
      } else if (ds.syncNow != null) {
        await Sync.pull();
        if (Sync.status === 'ok') UI.toast('Zsynchronizowano ☁️');
        App.refresh();
      } else if (ds.syncCopy != null) {
        if (!(await UI.confirm('Link połączenia zawiera Twój klucz dostępu. Wklej go tylko w Better Your Life na swoim telefonie (np. na iPhonie w aplikacji z ekranu początkowego) i nie wysyłaj nikomu.', 'Kopiuj link'))) return;
        try { await navigator.clipboard.writeText(Sync.connectUrl()); UI.toast('Link skopiowany.'); }
        catch (err) {
          const w = UI.modal(`<h3>Skopiuj ręcznie</h3><textarea rows="4" readonly style="width:100%">${esc(Sync.connectUrl())}</textarea><div class="row end mt"><button class="btn" data-close>Zamknij</button></div>`, { noFocus: true });
          const ta = w.el.querySelector('textarea'); ta.focus(); ta.select();
        }
      } else if (ds.syncKey != null) {
        const t = await UI.prompt('🔑 Nowy klucz dostępu', 'Wklej nowy klucz z GitHuba albo link połączenia z drugiego urządzenia', '');
        if (!t) return;
        try { await Sync.updateToken(t); UI.toast('Zaktualizowano klucz dostępu 🔑 Na drugim urządzeniu też go zmień (np. kodem QR).'); App.refresh(); }
        catch (err) { UI.toast(err.message, 'error'); }
      } else if (ds.syncOff != null) {
        if (!(await UI.confirm('Odłączyć to urządzenie od synchronizacji? Dane zostaną tutaj i w repozytorium, ale przestaną się wymieniać.', 'Odłącz'))) return;
        Sync.disconnect();
        UI.toast('Odłączono. Możesz połączyć ponownie w każdej chwili.', 'info');
        App.refresh();
      }
    });
  }
};

/* Karta „Telefon i synchronizacja” */
function syncCard() {
  if (Sync.on()) {
    return `<div class="card blue"><h2>📱 Telefon i synchronizacja</h2>
      <p><b data-sync-status>${esc(Sync.statusText())}</b><br><small class="muted">Repozytorium: ${esc(Sync.repo())} · to urządzenie: ${esc(Sync.device())}</small></p>
      <div class="row"><button class="btn primary" data-sync-qr>📱 Pokaż kod QR dla telefonu</button><button class="btn" data-sync-now>🔄 Synchronizuj teraz</button></div>
      <p class="muted mt" style="font-size:13px">Zmiany wysyłają się same kilka sekund po zapisaniu. Nowe dane z drugiego urządzenia pobierają się przy otwarciu aplikacji i co półtorej minuty. Gdy nie ma internetu, zmiany czekają i wyślą się później.</p>
      <div class="row"><button class="btn small ghost" data-sync-key>🔑 Zmień klucz</button><button class="btn small ghost" data-sync-copy>🔗 Kopiuj link połączenia</button><button class="btn small ghost" data-sync-off>Odłącz to urządzenie</button></div></div>`;
  }
  const owner = new URL(BYL_ONLINE).hostname.split('.')[0];
  return `<div class="card blue"><h2>📱 Telefon i synchronizacja</h2>
    <p class="muted" style="font-size:13.5px">Używaj Better Your Life także w telefonie – z tymi samymi danymi co tutaj. Dane trafiają do <b>Twojego prywatnego repozytorium na GitHubie</b>, widocznego tylko dla Ciebie.</p>
    <details class="sync-how"><summary><b>Jednorazowe przygotowanie (ok. 3 minuty)</b></summary>
      <ol class="qr-how">
        <li>Załóż prywatne repozytorium: <a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> – nazwa <code>byl-dane</code>, zaznacz <b>Private</b> i <b>Add a README file</b>, kliknij <b>Create repository</b>.</li>
        <li>Utwórz klucz dostępu: <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>
          <ul><li><b>Token name</b>: Better Your Life</li><li><b>Expiration</b>: najdłuższy możliwy okres</li><li><b>Repository access</b>: Only select repositories → <code>byl-dane</code></li><li><b>Permissions</b> → Repository permissions → <b>Contents</b>: Read and write</li></ul>
          Kliknij <b>Generate token</b> i skopiuj klucz (zaczyna się od <code>github_pat_</code>).</li>
        <li>Wklej klucz poniżej i kliknij <b>Połącz</b>.</li>
      </ol></details>
    <div class="grid g2 mt sync-form">
      <label class="field"><span>Repozytorium</span><input id="syRepo" value="${esc(owner)}/byl-dane" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      <label class="field"><span>Klucz dostępu</span><input id="syTok" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…"></label>
    </div>
    <p class="exp-warn hidden" id="syErr"></p>
    <div class="row"><button class="btn primary" data-sync-go>🔗 Połącz</button></div>
    <p class="faint mt" style="font-size:12.5px;margin-bottom:0">🔒 Klucz zostaje tylko na Twoich urządzeniach i daje dostęp wyłącznie do tego jednego repozytorium.</p></div>`;
}

/* Kod QR, który otwiera aplikację na telefonie od razu z Twoimi danymi */
function syncQrModal() {
  if (!Sync.on()) return;
  let svg;
  try { svg = QR.svg(Sync.connectUrl(), { ecl: 'M', label: 'Kod QR do połączenia telefonu' }); }
  catch (e) { UI.toast('Nie udało się utworzyć kodu QR: ' + e.message, 'error'); return; }
  UI.modal(`<h3>📱 Better Your Life na telefonie</h3>
    <div class="qr-wrap"><div class="qr-box">${svg}</div>
      <div class="qr-side">
        <ol class="qr-how">
          <li>Otwórz aparat w telefonie i skieruj go na kod.</li>
          <li>Stuknij link – aplikacja otworzy się z Twoimi danymi.</li>
          <li>Dodaj ją do ekranu głównego, żeby otwierać ją jak aplikację:<br><b>Android</b> (Chrome): menu ⋮ → „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”.<br><b>iPhone</b> (Safari): Udostępnij → „Do ekranu początkowego”. Potem w Safari: Ustawienia → „Kopiuj link połączenia” i wklej go w aplikacji z ekranu początkowego (iPhone trzyma jej dane osobno).</li>
        </ol>
        <p class="exp-warn">⚠️ Ten kod zawiera Twój klucz dostępu. Nie pokazuj go nikomu i nie rób mu zdjęć.</p>
      </div></div>`, { wide: true, noFocus: true });
}

function exportCsv() {
  const st = Store.state;
  const keys = Object.keys(st.days).sort();
  const head = ['Data', 'Waga (kg)', 'Kcal', 'Białko (g)', 'Węgle (g)', 'Tłuszcz (g)', 'Woda (ml)', 'Kreatyna', 'Sen (h)', 'Kroki', 'Nastrój (1-5)', 'Energia (1-5)', 'Trening', 'Medytacja (min)', ...st.habits.map(h => h.name), 'Wdzięczność', 'Notatka'];
  const rows = keys.map(k => {
    const d = st.days[k];
    const t = Food.dayTotals(k);
    const w = st.workouts.find(x => x.date === k);
    return [k, d.weight ?? '', Math.round(t.kcal), Math.round(t.p), Math.round(t.c), Math.round(t.f), d.waterMl || 0, d.creatine ? 'TAK' : 'NIE', d.sleepH ?? '', d.steps ?? '', d.mood ?? '', d.energy ?? '',
      w ? w.name : '', d.mindMin || 0, ...st.habits.map(h => (Habits.done(h, k) ? 'TAK' : 'NIE')), (d.gratitude || []).filter(Boolean).join(' / '), [d.journal.good, d.journal.note].filter(Boolean).join(' / ')];
  });
  const cell = v => { const s = String(v).replace(/\./g, typeof v === 'number' ? ',' : '.'); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const csv = '﻿' + [head, ...rows].map(r => r.map(cell).join(';')).join('\r\n');
  UI.download(`better-your-life-historia-${D.today()}.csv`, csv, 'text/csv;charset=utf-8');
  UI.toast('Plik CSV zapisany w Pobranych – otworzysz go w Excelu');
}
