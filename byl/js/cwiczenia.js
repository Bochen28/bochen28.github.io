/* Sprzęt, baza ćwiczeń i generator planu treningowego. */

const EQUIPMENT = [
  { id: 'bodyweight', name: 'Masa ciała', icon: '🧍', desc: 'Zawsze dostępne – pompki, przysiady, deski.', locked: true },
  { id: 'household', name: 'Krzesło / kanapa / łóżko', icon: '🪑', desc: 'Domowe podparcie do przysiadu bułgarskiego, dipów, wiosłowania.' },
  { id: 'dumbbells', name: 'Hantle (para)', icon: '🏋️', desc: 'Podstawa domowego treningu siłowego.' },
  { id: 'mat', name: 'Mata do ćwiczeń', icon: '🧘', desc: 'Joga, rozciąganie, ćwiczenia na podłodze.' },
  { id: 'adj_bench', name: 'Ławka treningowa (płaska / skośna)', icon: '🛋️', desc: 'Wyciskanie na ławce, hip thrust, wiosłowanie w podporze.' },
  { id: 'pullup_bar', name: 'Drążek do podciągania', icon: '🔩', desc: 'Najlepsze ćwiczenie na szerokie plecy.' },
  { id: 'bands', name: 'Gumy oporowe', icon: '🎗️', desc: 'Face pull, pull-apart, asysta przy podciąganiu.' },
  { id: 'kettlebell', name: 'Kettlebell', icon: '🔔', desc: 'Swingi, wyciskanie, get-upy.' },
  { id: 'barbell', name: 'Sztanga z obciążeniem', icon: '🏋️‍♂️', desc: 'Martwy ciąg, wiosłowanie, wyciskanie.' },
  { id: 'rack', name: 'Stojaki / klatka do przysiadów', icon: '🏗️', desc: 'Bezpieczne przysiady i wyciskanie ze sztangą.' },
  { id: 'ez_bar', name: 'Gryf łamany (EZ)', icon: '〰️', desc: 'Uginanie i francuskie wyciskanie przyjazne nadgarstkom.' },
  { id: 'dip_bars', name: 'Poręcze do dipów', icon: '🤸', desc: 'Pompki na poręczach na klatkę i triceps.' },
  { id: 'trx', name: 'Taśmy TRX / kółka', icon: '🪢', desc: 'Wiosłowanie i pompki z masą ciała.' },
  { id: 'cable', name: 'Wyciąg / bramownica', icon: '⛓️', desc: 'Ściąganie, wiosłowanie, rozpiętki na linkach.' },
  { id: 'machines', name: 'Maszyny (suwnica, maszyny siłowe)', icon: '⚙️', desc: 'Suwnica, uginanie i prostowanie nóg, butterfly.' },
  { id: 'ab_wheel', name: 'Kółko do brzucha (ab roller)', icon: '🛞', desc: 'Jedno z najmocniejszych ćwiczeń na brzuch.' },
  { id: 'swiss_ball', name: 'Piłka gimnastyczna', icon: '⚪', desc: 'Uginanie nóg na piłce, stabilizacja.' },
  { id: 'foam_roller', name: 'Roller do masażu', icon: '🧻', desc: 'Rolowanie i regeneracja.' },
  { id: 'jump_rope', name: 'Skakanka', icon: '➰', desc: 'Szybkie cardio i koordynacja.' },
  { id: 'bike', name: 'Rower / rower stacjonarny', icon: '🚲', desc: 'Kondycja bez obciążania stawów.' },
  { id: 'treadmill', name: 'Bieżnia', icon: '🏃', desc: 'Marsz pod górę, trucht.' },
  { id: 'rower_erg', name: 'Ergometr wioślarski', icon: '🚣', desc: 'Cardio całego ciała.' },
  { id: 'gym', name: 'Karnet na siłownię', icon: '🏟️', desc: 'Odblokowuje cały sprzęt siłowni.' }
];
const GYM_IMPLIES = ['household', 'dumbbells', 'mat', 'adj_bench', 'pullup_bar', 'bands', 'kettlebell', 'barbell', 'rack', 'ez_bar', 'dip_bars', 'cable', 'machines', 'ab_wheel', 'swiss_ball', 'foam_roller', 'jump_rope', 'bike', 'treadmill', 'rower_erg'];

const PATTERNS = {
  push_h: 'Klatka – wyciskanie', chest_fly: 'Klatka – rozpiętki', push_v: 'Barki – wyciskanie',
  delts_side: 'Barki – boczny akton', delts_rear: 'Barki – tył', pull_h: 'Plecy – wiosłowanie',
  pull_v: 'Plecy – podciąganie / ściąganie', biceps: 'Biceps', triceps: 'Triceps', arms_ss: 'Ramiona – superseria',
  squat: 'Nogi – przysiad', lunge: 'Nogi – jednonóż / wykroki', hinge: 'Tył uda – martwy ciąg', hinge_uni: 'Tył uda – jednonóż / izolacja',
  quad_iso: 'Czworogłowe – izolacja', glute: 'Pośladki', calf: 'Łydki', core: 'Brzuch / core',
  cardio: 'Kondycja', walk: 'Spacer', mobility: 'Mobilność / rozciąganie'
};
const MUSCLE_GROUPS = {
  'Klatka': ['push_h', 'chest_fly'], 'Plecy': ['pull_h', 'pull_v'], 'Barki': ['push_v', 'delts_side', 'delts_rear'],
  'Ramiona': ['biceps', 'triceps', 'arms_ss'], 'Nogi i pośladki': ['squat', 'lunge', 'hinge', 'hinge_uni', 'quad_iso', 'glute', 'calf'],
  'Brzuch': ['core'], 'Kondycja i regeneracja': ['cardio', 'walk', 'mobility']
};

// [id, nazwa, wzorzec ruchu, sprzęt[], serie, powtórzenia, przerwa(s), priorytet, wskazówka, dopasowanie do nazwy z Excela]
const EX_RAW = [
  // --- Z Twojego planu w Excelu (2 hantle) ---
  ['floor_press', 'Wyciskanie hantli leżąc na podłodze (Floor Press)', 'push_h', ['dumbbells'], 3, '8–12', 90, 6, 'Łokcie dotykają podłogi pod kątem 45° od tułowia – chroni barki i zastępuje ławkę.', 'floor press|wyciskanie hantli leżąc na podłodze'],
  ['db_row_both', 'Wiosłowanie dwoma hantlami w opadzie tułowia', 'pull_h', ['dumbbells'], 3, '10–12', 90, 6, 'Plecy proste, brzuch spięty, ciągnij hantle w stronę bioder, ściągnij łopatki na 1 sek.', 'wiosłowanie dwoma hantlami'],
  ['db_ohp', 'Wyciskanie hantli nad głowę stojąc (OHP)', 'push_v', ['dumbbells'], 3, '8–12', 90, 7, 'Napnij pośladki i brzuch, nie wyginaj lędźwi. Pełny wyprost nad głową.', 'nad głowę stojąc|\\bohp\\b'],
  ['pushup_db', 'Pompki z dłońmi na hantlach (głębszy zakres)', 'push_h', ['dumbbells'], 3, 'MAX (2 RIR)', 60, 5, 'Ciało w jednej linii; jeśli za trudno, rób na kolanach lub dłonie na krawędzi łóżka.', 'pompki z dłońmi na hantlach'],
  ['arms_ss_db', 'Superseria: Uginanie na biceps + Francuskie leżąc na podłodze', 'arms_ss', ['dumbbells'], 3, '10–15', 60, 6, 'Bez bujania tułowiem przy bicepsie; przy tricepsie łokcie skierowane w sufit.', 'superseria'],
  ['bulgarian_db', 'Przysiad bułgarski (tylna stopa na kanapie/krześle)', 'lunge', ['dumbbells', 'household'], 3, '8–12 / noga', 90, 8, 'Hantle w dłoniach wzdłuż ciała. Schodź kontrolowanie w dół, kolano w linii stopy.', 'bułgarski'],
  ['db_rdl', 'Rumuński martwy ciąg z hantlami (RDL)', 'hinge', ['dumbbells'], 3, '10–12', 90, 7, 'Lekko ugięte kolana, wypychaj biodra mocno w tył aż poczujesz rozciąganie dwójek.', 'rumuński martwy ciąg z hantlami|\\(rdl\\)'],
  ['goblet_db', 'Przysiad Goblet (1 lub 2 hantle przy klatce)', 'squat', ['dumbbells'], 3, '10–15', 90, 6, 'Trzymaj hantle wysoko przy klatce, klatka wypięta, pełna głębokość przysiadu.', 'goblet'],
  ['db_calf', 'Wspięcia na palce stojąc z hantlami (Łydki)', 'calf', ['dumbbells'], 3, '15–20', 45, 5, 'Pauza 1 sekunda na samej górze przy każdym powtórzeniu.', 'wspięcia na palce'],
  ['plank_deadbug', 'Deska (Plank) + Dead Bug na podłodze', 'core', [], 3, '40 sek.', 45, 5, 'Lędźwia przyklejone do podłogi przy Dead Bugu, mocny wydech.', 'plank.*dead bug|deska'],
  ['walk_fast', 'Spacer szybkim tempem (7 000 – 9 000 kroków)', 'walk', [], 1, '40–50 min', 0, 6, 'Poprawia krążenie, apetyt i regenerację mięśni bez obciążania układu nerwowego.', 'spacer szybkim'],
  ['mobility_door', 'Rozciąganie klatki przy framudze + Koci grzbiet + Otwieranie bioder', 'mobility', [], 2, '5 min', 0, 6, 'Skup się na oddechu przeponowym i rozluźnieniu spiętych mięśni.', 'framudze|koci grzbiet'],
  ['db_row_one', 'Wiosłowanie hantlem jednorącz z podparciem o kolano/krzesło', 'pull_h', ['dumbbells'], 3, '10–12 / ręka', 75, 7, 'Świetny ruch na grubość pleców. Nie skręcaj tułowia, ciągnij łokieć w górę.', 'jednorącz z podparciem'],
  ['floor_press_neutral', 'Wyciskanie hantli na podłodze chwytem neutralnym (młotkowym)', 'push_h', ['dumbbells'], 3, '10–14', 90, 5, 'Dłonie skierowane do siebie – mocniej angażuje środek klatki i tricepsy.', 'chwytem neutralnym'],
  ['db_lateral', 'Wznosy hantli bokiem stojąc (Bok barków)', 'delts_side', ['dumbbells'], 4, '12–15', 60, 7, 'Lekko ugięte łokcie, prowadź ruch łokciem do linii barków, bez szarpania.', 'wznosy hantli bokiem'],
  ['floor_fly', 'Rozpiętki z hantlami na podłodze (Floor Flyes)', 'chest_fly', ['dumbbells'], 3, '12–15', 60, 5, 'Łokcie lekko ugięte, opuszczaj aż ramiona lekko dotkną podłogi, zepnij klatkę u góry.', 'rozpiętki z hantlami na podłodze|floor fly'],
  ['db_reverse_fly', 'Odwrotne rozpiętki w opadzie tułowia (Tył barków)', 'delts_rear', ['dumbbells'], 3, '12–15', 60, 6, 'Tułów równolegle do podłogi, wzmacnia postawę i chroni stożek rotatorów.', 'odwrotne rozpiętki'],
  ['db_lunges', 'Wykroki chodzone lub w miejscu z hantlami', 'lunge', ['dumbbells'], 3, '10 / noga', 90, 6, 'Długi krok, tułów lekko pochylony do przodu, stabilne kolano.', 'wykroki chodzone'],
  ['db_glute_bridge', 'Mostek biodrowy (Glute Bridge) z hantlami na biodrach', 'glute', ['dumbbells'], 3, '12–15', 75, 5, 'Połóż hantle na biodrach (przez złożony ręcznik), mocne spięcie pośladków u góry.', 'mostek biodrowy'],
  ['db_sumo', 'Przysiad Sumo z hantlami (szeroki rozstaw stóp)', 'squat', ['dumbbells'], 3, '10–14', 90, 5, 'Stopy szeroko na zewnątrz, mocniej pracuje wewnętrzna strona ud i pośladki.', 'sumo'],
  ['db_sl_rdl', 'Rumuński martwy ciąg na jednej nodze (z lekkim podparciem)', 'hinge_uni', ['dumbbells'], 3, '10 / noga', 60, 6, 'Świetnie wyrównuje dysproporcje między lewą a prawą stroną.', 'na jednej nodze'],
  ['twist_legraise', 'Russian Twist z hantlem + Unoszenie nóg leżąc', 'core', ['dumbbells'], 3, '12–15', 45, 5, 'Kontrolowany ruch brzucha bez pędu.', 'russian twist'],
  ['cardio_light', 'Lekki trucht / rower / szybki marsz pod górkę', 'cardio', [], 1, '30–40 min', 0, 5, 'Tętno konwersacyjne (możesz swobodnie rozmawiać) – buduje wydolność serca.', 'trucht'],
  ['full_stretch', 'Rolowanie lub rozciąganie całego ciała (10 min)', 'mobility', [], 1, '10 min', 0, 5, 'Priorytet: zginacze bioder, klatka piersiowa i odcinek piersiowy kręgosłupa.', 'rozciąganie całego ciała'],
  ['walk_easy', 'Luźny spacer na świeżym powietrzu (6 000+ kroków)', 'walk', [], 1, '30–45 min', 0, 4, 'Odpoczynek dla układu nerwowego + szybkie zakupy na nadchodzący tydzień.', 'luźny spacer'],

  // --- Masa ciała ---
  ['pushup', 'Pompki klasyczne', 'push_h', [], 3, 'MAX (2 RIR)', 60, 4, 'Ciało w jednej linii, łokcie ok. 45° od tułowia, klatka prawie dotyka podłogi.'],
  ['pushup_decline', 'Pompki ze stopami na podwyższeniu', 'push_h', ['household'], 3, '8–15', 75, 5, 'Stopy na krześle lub kanapie – mocniej pracuje górna część klatki i barki.'],
  ['pike_pushup', 'Pompki „pike” (biodra wysoko – na barki)', 'push_v', [], 3, '6–12', 75, 4, 'Biodra wysoko, głowa schodzi przed dłonie. Dobre zastępstwo wyciskania nad głowę.'],
  ['chair_dips', 'Dipy tyłem na krześle (triceps)', 'triceps', ['household'], 3, '10–15', 60, 4, 'Stabilne krzesło oparte o ścianę, łokcie prowadź do tyłu, barki z dala od uszu.'],
  ['table_row', 'Wiosłowanie australijskie pod stołem', 'pull_h', ['household'], 3, '8–12', 75, 3, 'Tylko pod bardzo stabilnym stołem! Ciało w linii, przyciągnij klatkę do krawędzi.'],
  ['bw_squat', 'Przysiad z masą ciała', 'squat', [], 3, '15–25', 60, 2, 'Pełny zakres, pięty na podłodze, kolana w linii stóp.'],
  ['bw_lunge', 'Wykroki w tył z masą ciała', 'lunge', [], 3, '12 / noga', 60, 2, 'Krok w tył zmniejsza nacisk na kolano przedniej nogi.'],
  ['glute_bridge', 'Mostek biodrowy', 'glute', [], 3, '15–20', 45, 2, 'Dociśnij pięty, zepnij pośladki na 2 sekundy u góry.'],
  ['sl_glute_bridge', 'Mostek biodrowy jednonóż', 'glute', [], 3, '10–15 / noga', 45, 3, 'Miednica równo – nie opuszczaj biodra po stronie uniesionej nogi.'],
  ['calf_step', 'Wspięcia na palce na stopniu', 'calf', [], 3, '15–25', 45, 3, 'Pełne rozciągnięcie na dole, pauza na górze. Możesz trzymać się poręczy.'],
  ['wall_sit', 'Krzesełko przy ścianie', 'quad_iso', [], 3, '40–60 sek.', 60, 2, 'Uda równolegle do podłogi, plecy płasko przy ścianie.'],
  ['plank', 'Deska (plank)', 'core', [], 3, '30–60 sek.', 45, 3, 'Napnij pośladki i brzuch, nie zapadaj się w lędźwiach.'],
  ['side_plank', 'Deska bokiem', 'core', [], 3, '30 sek. / strona', 45, 3, 'Biodra wysoko, ciało w jednej linii od głowy do stóp.'],
  ['hollow_hold', 'Hollow body (łódka)', 'core', [], 3, '20–40 sek.', 45, 4, 'Lędźwie dociśnięte do podłogi przez cały czas.'],
  ['leg_raise', 'Unoszenie nóg leżąc', 'core', [], 3, '10–15', 45, 3, 'Powoli opuszczaj nogi, lędźwie przy podłodze.'],
  ['burpees', 'Burpees – interwały (30 s pracy / 30 s przerwy)', 'cardio', [], 1, '10–15 min', 0, 3, 'Równe tempo zamiast sprintu na start. Ląduj miękko.'],
  ['mobility_morning', 'Poranna mobilność (szyja, barki, biodra, kręgosłup)', 'mobility', [], 1, '10 min', 0, 4, 'Spokojne, płynne ruchy z oddechem nosem.'],

  // --- Hantle (dodatkowe) ---
  ['db_curl', 'Uginanie ramion z hantlami (supinacja)', 'biceps', ['dumbbells'], 3, '10–12', 60, 6, 'Łokcie przy tułowiu, obracaj nadgarstek na zewnątrz w trakcie ruchu.'],
  ['db_hammer', 'Uginanie młotkowe', 'biceps', ['dumbbells'], 3, '10–12', 60, 5, 'Chwyt neutralny – mocno pracuje mięsień ramienny i przedramię.'],
  ['db_skull', 'Francuskie wyciskanie hantli leżąc', 'triceps', ['dumbbells'], 3, '10–12', 60, 5, 'Łokcie skierowane w sufit, ruch tylko w stawie łokciowym.'],
  ['db_oh_ext', 'Wyciskanie francuskie jednym hantlem nad głową', 'triceps', ['dumbbells'], 3, '10–12', 60, 6, 'Długa głowa tricepsa pracuje w pełnym rozciągnięciu.'],
  ['db_arnold', 'Wyciskanie Arnolda', 'push_v', ['dumbbells'], 3, '8–12', 90, 6, 'Obracaj dłonie w trakcie wyciskania, bez odchylania tułowia.'],
  ['db_reverse_lunge', 'Wykroki w tył z hantlami', 'lunge', ['dumbbells'], 3, '10 / noga', 75, 6, 'Kontrolowane zejście, kolano tylnej nogi prawie dotyka podłogi.'],
  ['db_step_up', 'Wejścia na podwyższenie z hantlami', 'lunge', ['dumbbells', 'household'], 3, '10 / noga', 75, 5, 'Stabilne podwyższenie, wypychaj się nogą na podwyższeniu, nie odbijaj się dolną.'],
  ['db_pullover', 'Przenoszenie hantla za głowę leżąc (pullover)', 'pull_v', ['dumbbells'], 3, '10–12', 60, 2, 'Zastępstwo podciągania, gdy nie masz drążka – rozciąga najszersze grzbietu.'],
  ['db_farmer', 'Spacer farmera z hantlami', 'core', ['dumbbells'], 3, '40 m / 40 sek.', 60, 4, 'Wyprostowana sylwetka, barki w dół, mocny chwyt.'],

  // --- Ławka ---
  ['db_bench', 'Wyciskanie hantli na ławce płaskiej', 'push_h', ['dumbbells', 'adj_bench'], 4, '8–12', 90, 8, 'Łopatki ściągnięte, stopy mocno w podłodze, pełny zakres ruchu.'],
  ['db_incline', 'Wyciskanie hantli na ławce skośnej', 'push_h', ['dumbbells', 'adj_bench'], 3, '8–12', 90, 8, 'Kąt 30°, górna część klatki. Hantle opuszczaj do linii klatki.'],
  ['db_bench_fly', 'Rozpiętki z hantlami na ławce', 'chest_fly', ['dumbbells', 'adj_bench'], 3, '12–15', 60, 7, 'Łokcie lekko ugięte, czuj rozciągnięcie klatki na dole.'],
  ['db_seal_row', 'Wiosłowanie hantlami w podporze o ławkę skośną', 'pull_h', ['dumbbells', 'adj_bench'], 3, '10–12', 75, 8, 'Klatka oparta o ławkę – zero oszukiwania biodrami.'],
  ['db_seated_ohp', 'Wyciskanie hantli siedząc na ławce', 'push_v', ['dumbbells', 'adj_bench'], 3, '8–12', 90, 7, 'Oparcie prawie pionowo, łokcie lekko przed tułowiem.'],
  ['db_hip_thrust', 'Hip thrust z hantlem (plecy na ławce)', 'glute', ['dumbbells', 'adj_bench'], 3, '10–15', 75, 7, 'Broda przy klatce, wypchnij biodra do linii prostej z tułowiem.'],
  ['db_incline_curl', 'Uginanie ramion na ławce skośnej', 'biceps', ['dumbbells', 'adj_bench'], 3, '10–12', 60, 7, 'Ramiona zwisają za tułowiem – biceps pracuje w rozciągnięciu.'],
  ['bench_dips', 'Dipy tyłem na ławce', 'triceps', ['adj_bench'], 3, '10–15', 60, 4, 'Łokcie do tyłu, kontrolowane zejście.'],

  // --- Drążek ---
  ['pullup', 'Podciąganie nachwytem', 'pull_v', ['pullup_bar'], 4, '5–10', 120, 9, 'Pełny zwis na dole, broda nad drążek, bez bujania.'],
  ['chinup', 'Podciąganie podchwytem', 'pull_v', ['pullup_bar'], 3, '5–10', 120, 9, 'Mocno angażuje biceps. Opuszczaj się powoli.'],
  ['neg_pullup', 'Podciąganie negatywne (powolne opuszczanie 3–5 s)', 'pull_v', ['pullup_bar'], 3, '4–6', 90, 6, 'Wskocz do góry i opuszczaj się jak najwolniej – buduje siłę do pełnych podciągnięć.'],
  ['hanging_knee', 'Unoszenie kolan w zwisie na drążku', 'core', ['pullup_bar'], 3, '10–15', 60, 7, 'Bez bujania, podwijaj miednicę na górze.'],

  // --- Gumy ---
  ['band_pull_apart', 'Rozciąganie gumy przed sobą (pull-apart)', 'delts_rear', ['bands'], 3, '15–20', 45, 5, 'Proste ręce, ściągnij łopatki – świetne na postawę.'],
  ['band_face_pull', 'Face pull z gumą', 'delts_rear', ['bands'], 3, '15–20', 45, 6, 'Ciągnij do twarzy, łokcie wysoko, kciuki do tyłu.'],
  ['band_row', 'Wiosłowanie z gumą', 'pull_h', ['bands'], 3, '12–15', 60, 3, 'Ściągnij łopatki, pauza 1 s przy klatce.'],
  ['band_pulldown', 'Ściąganie gumy z góry (zaczepionej o drzwi)', 'pull_v', ['bands'], 3, '12–15', 60, 4, 'Ciągnij łokcie w dół do żeber.'],
  ['band_assisted_pullup', 'Podciąganie z asystą gumy', 'pull_v', ['pullup_bar', 'bands'], 3, '6–10', 90, 8, 'Guma pomaga na dole – wybierz taką, żeby zrobić 6–10 czystych powtórzeń.'],
  ['band_pushdown', 'Prostowanie ramion z gumą (triceps)', 'triceps', ['bands'], 3, '15–20', 45, 3, 'Łokcie przyklejone do boków.'],

  // --- Kettlebell ---
  ['kb_swing', 'Swing kettlebell', 'hinge', ['kettlebell'], 4, '15–20', 75, 7, 'Ruch z bioder, nie z rąk. Na górze napnij pośladki.'],
  ['kb_goblet', 'Przysiad goblet z kettlebell', 'squat', ['kettlebell'], 3, '10–15', 75, 6, 'Łokcie między kolanami na dole, klatka wysoko.'],
  ['kb_press', 'Wyciskanie kettlebell nad głowę jednorącz', 'push_v', ['kettlebell'], 3, '8–10 / ręka', 75, 6, 'Napięte pośladki i brzuch, nadgarstek prosty.'],
  ['kb_row', 'Wiosłowanie kettlebell jednorącz', 'pull_h', ['kettlebell'], 3, '10–12 / ręka', 60, 5, 'Plecy proste, łokieć ciągnij do biodra.'],
  ['kb_tgu', 'Turkish get-up', 'core', ['kettlebell'], 3, '2 / strona', 60, 5, 'Powoli i technicznie – wzrok na kettlebell przez cały ruch.'],

  // --- Sztanga ---
  ['bb_squat', 'Przysiad ze sztangą na plecach', 'squat', ['barbell', 'rack'], 4, '6–10', 150, 10, 'Sztanga na mięśniach czworobocznych, brzuch napięty, pełna głębokość.'],
  ['bb_front_squat', 'Przysiad przedni ze sztangą', 'squat', ['barbell', 'rack'], 3, '6–10', 150, 8, 'Łokcie wysoko, tułów pionowo.'],
  ['bb_deadlift', 'Martwy ciąg klasyczny', 'hinge', ['barbell'], 3, '5–8', 180, 10, 'Sztanga blisko nóg, plecy neutralnie, pchaj podłogę nogami.'],
  ['bb_rdl', 'Rumuński martwy ciąg ze sztangą', 'hinge', ['barbell'], 3, '8–12', 120, 9, 'Biodra w tył, sztanga sunie po udach, czuj rozciąganie dwójek.'],
  ['bb_bench', 'Wyciskanie sztangi na ławce płaskiej', 'push_h', ['barbell', 'adj_bench', 'rack'], 4, '6–10', 150, 10, 'Łopatki ściągnięte, sztanga do dolnej części klatki, stopy w podłodze.'],
  ['bb_incline', 'Wyciskanie sztangi na ławce skośnej', 'push_h', ['barbell', 'adj_bench', 'rack'], 3, '8–10', 120, 8, 'Kąt 30°, sztanga do górnej części klatki.'],
  ['bb_ohp', 'Wyciskanie żołnierskie sztangi (OHP)', 'push_v', ['barbell'], 4, '6–10', 120, 9, 'Napięte pośladki, głowa „przez okno” gdy sztanga mija twarz.'],
  ['bb_row', 'Wiosłowanie sztangą w opadzie', 'pull_h', ['barbell'], 4, '8–10', 120, 9, 'Tułów ok. 45°, sztanga do pępka, bez szarpania.'],
  ['bb_hip_thrust', 'Hip thrust ze sztangą', 'glute', ['barbell', 'adj_bench'], 3, '8–12', 90, 9, 'Gąbka na sztangę, pełny wyprost bioder, broda przy klatce.'],
  ['bb_curl', 'Uginanie ramion ze sztangą', 'biceps', ['barbell'], 3, '8–12', 75, 7, 'Łokcie nieruchomo, bez bujania tułowiem.'],
  ['bb_calf', 'Wspięcia na palce ze sztangą', 'calf', ['barbell', 'rack'], 3, '12–15', 60, 7, 'Pełny zakres, pauza na górze.'],
  ['ez_curl', 'Uginanie ramion gryfem łamanym', 'biceps', ['ez_bar'], 3, '10–12', 60, 8, 'Wygodny dla nadgarstków chwyt, łokcie przy tułowiu.'],
  ['ez_skull', 'Francuskie wyciskanie gryfem łamanym leżąc', 'triceps', ['ez_bar', 'adj_bench'], 3, '10–12', 75, 8, 'Gryf prowadź za głowę, łokcie stabilnie.'],

  // --- Poręcze, TRX ---
  ['dips_chest', 'Pompki na poręczach (klatka)', 'push_h', ['dip_bars'], 3, '6–12', 90, 8, 'Lekki pochył tułowia do przodu, zejście do kąta 90° w łokciach.'],
  ['dips_tri', 'Pompki na poręczach – wersja na triceps', 'triceps', ['dip_bars'], 3, '8–12', 75, 8, 'Tułów pionowo, łokcie blisko ciała.'],
  ['captain_knee', 'Unoszenie kolan na poręczach', 'core', ['dip_bars'], 3, '10–15', 60, 6, 'Plecy oparte, podwijaj miednicę.'],
  ['trx_row', 'Wiosłowanie na TRX', 'pull_h', ['trx'], 3, '10–15', 60, 6, 'Im bardziej poziomo, tym trudniej. Ciało sztywne jak deska.'],
  ['trx_pushup', 'Pompki na TRX', 'push_h', ['trx'], 3, '8–12', 75, 5, 'Stabilizuj uchwyty – mocno angażuje core.'],
  ['trx_curl', 'Uginanie ramion na TRX', 'biceps', ['trx'], 3, '10–15', 60, 4, 'Łokcie wysoko i nieruchomo.'],

  // --- Wyciąg i maszyny ---
  ['lat_pulldown', 'Ściąganie drążka wyciągu do klatki', 'pull_v', ['cable'], 3, '10–12', 90, 8, 'Klatka wysoko, ściągaj łokcie w dół do żeber.'],
  ['cable_row', 'Wiosłowanie siedząc na wyciągu', 'pull_h', ['cable'], 3, '10–12', 90, 8, 'Tułów stabilnie, pauza z łopatkami ściągniętymi.'],
  ['cable_fly', 'Rozpiętki na bramie', 'chest_fly', ['cable'], 3, '12–15', 60, 8, 'Lekko ugięte łokcie, spotkanie dłoni przed klatką.'],
  ['face_pull', 'Face pull na wyciągu', 'delts_rear', ['cable'], 3, '15–20', 45, 8, 'Lina do czoła, łokcie wysoko.'],
  ['tri_pushdown', 'Prostowanie ramion na wyciągu', 'triceps', ['cable'], 3, '12–15', 60, 7, 'Łokcie przy bokach, pełny wyprost.'],
  ['cable_lateral', 'Wznosy bokiem na wyciągu', 'delts_side', ['cable'], 3, '12–15', 45, 8, 'Stałe napięcie przez cały ruch – lepsze niż hantle na dole ruchu.'],
  ['cable_crunch', 'Spięcia brzucha na wyciągu (allahy)', 'core', ['cable'], 3, '12–15', 60, 7, 'Zwijaj tułów, biodra nieruchomo.'],
  ['leg_press', 'Wypychanie na suwnicy', 'squat', ['machines'], 3, '10–12', 120, 8, 'Lędźwie przy oparciu, nie prostuj kolan do blokady.'],
  ['leg_curl', 'Uginanie nóg na maszynie', 'hinge_uni', ['machines'], 3, '10–15', 60, 7, 'Powolne opuszczanie, pełny zakres.'],
  ['leg_ext', 'Prostowanie nóg na maszynie', 'quad_iso', ['machines'], 3, '12–15', 60, 7, 'Pauza 1 s na górze.'],
  ['pec_deck', 'Rozpiętki na maszynie (butterfly)', 'chest_fly', ['machines'], 3, '12–15', 60, 7, 'Łopatki ściągnięte, kontrolowany powrót.'],
  ['calf_machine', 'Wspięcia na palce na maszynie', 'calf', ['machines'], 3, '12–15', 60, 8, 'Pełne rozciągnięcie na dole.'],

  // --- Inne akcesoria ---
  ['ab_rollout', 'Rollout z kółkiem', 'core', ['ab_wheel'], 3, '8–12', 60, 8, 'Zacznij z kolan, nie pozwól lędźwiom opaść.'],
  ['ball_leg_curl', 'Uginanie nóg na piłce gimnastycznej', 'hinge_uni', ['swiss_ball'], 3, '10–15', 60, 6, 'Biodra wysoko przez całe powtórzenie.'],
  ['ball_crunch', 'Brzuszki na piłce gimnastycznej', 'core', ['swiss_ball'], 3, '15–20', 45, 4, 'Piłka pod lędźwiami, pełny zakres.'],
  ['foam_roll', 'Rolowanie całego ciała rollerem', 'mobility', ['foam_roller'], 1, '10–15 min', 0, 7, 'Po 60–90 s na partię: łydki, uda, pośladki, plecy.'],
  ['yoga', 'Joga / spokojne rozciąganie na macie', 'mobility', ['mat'], 1, '15–20 min', 0, 6, 'Spokojny oddech nosem, bez bólu.'],
  ['jump_rope_int', 'Skakanka – interwały (30 s / 30 s)', 'cardio', ['jump_rope'], 1, '10–15 min', 0, 6, 'Lekko na śródstopiu, łokcie przy tułowiu.'],
  ['bike_z2', 'Rower – jazda w tlenie (strefa 2)', 'cardio', ['bike'], 1, '30–45 min', 0, 7, 'Tempo, przy którym możesz rozmawiać.'],
  ['treadmill_incline', 'Marsz pod górę na bieżni', 'cardio', ['treadmill'], 1, '25–35 min', 0, 7, 'Nachylenie 8–12%, bez trzymania się poręczy.'],
  ['rowing_erg', 'Wiosłowanie na ergometrze', 'cardio', ['rower_erg'], 1, '20–30 min', 0, 8, 'Kolejność: nogi → tułów → ręce. Równy oddech.']
];

const Exercises = (() => {
  let list = [];
  let byId = {};
  function build(custom) {
    list = EX_RAW.map(([id, name, pattern, eq, sets, reps, rest, prio, tip, excel]) => ({ id, name, pattern, eq, sets, reps, rest, prio, tip, excel: excel || null }));
    for (const c of custom || []) list.push({ ...c, custom: true });
    byId = Object.fromEntries(list.map(e => [e.id, e]));
  }
  build([]);

  function ownedSet(owned) {
    const s = new Set(['bodyweight', ...(owned || [])]);
    if (s.has('gym')) GYM_IMPLIES.forEach(x => s.add(x));
    return s;
  }
  function available(ex, owned) {
    const s = owned instanceof Set ? owned : ownedSet(owned);
    return (ex.eq || []).every(e => s.has(e));
  }
  function availableList(owned) {
    const s = ownedSet(owned);
    return list.filter(e => available(e, s));
  }
  function matchExcel(name) {
    const n = String(name).toLowerCase();
    return list.find(e => e.excel && new RegExp(e.excel, 'i').test(n));
  }
  function alternatives(exId, owned) {
    const ex = byId[exId];
    if (!ex) return [];
    const s = ownedSet(owned);
    return list.filter(e => e.id !== exId && e.pattern === ex.pattern && available(e, s)).sort((a, b) => b.prio - a.prio);
  }

  return { build, get: id => byId[id], all: () => list, available, availableList, ownedSet, matchExcel, alternatives };
})();

const DAY_NAMES = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
const DAY_SHORT = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];

const PLAN_TYPES = {
  excel: { name: 'Plan z Twojego Excela', desc: 'Dokładnie Twój plan z pliku: 4 dni z hantlami + 3 dni regeneracji.' },
  upper_lower: { name: 'Góra / Dół (4 dni siłowe)', desc: 'Ten sam układ co w Excelu, ale ćwiczenia dobrane do całego Twojego sprzętu.' },
  fbw: { name: 'FBW – całe ciało (3 dni)', desc: 'Pon / Śr / Pt całe ciało, między nimi kondycja i mobilność. Dobre, gdy masz mniej czasu.' },
  ppl: { name: 'Push / Pull / Nogi (6 dni)', desc: 'Dla zaawansowanych – każda partia 2× w tygodniu.' }
};

const DAY_TEMPLATES = {
  upper_a: { name: 'GÓRA A', focus: 'Klatka / Plecy / Barki / Ramiona', kind: 'strength', slots: ['push_h', 'pull_h', 'push_v', 'pull_v|push_h', 'arms_ss|biceps', 'triceps'] },
  lower_a: { name: 'DÓŁ A', focus: 'Nogi / Pośladki / Brzuch', kind: 'strength', slots: ['squat', 'hinge', 'lunge', 'calf', 'core'] },
  upper_b: { name: 'GÓRA B', focus: 'Barki / Plecy / Klatka / Ramiona', kind: 'strength', slots: ['pull_h', 'push_h', 'delts_side', 'chest_fly', 'delts_rear', 'pull_v|biceps'] },
  lower_b: { name: 'DÓŁ B', focus: 'Pośladki / Nogi / Core', kind: 'strength', slots: ['lunge', 'glute', 'squat', 'hinge_uni|hinge', 'core'] },
  fbw_a: { name: 'FBW A', focus: 'Całe ciało', kind: 'strength', slots: ['squat', 'push_h', 'pull_h', 'hinge', 'push_v', 'core'] },
  fbw_b: { name: 'FBW B', focus: 'Całe ciało', kind: 'strength', slots: ['hinge', 'pull_v|pull_h', 'push_h', 'lunge', 'delts_side', 'core'] },
  fbw_c: { name: 'FBW C', focus: 'Całe ciało', kind: 'strength', slots: ['lunge', 'pull_h', 'push_v', 'glute', 'biceps|arms_ss', 'triceps'] },
  push: { name: 'PUSH', focus: 'Klatka / Barki / Triceps', kind: 'strength', slots: ['push_h', 'push_v', 'push_h', 'chest_fly', 'delts_side', 'triceps'] },
  pull: { name: 'PULL', focus: 'Plecy / Tył barków / Biceps', kind: 'strength', slots: ['pull_v|pull_h', 'pull_h', 'pull_h', 'delts_rear', 'biceps', 'biceps|core'] },
  legs: { name: 'NOGI', focus: 'Nogi / Pośladki / Brzuch', kind: 'strength', slots: ['squat', 'hinge', 'lunge', 'glute', 'quad_iso|hinge_uni', 'calf', 'core'] },
  recovery: { name: 'AKTYWNA REGENERACJA', focus: 'Spacer + mobilność', kind: 'recovery', slots: ['walk', 'mobility'] },
  cardio: { name: 'KONDYCJA & MOBILNOŚĆ', focus: 'Cardio + rozciąganie', kind: 'recovery', slots: ['cardio', 'mobility'] },
  rest: { name: 'PEŁNA REGENERACJA', focus: 'Luźny spacer i odpoczynek', kind: 'recovery', slots: ['walk'] }
};
const WEEK_LAYOUTS = {
  upper_lower: ['upper_a', 'lower_a', 'recovery', 'upper_b', 'lower_b', 'cardio', 'rest'],
  fbw: ['fbw_a', 'recovery', 'fbw_b', 'cardio', 'fbw_c', 'recovery', 'rest'],
  ppl: ['push', 'pull', 'legs', 'push', 'pull', 'legs', 'rest']
};

const PlanGen = {
  /* Plan zbudowany wprost z wierszy arkusza Plan_Treningowy */
  fromExcel(planRows) {
    const days = DAY_NAMES.map(() => ({ name: 'ODPOCZYNEK', focus: '', kind: 'recovery', items: [] }));
    const extra = [];
    for (const r of planRows) {
      const d = days[r.dayIndex];
      const fm = String(r.focus || '').match(/^([^(]+)(?:\((.*)\))?/);
      d.name = (fm ? fm[1] : r.focus).trim() || d.name;
      d.focus = fm && fm[2] ? fm[2].trim() : '';
      let ex = Exercises.matchExcel(r.exercise);
      if (!ex) {
        const id = 'xl_' + plain(r.exercise).replace(/[^a-z0-9]+/g, '_').slice(0, 40);
        ex = { id, name: r.exercise, pattern: /spacer|trucht|rower|marsz/i.test(r.exercise) ? 'cardio' : /rozci|mobil|rolow/i.test(r.exercise) ? 'mobility' : 'core', eq: [], sets: 3, reps: '', rest: 60, prio: 5, tip: r.tip, custom: true, fromExcel: true };
        extra.push(ex);
      }
      const sm = String(r.setsReps || '').match(/^\s*(\d+)\s*(?:obwod\S*\s*)?x\s*(.+)$/i);
      const rest = parseInt(String(r.rest || '').replace(/[^\d]/g, ''), 10) || 0;
      d.items.push({ exId: ex.id, sets: sm ? parseInt(sm[1], 10) : ex.sets, reps: sm ? sm[2].trim() : (r.setsReps || ex.reps), rest: rest || ex.rest, tip: r.tip || ex.tip });
      if (ex.pattern === 'walk' || ex.pattern === 'cardio' || ex.pattern === 'mobility') { /* dzień regeneracyjny */ } else d.kind = 'strength';
    }
    return { type: 'excel', generatedAt: new Date().toISOString(), days, extraExercises: extra };
  },

  generate(type, owned) {
    const layout = WEEK_LAYOUTS[type] || WEEK_LAYOUTS.upper_lower;
    const s = Exercises.ownedSet(owned);
    const avail = Exercises.all().filter(e => Exercises.available(e, s));
    const usedWeek = {};
    const days = layout.map(key => {
      const t = DAY_TEMPLATES[key];
      const usedDay = new Set();
      const items = [];
      for (const slot of t.slots) {
        let pick = null;
        for (const pat of slot.split('|')) {
          const cands = avail.filter(e => e.pattern === pat && !usedDay.has(e.id))
            .map(e => ({ e, score: e.prio - (usedWeek[e.id] || 0) * 2.5 }))
            .sort((a, b) => b.score - a.score);
          if (cands.length) { pick = cands[0].e; break; }
        }
        if (!pick) continue;
        usedDay.add(pick.id);
        usedWeek[pick.id] = (usedWeek[pick.id] || 0) + 1;
        items.push({ exId: pick.id, sets: pick.sets, reps: pick.reps, rest: pick.rest, tip: pick.tip });
      }
      return { name: t.name, focus: t.focus, kind: t.kind, items };
    });
    return { type, generatedAt: new Date().toISOString(), days };
  }
};
