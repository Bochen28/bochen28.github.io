/* Stan aplikacji – zapisywany tylko w tej przeglądarce (localStorage). */

const STORE_KEY = 'planer-posilkow.v1';

const D = {
  key(d) {
    const x = d ? new Date(d) : new Date();
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  },
  parse(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); },
  add(k, n) { const x = D.parse(k); x.setDate(x.getDate() + n); return D.key(x); },
  today() { return D.key(); },
  diff(a, b) { return Math.round((D.parse(a) - D.parse(b)) / 86400000); },
  nice(k, opts) {
    return D.parse(k).toLocaleDateString('pl-PL', opts || { weekday: 'long', day: 'numeric', month: 'long' });
  },
  short(k) { return D.parse(k).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }); }
};

function defaultState() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    onboarded: false,
    profile: { height: 178, weight: 75, age: 30, sex: 'm', goal: 'keep', activity: 1.55 },
    targets: { kcal: 2500, protein: 150, carbs: 290, fat: 85 },
    pantry: {},
    customIngredients: [],
    customRecipes: [],
    favorites: {},
    hiddenRecipes: {},
    mealPlan: null,
    shopping: [],
    days: {},
    settings: { theme: 'auto', planDays: 3, allowMissing: 1, planMode: 'unique', prepSlots: ['lunch', 'dinner'], prepCooks: 'auto' }
  };
}

const Store = {
  state: null,
  _timer: null,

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
    // odhaczone posiłki trzymamy tylko z ostatnich dwóch tygodni
    const old = D.add(D.today(), -14);
    for (const k of Object.keys(s.days)) if (k < old) delete s.days[k];
    this.state = s;
    return true;
  },

  save() {
    clearTimeout(this._timer);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error(e);
      UI.toast('Nie udało się zapisać danych. Zapisz kopię w zakładce „Cele i ustawienia”.', 'error');
    }
  },

  saveSoon() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.save(), 250);
  },

  day(key) {
    const k = key || D.today();
    if (!this.state.days[k]) this.state.days[k] = { eaten: {} };
    return this.state.days[k];
  },

  peekDay(key) { return this.state.days[key] || null; }
};

function uid(prefix) { return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* Cele dzienne z profilu (wzór Mifflina-St Jeora × aktywność, korekta pod cel) */
function targetsFromProfile(p) {
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * (p.age || 30) + (p.sex === 'f' ? -161 : 5);
  const tdee = bmr * (+p.activity || 1.55);
  const kcal = Math.round((tdee + (p.goal === 'mass' ? 300 : p.goal === 'cut' ? -450 : 0)) / 10) * 10;
  const protein = Math.round(p.weight * (p.goal === 'cut' ? 2.2 : p.goal === 'mass' ? 2 : 1.8));
  const fat = Math.round(p.weight * (p.goal === 'cut' ? 0.8 : 1));
  const carbs = Math.max(50, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { kcal, protein, carbs, fat };
}
