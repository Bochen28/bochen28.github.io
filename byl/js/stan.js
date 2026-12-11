/* Stan aplikacji – zapisywany lokalnie na tym urządzeniu (opcjonalnie synchronizowany, patrz synchronizacja.js). */

const STORE_KEY = 'byl.stan.v1';
const SNAP_PREFIX = 'byl.kopia.';

const D = {
  key(d) {
    const x = d ? new Date(d) : new Date();
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  },
  parse(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); },
  add(k, n) { const x = D.parse(k); x.setDate(x.getDate() + n); return D.key(x); },
  today() { return D.key(); },
  dow(k) { return (D.parse(k).getDay() + 6) % 7; }, // 0 = poniedziałek
  weekStart(k) { return D.add(k, -D.dow(k)); },
  weekDays(k) { const s = D.weekStart(k); return [0, 1, 2, 3, 4, 5, 6].map(i => D.add(s, i)); },
  diff(a, b) { return Math.round((D.parse(a) - D.parse(b)) / 86400000); },
  nice(k, opts) {
    return D.parse(k).toLocaleDateString('pl-PL', opts || { weekday: 'long', day: 'numeric', month: 'long' });
  },
  short(k) { return D.parse(k).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }); }
};

const DEFAULT_HABITS = [
  { id: 'h_trening', name: 'Trening (hantle lub mobilność)', icon: '🏋️', area: 'body', auto: 'workout' },
  { id: 'h_bialko', name: 'Dobite białko', icon: '🥩', area: 'body', auto: 'protein' },
  { id: 'h_kcal', name: 'Dobite kalorie', icon: '🍽️', area: 'body', auto: 'kcal' },
  { id: 'h_woda', name: 'Woda + kreatyna', icon: '💧', area: 'body', auto: 'water' },
  { id: 'h_sen', name: 'Sen 7–8 h', icon: '😴', area: 'body', auto: 'sleep' },
  { id: 'h_medytacja', name: 'Oddech / medytacja', icon: '🧘', area: 'mind', auto: 'mind' },
  { id: 'h_czytanie', name: 'Czytanie 20 min', icon: '📖', area: 'mind', auto: 'reading' },
  { id: 'h_dziennik', name: 'Dziennik i wdzięczność', icon: '✍️', area: 'mind', auto: 'journal' },
  { id: 'h_telefon', name: 'Bez telefonu 30 min po przebudzeniu', icon: '📵', area: 'mind', auto: null }
];

function defaultState() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    onboarded: false,
    profile: { name: '', height: 175, weight: 70, age: 30, sex: 'm', goal: 'mass', activity: 1.55 },
    targets: { kcal: 2500, protein: 130, carbs: 310, fat: 75, waterMl: 2500, sleepH: 7.5, steps: 8000, weeklyGain: 0.35 },
    excel: null,
    equipment: ['household', 'dumbbells'],
    customEquipment: [],
    customExercises: [],
    workoutPlan: null,
    workouts: [],
    pantry: {},
    customIngredients: [],
    customRecipes: [],
    favorites: {},
    hiddenRecipes: {},
    mealPlan: null,
    shopping: [],
    days: {},
    habits: DEFAULT_HABITS.map(h => ({ ...h })),
    goals: [],
    measurements: {},
    tree: { seed: null, seen: null, stage: null },
    reviews: {},
    books: [],
    settings: { theme: 'dark', sound: true, waterReminder: true, reminderEveryMin: 90, lastBackup: null, planDays: 3, allowMissing: 1, extraRecipes: true,
      bedtime: '23:00', bedReminder: true, sundayReminder: true, sysNotify: false, readGoal: 12 }
  };
}

const Store = {
  state: null,
  _timer: null,
  listeners: [],

  load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { s = null; }
    const def = defaultState();
    if (!s) { this.state = def; return false; }
    // uzupełnij brakujące pola po aktualizacjach aplikacji
    for (const k of Object.keys(def)) if (s[k] === undefined) s[k] = def[k];
    s.settings = { ...def.settings, ...s.settings };
    s.targets = { ...def.targets, ...s.targets };
    s.profile = { ...def.profile, ...s.profile };
    // czytanie zaznacza się samo od wersji z zakładką „Czytanie”
    for (const h of s.habits || []) if (h.id === 'h_czytanie' && !h.auto) h.auto = 'reading';
    this.state = s;
    return true;
  },

  save() {
    clearTimeout(this._timer);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.state));
      this.snapshot();
      if (typeof Sync !== 'undefined' && Sync.on()) try { Sync.noteChanges(); } catch (e) { console.error(e); }
    } catch (e) {
      console.error(e);
      UI && UI.toast && UI.toast('Nie udało się zapisać danych! Zrób kopię zapasową w Ustawieniach.', 'error');
    }
  },

  saveSoon() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.save(), 250);
  },

  /* Codzienna kopia w pamięci przeglądarki (5 ostatnich dni) */
  snapshot() {
    const k = SNAP_PREFIX + D.today();
    if (localStorage.getItem(k)) return;
    try {
      localStorage.setItem(k, JSON.stringify(this.state));
      const keys = Object.keys(localStorage).filter(x => x.startsWith(SNAP_PREFIX)).sort();
      while (keys.length > 5) localStorage.removeItem(keys.shift());
    } catch (e) { /* brak miejsca – pomiń */ }
  },

  snapshots() {
    return Object.keys(localStorage).filter(x => x.startsWith(SNAP_PREFIX)).sort().reverse().map(k => k.slice(SNAP_PREFIX.length));
  },

  restoreSnapshot(date) {
    const raw = localStorage.getItem(SNAP_PREFIX + date);
    if (!raw) return false;
    this.state = JSON.parse(raw);
    this.save();
    return true;
  },

  /* Pusty dzień (bez zapisywania) */
  blankDay() {
    return { eaten: {}, eatenRecipes: [], extraFood: [], waterMl: 0, creatine: false, sleepH: null, steps: null, weight: null,
      mood: null, energy: null, gratitude: ['', '', ''], journal: { focus: '', good: '', learn: '', note: '' }, priorities: [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }],
      habits: {}, mindMin: 0, recoveryDone: {} };
  },

  day(key) {
    const k = key || D.today();
    if (!this.state.days[k]) this.state.days[k] = this.blankDay();
    return this.state.days[k];
  },

  peekDay(key) { return this.state.days[key] || null; },

  emit() { this.listeners.forEach(fn => fn()); }
};

function uid(prefix) { return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
