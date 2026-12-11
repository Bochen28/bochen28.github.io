/* Ekran "Dziś" – wszystko na jeden rzut oka.
   Działa też dla wcześniejszych dni (#/dzis/RRRR-MM-DD) – do uzupełniania, gdy nie było czasu wpisać. */

const MOODS = [['😞', 'Bardzo źle'], ['😕', 'Słabo'], ['😐', 'Neutralnie'], ['🙂', 'Dobrze'], ['😄', 'Świetnie']];
const BACKFILL_DAYS = 92; // ile dni wstecz można uzupełniać

/* Czy dany dzień można otworzyć do uzupełnienia */
function canEditDay(k) {
  const t = D.today();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(k || '') || D.key(D.parse(k)) !== k || k > t) return false;
  return k >= D.add(t, -BACKFILL_DAYS) || !!Store.peekDay(k) || Store.state.workouts.some(w => w.date === k);
}
function dzisDate(k) { return k && canEditDay(k) ? k : D.today(); }

Views.dzis = {
  render(p) {
    const today = D.today();
    const date = dzisDate(p && p[0]);
    const past = date !== today;
    // przeglądanie starego dnia niczego nie zapisuje – rekord powstaje dopiero przy pierwszej zmianie
    const day = past ? (Store.peekDay(date) || Store.blankDay()) : Store.day(today);
    return `${this.hero(date, past)}
      ${past ? '' : this.coachCards()}
      <div class="grid">
        ${this.workoutCard(date, day, past)}
        ${this.foodCard(date, day, past)}
        ${this.habitsCard(date, past)}
        ${this.waterCard(day)}
        ${this.feelCard(day, date, past)}
        ${this.prioCard(day, past)}
        ${this.weekCard(date)}
      </div>`;
  },

  hero(date, past) {
    const st = Store.state;
    const today = D.today();
    const pts = Growth.dayPoints(date);
    if (past) {
      const prev = D.add(date, -1), next = D.add(date, 1);
      const ago = D.diff(today, date);
      return `<section class="hero past-day">
        <div><span class="badge warn">📅 Uzupełniasz ${ago === 1 ? 'wczorajszy dzień' : `dzień sprzed ${ago} dni`}</span>
          <h1 style="margin-top:10px">${esc(cap(D.nice(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })))}</h1>
          <p class="muted" style="margin:4px 0 0">Zaznacz, co udało Ci się wtedy zrobić – drzewo doliczy punkty za ten dzień.</p>
          <span class="tree-chip">🌳 Ten dzień: +${pts.crown + pts.roots} / ${DAILY_CAP * 2} pkt</span></div>
        <div class="day-nav">
          <div class="row nowrap">
            ${canEditDay(prev) ? `<a class="btn small" href="#/dzis/${prev}" title="Poprzedni dzień">← ${esc(D.short(prev))}</a>` : ''}
            ${next < today ? `<a class="btn small" href="#/dzis/${next}" title="Następny dzień">${esc(D.short(next))} →</a>` : ''}
          </div>
          <a class="btn primary" href="#/dzis">Wróć do dziś</a>
          <a class="btn ghost" href="#/kalendarz/${date.slice(0, 7)}">📅 Kalendarz</a>
        </div>
      </section>`;
    }
    const h = new Date().getHours();
    const hello = h < 5 ? 'Dobranoc' : h < 12 ? 'Dzień dobry' : h < 18 ? 'Cześć' : 'Dobry wieczór';
    const [tipT, tipX] = App.tipOfDay();
    const r = st.reviews[D.add(D.weekStart(today), -7)];
    return `<section class="hero">
        <div><h1>${hello}${st.profile.name ? ', ' + esc(st.profile.name) : ''}! 👋</h1>
        <p class="muted" style="margin:4px 0 0">${esc(cap(D.nice(today, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })))}</p>
        <a class="tree-chip" href="#/drzewo">🌳 Twoje drzewo: dziś +${pts.crown + pts.roots} / ${DAILY_CAP * 2} pkt</a>
        ${r && r.next ? `<a class="tree-chip" href="#/umysl/tydzien" style="margin-left:6px">🎯 Skupienie tygodnia: ${esc(r.next)}</a>` : ''}
        <div class="row" style="margin-top:10px;gap:6px"><a class="btn small ghost" href="#/dzis/${D.add(today, -1)}">← Uzupełnij wczoraj</a><a class="btn small ghost" href="#/kalendarz">📅 Kalendarz</a></div></div>
        <div class="quote"><b>Myśl dnia</b><strong>${esc(tipT)}</strong> – ${esc(tipX)}</div>
      </section>`;
  },

  /* Podpowiedzi na dziś: pora snu, podsumowanie tygodnia, korekta kalorii, lżejszy tydzień */
  coachCards() {
    const st = Store.state, today = D.today(), dow = D.dow(today);
    const out = [];
    const tb = minutesToBed();
    if (st.settings.bedReminder && tb != null && tb <= 60 && tb >= -120) {
      out.push(`<div class="card tight coach mind"><div class="row between"><div>🌙 ${tb > 0 ? `Za ${tb} min pora snu (${esc(st.settings.bedtime)}).` : 'Pora snu minęła.'} Odłóż telefon, przygaś światło – sen to trening.</div>
        <a class="btn small mind" href="#/umysl/oddech/sen">🌙 Oddech 4-7-8</a></div></div>`);
    }
    const thisWs = D.weekStart(today), lastWs = D.add(thisWs, -7);
    const rvDone = ws => !!(st.reviews[ws] && st.reviews[ws].savedAt);
    if ((dow === 6 && !rvDone(thisWs)) || (dow === 0 && !rvDone(lastWs))) {
      out.push(`<div class="card tight coach mind"><div class="row between"><div>📅 ${dow === 6 ? 'Niedziela' : 'Nowy tydzień'} – czas na podsumowanie ${dow === 6 ? 'tygodnia' : 'zeszłego tygodnia'}. Liczby są już policzone, Ty odpowiadasz na 3 pytania (ok. 3 min, +2 pkt dla korzeni).</div>
        <a class="btn small mind" href="#/umysl/tydzien">Podsumuj tydzień →</a></div></div>`);
    }
    const adv = kcalAdvice();
    if (adv && !adv.ok && !adv.snoozed) out.push(`<div class="card tight coach diet">${kcalAdviceHtml(adv, { snooze: true })}</div>`);
    const dl = Training.deloadSuggest();
    if (dl) out.push(`<div class="card tight coach body">${deloadHtml(dl)}</div>`);
    return out.length ? `<div class="stack coach-stack mb">${out.join('')}</div>` : '';
  },

  workoutCard(date, day, past) {
    const p = Training.todayPlan(date);
    const logged = Store.state.workouts.find(w => w.date === date);
    if (!p) return `<div class="card body"><h2>🏋️ Trening</h2><p class="muted">Brak planu treningowego.</p><a class="btn primary" href="#/trening/plan">Ułóż plan</a></div>`;
    let body = '';
    if (logged && (past || p.kind !== 'recovery')) {
      const sets = logged.items.reduce((a, it) => a + it.sets.filter(s => s.done).length, 0);
      body = `<div class="empty-state" style="padding:14px"><span class="big">✅</span><b>${past ? 'Trening zapisany' : 'Trening zrobiony!'}</b><br><small>${past ? esc(logged.name) + ' · ' : ''}${sets} ${plural(sets, 'seria', 'serie', 'serii')}${logged.durationMin ? ' · ' + logged.durationMin + ' min' : ''}</small></div>
        <div class="row">${past ? `<button class="btn small" data-edit-w="${logged.id}">✏️ Popraw serie</button><a class="btn small ghost" href="#/trening/historia">Historia</a>` : '<a class="btn small" href="#/trening/dzis">Zobacz / popraw</a>'}</div>`;
    } else if (p.kind === 'recovery') {
      body = `<div class="list">${p.items.map((it, i) => `<div class="li"><button class="tick ${day.recoveryDone[i] ? 'on' : ''}" data-rec="${i}" title="Zrobione"></button>
        <div class="grow"><span class="${day.recoveryDone[i] ? 'done-txt' : ''}">${esc(Training.exName(it.exId))}</span><small>${esc(it.reps)}</small></div></div>`).join('')}</div>`;
    } else {
      body = `<ol style="margin:0 0 12px;padding-left:20px;color:var(--muted);font-size:14px">${p.items.map(it => `<li><span style="color:var(--text)">${esc(Training.exName(it.exId))}</span> · ${it.sets}×${esc(it.reps)}</li>`).join('')}</ol>
        ${past ? `<p class="muted" style="font-size:13px;margin:0 0 10px">Zrobiłeś ten trening? Zapisz go jednym kliknięciem (ciężary z poprzedniego razu) albo wpisz dokładne serie.</p>
          <div class="row"><button class="btn primary" data-quicklog>✅ Zrobiłem ten trening</button><button class="btn" data-backfill-w>✏️ Wpisz serie</button></div>`
        : '<a class="btn primary big" href="#/trening/dzis">▶ Rozpocznij trening</a>'}`;
    }
    return `<div class="card body"><div class="card-head"><h2>🏋️ ${esc(p.name)}</h2><span class="badge">${DAY_NAMES[D.dow(date)]}</span></div>
      ${p.focus ? `<p class="muted" style="margin-top:-6px">${esc(p.focus)}</p>` : ''}${body}</div>`;
  },

  foodCard(date, day, past) {
    const st = Store.state;
    const t = st.targets;
    const tot = Food.dayTotals(date);
    const pd = Food.planDay(date);
    let meals = '';
    if (!pd) {
      meals = past
        ? '<p class="muted" style="font-size:13px;margin:4px 0">Brak planu posiłków na ten dzień. Dodaj, co jadłeś – albo po prostu zaznacz w nawykach, że dobiłeś białko i kalorie.</p>'
        : '<div class="empty-state" style="padding:12px"><span class="big">🍽️</span>Nie masz planu posiłków na dziś.<div class="mt"><button class="btn diet" data-genplan>Ułóż plan z tego, co mam w kuchni</button></div></div>';
    } else {
      meals = pd.meals.map(m => {
        const s = SLOTS.find(x => x.id === m.slot);
        const r = m.recipeId ? Food.get(m.recipeId) : null;
        const eaten = !!day.eaten[m.slot];
        if (!r) return `<div class="li"><span class="ico">${s.icon}</span><div class="grow"><small>${s.name}</small><span class="muted">Brak pasującego przepisu – zobacz Dietę</span></div></div>`;
        return `<div class="li"><button class="tick ${eaten ? 'on' : ''}" data-eat="${m.slot}" title="Zjedzone"></button>
          <div class="grow"><small>${s.icon} ${s.name}</small><button class="linkbtn plain ${eaten ? 'done-txt' : ''}" data-rinfo="${r.id}" data-rpor="${pd.portion || 1}" title="Pokaż przepis">${esc(r.name)}</button>${stepsBox(r, `t${date}|${m.slot}|${r.id}`, '', pd.portion || 1)}</div><span class="badge">${fmt(r.kcal * (pd.portion || 1))} kcal</span></div>`;
      }).join('');
    }
    // jedzenie spoza planu (z możliwością usunięcia)
    const extras = [
      ...(day.eatenRecipes || []).map((e, i) => { const r = Food.get(e.recipeId); return r ? { kind: 'r', i, name: r.name, kcal: r.kcal * (e.portion || 1), rid: r.id } : null; }),
      ...(day.extraFood || []).map((e, i) => ({ kind: 'x', i, name: e.name, kcal: +e.kcal || 0 }))
    ].filter(Boolean);
    const extraHtml = extras.map(x => `<div class="li"><span class="ico">➕</span><div class="grow"><small>Spoza planu</small>${x.rid ? `<button class="linkbtn plain" data-rinfo="${x.rid}" title="Pokaż przepis">${esc(x.name)}</button>` : `<span>${esc(x.name)}</span>`}</div>
      <span class="badge">${fmt(x.kcal)} kcal</span><button class="btn small ghost" data-rmfood="${x.kind}:${x.i}" title="Usuń">✕</button></div>`).join('');
    // produkty, którym kończy się termin (dziś, jutro albo przed chwilą) – ostrzeżenie dzień wcześniej
    const soon = past ? [] : Expiry.soon(1).filter(x => x.d >= -2);
    const expWarn = soon.length ? `<div class="exp-warn">⏳ Zużyj wkrótce: ${soon.map(x => `<b>${esc(Ingredients.name(x.id))}</b> <small>(${esc(Expiry.label(x.d))}${x.est ? ', szacunkowo' : ''})</small>`).join(', ')}
      <a href="#/dieta/przepisy/zuzyj">przepisy →</a></div>` : '';
    return `<div class="card diet"><div class="card-head"><h2>🥗 Jedzenie</h2><a class="btn small" href="#/dieta">Dieta →</a></div>
      ${expWarn}
      <div class="row nowrap" style="justify-content:space-around;margin-bottom:8px">
        ${UI.ring(tot.kcal, t.kcal, fmt(tot.kcal), 'z ' + fmt(t.kcal) + ' kcal', 'var(--diet)')}
        ${UI.ring(tot.p, t.protein, fmt(tot.p) + ' g', 'z ' + t.protein + ' g białka', 'var(--accent)')}
      </div>
      <div class="list">${meals}${extraHtml}</div>
      <div class="row mt"><button class="btn small ${past ? 'diet' : 'ghost'}" data-addfood>+ ${past ? 'Dodaj, co jadłeś' : 'Dodaj coś spoza planu'}</button></div></div>`;
  },

  habitsCard(date, past) {
    const hs = Store.state.habits;
    const done = hs.filter(h => Habits.done(h, date)).length;
    return `<div class="card mind"><div class="card-head"><h2>✅ ${past ? 'Nawyki tego dnia' : 'Nawyki dziś'}</h2><span class="badge mind">${done}/${hs.length}</span></div>
      <div class="list">${hs.map(h => {
        const d = Habits.done(h, date);
        const st = past ? 0 : Habits.streak(h);
        return `<div class="li"><button class="tick ${d ? 'on' : ''} ${h.auto ? 'auto' : ''}" data-habit="${h.id}" title="${h.auto ? 'Zaznacza się automatycznie – możesz też kliknąć' : 'Kliknij, gdy zrobione'}"></button>
          <div class="grow"><span class="${d ? 'done-txt' : ''}">${h.icon} ${esc(h.name)}</span></div>${st > 1 ? `<span class="badge warn" title="Seria dni z rzędu">🔥 ${st}</span>` : ''}</div>`;
      }).join('')}</div>
      <p class="faint" style="font-size:12px;margin:8px 0 0">${past ? 'Kliknij nawyki, które wtedy zrobiłeś – nawet jeśli nic innego nie wpisałeś.' : 'Kreskowane pola zaznaczają się same (np. gdy dobijesz białko).'}</p></div>`;
  },

  waterCard(day) {
    const t = Store.state.targets;
    const glasses = Math.ceil(t.waterMl / 250);
    const filled = Math.floor((day.waterMl || 0) / 250);
    return `<div class="card blue"><div class="card-head"><h2>💧 Woda</h2><b>${fmt((day.waterMl || 0) / 1000, 2)} / ${fmt(t.waterMl / 1000, 1)} l</b></div>
      <div class="water">${Array.from({ length: Math.max(glasses, filled) }, (_, i) => `<i class="${i < filled ? 'f' : ''}"></i>`).join('')}</div>
      <div class="row mt"><button class="btn" data-water="250">+ szklanka</button><button class="btn" data-water="500">+ 0,5 l</button><button class="btn ghost small" data-water="-250">− cofnij</button></div>
      <label class="check mt"><input type="checkbox" data-creatine ${day.creatine ? 'checked' : ''}> Kreatyna 5 g wypita</label></div>`;
  },

  feelCard(day, date, past) {
    const st = Store.state;
    const avg = weekAvgWeight(date);
    return `<div class="card mind"><h2>🙂 ${past ? 'Jak się wtedy czułeś?' : 'Jak się dziś czujesz?'}</h2>
      <div class="mood">${MOODS.map(([e, l], i) => `<button class="${day.mood === i + 1 ? 'on' : ''}" data-mood="${i + 1}" title="${l}">${e}</button>`).join('')}</div>
      <div class="row mt">
        <label class="field" style="margin:0"><span>Sen (h)</span><input class="num" type="number" step="0.5" min="0" max="16" data-f="sleepH" value="${day.sleepH ?? ''}"></label>
        <label class="field" style="margin:0"><span>Waga rano (kg)</span><input class="num" type="number" step="0.1" data-f="weight" value="${day.weight ?? ''}"></label>
        <label class="field" style="margin:0"><span>Kroki</span><input class="num" type="number" step="100" data-f="steps" value="${day.steps ?? ''}" style="width:96px"></label>
      </div>
      <p class="muted" style="font-size:13px;margin:10px 0 0">Średnia waga z tego tygodnia: <b>${avg ? fmt(avg, 1) + ' kg' : '—'}</b> · cel: +${String(st.targets.weeklyGain).replace('.', ',')} kg/tydz.</p></div>`;
  },

  prioCard(day, past) {
    return `<div class="card mind"><h2>🎯 ${past ? 'Priorytety tego dnia' : '3 priorytety na dziś'}</h2>
      <div class="stack">${day.priorities.map((p, i) => `<div class="row nowrap"><button class="tick ${p.done ? 'on' : ''}" data-prio="${i}"></button>
        <input type="text" data-prio-text="${i}" value="${esc(p.text)}" placeholder="${['Najważniejsza rzecz dnia…', 'Druga rzecz…', 'Trzecia rzecz…'][i]}" class="${p.done ? 'done-txt' : ''}"></div>`).join('')}</div>
      ${past ? '' : '<div class="row mt"><a class="btn small ghost" href="#/umysl/dziennik">✍️ Dziennik</a><a class="btn small ghost" href="#/umysl/oddech">🧘 Oddech 3 min</a></div>'}</div>`;
  },

  weekCard(date) {
    const today = D.today();
    const days = D.weekDays(date);
    const hs = Store.state.habits;
    return `<div class="card span2"><div class="card-head"><h2>📅 ${date === today ? 'Tydzień w skrócie' : 'Ten tydzień w skrócie'}</h2><a class="btn small" href="#/umysl/nawyki">Wszystkie nawyki →</a></div>
      <table class="tracker"><thead><tr><th>Nawyk</th>${days.map((d, i) => `<th class="${d === date ? 'is-today' : ''}">${d <= today && d !== date && canEditDay(d) ? `<a href="#/dzis/${d === today ? '' : d}" title="Otwórz ten dzień">${DAY_SHORT[i]}</a>` : DAY_SHORT[i]}</th>`).join('')}<th>Wynik</th></tr></thead>
      <tbody>${hs.map(h => {
        const n = days.filter(d => Habits.done(h, d)).length;
        return `<tr><td>${h.icon} ${esc(h.name)}</td>${days.map(d => `<td class="${d === date ? 'is-today' : ''}">${d > today ? '<span class="faint">·</span>' : `<button class="tick ${Habits.done(h, d) ? 'on' : ''}" data-habit="${h.id}" data-date="${d}"></button>`}</td>`).join('')}<td class="res">${n}/7</td></tr>`;
      }).join('')}</tbody></table></div>`;
  },

  bind(el, p) {
    const date = dzisDate(p && p[0]);
    const past = date !== D.today();
    el.addEventListener('click', async e => {
      const b = e.target.closest('button, [data-genplan]');
      if (!b) return;
      const ds = b.dataset;
      if (ds.habit) {
        const h = Store.state.habits.find(x => x.id === ds.habit);
        Habits.toggle(h, ds.date || date);
        App.refresh();
      } else if (ds.rec != null) {
        const day = Store.day(date);
        day.recoveryDone[ds.rec] = !day.recoveryDone[ds.rec];
        Store.saveSoon(); App.refresh();
      } else if (ds.eat) {
        Food.toggleEaten(date, ds.eat, { noPantry: past }); App.refresh();
      } else if (ds.water) {
        const day = Store.day(date);
        day.waterMl = Math.max(0, (day.waterMl || 0) + Number(ds.water));
        Store.saveSoon(); App.refresh();
      } else if (ds.mood) {
        const day = Store.day(date);
        day.mood = day.mood === +ds.mood ? null : +ds.mood;
        Store.saveSoon(); App.refresh();
      } else if (ds.prio != null) {
        const pr = Store.day(date).priorities[ds.prio];
        pr.done = !pr.done; Store.saveSoon(); App.refresh();
      } else if (ds.rmfood) {
        const [kind, i] = ds.rmfood.split(':');
        Food.uneat(date, kind, +i); App.refresh();
      } else if (ds.quicklog != null) {
        quickLogWorkout(date);
      } else if (ds.backfillW != null) {
        if (!(await Views.trening.replaceDraftOk())) return;
        Views.trening.newDraft(D.dow(date), date);
        location.hash = '#/trening/dzis';
      } else if (ds.editW) {
        if (await Views.trening.replaceDraftOk()) Views.trening.editWorkout(ds.editW);
      } else if (b.hasAttribute('data-genplan')) {
        genPlanQuick();
      } else if (b.hasAttribute('data-addfood')) {
        addFoodModal(date);
      }
    });
    el.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.creatine != null) { Store.day(date).creatine = t.checked; Store.saveSoon(); App.refresh(); }
      else if (t.dataset.f) {
        const v = t.value === '' ? null : Number(t.value);
        Store.day(date)[t.dataset.f] = v;
        if (t.dataset.f === 'weight' && v && !past) Store.state.profile.weight = v;
        Store.saveSoon(); App.refresh();
      }
    });
    el.addEventListener('input', e => {
      const t = e.target;
      if (t.dataset.prioText != null) { Store.day(date).priorities[t.dataset.prioText].text = t.value; Store.saveSoon(); }
    });
  }
};

function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

/* Ile minut do pory snu (ujemne = po czasie); null, gdy pora snu nie jest ustawiona */
function minutesToBed() {
  const s = Store.state.settings;
  if (!s.bedtime || !/^\d{1,2}:\d{2}$/.test(s.bedtime)) return null;
  const [h, m] = s.bedtime.split(':').map(Number);
  const now = new Date();
  let d = h * 60 + m - (now.getHours() * 60 + now.getMinutes());
  if (d < -720) d += 1440; else if (d > 720) d -= 1440;
  return d;
}

/* Propozycja lżejszego tygodnia (po 6+ tygodniach regularnych treningów) */
function deloadHtml(weeks) {
  return `<div class="row between"><div>🪶 Trenujesz regularnie od <b>${weeks} ${plural(weeks, 'tygodnia', 'tygodni', 'tygodni')}</b> – świetnie! Co 6–8 tygodni warto zrobić <b>lżejszy tydzień</b>: ok. 60% ciężaru i o 1 serię mniej. Ciało odpocznie, a potem zwykle idzie lepiej.</div>
    <div class="row nowrap"><button class="btn small primary" data-deload>Lżejszy tydzień od dziś</button><button class="btn small ghost" data-deloadno>Nie teraz</button></div></div>`;
}

/* Kliknięcia z podpowiedzi o lżejszym tygodniu – działają na każdym ekranie */
document.addEventListener('click', e => {
  if (e.target.closest('[data-deload]')) {
    Training.startDeload();
    const st = Store.state;
    if (st.workoutDraft && st.workoutDraft.date === D.today() && !st.workoutDraft.items.some(it => it.sets.some(s => s.done))) st.workoutDraft = null;
    UI.toast('🪶 Lżejszy tydzień włączony do niedzieli – treningi będą miały ok. 60% ciężaru i o 1 serię mniej.');
    App.refresh();
  } else if (e.target.closest('[data-deloadno]')) {
    Store.state.deloadSnooze = D.add(D.today(), 7); Store.save();
    UI.toast('Dobrze – zapytam za tydzień.', 'info'); App.refresh();
  }
});

function weekAvgWeight(anyDate) {
  const ws = D.weekDays(anyDate).map(k => (Store.peekDay(k) || {}).weight).filter(Boolean);
  return ws.length ? ws.reduce((a, b) => a + b, 0) / ws.length : null;
}

/* Szybki zapis treningu z planu za wcześniejszy dzień (ciężary i powtórzenia z poprzedniego razu) */
function quickLogWorkout(date) {
  const st = Store.state;
  const di = D.dow(date);
  const pd = st.workoutPlan && st.workoutPlan.days[di];
  if (!pd || st.workouts.some(w => w.date === date)) return;
  const num = v => (v === '' || v == null || isNaN(+v) ? null : +v);
  st.workouts.push({
    id: uid('w'), date, dayIndex: di, name: pd.name, focus: pd.focus, quick: true, durationMin: null, note: 'Uzupełnione później',
    items: pd.items.map(it => {
      const last = Training.lastFor(it.exId, date);
      return { exId: it.exId, reps: it.reps, sets: Array.from({ length: Math.max(1, it.sets || 1) }, (_, i) => {
        const ls = last && (last.sets[i] || last.sets[0]);
        return { kg: ls ? num(ls.kg) : null, reps: ls ? num(ls.reps) : null, done: true };
      }) };
    })
  });
  Store.save();
  UI.toast(`Trening z dnia ${D.short(date)} zapisany 💪 Drzewo doliczyło punkty.`);
  App.refresh();
}

function genPlanQuick() {
  const st = Store.state;
  if (!Object.keys(st.pantry).length) {
    UI.toast('Najpierw dodaj produkty do „Moja kuchnia”.', 'info');
    location.hash = '#/dieta/kuchnia';
    return;
  }
  st.mealPlan = planFromSettings();
  Store.save();
  UI.toast('Plan posiłków gotowy!');
  App.refresh();
}

function addFoodModal(date) {
  const past = date !== D.today();
  const where = past ? `do dnia ${D.short(date)}` : 'do dzisiejszego jedzenia';
  const m = UI.modal(`<h3>${past ? `Co jadłeś – ${esc(D.nice(date))}?` : 'Dodaj jedzenie spoza planu'}</h3>
    <div class="search mb"><input type="search" id="afQ" placeholder="Szukaj w przepisach (np. szejk, twaróg)…"></div>
    <div id="afRes" class="scroll" style="max-height:220px"></div>
    <hr class="sep"><p class="muted" style="font-size:13px">…albo wpisz ręcznie:</p>
    <div class="grid g4" style="grid-template-columns:2fr 1fr 1fr">
      <label class="field"><span>Nazwa</span><input type="text" id="afName" placeholder="np. kanapka z serem"></label>
      <label class="field"><span>Kcal</span><input type="number" id="afK"></label>
      <label class="field"><span>Białko (g)</span><input type="number" id="afP"></label>
    </div>
    ${past ? '<p class="faint" style="font-size:12px;margin:0 0 8px">Przy uzupełnianiu wcześniejszych dni produkty z „Mojej kuchni” nie są odejmowane.</p>' : ''}
    <div class="row end"><button class="btn ghost" data-close>Anuluj</button><button class="btn diet" id="afSave">Dodaj</button></div>`, { noFocus: false });
  const res = m.el.querySelector('#afRes');
  const draw = q => {
    const ql = plain(q);
    const list = ql.length < 2 ? [] : Food.recipes().filter(r => plain(r.name + ' ' + r.desc).includes(ql)).slice(0, 25);
    res.innerHTML = list.map(r => `<div class="li"><div class="grow"><span>${esc(r.name)}</span><small>${fmt(r.kcal)} kcal · ${fmt(r.p)} g białka</small></div><button class="btn small" data-rid="${r.id}">+ Dodaj</button></div>`).join('') || (ql.length >= 2 ? '<p class="muted">Brak wyników</p>' : '');
  };
  m.el.querySelector('#afQ').addEventListener('input', e => draw(e.target.value));
  res.addEventListener('click', e => {
    const b = e.target.closest('[data-rid]');
    if (!b) return;
    Food.eatRecipe(date, b.dataset.rid, 1, { noPantry: past });
    m.close(); UI.toast('Dodano ' + where); App.refresh();
  });
  m.el.querySelector('#afSave').onclick = () => {
    const name = m.el.querySelector('#afName').value.trim();
    const k = +m.el.querySelector('#afK').value || 0;
    if (!name && !k) return;
    Store.day(date).extraFood.push({ name: name || 'Jedzenie', kcal: k, p: +m.el.querySelector('#afP').value || 0, c: 0, f: 0 });
    Store.saveSoon(); m.close(); UI.toast('Dodano ' + where); App.refresh();
  };
}
