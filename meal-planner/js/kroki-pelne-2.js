/* Pełne przepisy – obiady. Klucz: nazwa przepisu z aplikacji albo numer posiłku z planu (x-…).
   Każdy przepis to lista kroków na 1 porcję; pozycje zaczynające się od 💡 to wskazówki. */
var KROKI_PELNE = KROKI_PELNE || {};
Object.assign(KROKI_PELNE, {
"Spaghetti bolognese z wołowiną": [
  "Cebulę obierz i posiekaj w drobną kostkę. 1 ząbek czosnku obierz i przeciśnij przez praskę, a 1 marchewkę obierz i zetrzyj na tarce o drobnych oczkach. Postaw na ogniu duży garnek z ok. 1 l wody i 1 łyżeczką soli.",
  "Rozgrzej 1 łyżeczkę oliwy na szerokiej patelni na średnim ogniu. Wsyp cebulę i marchewkę i smaż 4 min, mieszając, aż cebula się zeszkli. Dodaj czosnek i smaż jeszcze 30 sekund.",
  "Zwiększ ogień do dużego, dodaj 150 g mielonej wołowiny i rozdrabniaj ją łopatką na drobne grudki. Smaż 6–7 min, aż mięso straci różowy kolor i lekko się zrumieni.",
  "Wlej 300 g passaty pomidorowej, dodaj ½ łyżeczki suszonego oregano, ¼ łyżeczki soli i szczyptę pieprzu. Zmniejsz ogień na mały i duś pod częściowo uchyloną pokrywką 15 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "W czasie duszenia sosu wrzuć do wrzątku 100 g makaronu spaghetti i gotuj według opakowania, zwykle 9–10 min, do stanu al dente. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "Spróbuj sosu i dopraw solą oraz pieprzem. Wymieszaj makaron z sosem na patelni, w razie potrzeby dolewając odrobinę wody z gotowania. Przełóż na talerz i posyp 15 g startego parmezanu.",
  "💡 Sos bolognese świetnie się mrozi – w szczelnym pojemniku wytrzyma w zamrażarce do 3 miesięcy, a w lodówce 3 dni."
],
"Gulasz wołowy z kaszą jęczmienną": [
  "Osusz 200 g wołowiny gulaszowej ręcznikiem papierowym i w razie potrzeby pokrój w kostkę ok. 2–3 cm. Cebulę obierz i posiekaj, marchewkę obierz i pokrój w półplasterki grubości ok. 5 mm, a paprykę umyj, usuń gniazdo nasienne i pokrój w paski.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Wrzuć mięso i obsmażaj 6–8 min, mieszając co minutę, aż zrumieni się ze wszystkich stron.",
  "Zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, aż się zeszkli. Oprósz mięso 1 łyżką mąki i 1 łyżeczką papryki słodkiej i mieszaj 1 min, aż mąka równomiernie się rozprowadzi.",
  "Wlej 300 ml gorącej wody, dodaj ½ łyżeczki soli, szczyptę pieprzu, 1 liść laurowy i 2 ziarna ziela angielskiego (jeśli masz). Zagotuj, przykryj i duś na małym ogniu ok. 1 godz., aż mięso będzie prawie miękkie. Od czasu do czasu zamieszaj.",
  "Dodaj marchewkę i paprykę i duś pod przykryciem kolejne 20 min, aż warzywa zmiękną, a sos zgęstnieje. Jeśli jest zbyt gęsty, dolej odrobinę wody.",
  "W czasie duszenia gulaszu przepłucz 80 g kaszy jęczmiennej na sitku, wsyp do 200 ml osolonej wody i gotuj pod przykryciem na małym ogniu 30–35 min, aż wchłonie wodę i zmięknie.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Usuń liść laurowy. Nałóż kaszę na talerz i polej gulaszem.",
  "💡 Gulasz możesz zrobić dzień wcześniej – po nocy w lodówce jest jeszcze smaczniejszy. Wytrzyma 3 dni, można go też zamrozić."
],
"Schab z patelni z ziemniakami i mizerią": [
  "Obierz 400 g ziemniaków, pokrój na mniejsze kawałki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 15–20 min, aż będą miękkie po nakłuciu widelcem.",
  "W tym czasie przygotuj mizerię. Umyj 1 ogórek i pokrój w cienkie plasterki, posól je szczyptą soli i odstaw na 5 min, a potem odlej puszczony sok. Wymieszaj z 100 g jogurtu naturalnego, 1 łyżką posiekanego koperku i szczyptą pieprzu.",
  "200 g schabu pokrojonego w plastry osusz papierem i rozbij tłuczkiem do grubości ok. 1 cm, układając go między dwiema warstwami folii spożywczej. Posól i oprósz pieprzem z obu stron.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na średnio-dużym ogniu. Połóż schab i smaż po 3–4 min z każdej strony, aż będzie rumiany, a w środku nie będzie różowy.",
  "Ziemniaki odcedź i odparuj 1 min w gorącym garnku. Posyp je odrobiną posiekanego koperku.",
  "Na talerzu ułóż schab, ziemniaki i mizerię i podaj od razu.",
  "💡 Nie smaż schabu zbyt długo, bo wysuszone mięso zrobi się twarde. Plaster grubości 1 cm w kilka minut będzie gotowy."
],
"Kotlety mielone z indyka z ziemniakami i buraczkami": [
  "Obierz 350 g ziemniaków, pokrój na ćwiartki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 20 min, aż będą miękkie.",
  "W misce połącz 200 g mielonego mięsa z indyka z 1 jajkiem, 1 łyżką mąki, ½ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki suszonego majeranku. Wyrabiaj ręką ok. 2 min, aż masa będzie jednolita.",
  "Zwilż dłonie wodą i uformuj z masy 2 owalne kotlety grubości ok. 2 cm, lekko spłaszczając środek – dzięki temu usmażą się równomiernie.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Smaż kotlety po 5 min z każdej strony, aż będą rumiane. Pod koniec przykryj patelnię na 1–2 min. Kotlety są gotowe, gdy po nakłuciu wypływa przezroczysty sok, a w środku nie ma różowego.",
  "W tym czasie podgrzej 150 g buraczków w małym garnku lub w mikrofalówce 2 min i dopraw szczyptą soli i pieprzu.",
  "Ziemniaki odcedź i podaj z kotletami oraz ciepłymi buraczkami.",
  "💡 Gotowe kotlety możesz przechowywać w lodówce do 2 dni. Odgrzewaj je na suchej patelni pod przykryciem."
],
"Pieczony łosoś z batatami i fasolką szparagową": [
  "Nagrzej piekarnik do 200°C (góra-dół) i wyłóż blachę papierem do pieczenia. 400 g batatów umyj, obierz i pokrój w kostkę ok. 2 cm.",
  "Wymieszaj bataty na blasze z ½ łyżki oliwy, ½ łyżeczki papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie i piecz na środkowej półce 20 min.",
  "W tym czasie odetnij końcówki 150 g fasolki szparagowej i wymieszaj ją z drugą ½ łyżki oliwy oraz szczyptą soli. 150 g łososia osusz papierem, posól, popieprz i skrop kilkoma kroplami soku z cytryny (jeśli masz).",
  "Po 20 min wyjmij blachę, przesuń bataty na jedną stronę, dołóż fasolkę i łososia skórą do dołu. Wstaw z powrotem do piekarnika i piecz 12–15 min.",
  "Łosoś jest gotowy, gdy mięso łatwo rozdziela się widelcem i jest jednolicie różowe. Fasolka ma być miękka, ale jeszcze lekko chrupiąca, a bataty miękkie i lekko przyrumienione na brzegach. Przełóż na talerz i podaj od razu.",
  "💡 Resztki w lodówce wytrzymają 2 dni. Odgrzewaj łososia krótko i na małym ogniu, żeby się nie wysuszył."
],
"Kurczak w sosie pieczarkowym z makaronem": [
  "Zagotuj w garnku wodę z łyżeczką soli. Wrzuć 90 g makaronu i gotuj według opakowania, zwykle 8–10 min. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "200 g piersi z kurczaka osusz i pokrój w kostkę ok. 2 cm, oprósz solą i pieprzem. 200 g pieczarek oczyść wilgotną ściereczką i pokrój w plasterki, a cebulę obierz i posiekaj drobno.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni na średnio-dużym ogniu. Smaż kurczaka 5 min, mieszając, aż zbieleje ze wszystkich stron i lekko się zrumieni. Przełóż na talerz.",
  "Na tej samej patelni smaż cebulę 2–3 min, aż się zeszkli. Dodaj pieczarki i smaż 5 min, aż odparuje woda i zaczną się rumienić.",
  "Włóż kurczaka z powrotem na patelnię. Wymieszaj 80 g śmietany z 3 łyżkami wody, wlej do patelni i dopraw solą, pieprzem oraz ½ łyżeczki czosnku granulowanego. Duś na małym ogniu 5 min, aż sos lekko zgęstnieje, a w kurczaku nie będzie różowego miejsca.",
  "Dodaj makaron i wymieszaj. Jeśli sos jest za gęsty, dolej odrobinę wody z gotowania. Spróbuj, dopraw solą i pieprzem i podaj od razu."
],
"Leczo z kurczakiem i ryżem": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie. Zostaw pod przykryciem na 5 min.",
  "200 g piersi z kurczaka pokrój w kostkę ok. 2 cm, posól i popieprz. Cebulę obierz i posiekaj, 2 papryki umyj, usuń gniazda nasienne i pokrój w paski grubości ok. 1 cm, a cukinię w półplasterki.",
  "Rozgrzej 1 łyżeczkę oleju w szerokim garnku na średnio-dużym ogniu. Smaż kurczaka 4 min, aż zbieleje, dodaj cebulę i smaż jeszcze 3 min, aż się zeszkli.",
  "Wsyp paprykę i cukinię i smaż 5 min, mieszając. Dodaj 1 łyżeczkę papryki słodkiej i wymieszaj.",
  "Wlej 200 g pomidorów z puszki, rozgniatając je łyżką, dodaj ¼ łyżeczki soli i szczyptę pieprzu. Zmniejsz ogień i duś pod przykryciem 10 min, aż warzywa zmiękną, a kurczak w środku będzie biały, bez różowego.",
  "Spróbuj leczo i dopraw solą oraz pieprzem. Rozluźnij ryż widelcem i podaj leczo z ryżem.",
  "💡 Leczo dobrze znosi odgrzewanie – w lodówce wytrzyma 3 dni."
],
"Chili con carne z ryżem": [
  "Cebulę obierz i posiekaj w kostkę. 150 g fasoli i 80 g kukurydzy odcedź na sitku i opłucz zimną wodą. 80 g ryżu wsyp do garnka z 160 ml osolonej wody i zagotuj.",
  "Ryż przykryj, zmniejsz ogień na najmniejszy i gotuj 12–15 min, aż wchłonie wodę. Zostaw pod przykryciem.",
  "W tym czasie rozgrzej 1 łyżeczkę oleju w osobnym garnku na średnim ogniu i smaż cebulę 3–4 min, aż się zeszkli. Zwiększ ogień, dodaj 150 g mielonej wołowiny i rozdrabniaj łopatką. Smaż 6 min, aż mięso się zrumieni i nie będzie różowe.",
  "Dodaj ½ łyżeczki kuminu, ½ łyżeczki papryki słodkiej i ¼ łyżeczki ostrej papryki chili (więcej, jeśli lubisz ostro). Smaż 30 sekund, mieszając, żeby przyprawy wydobyły aromat.",
  "Wlej 200 g pomidorów z puszki, rozgniatając je łyżką, dodaj fasolę, kukurydzę, ½ łyżeczki soli i szczyptę pieprzu. Gotuj na małym ogniu 15 min, mieszając co kilka minut, aż sos zgęstnieje.",
  "Spróbuj chili i dopraw solą. Rozluźnij ryż widelcem i podaj chili z ryżem.",
  "💡 Chili świetnie się mrozi – w zamrażarce wytrzyma do 3 miesięcy, a w lodówce 3–4 dni."
],
"Pomidorówka z ryżem i kurczakiem": [
  "Wlej 600 ml wody do garnka, dodaj 200 g piersi z kurczaka, 1 obraną marchewkę, 1 liść laurowy, 2 ziarna ziela angielskiego i ½ łyżeczki soli. Zagotuj, zmniejsz ogień na mały i gotuj 20 min, aż kurczak będzie ugotowany w środku (bez różowego).",
  "W tym czasie ugotuj 60 g ryżu w osobnym garnku w osolonej wodzie według opakowania, zwykle 12–15 min, i odcedź.",
  "Wyjmij kurczaka i marchewkę z garnka. Marchew pokrój w półplasterki, a kurczaka drobno poszarp widelcami. Usuń z zupy liść laurowy i ziele angielskie.",
  "Wlej do zupy 400 g passaty pomidorowej, dodaj ½ łyżeczki suszonej bazylii, szczyptę pieprzu i ewentualnie szczyptę cukru. Gotuj 5 min na małym ogniu.",
  "Wymieszaj 50 g śmietany z 3 łyżkami gorącej zupy, żeby się nie zważyła, i wlej do garnka, mieszając. Włóż z powrotem marchew i kurczaka.",
  "Spróbuj i dopraw solą oraz pieprzem. Nałóż ryż na talerz, zalej zupą i podaj z 2 kromkami chleba.",
  "💡 Ryż najlepiej przechowywać osobno, bo w zupie napęcznieje. Sama zupa w lodówce wytrzyma 3 dni."
],
"Rosół z makaronem i kurczakiem": [
  "Cebulę przekrój na pół i opal przekrojoną stroną na suchej patelni na średnim ogniu 3–4 min, aż ściemnieje. Dzięki temu rosół zyska złoty kolor i głębszy smak.",
  "Włóż do garnka 250 g piersi z kurczaka, 2 obrane marchewki i opaloną cebulę. Zalej 1 l zimnej wody i dodaj 1 liść laurowy, 3 ziarna pieprzu i 3 ziarna ziela angielskiego.",
  "Zagotuj na średnim ogniu i zbierz łyżką szumowiny, które wypłyną na wierzch. Zmniejsz ogień na mały i gotuj pod uchyloną pokrywką 40 min, aż kurczak będzie miękki, a w środku nie będzie różowy.",
  "W ostatnich 10 min ugotuj 100 g makaronu w osobnym garnku w osolonej wodzie według opakowania. Odcedź.",
  "Wyjmij mięso i marchew z garnka. Marchew pokrój w plasterki, a kurczaka poszarp widelcem. Rosół przecedź przez sito i dopraw ¾ łyżeczki soli oraz szczyptą pieprzu.",
  "Na talerz nałóż makaron, mięso i marchew, zalej gorącym rosołem i posyp 1 łyżką posiekanej natki pietruszki.",
  "💡 Makaron trzymaj osobno od rosołu – nie rozmięknie. Sam rosół wytrzyma w lodówce 3 dni."
],
"Krupnik z kaszą jęczmienną i kurczakiem": [
  "Wlej 1 l wody do garnka, dodaj 200 g piersi z kurczaka, 1 liść laurowy, 3 ziarna ziela angielskiego i ½ łyżeczki soli. Zagotuj i gotuj na małym ogniu 15 min.",
  "W tym czasie obierz 300 g ziemniaków i pokrój w kostkę ok. 1,5 cm. 1 marchewkę obierz i zetrzyj na tarce o grubych oczkach, a 60 g kaszy jęczmiennej przepłucz na sitku.",
  "Wyjmij kurczaka z garnka, a do wywaru wsyp kaszę, ziemniaki i marchewkę. Gotuj pod przykryciem na małym ogniu 20 min, aż kasza i ziemniaki będą miękkie.",
  "Kurczaka pokrój w kostkę lub poszarp, upewnij się, że w środku nie jest różowy, i włóż z powrotem do zupy na ostatnie 2 min gotowania.",
  "Dopraw solą i pieprzem, wyjmij liść laurowy. Posyp 1 łyżką posiekanej natki pietruszki i podaj z 2 kromkami chleba.",
  "💡 Krupnik gęstnieje przy stygnięciu – przy odgrzewaniu dolej odrobinę wody. W lodówce wytrzyma 3 dni."
],
"Gołąbki z indykiem w sosie pomidorowym": [
  "Z 300 g kapusty wytnij głąb. Zagotuj duży garnek wody, zanurz kapustę i gotuj 5 min, aż zewnętrzne liście zmiękną. Zdejmuj je po kolei (potrzebujesz 4–5 dużych), odciśnij, a grubą nerwację wytnij lub cienko spłaszcz nożem.",
  "Ugotuj 50 g ryżu w osolonej wodzie 10 min (powinien być półtwardy) i odcedź. Cebulę obierz, posiekaj drobno i podsmaż na patelni na 1 łyżeczce oleju 3 min, aż się zeszkli.",
  "W misce wymieszaj 200 g mielonego mięsa z indyka z ryżem, cebulą, ¾ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki majeranku. Wyrabiaj ok. 2 min, aż farsz będzie jednolity.",
  "Na środek każdego liścia połóż 2–3 łyżki farszu, zawiń boki do środka i zwiń w ciasny rulonik. Ułóż gołąbki szwem do dołu w szerokim garnku, ściśle obok siebie.",
  "Wymieszaj 200 g passaty pomidorowej ze 150 ml wody, ¼ łyżeczki soli i szczyptą pieprzu i zalej gołąbki. Zagotuj, przykryj i duś na małym ogniu 50 min, aż kapusta zmięknie, a mięso będzie ugotowane i nie będzie różowe.",
  "W tym czasie obierz 250 g ziemniaków, pokrój na ćwiartki i ugotuj w osolonej wodzie 20 min, aż będą miękkie. Odcedź.",
  "Podaj gołąbki z sosem i ziemniakami.",
  "💡 Gołąbki doskonale się mrożą – po rozmrożeniu odgrzewaj je na małym ogniu z odrobiną wody."
],
"Kurczak teriyaki z ryżem i brokułem": [
  "Wsyp 100 g ryżu do garnka z 200 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie. Zostaw pod przykryciem. 200 g brokułu podziel na małe różyczki.",
  "W miseczce wymieszaj 2 łyżki sosu sojowego, 1 łyżkę miodu, 1 ząbek czosnku przeciśnięty przez praskę, ½ łyżeczki startego świeżego imbiru (lub ¼ łyżeczki mielonego) i 2 łyżki wody.",
  "200 g piersi z kurczaka pokrój w paski szerokości ok. 1,5 cm. Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu i smaż kurczaka 5–6 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Wlej przygotowany sos teriyaki, zmniejsz ogień na średni i gotuj 2 min, mieszając, aż sos zgęstnieje i oblepi kurczaka.",
  "W tym czasie ugotuj brokuł na parze lub w sitku nad garnkiem z wrzątkiem, pod przykryciem, przez 5–6 min, aż będzie intensywnie zielony i miękki, ale jeszcze sprężysty.",
  "Rozłóż ryż na talerzu, obok połóż brokuł i kurczaka i polej sosem, który został na patelni.",
  "💡 Jeśli sos zgęstnieje za mocno, dolej łyżkę wody i krótko zagotuj."
],
"Makaron z tuńczykiem, pomidorami i oliwkami": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g makaronu według opakowania, zwykle 9–10 min. Odlej pół szklanki wody z gotowania i odcedź makaron.",
  "W tym czasie obierz 1 ząbek czosnku i posiekaj. 30 g oliwek pokrój w plasterki. Tuńczyka z puszki odsącz.",
  "Rozgrzej 1 łyżkę oliwy na patelni na średnim ogniu. Dodaj czosnek i smaż 30 sekund, aż zacznie pachnieć, uważając, żeby się nie przypalił.",
  "Dodaj 200 g pomidorów z puszki, rozgniatając je łyżką, oraz oliwki. Dopraw szczyptą soli, szczyptą pieprzu i ½ łyżeczki oregano. Gotuj 8 min na średnim ogniu, aż sos zgęstnieje.",
  "Wmieszaj tuńczyka, rozdzielając go widelcem na kawałki, i podgrzewaj 1–2 min. Dodaj makaron i 2–3 łyżki wody z gotowania, dokładnie wymieszaj.",
  "Spróbuj i dopraw. Przełóż na talerz i posyp 15 g startego parmezanu."
],
"Risotto z kurczakiem i pieczarkami": [
  "Zagotuj w garnku ok. 400 ml wody lub bulionu i utrzymuj na małym ogniu. 200 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, 200 g pieczarek w plasterki, a cebulę w drobną kostkę.",
  "Rozgrzej 1 łyżeczkę oliwy w szerokim garnku na średnim ogniu. Wsyp kurczaka, posól i smaż 4 min, aż zbieleje. Przełóż na talerz.",
  "W tym samym garnku roztop ½ łyżeczki masła, dodaj cebulę i smaż 3 min, aż się zeszkli. Wsyp pieczarki i smaż 5 min, aż odparuje woda i zaczną się rumienić.",
  "Wsyp 90 g ryżu (najlepiej arborio lub innego okrągłoziarnistego) i smaż 1 min, mieszając, aż ziarna staną się szkliste.",
  "Wlewaj po 1 chochli gorącego bulionu, mieszając. Gdy ryż wchłonie płyn, dodaj kolejną porcję. Powtarzaj przez ok. 18–20 min, aż ryż będzie miękki, ale lekko sprężysty w środku, a całość kremowa.",
  "Włóż kurczaka z powrotem do garnka na ostatnie 3 min gotowania, żeby się dogotował (w środku nie może być różowy). Zdejmij z ognia, dodaj drugą ½ łyżeczki masła i 20 g startego parmezanu i wymieszaj.",
  "Spróbuj i dopraw solą oraz pieprzem. Podaj od razu, bo risotto szybko gęstnieje.",
  "💡 Jeśli risotto zgęstnieje, dolej łyżkę gorącej wody i zamieszaj – wróci do kremowej konsystencji."
],
"Pilaw z bulguru z indykiem i warzywami": [
  "200 g polędwiczek z indyka osusz i pokrój w kostkę ok. 2 cm, posól i popieprz. Cebulę obierz i posiekaj, paprykę i cukinię umyj i pokrój w kostkę ok. 1,5 cm.",
  "Rozgrzej 1 łyżkę oliwy w szerokim garnku na średnio-dużym ogniu. Smaż indyka 4–5 min, aż zbieleje i lekko się zrumieni. Dodaj cebulę i smaż 2–3 min, aż się zeszkli.",
  "Wsyp paprykę i cukinię i smaż 3 min, mieszając. Dodaj 80 g bulguru i smaż 2 min, aż ziarna lekko się podprażą.",
  "Wlej 200 ml gorącej wody, dodaj ½ łyżeczki soli, ½ łyżeczki papryki słodkiej, ¼ łyżeczki kuminu i szczyptę pieprzu. Zagotuj, zmniejsz ogień na najmniejszy, przykryj i duś 12 min, nie mieszając.",
  "Zdejmij garnek z ognia i zostaw pod przykryciem na 3 min. Rozluźnij pilaw widelcem, spróbuj i w razie potrzeby dopraw. Sprawdź, czy kawałki indyka w środku nie są różowe.",
  "💡 Pilaw dobrze nadaje się do pudełka na następny dzień – w lodówce wytrzyma 3 dni."
],
"Domowy burger wołowy z frytkami z piekarnika": [
  "Nagrzej piekarnik do 220°C (góra-dół). 300 g ziemniaków umyj i pokrój w słupki grubości ok. 1 cm (ze skórką lub bez). Wymieszaj w misce z 1 łyżeczką oleju i ¼ łyżeczki soli, rozłóż na blasze z papierem w jednej warstwie i piecz 25 min, w połowie czasu obróć.",
  "150 g mielonej wołowiny wymieszaj z ¼ łyżeczki soli i szczyptą pieprzu, nie wyrabiaj zbyt długo. Uformuj okrągły kotlet nieco szerszy od bułki, bo się skurczy, i zrób kciukiem wgłębienie na środku.",
  "Rozgrzej suchą patelnię na średnio-dużym ogniu. Smaż kotlet 3–4 min z każdej strony, aż będzie dobrze wypieczony – mielona wołowina nie może być w środku różowa.",
  "Na ostatnią minutę smażenia połóż na kotlecie 1 plaster sera żółtego i przykryj patelnię pokrywką, aż ser się rozpuści.",
  "Bułkę przekrój na pół i podpiecz przekrojoną stroną na patelni lub w piekarniku 1–2 min. Pomidor pokrój w plastry, a 30 g sałaty umyj i osusz.",
  "Na dolną połówkę bułki nałóż 1 łyżkę ketchupu, połóż sałatę, pomidor i kotlet z serem. Przykryj górną połówką i podaj od razu z frytkami."
],
"Gyros z kurczakiem w picie z sosem czosnkowym": [
  "200 g piersi z kurczaka pokrój w cienkie paski ok. 5 mm i obtocz w przyprawie gyros. Odstaw na 5 min, żeby mięso przejęło smak.",
  "W tym czasie przygotuj sos. Wymieszaj 100 g jogurtu greckiego z 1 ząbkiem czosnku przeciśniętym przez praskę, szczyptą soli i szczyptą pieprzu.",
  "Pomidor pokrój w plastry, pół ogórka w półplasterki, a 50 g sałaty podrzyj na kawałki. 30 g fety pokrusz widelcem.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Podgrzej 2 chlebki pita po 30 sekund z każdej strony na suchej patelni lub w tosterze, żeby były miękkie i elastyczne.",
  "Nadziej pity sałatą, pomidorem, ogórkiem, kurczakiem i fetą, a na wierzch polej sosem czosnkowym. Podaj od razu."
],
"Carbonara z szynką (lżejsza wersja)": [
  "Zagotuj w dużym garnku wodę z łyżeczką soli. Wsyp 100 g makaronu i gotuj według opakowania do stanu al dente, zwykle 9–10 min. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "W tym czasie w misce roztrzep 2 jajka z 30 g startego parmezanu i dużą szczyptą pieprzu.",
  "70 g szynki pokrój w paski ok. 1 cm. Rozgrzej 1 łyżeczkę oliwy na dużej patelni na średnim ogniu i smaż szynkę 3 min, aż lekko się zrumieni.",
  "Zdejmij patelnię z ognia – dzięki temu jajka się nie zważą. Wrzuć gorący makaron do szynki i wymieszaj.",
  "Wlej masę jajeczną i mieszaj energicznie, dolewając po 1–2 łyżki wody z makaronu, aż powstanie kremowy, gładki sos oblepiający makaron. Jeśli sos jest za gęsty, dodaj jeszcze trochę wody.",
  "Spróbuj i w razie potrzeby dopraw pieprzem – sól zwykle nie jest potrzebna, bo szynka i parmezan są słone. Podaj od razu.",
  "💡 Carbonara szybko stygnie i gęstnieje, więc jedz ją zaraz po przygotowaniu."
],
"Pierś z kurczaka faszerowana szpinakiem i fetą z kuskusem": [
  "Nagrzej piekarnik do 190°C (góra-dół). 50 g szpinaku umyj i drobno posiekaj, 40 g fety pokrusz widelcem i wymieszaj ze szpinakiem oraz szczyptą pieprzu.",
  "200 g piersi z kurczaka osusz. Ostrym nożem zrób w boku piersi głęboką kieszonkę, nie przecinając jej na wylot. Posól i popieprz z zewnątrz, nadziej farszem i zepnij otwór wykałaczkami.",
  "Rozgrzej 1 łyżkę oliwy na patelni, która nadaje się do piekarnika, na średnio-dużym ogniu i obsmaż pierś po 2–3 min z każdej strony, aż się zrumieni.",
  "Przełóż pierś do naczynia żaroodpornego (jeśli patelnia nie nadaje się do piekarnika) i piecz 18 min, aż mięso nie będzie różowe, a sok przezroczysty. Zostaw na 5 min pod folią, żeby sok się rozłożył.",
  "W tym czasie wsyp 80 g kuskusu do miski, dodaj szczyptę soli, zalej 100 ml wrzątku, przykryj talerzem i zostaw na 5 min. Rozluźnij widelcem.",
  "Pomidor pokrój w kostkę i wymieszaj z kuskusem oraz szczyptą pieprzu. Z piersi wyjmij wykałaczki, pokrój ją w grube plastry i podaj z kuskusem."
],
"Dorsz pieczony z ziemniakami i surówką z marchewki": [
  "Obierz 400 g ziemniaków, pokrój na ćwiartki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 15–20 min, aż będą miękkie. Nagrzej piekarnik do 200°C (góra-dół).",
  "200 g dorsza osusz papierem i ułóż w naczyniu żaroodpornym posmarowanym kilkoma kroplami oliwy. Posól, popieprz i skrop sokiem z ¼ cytryny. Polej 1 łyżką oliwy.",
  "Piecz rybę na środkowej półce 15 min, aż mięso zmieni kolor na biały i będzie się łatwo rozdzielać widelcem.",
  "W tym czasie przygotuj surówkę. Obierz 2 marchewki i 1 jabłko, zetrzyj na tarce o grubych oczkach, wymieszaj ze szczyptą soli i skrop sokiem z cytryny, żeby jabłko nie ciemniało.",
  "Ziemniaki odcedź i posyp odrobiną posiekanej natki lub koperku (jeśli masz).",
  "Podaj rybę z ziemniakami i surówką, polewając sosem z naczynia.",
  "💡 Dorsz piecze się krótko, więc nie przetrzymuj go w piekarniku – gdy mięso robi się mlecznobiałe i dzieli się na płatki, jest gotowy."
],
"Ryba po grecku z ryżem": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. Zostaw pod przykryciem. Cebulę obierz i posiekaj, 2 marchewki obierz i zetrzyj na tarce o grubych oczkach.",
  "200 g dorsza osusz i pokrój na 2–3 kawałki. Posól i popieprz, a następnie obtocz w 1 łyżce mąki, strzepując nadmiar.",
  "Rozgrzej ½ łyżki oleju na patelni na średnio-dużym ogniu i smaż rybę po 3 min z każdej strony, aż się zrumieni. Przełóż na talerz.",
  "Na tej samej patelni rozgrzej drugą ½ łyżki oleju, wsyp cebulę i marchew. Smaż 5 min na średnim ogniu, mieszając, aż warzywa zmiękną.",
  "Dodaj 150 g passaty pomidorowej, 3 łyżki wody, ¼ łyżeczki soli, szczyptę pieprzu i szczyptę cukru (jeśli masz). Duś na małym ogniu 10 min, aż sos zgęstnieje.",
  "Ułóż rybę w sosie, przykryj i podgrzewaj 2 min, uważając, żeby jej nie rozbić. Rozluźnij ryż widelcem i podaj z rybą.",
  "💡 Ryba po grecku smakuje też na zimno – w lodówce wytrzyma 2 dni."
],
"Makaron z łososiem i szpinakiem": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g makaronu według opakowania do stanu al dente. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "120 g łososia (bez skóry) pokrój w kostkę ok. 2 cm i posól. 1 ząbek czosnku obierz i posiekaj drobno, a 80 g szpinaku opłucz.",
  "Rozgrzej kilka kropel oleju na patelni na średnim ogniu. Smaż łososia 3 min, delikatnie obracając. Dodaj czosnek i smaż 30 sekund.",
  "Dodaj szpinak i smaż 1–2 min, aż zwiędnie. Wlej 60 g śmietany oraz 2–3 łyżki wody z makaronu, dopraw pieprzem i gotuj 2 min, aż sos lekko zgęstnieje. Łosoś ma być jednolicie różowy i łatwo się rozpadać.",
  "Wymieszaj sos z makaronem, spróbuj i dopraw solą. Przełóż na talerz i posyp 15 g startego parmezanu."
],
"Wołowina stir-fry z warzywami i ryżem": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. Zostaw pod przykryciem. 150 g wołowiny pokrój w cienkie paski, w poprzek włókien, grubości ok. 3 mm.",
  "Wymieszaj wołowinę z 1 łyżką sosu sojowego i ½ łyżeczki startego imbiru. 300 g mrożonej mieszanki warzyw wyjmij z opakowania i nie rozmrażaj.",
  "Rozgrzej 1 łyżeczkę oleju w woku lub na dużej patelni na bardzo dużym ogniu. Wrzuć wołowinę i smaż 2 min, mieszając, aż się zrumieni. Przełóż na talerz.",
  "Do tej samej patelni wsyp warzywa i smaż 5 min na dużym ogniu, mieszając, aż odparuje woda, a warzywa będą gorące, ale wciąż jędrne.",
  "Włóż wołowinę z powrotem na patelnię, wlej drugą łyżkę sosu sojowego, dodaj szczyptę pieprzu i smaż 1 min.",
  "Spróbuj i w razie potrzeby dopraw. Rozluźnij ryż widelcem i podaj z warzywami i wołowiną."
],
"Kurczak z blachy z ziemniakami i warzywami": [
  "Nagrzej piekarnik do 200°C (góra-dół, środkowa półka). 400 g ziemniaków umyj i pokrój w ćwiartki lub grube kliny (ok. 3 cm), cebulę obierz i pokrój w ósemki, paprykę w duże kawałki ok. 3 cm, a cukinię w grube półplasterki.",
  "250 g piersi z kurczaka pokrój w kawałki 3–4 cm. W dużej misce wymieszaj kurczaka i warzywa z 1 łyżką oliwy, ¾ łyżeczki soli, ½ łyżeczki papryki słodkiej, ½ łyżeczki suszonego tymianku lub oregano i szczyptą pieprzu.",
  "Rozłóż na blasze wyłożonej papierem do pieczenia w jednej warstwie, żeby się piekły, a nie dusiły. Ziemniaki ułóż po brzegach blachy.",
  "Piecz 35–40 min, w połowie czasu przemieszaj. Całość jest gotowa, gdy ziemniaki są miękkie i rumiane, a kurczak w środku biały, bez różowego.",
  "Spróbuj i w razie potrzeby dopraw solą. Podaj od razu, prosto z blachy.",
  "💡 Resztki dobrze się odgrzewają na patelni lub w piekarniku – w lodówce wytrzymają 2 dni."
],
"Dal z czerwonej soczewicy z ryżem": [
  "80 g czerwonej soczewicy przepłucz na sitku pod zimną wodą, aż woda będzie przejrzysta. Cebulę obierz i posiekaj w drobną kostkę.",
  "W garnku na średnim ogniu zeszklij cebulę na kilku kroplach oleju 4 min. Dodaj 1 łyżeczkę pasty curry i smaż 1 min, mieszając.",
  "Wsyp soczewicę, wlej 200 g pomidorów z puszki, 100 ml mleka kokosowego i 200 ml wody. Dodaj ½ łyżeczki soli. Zagotuj, zmniejsz ogień i gotuj 20 min pod uchyloną pokrywką, mieszając co kilka minut, aż soczewica się rozpadnie, a dal zgęstnieje.",
  "W międzyczasie wsyp 60 g ryżu do garnka z 120 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż wchłonie wodę.",
  "Spróbuj dal i dopraw solą, w razie potrzeby dolej odrobinę wody. Nałóż na ryż i podaj z 150 g jogurtu greckiego."
],
"Makaron z kurczakiem i brokułem w sosie serowym": [
  "Zagotuj wodę z łyżeczką soli. Wsyp 100 g makaronu i gotuj według opakowania. 200 g brokułu podziel na małe różyczki i wrzuć do garnka na ostatnie 4 min gotowania makaronu. Odcedź razem.",
  "180 g piersi z kurczaka pokrój w kostkę ok. 2 cm, posól i popieprz. Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu i smaż 6 min, aż kurczak się zrumieni i nie będzie różowy w środku.",
  "40 g sera żółtego zetrzyj na tarce o grubych oczkach. W małym garnku podgrzej 100 ml mleka na małym ogniu, nie doprowadzając do wrzenia.",
  "Dodaj ser do mleka i mieszaj 2 min, aż się rozpuści i powstanie gładki sos. Dopraw szczyptą pieprzu i szczyptą gałki muszkatołowej (jeśli masz).",
  "Połącz makaron i brokuł z kurczakiem, zalej sosem i delikatnie wymieszaj. Podaj od razu."
],
"Lasagne z wołowiną": [
  "Nagrzej piekarnik do 190°C (góra-dół). Małą cebulę (ok. ½ sztuki) i 1 ząbek czosnku obierz i drobno posiekaj. Rozgrzej 1 łyżeczkę oliwy na patelni na średnim ogniu i smaż cebulę 3 min, a potem dodaj czosnek na 30 sekund.",
  "Dodaj 150 g mielonej wołowiny i smaż 6 min, rozdrabniając łopatką, aż straci różowy kolor. Wlej 250 g passaty, dopraw ½ łyżeczki oregano, ¼ łyżeczki soli i szczyptą pieprzu. Duś 10 min, aż sos zgęstnieje.",
  "Do naczynia żaroodpornego o wymiarach ok. 15 × 20 cm wlej cienką warstwę sosu i przykryj płatem lasagne. Powtarzaj warstwy: sos, makaron, sos, tak by zużyć 80 g płatów (ok. 3 warstwy), a na wierzchu zostaw sos.",
  "Wlej na wierzch 100 ml mleka, rozprowadzając je równomiernie. Posyp 50 g startej mozzarelli i 15 g parmezanu.",
  "Przykryj naczynie folią aluminiową i piecz 20 min, potem zdejmij folię i piecz jeszcze 10 min, aż wierzch się zarumieni, a makaron będzie miękki po nakłuciu nożem.",
  "Odstaw lasagne na 5 min, żeby się związała, następnie pokrój i podaj.",
  "💡 Lasagne wytrzyma w lodówce 3 dni, a pokrojoną na porcje możesz zamrozić."
],
"Kasza gryczana z gulaszem z indyka": [
  "200 g indyka pokrój w kostkę ok. 2 cm, posól i popieprz, a potem obtocz w 1 łyżce mąki. Cebulę obierz i posiekaj, paprykę pokrój w paski, a 150 g pieczarek w ćwiartki.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z wysokim brzegiem na średnio-dużym ogniu. Obsmażaj indyka 5 min, mieszając, aż zrumieni się ze wszystkich stron.",
  "Dodaj cebulę i smaż 2 min, potem paprykę i pieczarki i smaż kolejne 4 min.",
  "Wlej 150 ml gorącej wody, dodaj ½ łyżeczki papryki słodkiej, ¼ łyżeczki soli i szczyptę pieprzu. Zagotuj i duś pod przykryciem na małym ogniu 15 min, mieszając od czasu do czasu, aż indyk będzie miękki i nie będzie różowy w środku.",
  "W międzyczasie przepłucz 100 g kaszy gryczanej, wsyp do 200 ml osolonej wody, zagotuj i gotuj pod przykryciem na najmniejszym ogniu 15 min, aż kasza wchłonie wodę.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Podaj z kaszą."
],
"Pulpety w sosie koperkowym z ryżem": [
  "W misce wyrób 200 g mielonego mięsa z indyka z 1 jajkiem, ½ łyżeczki soli i szczyptą pieprzu. Zwilżonymi dłońmi uformuj z masy 8–10 kulek wielkości orzecha włoskiego.",
  "Zagotuj w garnku 400 ml osolonej wody. Wrzucaj pulpety i gotuj na małym ogniu 15 min, aż wypłyną i będą ugotowane w środku, bez różowego. Wyjmij łyżką cedzakową, a wywar zachowaj.",
  "W tym czasie wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie.",
  "W małej misce rozmieszaj 50 g śmietany z 1 łyżką mąki, tak by nie było grudek. Dodaj ok. 150 ml gorącego wywaru, ciągle mieszając.",
  "Wlej mieszankę do garnka z resztą wywaru i zagotuj, mieszając. Gotuj 2–3 min, aż sos zgęstnieje. Dodaj 2 łyżki posiekanego koperku, szczyptę soli i szczyptę pieprzu.",
  "Włóż pulpety do sosu i podgrzewaj 2 min. Podaj z ryżem.",
  "💡 Pulpety w sosie w lodówce wytrzymają 2 dni. Odgrzewaj na małym ogniu, dolewając łyżkę wody."
]
});
Object.assign(KROKI_PELNE, {
"Burrito bowl z kurczakiem": [
  "Wsyp 70 g ryżu do garnka z 140 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie. Zostaw pod przykryciem. 120 g fasoli i 80 g kukurydzy odcedź na sitku i opłucz.",
  "180 g piersi z kurczaka osusz i pokrój w paski szerokości ok. 1,5 cm. Wymieszaj z ½ łyżeczki papryki słodkiej, ½ łyżeczki kuminu, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Fasolę podgrzej w małym garnku lub w mikrofalówce 1–2 min i dopraw szczyptą soli. Pomidor pokrój w kostkę, a pół awokado w plasterki.",
  "W misce ułóż osobno ryż, kurczaka, fasolę, kukurydzę, pomidora i awokado. Skrop sokiem z limonki lub cytryny (jeśli masz) i podaj od razu."
],
"Schabowy z ziemniakami i kapustą kiszoną": [
  "Obierz 300 g ziemniaków, pokrój na ćwiartki i ugotuj w osolonej wodzie 15–20 min, aż będą miękkie.",
  "180 g schabu rozbij tłuczkiem, układając go między dwiema warstwami folii, do grubości ok. 7 mm. Posól i popieprz z obu stron.",
  "Przygotuj dwa talerze: na jednym 30 g mąki, na drugim roztrzepane jajko. Obtocz schab najpierw w mące, potem w jajku, strzepując nadmiar. Jeśli masz, na końcu obtocz go jeszcze w bułce tartej.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż kotlet po 4 min z każdej strony, aż będzie złoty, a w środku nie będzie różowy. Odsącz na ręczniku papierowym.",
  "200 g kapusty kiszonej odciśnij z nadmiaru zalewy i w razie potrzeby posiekaj. Podaj surową lub podgrzej na małym ogniu 3–4 min.",
  "Podaj schabowy z ziemniakami i kapustą kiszoną, na przykład posypanymi koperkiem.",
  "💡 Jeśli kapusta jest bardzo kwaśna, krótko ją przepłucz zimną wodą przed odciśnięciem."
],
"Smażony ryż z jajkiem i kurczakiem": [
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Marchewkę obierz i zetrzyj na tarce o grubych oczkach. 150 g groszku zostaw w stanie mrożonym, bez rozmrażania. 2 jajka roztrzep widelcem z odrobiną soli.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub w woku na dużym ogniu. Smaż kurczaka 5 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Dodaj marchew i groszek i smaż 3 min, mieszając.",
  "Zsuń składniki na bok patelni, wlej jajka na wolne miejsce i mieszaj 1 min, aż się zetną w jajecznicę. Następnie połącz wszystko razem.",
  "Wsyp 80 g zimnego, wcześniej ugotowanego ryżu, rozbijając grudki. Wlej 2 łyżki sosu sojowego i smaż na dużym ogniu 3 min, mieszając, aż ryż będzie gorący i lekko przyrumieniony.",
  "Spróbuj i w razie potrzeby dopraw pieprzem. Podaj od razu.",
  "💡 Ryż najlepiej ugotować dzień wcześniej i wystudzić w lodówce – świeży, ciepły się skleja."
],
"Indyk w sosie miodowo-musztardowym z bulgurem": [
  "Wsyp 100 g bulguru do garnka, zalej 200 ml osolonej wody i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 10–12 min, aż woda się wchłonie. Zostaw pod przykryciem na 5 min.",
  "200 g indyka pokrój w kostkę ok. 2 cm, posól i popieprz. 200 g fasolki szparagowej oczyść z końcówek i ugotuj w osolonym wrzątku 6–8 min, aż będzie miękka. Odcedź.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż indyka 5 min, mieszając, aż zrumieni się ze wszystkich stron.",
  "Wymieszaj w miseczce 1 łyżkę musztardy, 1 łyżeczkę miodu i 3 łyżki wody. Wlej do patelni, zmniejsz ogień i duś 5 min, aż sos lekko zgęstnieje, a indyk będzie biały w środku, bez różowego.",
  "Rozluźnij bulgur widelcem. Podaj indyka z sosem, bulgurem i fasolką.",
  "💡 Jeśli sos będzie zbyt ostry, dodaj jeszcze odrobinę miodu lub łyżkę wody."
],
"Zupa gulaszowa z wołowiną": [
  "150 g wołowiny osusz i pokrój w kostkę ok. 1,5 cm. Cebulę obierz i posiekaj, 300 g ziemniaków obierz i pokrój w kostkę 1,5 cm, marchewkę obierz i pokrój w półplasterki, a paprykę w kawałki ok. 1,5 cm.",
  "W garnku rozgrzej kilka kropel oleju na dużym ogniu. Obsmażaj mięso 5 min, aż się zrumieni. Dodaj cebulę i smaż 3 min, aż się zeszkli.",
  "Zdejmij garnek z ognia, wsyp 1 łyżeczkę papryki słodkiej i wymieszaj – przypalona papryka robi się gorzka. Wlej 1 l wody, dodaj 1 liść laurowy i ½ łyżeczki soli.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i gotuj 30 min, aż mięso zacznie mięknąć.",
  "Dodaj ziemniaki, marchew, paprykę i 200 g pomidorów z puszki. Gotuj kolejne 20 min, aż warzywa będą miękkie, a mięso kruche.",
  "Spróbuj i dopraw solą oraz pieprzem. Usuń liść laurowy. Podaj z 2 kromkami chleba.",
  "💡 Zupa następnego dnia ma głębszy smak – w lodówce wytrzyma 3 dni."
],
"Falafele z piekarnika z kuskusem i jogurtem": [
  "Nagrzej piekarnik do 200°C (góra-dół, środkowa półka) i wyłóż blachę papierem do pieczenia. 240 g ciecierzycy odcedź i bardzo dobrze osusz ręcznikiem papierowym. Cebulę obierz i pokrój na kawałki.",
  "Zmiksuj ciecierzycę z cebulą, ½ łyżeczki kuminu, ½ łyżeczki soli, szczyptą pieprzu i 30 g mąki. Miksuj krótko, żeby powstała gruboziarnista masa, a nie gładka pasta.",
  "Jeśli masa jest zbyt luźna, dosyp łyżkę mąki. Zwilżonymi dłońmi uformuj 6–8 kulek wielkości orzecha włoskiego i lekko je spłaszcz.",
  "Ułóż na blasze i posmaruj wierzch 1 łyżką oleju. Piecz 25 min, po 12 min obróć. Falafele są gotowe, gdy są złote i chrupiące z wierzchu.",
  "W tym czasie wsyp 60 g kuskusu do miski, dodaj szczyptę soli, zalej 70 ml wrzątku, przykryj talerzem i zostaw na 5 min. Rozluźnij widelcem.",
  "Pomidor pokrój w kostkę. Podaj falafele z kuskusem, pomidorem i 150 g jogurtu greckiego doprawionego szczyptą soli i pieprzu.",
  "💡 Falafele po wystudzeniu wytrzymają w lodówce 3 dni. Odgrzewaj w piekarniku, żeby znów były chrupiące."
],
"Tofu z warzywami i ryżem po azjatycku": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. 200 g tofu wyjmij z opakowania, owiń ręcznikiem papierowym i połóż na nim ciężki talerz na 10 min, żeby odsączyć wodę.",
  "Osuszone tofu pokrój w kostkę ok. 2 cm. Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż tofu 8 min, obracając, aż wszystkie strony będą złote. Przełóż na talerz.",
  "Na tej samej patelni wsyp 300 g mrożonych warzyw prosto z opakowania i smaż 5 min na dużym ogniu, mieszając, aż odparuje woda, a warzywa będą gorące.",
  "Wlej 2 łyżki sosu sojowego, dodaj ½ łyżeczki startego imbiru i szczyptę pieprzu. Włóż tofu z powrotem na patelnię i smaż 1–2 min, ostrożnie mieszając.",
  "Spróbuj i w razie potrzeby dopraw. Rozluźnij ryż widelcem i podaj z tofu i warzywami."
],
"Kurczak w panierce owsianej z ziemniakami i surówką": [
  "Nagrzej piekarnik do 200°C (góra-dół, środkowa półka). Obierz 350 g ziemniaków, pokrój na ćwiartki i ugotuj w osolonej wodzie 15–20 min.",
  "200 g piersi z kurczaka pokrój w poprzek na 2 kotlety grubości ok. 1,5 cm i lekko rozbij tłuczkiem. Posól i popieprz.",
  "40 g płatków owsianych rozdrobnij w blenderze lub rozetrzyj w misce na grubszą mąkę, wymieszaj z ½ łyżeczki papryki słodkiej i szczyptą soli. 1 jajko roztrzep na osobnym talerzu.",
  "Obtocz kotlety w jajku, a potem dokładnie w płatkach, lekko dociskając. Ułóż na blasze posmarowanej 1 łyżeczką oleju.",
  "Piecz 20 min, w połowie czasu obracając, aż panierka będzie złota, a mięso w środku białe, bez różowego.",
  "Ziemniaki odcedź. Podaj kotlety z ziemniakami i 200 g surówki.",
  "💡 Płatki dobrze się trzymają, jeśli kotlet wcześniej dobrze osuszysz papierem."
],
"Zupa ogórkowa z kurczakiem": [
  "Do garnka wlej 1 l wody i dodaj 150 g piersi z kurczaka, 300 g ziemniaków pokrojonych w kostkę 1,5 cm, 1 marchewkę startą na tarce o grubych oczkach, 1 liść laurowy i ½ łyżeczki soli.",
  "Zagotuj, zmniejsz ogień i gotuj pod przykryciem 20 min, aż ziemniaki zmiękną, a kurczak będzie ugotowany w środku, bez różowego. Wyjmij kurczaka i poszarp go widelcami.",
  "3 ogórki kiszone obierz ze skórki i zetrzyj na tarce o grubych oczkach. Dodaj do zupy z 3 łyżkami zalewy z ogórków i gotuj 5 min.",
  "Wymieszaj 50 g śmietany z 3 łyżkami gorącej zupy, wlej do garnka i zamieszaj. Włóż kurczaka z powrotem do zupy i usuń liść laurowy.",
  "Spróbuj i dopraw pieprzem oraz w razie potrzeby solą lub zalewą. Podaj z 2 kromkami chleba i posiekanym koperkiem (jeśli masz).",
  "💡 Zupa w lodówce wytrzyma 3 dni. Po odgrzaniu dodaj odrobinę zalewy z ogórków, jeśli straci wyrazistość."
],
"Kurczak tikka masala z ryżem": [
  "200 g piersi z kurczaka pokrój w kostkę ok. 2,5 cm. Z 150 g jogurtu naturalnego odmierz połowę (ok. 75 g) i wymieszaj z kurczakiem, 1 łyżeczką pasty curry i szczyptą soli. Zostaw do zamarynowania na co najmniej 10 min – im dłużej, tym lepiej.",
  "W tym czasie wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. Cebulę obierz i posiekaj w drobną kostkę.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż kurczaka razem z marynatą 5 min, mieszając, aż się zrumieni.",
  "Dodaj cebulę i smaż 3 min, aż się zeszkli. Wlej 200 g pomidorów z puszki, rozgniatając je łyżką, i dodaj ¼ łyżeczki soli. Duś na małym ogniu 10 min, aż sos zgęstnieje, a kurczak będzie ugotowany i nie będzie różowy w środku.",
  "Zdejmij patelnię z ognia i wmieszaj pozostałe ok. 75 g jogurtu, żeby się nie zważył. Spróbuj i dopraw solą. Rozluźnij ryż widelcem i podaj z kurczakiem w sosie.",
  "💡 Danie smakuje jeszcze lepiej następnego dnia – w lodówce wytrzyma 3 dni."
],
"Łosoś teriyaki z ryżem i ogórkiem": [
  "Wsyp 100 g ryżu do garnka z 200 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. Ogórek umyj i pokrój w cienkie plasterki, posól szczyptą soli.",
  "Wymieszaj 2 łyżki sosu sojowego z 1 łyżeczką miodu i 1 łyżką wody. 150 g łososia osusz papierem.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Połóż łososia skórą do dołu i smaż 4 min, aż skóra będzie chrupiąca, a mięso zbieleje do połowy wysokości.",
  "Odwróć rybę, zmniejsz ogień i wlej sos. Gotuj 1–2 min, polewając rybę sosem, aż się zabarwi, a sos zgęstnieje. Łosoś jest gotowy, gdy mięso łatwo rozdziela się widelcem.",
  "Rozluźnij ryż widelcem. Podaj łososia z ryżem i plastrami ogórka, polewając sosem z patelni."
],
"Bataty faszerowane fasolą i serem": [
  "Nagrzej piekarnik do 200°C (góra-dół). 400 g batatów dokładnie wyszoruj, osusz i przekrój wzdłuż na pół. Nakłuj widelcem w kilku miejscach.",
  "Ułóż bataty przekrojem do dołu na blasze z papierem i piecz 35 min, aż miąższ będzie bardzo miękki, a nóż będzie wchodził bez oporu.",
  "150 g fasoli i 50 g kukurydzy odcedź i opłucz. Gdy bataty przestygną na tyle, by dało się je trzymać, wydrąż łyżką część miąższu, zostawiając warstwę ok. 5 mm, żeby zachować kształt łódki.",
  "Wymieszaj miąższ z fasolą, kukurydzą, ¼ łyżeczki soli, ½ łyżeczki papryki słodkiej i szczyptą pieprzu. Nałóż farsz z powrotem do batatów.",
  "Posyp 50 g startego sera żółtego i zapiekaj 8 min, aż ser się roztopi i zarumieni.",
  "Podaj gorące, z 100 g jogurtu greckiego obok lub na wierzchu.",
  "💡 Faszerowane bataty możesz przygotować wcześniej i zapiec tuż przed jedzeniem. W lodówce wytrzymają 2 dni."
],
"Strogonow wołowy z kaszą gryczaną": [
  "Wsyp 80 g kaszy gryczanej do garnka z 160 ml osolonej wody, zagotuj, zmniejsz ogień na najmniejszy, przykryj i gotuj 15 min. Zostaw pod przykryciem na 5 min.",
  "180 g wołowiny osusz i pokrój w cienkie paski ok. 5 mm szerokości i 4 cm długości. Cebulę obierz i pokrój w półplasterki, a 200 g pieczarek w plasterki.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na bardzo dużym ogniu. Wrzuć wołowinę i smaż 2–3 min, mieszając, aż się zrumieni. Przełóż na talerz, posól i popieprz.",
  "Na tej samej patelni zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, a potem pieczarki i smaż 5 min, aż odparuje woda.",
  "Wlej 100 g passaty i 50 g śmietany wymieszanej z 2 łyżkami wody, dodaj ¼ łyżeczki soli, szczyptę pieprzu i ½ łyżeczki papryki słodkiej. Duś 10 min na małym ogniu. Włóż wołowinę z powrotem na ostatnie 2 min.",
  "Podaj z kaszą i 1 ogórkiem kiszonym pokrojonym w plasterki lub słupki.",
  "💡 Wołowinę smaż krótko i na dużym ogniu, a duś ją tylko chwilę – długie gotowanie w sosie zrobi ją twardą."
],
"Indyk z kaszą jaglaną i surówką z kapusty": [
  "Przepłucz 80 g kaszy jaglanej na sitku pod gorącą wodą przez 1 min. Wsyp do garnka z 200 ml osolonej wody, zagotuj, przykryj i gotuj na małym ogniu 15 min. Zostaw pod przykryciem na 5 min.",
  "200 g indyka osusz, posól, popieprz i obtocz w ½ łyżeczki papryki słodkiej. Rozgrzej 1 łyżkę oliwy na patelni na średnio-dużym ogniu i smaż po 5–6 min z każdej strony (kawałek grubości ok. 1,5 cm), aż się zrumieni i nie będzie różowy w środku.",
  "W tym czasie przygotuj surówkę. 200 g kapusty poszatkuj cienko, posól szczyptą soli i zagnieć rękami przez 1 min, żeby zmiękła. Dodaj 1 marchewkę startą na tarce o grubych oczkach, 1 łyżkę jogurtu naturalnego i szczyptę pieprzu.",
  "Przykryj indyka folią na 3 min, a potem pokrój w plastry. Rozluźnij kaszę widelcem i podaj z surówką."
],
"Kopytka z kurczakiem w sosie szpinakowym": [
  "Zagotuj w garnku wodę z łyżeczką soli. Wrzuć 300 g kopytek i gotuj według opakowania, zwykle 2–3 min od wypłynięcia. Odcedź.",
  "200 g piersi z kurczaka pokrój w kostkę ok. 2 cm, posól i popieprz. 1 ząbek czosnku obierz i posiekaj, a 100 g szpinaku opłucz.",
  "Rozgrzej kilka kropel oleju na dużej patelni na średnio-dużym ogniu. Smaż kurczaka 6 min, mieszając, aż się zrumieni i nie będzie różowy w środku. Dodaj czosnek i smaż 30 sekund.",
  "Wsyp szpinak i smaż 1–2 min, aż zwiędnie. Wlej 50 g śmietany wymieszanej z 2 łyżkami wody i duś 3 min na małym ogniu.",
  "Dodaj kopytka, delikatnie wymieszaj i podgrzewaj 1–2 min. Spróbuj i dopraw solą oraz pieprzem."
],
"Dorsz w pomidorach z oliwkami i kuskusem": [
  "1 ząbek czosnku obierz i posiekaj, a 30 g oliwek pokrój w plasterki. 200 g dorsza osusz, pokrój na 2–3 kawałki i posól.",
  "Rozgrzej 1 łyżkę oliwy na szerokiej patelni na średnim ogniu. Smaż czosnek 30 sekund, aż zacznie pachnieć. Dodaj 200 g pomidorów z puszki, rozgniatając je łyżką, i oliwki. Dopraw szczyptą pieprzu i ½ łyżeczki oregano.",
  "Gotuj sos 5 min na średnim ogniu, aż lekko zgęstnieje. Ułóż w nim kawałki dorsza, przykryj i duś na małym ogniu 8 min, aż ryba zbieleje i będzie się łatwo rozdzielać widelcem.",
  "W tym czasie wsyp 100 g kuskusu do miski, dodaj szczyptę soli, zalej 120 ml wrzątku, przykryj talerzem i zostaw na 5 min. Rozluźnij widelcem.",
  "Nałóż kuskus na talerz i połóż na nim rybę, polewając sosem z oliwkami."
],
"Kaszotto z pęczaku z wołowiną i grzybami": [
  "150 g wołowiny osusz i pokrój w kostkę ok. 1,5 cm, posól i popieprz. Cebulę obierz i posiekaj, 1 marchewkę obierz i pokrój w drobną kostkę, a 150 g pieczarek w plasterki. Zagotuj ok. 400 ml wody lub bulionu i utrzymuj gorący.",
  "Rozgrzej 1 łyżeczkę oleju w szerokim garnku na dużym ogniu. Obsmażaj wołowinę 4–5 min, aż się zrumieni. Dodaj cebulę i smaż 2–3 min.",
  "Dodaj marchew i pieczarki i smaż 5 min, aż odparuje woda. Wsyp 80 g kaszy (pęczak lub jęczmienna perłowa), przepłukanej na sitku, i smaż 1 min.",
  "Wlej tyle gorącego płynu, by przykrył kaszę. Gotuj na małym ogniu, mieszając i dolewając po chochli, gdy płyn się wchłonie, przez ok. 30 min, aż kasza będzie miękka i kremowa, a mięso kruche.",
  "Spróbuj i dopraw solą oraz pieprzem. Podaj od razu.",
  "💡 Kaszotto gęstnieje przy stygnięciu – przy odgrzewaniu dolej łyżkę wody lub bulionu."
],
"Makaron satay z kurczakiem i masłem orzechowym": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g makaronu według opakowania. Odcedź. 180 g piersi z kurczaka pokrój w paski ok. 1 cm, marchewkę obierz i pokrój w słupki, a paprykę w paski.",
  "W miseczce rozmieszaj 20 g masła orzechowego z 2 łyżkami sosu sojowego, ½ łyżeczki startego imbiru i 4 łyżkami gorącej wody, aż sos będzie gładki.",
  "Rozgrzej kilka kropel oleju na dużej patelni lub w woku na dużym ogniu. Smaż kurczaka 5 min, mieszając, aż się zrumieni i nie będzie różowy w środku. Dodaj marchew i paprykę i smaż 4 min, aż będą gorące, ale wciąż lekko chrupiące.",
  "Zmniejsz ogień, wlej sos satay i dodaj makaron. Mieszaj 1–2 min, aż wszystko będzie pokryte sosem. Jeśli sos jest za gęsty, dolej łyżkę wody.",
  "Spróbuj i dopraw szczyptą pieprzu. Podaj od razu, bo makaron wchłania sos i szybko gęstnieje."
],
"Zupa krem z batatów z kurczakiem": [
  "300 g batatów obierz i pokrój w kostkę 2 cm. Marchewkę obierz i pokrój w plasterki, cebulę obierz i posiekaj. Włóż do garnka, zalej 700 ml wody, dodaj ½ łyżeczki soli, zagotuj i gotuj pod przykryciem 20 min, aż warzywa będą bardzo miękkie.",
  "Zmiksuj zupę blenderem na gładki krem. Wlej 100 ml mleka kokosowego, dopraw pieprzem i ¼ łyżeczki kurkumy lub papryki słodkiej (jeśli masz) i podgrzej 2 min, nie doprowadzając do wrzenia.",
  "W tym czasie 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Rozgrzej kilka kropel oleju na patelni na średnio-dużym ogniu i smaż 5–6 min, aż się zrumieni i nie będzie różowy w środku.",
  "Rozlej zupę do miseczek, dodaj kurczaka i podaj z 2 kromkami chleba.",
  "💡 Zupę krem można zamrozić (bez kurczaka) – po rozmrożeniu zmiksuj ponownie, jeśli się rozwarstwiła."
],
"Gnocchi z kurczakiem, szpinakiem i sosem pomidorowym": [
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Rozgrzej 1 łyżeczkę oliwy na dużej patelni na średnio-dużym ogniu i smaż 6 min, mieszając, aż kurczak się zrumieni i nie będzie różowy w środku.",
  "Wlej 200 g passaty, dodaj ½ łyżeczki suszonej bazylii, ¼ łyżeczki soli i szczyptę pieprzu. Gotuj 5 min na średnim ogniu, aż sos lekko zgęstnieje.",
  "W tym czasie zagotuj wodę z łyżeczką soli i wrzuć 250 g gnocchi. Gotuj 2–3 min od momentu, gdy wypłyną na powierzchnię. Odcedź.",
  "Do sosu dodaj 50 g szpinaku i gotuj 1 min, aż zwiędnie. Przełóż gnocchi do sosu i delikatnie wymieszaj.",
  "Spróbuj i dopraw. Podaj posypane 20 g startego parmezanu."
],
"Pizza mrożona z rukolą i szynką": [
  "Nagrzej piekarnik zgodnie z zaleceniami na opakowaniu, zwykle do 220°C (góra-dół). Wyjmij pizzę z folii.",
  "Połóż pizzę na kratce lub blasze i piecz tyle, ile podano na opakowaniu, zwykle 10–12 min, aż spód będzie chrupiący, a ser roztopiony i lekko przyrumieniony.",
  "W tym czasie 50 g szynki podrzyj na paski, a garść rukoli opłucz i osusz.",
  "Wyjmij pizzę, odczekaj 1 min, połóż na niej szynkę i rukolę. Posyp szczyptą pieprzu, pokrój i podaj od razu.",
  "💡 Rukolę dodawaj dopiero po upieczeniu, bo w piekarniku zwiędnie i straci smak."
],
"Lasagne ze sklepu z sałatką caprese": [
  "Podgrzej 400 g gotowej lasagne zgodnie z opakowaniem. W piekarniku nagrzanym do 180°C zwykle trwa to 15–20 min, w mikrofalówce 5–6 min pod przykryciem. Sprawdź, czy w środku jest gorąca.",
  "W tym czasie przygotuj sałatkę. 2 pomidory umyj i pokrój w plastry grubości ok. 5 mm, 60 g mozzarelli odsącz i pokrój w plasterki podobnej grubości.",
  "Na talerzu ułóż garść rukoli, a na niej na przemian plastry pomidora i mozzarelli. Skrop 1 łyżeczką oliwy i posyp szczyptą soli, pieprzu i oregano.",
  "Lasagne zostaw na 2 min po wyjęciu, żeby nie parzyła, i podaj z sałatką."
],
"Bigos ze słoika z kiełbasą i chlebem": [
  "60 g kiełbasy pokrój w plasterki lub kostkę ok. 1 cm.",
  "Wyłóż 400 g bigosu do garnka, dodaj kiełbasę i 2–3 łyżki wody. Podgrzewaj na średnim ogniu, często mieszając, aż się zagotuje.",
  "Zmniejsz ogień na mały i gotuj razem 5 min, aż bigos będzie gorący, a kiełbasa dobrze rozgrzana. Spróbuj i w razie potrzeby dopraw szczyptą pieprzu. Podaj z 2 kromkami chleba.",
  "💡 Bigos po ponownym odgrzaniu staje się jeszcze smaczniejszy. W lodówce wytrzyma 3 dni."
],
"Gołąbki ze słoika z ziemniakami i sosem koperkowym": [
  "Obierz 200 g ziemniaków, pokrój na mniejsze kawałki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 15–20 min, aż będą miękkie.",
  "Wyjmij 500 g gołąbków wraz z sosem ze słoika do garnka. Podgrzewaj na małym ogniu pod przykryciem 8–10 min, delikatnie mieszając, aż będą gorące w środku.",
  "W misce wymieszaj 150 g skyru z 1 łyżką posiekanego koperku, szczyptą soli i szczyptą pieprzu.",
  "Ziemniaki odcedź i posyp odrobiną koperku. Podaj z gołąbkami w sosie i sosem ze skyru obok."
],
"Fasolka po bretońsku ze słoika z chlebem": [
  "Wlej 500 g fasolki po bretońsku do garnka i podgrzewaj na średnim ogniu 5 min, często mieszając, żeby się nie przypaliła. Jeśli jest zbyt gęsta, dodaj łyżkę wody.",
  "Spróbuj i w razie potrzeby dopraw szczyptą pieprzu i ¼ łyżeczki majeranku.",
  "Nałóż na talerz i podaj z 2 kromkami chleba oraz 1 ogórkiem kiszonym pokrojonym w plasterki lub słupki."
],
"Tortellini w sosie śmietanowym z szynką i groszkiem": [
  "Zagotuj wodę z łyżeczką soli. Wrzuć 200 g tortellini i gotuj według opakowania, zwykle 3–4 min od wypłynięcia. Odlej pół szklanki wody z gotowania, a tortellini odcedź.",
  "W tym czasie 80 g szynki pokrój w paski ok. 1 cm. Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu i smaż szynkę ze 100 g groszku 3 min, mieszając.",
  "Wlej 40 g śmietany i 3 łyżki wody z gotowania. Dopraw szczyptą pieprzu i podgrzewaj 2 min na małym ogniu, aż sos lekko zgęstnieje.",
  "Dodaj tortellini i delikatnie wymieszaj, żeby ich nie rozerwać. Spróbuj i dopraw. Podaj posypane 20 g startego parmezanu."
],
"Kurczak z rożna z frytkami z piekarnika i surówką": [
  "Nagrzej piekarnik do 220°C (góra-dół, środkowa półka). Wyłóż blachę papierem do pieczenia i rozłóż na niej w jednej warstwie 200 g frytek.",
  "Piecz frytki 20 min, w połowie czasu obracając, aż będą złote i chrupiące, lub według opakowania.",
  "Na ostatnie 5 min wstaw do piekarnika 200 g kurczaka z rożna, ułożonego na osobnej blasze lub w naczyniu i przykrytego folią, żeby nie wysechł. Sprawdź, czy kurczak jest gorący w środku.",
  "Frytki posól szczyptą soli, a 150 g surówki przełóż do miseczki. Podaj kurczaka z frytkami i surówką od razu."
],
"Burger z gotowego kotleta z jajkiem sadzonym i frytkami": [
  "Nagrzej piekarnik do 220°C (góra-dół). Rozłóż 150 g frytek na blasze z papierem i piecz 18–20 min, w połowie czasu obracając, lub według opakowania.",
  "Rozgrzej suchą patelnię na średnio-dużym ogniu. Smaż burgera 3–4 min z każdej strony (lub według opakowania), aż będzie gorący i rumiany. Na ostatnią minutę połóż na nim plaster sera żółtego i przykryj patelnię pokrywką, aż ser się rozpuści.",
  "Przełóż kotlet na talerz. Na tej samej patelni rozgrzej kilka kropel oleju i wbij 1 jajko. Smaż na małym ogniu 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne lub ścięte, jak lubisz.",
  "Bułkę przekrój na pół i podpiecz przekrojem na suchej patelni 1 min. Pomidor pokrój w plastry, a garść sałaty opłucz i osusz.",
  "Na dolną połówkę bułki nałóż 1 łyżkę ketchupu, połóż sałatę, pomidor, kotlet z serem i jajko. Przykryj górną połówką i podaj z frytkami."
],
"Kotlety roślinne z kaszą gryczaną i buraczkami": [
  "Wsyp 80 g kaszy gryczanej do garnka z 160 ml osolonej wody, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 15 min. Zostaw pod przykryciem na 5 min.",
  "Usmaż 2 kotlety roślinne według opakowania, zwykle po 3–4 min z każdej strony na patelni z odrobiną oleju na średnim ogniu, aż będą gorące i rumiane.",
  "W tym czasie podgrzej 150 g buraczków w małym garnku lub w mikrofalówce 2 min i dopraw szczyptą soli i pieprzu.",
  "100 g jogurtu naturalnego wymieszaj z 1 ząbkiem czosnku przeciśniętym przez praskę i szczyptą soli. Podaj kotlety z kaszą, buraczkami i jogurtem czosnkowym."
],
"Kurczak teriyaki z makaronem ryżowym i warzywami": [
  "Zalej 100 g makaronu ryżowego wrzątkiem tak, żeby był przykryty, i odstaw na 5 min, aż zmięknie. Odcedź i przelej zimną wodą.",
  "200 g piersi z kurczaka pokrój w paski szerokości ok. 1 cm. Rozgrzej 1 łyżeczkę oleju na dużej patelni lub w woku na dużym ogniu i smaż kurczaka 5 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Dodaj 150 g mieszanki warzyw na patelnię i smaż 5 min, mieszając, aż będą gorące, ale wciąż jędrne.",
  "Wlej 2 łyżki sosu teriyaki, dodaj makaron i mieszaj 1–2 min, aż się podgrzeje i pokryje sosem. Przełóż na talerz i posyp 1 łyżeczką sezamu."
]
});
Object.assign(KROKI_PELNE, {
"Spaghetti z krewetkami i czosnkiem": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g spaghetti według opakowania do stanu al dente, zwykle 9–10 min. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "W tym czasie obierz 2 ząbki czosnku i pokrój w cienkie plasterki. 200 g obranych krewetek osusz ręcznikiem papierowym, posól i popieprz. Garść natki pietruszki posiekaj drobno, a z połowy cytryny wyciśnij sok.",
  "Rozgrzej 1 łyżkę oliwy na dużej patelni na średnim ogniu. Smaż czosnek 1 min, aż lekko się zezłoci i zacznie pachnieć – uważaj, żeby się nie przypalił, bo zgorzknieje.",
  "Zwiększ ogień, dodaj krewetki i smaż 3 min, obracając je raz, aż będą różowe, a mięso nieprzezroczyste.",
  "Dodaj makaron, 3–4 łyżki wody z gotowania i sok z cytryny, mieszaj 1 min, aż sos oblepi spaghetti. Dopraw solą i pieprzem.",
  "Podaj posypane natką pietruszki i 20 g startego parmezanu.",
  "💡 Krewetek nie smaż za długo – po kilku minutach stają się gumowate."
],
"Pieczone udka z ziemniakami i marchewką": [
  "Nagrzej piekarnik do 200°C (góra-dół). W miseczce wymieszaj 1 łyżeczkę papryki słodkiej, ½ łyżeczki czosnku granulowanego, ¾ łyżeczki soli i ¼ łyżeczki pieprzu. Natrzyj tą mieszanką 300 g udek z kurczaka z każdej strony, także pod skórą.",
  "250 g ziemniaków umyj, obierz i pokrój w grube kliny ok. 3 cm. 2 marchewki obierz i pokrój w kawałki ok. 3 cm.",
  "Wymieszaj warzywa w misce z 1 łyżeczką oliwy i szczyptą soli. Rozłóż na blasze wyłożonej papierem do pieczenia, a udka ułóż na wierzchu lub obok, skórą do góry.",
  "Piecz 45 min na środkowej półce, w połowie czasu przemieszaj warzywa. Udka są gotowe, gdy skóra jest rumiana i chrupiąca, a sok z nakłucia przy kości jest przezroczysty, bez różowego.",
  "Przed podaniem zostaw wszystko na 5 min, żeby soki się rozeszły. Spróbuj warzyw i w razie potrzeby dopraw solą.",
  "💡 Resztki udek w lodówce wytrzymają 2 dni. Odgrzewaj w piekarniku, a nie w mikrofalówce – skóra pozostanie chrupiąca."
],
"Halloumi z kuskusem, warzywami i hummusem": [
  "Wsyp 70 g kuskusu do miski, dodaj szczyptę soli, zalej 80 ml wrzątku, przykryj talerzem i zostaw na 5 min. Rozluźnij widelcem.",
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1,5 cm, a cukinię w półplasterki grubości ok. 7 mm. 100 g halloumi pokrój w plastry grubości ok. 1 cm i osusz.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu. Smaż warzywa 6 min, mieszając, aż się zrumienią i zmiękną, ale pozostaną lekko chrupiące. Dopraw szczyptą soli, pieprzu i ½ łyżeczki oregano. Przełóż do kuskusu.",
  "Na tej samej suchej patelni na średnio-dużym ogniu grilluj halloumi po 2 min z każdej strony, aż będzie złote.",
  "Do miski lub na talerz nałóż kuskus z warzywami, obok połóż halloumi i 50 g hummusu. Podaj od razu, póki ser jest ciepły."
],
"Kluski śląskie z gulaszem wołowym": [
  "150 g wołowiny osusz i pokrój w kostkę ok. 2 cm. Cebulę obierz i posiekaj, paprykę pokrój w paski ok. 1 cm.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Obsmażaj mięso 6 min, aż się zrumieni ze wszystkich stron. Zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, aż się zeszkli. Dodaj paprykę i smaż 2 min.",
  "Dodaj 1 łyżkę koncentratu pomidorowego i smaż 1 min, mieszając. Wlej 250 ml gorącej wody, dopraw ½ łyżeczki soli, ½ łyżeczki papryki słodkiej i szczyptą pieprzu.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś ok. 50 min, mieszając od czasu do czasu, aż mięso będzie miękkie, a sos zgęstnieje. Jeśli płynu ubywa zbyt szybko, dolej odrobinę wody.",
  "Na ok. 10 min przed końcem zagotuj w garnku wodę z łyżeczką soli. Wrzuć 250 g klusek śląskich i gotuj według opakowania, zwykle 3–4 min od wypłynięcia. Odcedź.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Nałóż kluski na talerz i polej gulaszem."
],
"Łosoś z ryżem, szparagami i sosem cytrynowym": [
  "Nagrzej piekarnik do 200°C (góra-dół). Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie.",
  "150 g łososia osusz, posól i popieprz. Ułóż na blasze z papierem skórą do dołu i piecz 15 min, aż mięso zmieni kolor i łatwo będzie się rozdzielać widelcem.",
  "Z 150 g szparagów odłam zdrewniałe końcówki – ugnij łodygę w dłoniach, a złamie się w miejscu, gdzie robi się miękka. Rozgrzej 1 łyżeczkę masła na patelni na średnim ogniu i smaż szparagi 5 min, obracając, aż będą jasnozielone i miękkie, ale wciąż lekko chrupiące. Posól.",
  "Do sosu wymieszaj 100 g jogurtu greckiego z sokiem z ½ cytryny, otartą skórką z cytryny, szczyptą soli i pieprzu.",
  "Rozluźnij ryż widelcem. Podaj łososia z ryżem i szparagami, polewając sosem cytrynowym.",
  "💡 Skórkę otrzyj z umytej, najlepiej parzonej cytryny, tylko po żółtej warstwie – biała część jest gorzka."
],
"Placki ziemniaczane z kurczakiem i pieczarkami w sosie": [
  "Upiecz lub usmaż 250 g gotowych placków ziemniaczanych według opakowania, zwykle po 3–4 min z każdej strony na patelni lub ok. 15 min w piekarniku nagrzanym do 200°C.",
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Cebulę obierz i posiekaj, a 150 g pieczarek pokrój w plasterki.",
  "Rozgrzej kilka kropel oleju na patelni na średnio-dużym ogniu. Smaż cebulę 2 min, dodaj kurczaka i smaż 4 min, aż zbieleje. Wsyp pieczarki i smaż 2–3 min, aż się zrumienią – w sumie ok. 8 min.",
  "Wlej 40 g śmietany wymieszanej z 3 łyżkami wody i gotuj 2 min, aż sos lekko zgęstnieje, a kurczak będzie biały w środku, bez różowego. Dopraw solą i pieprzem.",
  "Ułóż placki na talerzu i polej sosem. Podaj od razu, póki placki są chrupiące."
],
"Spaghetti z tuńczykiem i pomidorami suszonymi": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g spaghetti według opakowania, zwykle 9–10 min. Odlej pół szklanki wody z gotowania i odcedź makaron.",
  "W tym czasie obierz 1 ząbek czosnku i posiekaj. 40 g pomidorów suszonych pokrój w paski. Tuńczyka z puszki odsącz i rozdziel widelcem.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnim ogniu, dodaj czosnek i smaż 30 sekund. Wsyp pomidory suszone i smaż 1–2 min.",
  "Dodaj tuńczyka i 2–3 łyżki wody z gotowania i podgrzewaj 2 min. Wymieszaj z makaronem, dodaj garść rukoli i dopraw pieprzem.",
  "Przełóż na talerz i posyp 20 g startego parmezanu. Podaj od razu."
],
"Kurczak w sosie kokosowym z mango i ryżem": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. Cebulę obierz i posiekaj w kostkę, ½ mango obierz i pokrój w kostkę ok. 1,5 cm, a 180 g piersi z kurczaka w kostkę ok. 2 cm.",
  "Rozgrzej kilka kropel oleju na patelni na średnim ogniu. Smaż cebulę 3 min, aż się zeszkli. Dodaj kurczaka, posól i smaż 6 min, aż się zrumieni.",
  "Dodaj 1 łyżeczkę pasty curry i smaż 1 min, mieszając. Wlej 100 ml mleka kokosowego i dodaj kostki mango.",
  "Gotuj 5 min na małym ogniu, aż sos lekko zgęstnieje, a kurczak będzie biały w środku, bez różowego. Spróbuj i dopraw solą oraz pieprzem.",
  "Rozluźnij ryż widelcem, przełóż na talerz i polej kurczakiem w sosie kokosowym. Podaj od razu."
],
"Zupa krem z dyni z kurczakiem i grzankami": [
  "400 g dyni obierz, usuń pestki i pokrój w kostkę 2 cm. Cebulę obierz i posiekaj. Rozgrzej kilka kropel oleju w garnku na średnim ogniu i smaż cebulę 3 min, aż się zeszkli.",
  "Dodaj dynię i smaż 2 min. Wlej 500 ml bulionu, dodaj szczyptę soli i pieprzu, zagotuj, zmniejsz ogień i gotuj pod przykryciem 20 min, aż dynia będzie bardzo miękka.",
  "Zmiksuj blenderem na gładki krem, wlej 50 ml mleka kokosowego i podgrzej 2 min. Spróbuj i dopraw solą oraz pieprzem.",
  "W tym czasie 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Smaż na patelni z kilkoma kroplami oleju na średnio-dużym ogniu 5–6 min, aż się zrumieni i nie będzie różowy w środku.",
  "Rozlej zupę do miseczki, dodaj kurczaka, posyp 30 g grzanek i 15 g pestek dyni. Podaj od razu.",
  "💡 Grzanki dodawaj tuż przed jedzeniem, żeby nie zmiękły."
],
"Żurek z kartonu z kiełbasą i jajkiem": [
  "Włóż 2 jajka do garnka i zalej zimną wodą tak, żeby je przykryła. Zagotuj, a od chwili wrzenia gotuj 9 min. Odcedź, zalej zimną wodą na 2 min i obierz.",
  "80 g kiełbasy pokrój w plasterki lub kostkę ok. 1 cm i włóż do garnka z 500 ml żurku.",
  "Podgrzewaj na średnim ogniu do wrzenia, a potem gotuj 5 min na małym ogniu, mieszając od czasu do czasu.",
  "Spróbuj i dopraw szczyptą pieprzu oraz ½ łyżeczki majeranku. Jeśli trzeba, dodaj szczyptę soli.",
  "Wlej żurek do miski, dodaj jajka przekrojone na połówki i podaj z 2 kromkami chleba."
],
"Penne z kurczakiem, jarmużem i pomidorami suszonymi": [
  "Zagotuj wodę z łyżeczką soli i ugotuj 100 g penne według opakowania, zwykle 10–11 min. Odlej pół szklanki wody z gotowania, a makaron odcedź.",
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. 50 g jarmużu opłucz, usuń twarde łodygi i porwij liście na mniejsze kawałki. 30 g pomidorów suszonych pokrój w paski.",
  "Rozgrzej kilka kropel oleju na dużej patelni na średnio-dużym ogniu. Smaż kurczaka 6 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Dodaj jarmuż i pomidory suszone i smaż 2 min, dolewając łyżkę wody, aż jarmuż zwiędnie.",
  "Wsyp makaron, dodaj 1 łyżkę pesto i 2–3 łyżki wody z gotowania. Wymieszaj na małym ogniu 1 min.",
  "Przełóż na talerz i posyp 20 g startego parmezanu."
],
"Pieczony kurczak ze sklepu z bulgurem i tzatziki": [
  "Wsyp 80 g bulguru do garnka, zalej 160 ml osolonej wody, zagotuj, zmniejsz ogień na mały, przykryj i gotuj 10 min. Zostaw pod przykryciem na 5 min.",
  "W tym czasie przygotuj tzatziki. Zetrzyj pół ogórka na tarce o grubych oczkach i odciśnij sok w dłoniach. Wymieszaj z 150 g jogurtu greckiego, 1 ząbkiem czosnku przeciśniętym przez praskę, szczyptą soli i szczyptą pieprzu.",
  "200 g gotowego pieczonego kurczaka zdejmij z kości, usuń skórę, jeśli wolisz, i w razie potrzeby podgrzej 2 min w mikrofalówce lub na patelni, aż będzie gorący.",
  "Rozluźnij bulgur widelcem. Podaj kurczaka z bulgurem i tzatziki.",
  "💡 Tzatziki zrobione wcześniej smakuje lepiej – w lodówce wytrzyma 2 dni."
],
"Paluszki rybne z puree ziemniaczanym i surówką": [
  "Nagrzej piekarnik do 200°C (góra-dół). Obierz 200 g ziemniaków, pokrój na mniejsze kawałki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 15–20 min, aż będą miękkie.",
  "Ułóż 250 g paluszków rybnych na blasze i piecz według opakowania, zwykle ok. 15 min, obracając w połowie, aż będą złote i chrupiące.",
  "Ziemniaki odcedź i odparuj w garnku 1 min. Dodaj 50 ml gorącego mleka, 1 łyżeczkę masła i szczyptę soli. Utłucz tłuczkiem na gładkie puree.",
  "Spróbuj puree i w razie potrzeby dopraw solą i pieprzem. 150 g surówki przełóż do miseczki. Podaj paluszki z puree i surówką."
],
"Nuggetsy z ryżem i warzywami w sosie słodko-kwaśnym": [
  "Nagrzej piekarnik do 200°C (góra-dół) i ułóż 200 g nuggetsów na blasze z papierem. Piecz według opakowania, zwykle 15–18 min, obracając w połowie czasu.",
  "W tym czasie wsyp 70 g ryżu do garnka z 140 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min, aż woda się wchłonie.",
  "Rozgrzej kilka kropel oleju na patelni na dużym ogniu. Wsyp 150 g mieszanki warzyw na patelnię i smaż 6 min, mieszając, aż będą gorące, a nadmiar wody odparuje.",
  "Wlej 2 łyżki sosu słodko-kwaśnego i mieszaj 1 min. Spróbuj i w razie potrzeby dopraw pieprzem.",
  "Rozluźnij ryż widelcem i podaj z nuggetsami oraz warzywami w sosie."
],
"Kurczak BBQ z batatami z piekarnika": [
  "Nagrzej piekarnik do 210°C (góra-dół). 300 g batatów dokładnie wyszoruj, osusz i pokrój w kliny grubości ok. 2 cm. Wymieszaj z 1 łyżką oliwy, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Rozłóż bataty na blasze z papierem w jednej warstwie i piecz 10 min.",
  "W tym czasie 200 g piersi z kurczaka osusz, posól i popieprz, a następnie posmaruj ze wszystkich stron 2 łyżkami sosu BBQ.",
  "Po 10 min wyjmij blachę, obróć bataty, dołóż kurczaka i wstaw na kolejne 20 min. Bataty będą się piec łącznie ok. 30 min. Kurczak musi być w środku całkowicie biały i ugotowany, bez różowego, a bataty miękkie i lekko przyrumienione.",
  "Zostaw kurczaka na 3 min, a potem pokrój w plastry. Podaj z batatami i 150 g surówki.",
  "💡 Jeśli sos BBQ zacznie się przypalać na brzegach, przykryj kurczaka kawałkiem folii aluminiowej."
],
"Gulasz z indyka z dynią i kaszą jaglaną": [
  "180 g indyka osusz i pokrój w kostkę ok. 2 cm, posól i popieprz. Cebulę obierz i posiekaj, 250 g dyni obierz, usuń pestki i pokrój w kostkę ok. 2 cm.",
  "Rozgrzej 1 łyżeczkę oleju w garnku na średnio-dużym ogniu. Smaż indyka z cebulą 6 min, mieszając, aż mięso się zrumieni, a cebula zeszkli.",
  "Dodaj dynię, wlej 200 g passaty i 100 ml wody, dopraw ½ łyżeczki papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu. Zagotuj, zmniejsz ogień i duś pod przykryciem 20 min, aż dynia będzie miękka, a indyk nie będzie różowy w środku.",
  "W tym czasie przepłucz 70 g kaszy jaglanej na sitku pod gorącą wodą. Wsyp do garnka z 180 ml osolonej wody, zagotuj, przykryj i gotuj na małym ogniu 15 min. Zostaw pod przykryciem na 5 min.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Rozluźnij kaszę widelcem i podaj z gulaszem."
],
"Pad thai z krewetkami i orzeszkami": [
  "Zalej 100 g makaronu ryżowego wrzątkiem, tak żeby był przykryty, i odstaw na 5 min. Odcedź. 20 g orzeszków ziemnych grubo posiekaj, garść szczypiorku posiekaj drobno, a 2 jajka roztrzep widelcem.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub w woku na dużym ogniu. Smaż 150 g obranych krewetek 3 min, aż się zaróżowią. Odsuń na bok patelni.",
  "Wlej jajka na wolne miejsce i mieszaj 1 min, aż się zetną w jajecznicę. Następnie połącz je z krewetkami.",
  "Dodaj makaron, 1 łyżkę sosu sojowego i sok z ½ limonki. Smaż 2 min, mieszając, aż wszystko będzie gorące.",
  "Podaj posypane orzeszkami i szczypiorkiem, z cząstką limonki obok."
],
"Leczo z kiełbasą i kurczakiem na ryżu": [
  "Wsyp 70 g ryżu do garnka z 140 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. 80 g kiełbasy pokrój w półplasterki, a 120 g piersi z kurczaka w kostkę ok. 2 cm. Cebulę posiekaj, paprykę pokrój w paski, a cukinię w półplasterki.",
  "W garnku na średnim ogniu podsmaż kiełbasę z cebulą 4 min bez dodatku tłuszczu, aż kiełbasa odda tłuszcz, a cebula się zeszkli.",
  "Dodaj kurczaka, posól i popieprz i smaż 4 min, aż zbieleje. Wsyp paprykę i cukinię i smaż 5 min.",
  "Wlej 200 g pomidorów z puszki, dopraw ½ łyżeczki papryki słodkiej i szczyptą pieprzu. Duś pod przykryciem 15 min, mieszając, aż warzywa zmiękną, a kurczak będzie ugotowany, bez różowego w środku.",
  "Spróbuj i dopraw solą. Rozluźnij ryż widelcem i podaj z leczo."
],
"Zapiekany bakłażan z mielonym indykiem i mozzarellą": [
  "Nagrzej piekarnik do 200°C (góra-dół). Bakłażana przekrój wzdłuż, nożem natnij miąższ w kratkę, a łyżką wydrąż środek, zostawiając ściankę grubości ok. 1 cm. Miąższ posiekaj.",
  "Ułóż łódki w naczyniu żaroodpornym, skrop połową łyżeczki oliwy i posól. Cebulę obierz i posiekaj.",
  "Na patelni rozgrzej drugą połowę łyżeczki oliwy i smaż cebulę 3 min. Dodaj 180 g mielonego mięsa z indyka i smaż 5 min, rozdrabniając łopatką, aż straci różowy kolor.",
  "Wsyp posiekany miąższ bakłażana i smaż 3 min. Wlej 200 g passaty, dopraw ½ łyżeczki oregano, ½ łyżeczki soli i szczyptą pieprzu. Duś 5 min.",
  "Nałóż farsz do łódek i posyp 60 g startej mozzarelli. Piecz 25 min, aż bakłażan będzie miękki, a ser złocisty.",
  "Podaj z 80 g bagietki pokrojonej w kromki, najlepiej lekko podpieczonej."
],
"Smażony ryż z jajkiem, kurczakiem i groszkiem": [
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Marchewkę obierz i zetrzyj na tarce o grubych oczkach. 2 jajka roztrzep widelcem. 100 g groszku zostaw w stanie mrożonym.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub w woku na dużym ogniu. Smaż kurczaka 5 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Dodaj marchew i groszek i smaż 3 min, a potem zsuń składniki na bok patelni.",
  "Wlej jajka na wolne miejsce, mieszaj 1 min, aż się zetną w jajecznicę, i połącz ze składnikami.",
  "Wsyp 80 g zimnego ryżu, rozbijając grudki, wlej 1 łyżkę sosu sojowego i smaż na mocnym ogniu 3 min, mieszając, aż ryż będzie gorący. Spróbuj i dopraw pieprzem.",
  "💡 Ryż ugotowany dzień wcześniej i schłodzony w lodówce smaży się lepiej – nie skleja się."
],
"Kaszotto z pęczaku z kurczakiem i pieczarkami": [
  "Zagotuj 400 ml bulionu i utrzymuj gorący na małym ogniu. 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Cebulę obierz i posiekaj, a 150 g pieczarek pokrój w plasterki.",
  "Rozgrzej ½ łyżeczki masła w szerokim garnku na średnim ogniu. Smaż cebulę i pieczarki 6 min, aż odparuje woda i zaczną się rumienić.",
  "Dodaj kurczaka i smaż 4 min, aż zbieleje. Wsyp 80 g kaszy pęczak, przepłukanej na sitku, i smaż 1 min.",
  "Wlewaj bulion po jednej chochli, mieszając. Gdy płyn się wchłonie, dodaj kolejną porcję. Gotuj w ten sposób ok. 25 min, aż kasza będzie miękka i kremowa, a kurczak ugotowany, bez różowego w środku.",
  "Zdejmij z ognia, dodaj drugą ½ łyżeczki masła i 20 g startego parmezanu. Spróbuj i dopraw solą oraz pieprzem. Podaj od razu."
],
"Kurczak teriyaki z ryżem i brokułem (na zapas)": [
  "Wsyp 80 g ryżu do garnka z 160 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min. 150 g brokułu podziel na małe różyczki i zblanszuj 3 min we wrzątku, odcedź i przelej zimną wodą.",
  "200 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm. Rozgrzej 1 łyżeczkę oleju na dużej patelni na średnio-dużym ogniu i smaż kurczaka partiami 6–7 min, mieszając, aż się zrumieni i nie będzie różowy w środku.",
  "Wlej 2 łyżki sosu teriyaki i gotuj 1 min, mieszając, aż sos oblepi mięso.",
  "Rozłóż do pojemników ryż, kurczaka i brokuł i posyp 1 łyżeczką sezamu.",
  "Zostaw otwarte pojemniki na 30 min do wystygnięcia, potem zamknij i wstaw do lodówki.",
  "💡 Posiłek wytrzyma w lodówce 3 dni. Odgrzewaj w mikrofalówce 2–3 min, aż będzie gorący w środku."
],
"Chili con carne z ryżem (na zapas)": [
  "Cebulę obierz i posiekaj, paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1,5 cm. 100 g fasoli i 50 g kukurydzy odcedź i opłucz.",
  "Rozgrzej 1 łyżeczkę oleju w garnku na średnim ogniu i smaż cebulę 3–4 min. Zwiększ ogień, dodaj 150 g wołowiny i rozdrabniaj łopatką 6 min, aż mięso się zrumieni i nie będzie różowe.",
  "Dodaj paprykę, ½ łyżeczki kuminu, ½ łyżeczki papryki słodkiej, ¼ łyżeczki ostrej papryki chili, ¼ łyżeczki czosnku granulowanego i ½ łyżeczki soli. Smaż 1 min, mieszając.",
  "Wlej 200 g pomidorów z puszki, dodaj fasolę i kukurydzę. Zagotuj i duś na małym ogniu pod przykryciem 30 min, mieszając co kilka minut. Jeśli sos jest zbyt gęsty, dolej odrobinę wody.",
  "W międzyczasie wsyp 70 g ryżu do garnka z 140 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 12–15 min.",
  "Spróbuj chili i dopraw. Rozłóż ryż i chili do pojemników i zostaw do wystygnięcia.",
  "💡 Chili w lodówce wytrzyma 4 dni, w zamrażarce do 3 miesięcy. Ryż lepiej zamrażać osobno, w płaskich porcjach."
],
"Makaron bolognese z indykiem (na zapas)": [
  "Cebulę obierz i posiekaj drobno, marchewkę obierz i zetrzyj na tarce o drobnych oczkach, 1 ząbek czosnku posiekaj. Rozgrzej 1 łyżeczkę oliwy w garnku na średnim ogniu i smaż cebulę z marchewką 4 min, a potem dodaj czosnek na 30 sekund.",
  "Zwiększ ogień, dodaj 180 g mielonego mięsa z indyka i smaż 6 min, rozdrabniając, aż zmieni kolor na biały i nie będzie różowe.",
  "Wlej 250 g passaty, dopraw ½ łyżeczki oregano, ½ łyżeczki soli i szczyptą pieprzu. Duś na małym ogniu 20 min, mieszając od czasu do czasu.",
  "W tym czasie ugotuj 90 g makaronu w osolonej wodzie o 1–2 min krócej, niż podano na opakowaniu, bo w pojemniku jeszcze zmięknie. Odcedź.",
  "Rozłóż makaron i sos do pojemników, wystudź i wstaw do lodówki. 15 g parmezanu dodawaj dopiero przed jedzeniem.",
  "💡 Danie w lodówce wytrzyma 3 dni. Przy odgrzewaniu dolej łyżkę wody."
],
"Indyk z batatami, bulgurem i fasolką (na zapas)": [
  "Nagrzej piekarnik do 200°C (góra-dół). 300 g batatów obierz i pokrój w kostkę ok. 2 cm, wymieszaj z ½ łyżki oliwy, ½ łyżeczki papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu. Rozłóż na blasze z papierem i piecz 30 min, w połowie czasu przemieszaj.",
  "180 g indyka pokrój w kostkę ok. 2 cm i wymieszaj z drugą ½ łyżki oliwy, ½ łyżeczki czosnku granulowanego, szczyptą soli i szczyptą pieprzu. Ułóż na drugiej blasze i piecz 20 min, aż mięso nie będzie różowe w środku.",
  "W tym czasie wsyp 50 g bulguru do garnka ze 100 ml osolonej wody, zagotuj, przykryj i gotuj na małym ogniu 10 min. Zostaw pod przykryciem na 5 min.",
  "150 g fasolki szparagowej oczyść z końcówek i gotuj w osolonym wrzątku 6 min, aż będzie miękka. Odcedź.",
  "Rozłóż wszystko do pojemników, wystudź, zamknij i wstaw do lodówki.",
  "💡 Danie wytrzyma w lodówce 3 dni. Odgrzewaj w mikrofalówce 2–3 min, aż będzie gorące w środku."
],
"Gulasz wołowy z ziemniakami (na zapas)": [
  "180 g wołowiny osusz i pokrój w kostkę ok. 2 cm. Cebulę obierz i posiekaj, marchewkę pokrój w półplasterki, a paprykę w kostkę ok. 1,5 cm.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Obsmażaj wołowinę partiami po 3–4 min, aż się zrumieni. Zmniejsz ogień, dodaj cebulę i smaż 3 min.",
  "Dodaj paprykę, marchewkę i 1 łyżkę koncentratu pomidorowego i smaż 1 min. Wlej 300 ml gorącej wody, dodaj ¾ łyżeczki soli, ½ łyżeczki papryki słodkiej i szczyptę pieprzu.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś ok. 1 godz. 15 min, mieszając od czasu do czasu, aż mięso będzie miękkie, a sos zgęstnieje.",
  "Obierz 300 g ziemniaków, pokrój na ćwiartki i ugotuj w osolonej wodzie 20 min, aż będą miękkie. Odcedź.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Rozłóż gulasz z ziemniakami do pojemników, wystudź i wstaw do lodówki.",
  "💡 Gulasz w lodówce wytrzyma 3 dni, w zamrażarce 3 miesiące. Ziemniaki lepiej odgrzewać razem z sosem."
],
"Zapiekanka makaronowa z kurczakiem i szpinakiem (na zapas)": [
  "Nagrzej piekarnik do 190°C (góra-dół). Ugotuj 90 g penne w osolonej wodzie o 1–2 min krócej, niż podano na opakowaniu, zwykle 8–9 min. Odcedź.",
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. 1 ząbek czosnku posiekaj. Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu i smaż kurczaka 5 min, aż zbieleje. Dodaj czosnek i smaż 30 sekund.",
  "Dodaj 100 g szpinaku i smaż 1–2 min, aż zwiędnie. Wlej 150 g passaty, dopraw ½ łyżeczki oregano oraz szczyptą soli i pieprzu. Gotuj 3 min.",
  "Wymieszaj sos z makaronem, przełóż do naczynia żaroodpornego i posyp 60 g startej mozzarelli.",
  "Piecz 20 min, aż ser się roztopi i zarumieni, a całość będzie gorąca. Odczekaj 10 min, żeby zapiekanka się związała, i pokrój na porcje.",
  "💡 Zapiekanka w lodówce wytrzyma 3 dni, w zamrażarce do 2 miesięcy. Odgrzewaj w mikrofalówce lub piekarniku."
],
"Pierś z kaczki z jabłkami i kaszą gryczaną": [
  "Nagrzej piekarnik do 180°C (góra-dół). 200 g piersi z kaczki osusz. Skórę natnij nożem w kratkę co ok. 5 mm, nie przecinając mięsa. Posól i popieprz z obu stron.",
  "Połóż pierś skórą do dołu na zimnej patelni i włącz średni ogień. Smaż 8 min, aż skóra będzie złota i chrupiąca, a tłuszcz się wytopi. Odwróć i smaż 1 min, potem przełóż do naczynia żaroodpornego i piecz 8 min, aż temperatura w środku osiągnie ok. 70°C, a sok będzie przejrzysty lub lekko różowawy.",
  "W tym czasie wsyp 70 g kaszy gryczanej do garnka ze 140 ml osolonej wody, zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. 150 g kapusty czerwonej poszatkuj cienko i duś w małym garnku z 3 łyżkami wody i szczyptą soli 10 min, aż zmięknie.",
  "Jabłko pokrój w cząstki i usuń gniazdo. Na patelni po kaczce zostaw 1 łyżeczkę wytopionego tłuszczu, smaż jabłko 3 min, dodaj 1 łyżeczkę miodu i smaż jeszcze 1 min, aż się zaszkli.",
  "Pierś z kaczki zostaw na 5 min pod folią, a potem pokrój w cienkie plastry. Podaj z kaszą, kapustą i jabłkami.",
  "💡 Wytopiony tłuszcz z kaczki możesz zachować – po przestudzeniu i przecedzeniu wytrzyma w lodówce kilka tygodni."
],
"Wątróbka z cebulą i jabłkiem, puree ziemniaczane": [
  "Obierz 300 g ziemniaków, pokrój na mniejsze kawałki, wrzuć do garnka z zimną, osoloną wodą i po zagotowaniu gotuj 15–20 min, aż będą miękkie.",
  "200 g wątróbki drobiowej opłucz, osusz papierem i usuń błony oraz żyłki. Cebulę obierz i pokrój w cienkie piórka, a jabłko pokrój w plastry grubości ok. 5 mm, usuwając gniazdo nasienne.",
  "Rozgrzej kilka kropel oleju na patelni na średnim ogniu. Smaż cebulę 5 min, aż się zeszkli i lekko zrumieni. Przełóż na talerz.",
  "Do tej samej patelni dodaj wątróbkę i smaż po 3–4 min z każdej strony, aż nie będzie różowa w środku. Nie smaż jej zbyt długo, bo stanie się twarda. Sól dodaj dopiero na koniec.",
  "Włóż cebulę z powrotem na patelnię, dodaj jabłko i smaż 2 min. Dopraw solą i pieprzem.",
  "Ziemniaki odcedź i odparuj 1 min. Dodaj 100 ml gorącego mleka i 10 g masła, utłucz na puree i dopraw solą. Podaj wątróbkę z puree."
]
});
Object.assign(KROKI_PELNE, {
"Żeberka w miodzie z ziemniakami i surówką": [
  "Nagrzej piekarnik do 170°C (góra-dół). 180 g żeberek osusz ręcznikiem papierowym i natrzyj z każdej strony mieszanką: ½ łyżeczki soli, ½ łyżeczki papryki słodkiej, ¼ łyżeczki pieprzu i ¼ łyżeczki czosnku granulowanego.",
  "Wymieszaj 1 łyżkę miodu z 1 łyżeczką wody i posmaruj żeberka z obu stron. Ułóż je w naczyniu żaroodpornym, wlej 3 łyżki wody i szczelnie przykryj folią aluminiową.",
  "Piecz na środkowej półce 1 h. Następnie zdejmij folię, polej żeberka sokiem z naczynia i piecz jeszcze 20 min, aż się zrumienią, a mięso będzie miękkie i zacznie odchodzić od kości.",
  "W czasie pieczenia obierz 300 g ziemniaków, pokrój je na połówki lub ćwiartki i wrzuć do garnka z osoloną wodą. Gotuj 20 min od zagotowania, aż widelec będzie łatwo wchodził do środka. Odcedź i odstaw pod przykryciem.",
  "Na surówkę 150 g kapusty poszatkuj cienko, a 1 obraną marchewkę zetrzyj na tarce o grubych oczkach. Dopraw szczyptą soli, szczyptą pieprzu, ½ łyżeczki cukru i kilkoma kroplami octu lub soku z cytryny (jeśli masz). Wymieszaj i odstaw na 10 min, żeby puściła sok.",
  "Żeberka podaj z ziemniakami i surówką, polane sosem z naczynia.",
  "💡 Po wyłączeniu piekarnika zostaw żeberka w środku na 10 min – mięso będzie jeszcze soczystsze. W lodówce wytrzymają 2 dni."
],
"Gulasz z indyka z kaszą pęczak": [
  "Przepłucz 70 g kaszy pęczak na sitku pod zimną wodą. Wsyp do garnka z 250 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 30 min, aż kasza wchłonie wodę i będzie miękka, ale sprężysta.",
  "W tym czasie osusz 200 g indyka ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Cebulę obierz i posiekaj w drobną kostkę. Paprykę umyj, usuń gniazdo nasienne i pokrój w paski szerokości ok. 1 cm.",
  "Rozgrzej 1 łyżeczkę oleju w szerokim garnku lub głębokiej patelni na dużym ogniu. Wrzuć indyka w jednej warstwie i obsmażaj 4 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni.",
  "Zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, aż się zeszkli. Dodaj paprykę i smaż jeszcze 2 min.",
  "Wmieszaj 1 łyżkę koncentratu pomidorowego i 1 łyżeczkę papryki słodkiej i smaż 30 sekund, ciągle mieszając, żeby przyprawa się nie przypaliła. Wlej 250 ml wody, dodaj ¼ łyżeczki soli i szczyptę pieprzu, zeskrob drewnianą łyżką przypieczone kawałki z dna.",
  "Doprowadź do wrzenia, przykryj i duś na małym ogniu 20 min, mieszając co kilka minut. Jeśli sos za bardzo zgęstnieje, dolej 2–3 łyżki wody, a jeśli jest zbyt rzadki – gotuj ostatnie 3 min bez pokrywki.",
  "Spróbuj i dopraw solą oraz pieprzem. Kaszę rozluźnij widelcem, przełóż na talerz i polej gulaszem.",
  "💡 Następnego dnia gulasz smakuje jeszcze lepiej – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Odgrzewaj z łyżką wody."
],
"Pierogi z mięsem z cebulką i kefirem": [
  "Cebulę obierz i pokrój w cienkie piórka lub drobną kostkę. W dużym garnku zagotuj ok. 2 litry wody z 1 łyżeczką soli.",
  "Na patelni roztop 1 łyżeczkę masła na średnim ogniu. Dodaj cebulę ze szczyptą soli i smaż 8–10 min, często mieszając, aż się zeszkli i lekko zezłoci. Jeśli zaczyna się przypalać, zmniejsz ogień i dodaj łyżkę wody.",
  "Wrzuć do wrzątku 300 g pierogów (świeże lub mrożone, bez rozmrażania) i delikatnie zamieszaj, żeby nie przywarły do dna. Gotuj na średnim ogniu bez przykrycia według opakowania: świeże zwykle 3–4 min od wypłynięcia, mrożone ok. 5–6 min, aż ciasto będzie miękkie.",
  "Wyjmij pierogi łyżką cedzakową, odsącz z wody i przełóż na talerz. Polej zrumienioną cebulką z patelni i dodaj szczyptę pieprzu. Podawaj od razu z 400 ml schłodzonego kefiru w szklance.",
  "💡 Ugotowane pierogi możesz jeszcze zrumienić na patelni na łyżeczce masła – po 2 min z każdej strony będą chrupiące."
],
"Rosół z kurczakiem, marchewką i makaronem nitki": [
  "Wlej 500 ml rosołu do garnka i zagotuj na średnim ogniu. W osobnym garnku zagotuj ok. 1 litra wody z łyżeczką soli na makaron.",
  "W tym czasie obierz 1 marchewkę i pokrój w cienkie półplasterki. 150 g piersi z kurczaka osusz i pokrój w kostkę ok. 1,5 cm.",
  "Do gotującego się rosołu wrzuć marchewkę i kurczaka. Zmniejsz ogień i gotuj 10 min bez przykrycia, zbierając szumowiny łyżką. Kurczak musi być w środku całkiem biały, bez różowych miejsc, a marchewka miękka.",
  "Równocześnie ugotuj 60 g makaronu nitki w osobnym garnku według opakowania, zwykle 2–3 min. Odcedź. Gotowanie makaronu osobno sprawia, że rosół pozostaje klarowny.",
  "Dopraw rosół szczyptą pieprzu i w razie potrzeby szczyptą soli. Natkę pietruszki opłucz i posiekaj drobno.",
  "Makaron przełóż do głębokiego talerza, zalej gorącym rosołem z kurczakiem i marchewką i posyp natką.",
  "💡 Makaron przechowuj osobno od zupy, inaczej napęcznieje. Rosół z kurczakiem wytrzyma w lodówce 2 dni."
],
"Zupa pomidorowa z ryżem i kurczakiem": [
  "Wsyp 60 g ryżu do garnka z ok. 200 ml osolonej wody, zagotuj, zmniejsz ogień na najmniejszy, przykryj i gotuj 12–15 min, aż ryż wchłonie wodę i będzie miękki.",
  "W tym czasie 150 g piersi z kurczaka osusz i pokrój w kostkę ok. 1,5 cm.",
  "Wlej 400 ml rosołu do osobnego garnka i zagotuj. Dodaj kurczaka i gotuj 8 min na średnim ogniu, zbierając szumowiny, aż mięso będzie w środku całkiem białe.",
  "Wlej 200 g passaty pomidorowej i dopraw ½ łyżeczki suszonej bazylii, ¼ łyżeczki soli, szczyptą pieprzu i szczyptą cukru. Gotuj jeszcze 5 min na małym ogniu.",
  "Zabiel zupę: w miseczce wymieszaj 2 łyżki śmietany z 3 łyżkami gorącej zupy, wlej do garnka i dokładnie wymieszaj. Nie gotuj już zupy po dodaniu śmietany, żeby się nie zważyła.",
  "Spróbuj i dopraw solą, pieprzem lub odrobiną cukru. Ugotowany ryż nałóż na talerz i zalej zupą.",
  "💡 Jeśli zupa ma zostać na następny dzień, trzymaj ryż osobno – zupa wytrzyma w lodówce 2 dni."
],
"Kotlety mielone z kurczaka z ziemniakami i mizerią": [
  "Obierz 300 g ziemniaków, pokrój na połówki lub ćwiartki i wrzuć do garnka z zimną osoloną wodą. Zagotuj i gotuj na średnim ogniu 20 min, aż będą miękkie.",
  "W misce wymieszaj 200 g mięsa mielonego z kurczaka z 1 jajkiem, ½ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej. Wyrabiaj ręką ok. 1 min, aż masa będzie jednolita. Podziel na 2 części i uformuj okrągłe kotlety grubości ok. 1,5 cm.",
  "Wysyp 20 g bułki tartej na talerz i obtocz w niej kotlety z obu stron, lekko dociskając.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Smaż kotlety po 5 min z każdej strony, aż będą złote, a w środku nie będzie różowego. Przełóż na ręcznik papierowy.",
  "Na mizerię umyj 1 ogórek i pokrój w cienkie plasterki, posól szczyptą soli i po 5 min odlej puszczony sok. Wymieszaj z 100 g jogurtu naturalnego i szczyptą pieprzu, a jeśli masz, dodaj posiekany koperek.",
  "Odcedź ziemniaki i podaj je z kotletami oraz mizerią.",
  "💡 Kotlety z kurczaka łatwo wysychają, więc nie smaż ich dłużej niż trzeba. W lodówce wytrzymają 2 dni."
],
"Schab w sosie musztardowym z pęczakiem i fasolką": [
  "Wsyp 70 g kaszy pęczak do garnka z 250 ml wody i szczyptą soli. Zagotuj, zmniejsz ogień na mały, przykryj i gotuj 30 min, aż kasza będzie miękka.",
  "180 g schabu pokrój w 2 plastry grubości ok. 1,5 cm i rozbij tłuczkiem między dwiema warstwami folii do grubości ok. 1 cm. Posól i oprósz pieprzem.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu i smaż plastry po 3 min z każdej strony, aż się zrumienią. Przełóż na talerz.",
  "W tym czasie odetnij końcówki 150 g fasolki szparagowej, wrzuć ją do wrzątku z solą i gotuj 6–8 min, aż będzie miękka, ale jeszcze lekko sprężysta. Odcedź.",
  "Na tę samą patelnię wlej ½ szklanki (ok. 125 ml) wody i zeskrob osad z dna. Wmieszaj 1 łyżkę musztardy i 2 łyżki śmietany, gotuj 2 min na małym ogniu, aż sos lekko zgęstnieje.",
  "Włóż schab z powrotem do sosu i duś pod przykryciem 15 min na małym ogniu, aż mięso będzie miękkie. Spróbuj sosu i w razie potrzeby dopraw solą i pieprzem.",
  "Podaj schab polany sosem, z kaszą pęczak i fasolką obok.",
  "💡 Nie dodawaj śmietany do mocno wrzącego sosu – lepiej zmniejszyć ogień, żeby się nie zważyła."
],
"Bitki wołowe z kaszą gryczaną i ogórkiem kiszonym": [
  "180 g wołowiny pokrój w 2 plastry w poprzek włókien. Rozbij tłuczkiem między foliami do grubości ok. 5 mm, posól i oprósz pieprzem. Cebulę obierz i pokrój w piórka.",
  "Obtocz mięso w 1 łyżce mąki, strzepując nadmiar. Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu i obsmaż bitki po 2 min z każdej strony, aż się zrumienią. Przełóż je do garnka z grubym dnem.",
  "Na tej samej patelni zeszklij cebulę na średnim ogniu 3 min, mieszając, i dodaj do bitek.",
  "Wlej ok. 250 ml gorącej wody tak, żeby prawie przykryła mięso, dodaj liść laurowy i ziele angielskie (jeśli masz). Zagotuj, zmniejsz ogień na najmniejszy i duś pod przykryciem ok. 1 h, aż wołowina będzie miękka. W razie potrzeby dolewaj po łyżce wody.",
  "Ok. 20 min przed końcem duszenia ugotuj kaszę: wsyp 70 g kaszy gryczanej do 140 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min, aż woda się wchłonie. Zdejmij z ognia i odstaw na 5 min.",
  "Spróbuj sosu i w razie potrzeby dopraw solą i pieprzem. 2 ogórki kiszone pokrój w plastry lub ćwiartki.",
  "Podaj bitki z sosem, kaszą i ogórkami kiszonymi.",
  "💡 Bitki można zrobić dzień wcześniej – po odgrzaniu są jeszcze bardziej miękkie. W lodówce wytrzymają 3 dni."
],
"Zrazy wołowe z ogórkiem i boczkiem": [
  "180 g wołowiny pokrój w 2 plastry w poprzek włókien i rozbij tłuczkiem do grubości ok. 5 mm. Posól i oprósz pieprzem, a następnie posmaruj każdy plaster ½ łyżeczki musztardy (razem 1 łyżeczka).",
  "20 g boczku pokrój w cienkie paski, 1 ogórek kiszony w słupki, a cebulę obierz i pokrój w piórka.",
  "Na każdym plastrze ułóż paski boczku, słupki ogórka i trochę cebuli. Zwiń ciasno w roladkę i zepnij wykałaczką lub zwiąż nitką.",
  "Rozgrzej na średnio-dużym ogniu patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju. Obsmaż zrazy ze wszystkich stron ok. 5 min, aż się zrumienią.",
  "Przełóż zrazy do garnka, wlej ok. 250 ml gorącej wody, zagotuj, zmniejsz ogień na mały i duś pod przykryciem 1 h, aż mięso będzie miękkie. Co 20 min sprawdź, czy sosu nie ubywa, i w razie potrzeby dolej odrobinę wody.",
  "W tym czasie obierz 300 g ziemniaków, pokrój na połówki i gotuj w osolonej wodzie 20 min, aż będą miękkie. Odcedź.",
  "Wyjmij zrazy, usuń wykałaczki lub nitkę, a sos dopraw solą i pieprzem. Podaj z ziemniakami i sosem.",
  "💡 Zrazy smakują równie dobrze odgrzane następnego dnia. W lodówce wytrzymają 3 dni."
],
"Leniwe gołąbki z indykiem w sosie pomidorowym": [
  "300 g kapusty poszatkuj drobno, wrzuć do garnka z wrzątkiem i sparz 3 min. Odcedź, przelej zimną wodą i dobrze odciśnij. Cebulę obierz i posiekaj drobno.",
  "50 g ryżu przepłucz na sitku pod zimną wodą. Nie gotuj go wcześniej – dokończy się w sosie.",
  "W misce wymieszaj 200 g mięsa mielonego z indyka, kapustę, cebulę, ryż, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Wyrabiaj, aż masa będzie spójna. Uformuj 3–4 owalne kotleciki.",
  "Rozgrzej 1 łyżeczkę oleju w szerokim garnku z grubym dnem na średnim ogniu i obsmaż kotleciki po 2–3 min z każdej strony, aż lekko się zrumienią.",
  "Wymieszaj 200 g passaty ze 150 ml wody, ½ łyżeczki suszonego majeranku i szczyptą soli, po czym zalej kotleciki. Zagotuj.",
  "Zmniejsz ogień na mały, przykryj i duś 30 min, przewracając kotleciki w połowie. Ryż ma być miękki, a mięso w środku całkiem białe.",
  "Spróbuj sosu i dopraw solą lub pieprzem. Podawaj gorące, polane sosem.",
  "💡 Leniwe gołąbki dobrze się mrożą – w sosie do 2 miesięcy."
],
"Kluski śląskie z gulaszem wołowo-paprykowym": [
  "150 g wołowiny osusz i pokrój w kostkę ok. 2 cm. Cebulę obierz i pokrój w kostkę, a paprykę umyj, usuń gniazdo nasienne i pokrój w paski.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Obsmażaj wołowinę 4 min porcjami, mieszając, aż się zrumieni. Dopraw ½ łyżeczki soli i ¼ łyżeczki pieprzu.",
  "Zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, aż się zeszkli. Wmieszaj 1 łyżkę koncentratu pomidorowego i 1 łyżeczkę papryki słodkiej, smaż 30 sekund.",
  "Wlej 250 ml gorącej wody, zeskrob osad z dna i zagotuj. Zmniejsz ogień na mały, przykryj i duś 45 min, aż mięso zacznie mięknąć.",
  "Dodaj paprykę i duś jeszcze 15 min, aż wołowina będzie krucha, a papryka miękka. Jeśli sosu jest za mało, dolej wody; jeśli za dużo, gotuj ostatnie minuty bez pokrywki.",
  "Pod koniec duszenia zagotuj w dużym garnku osoloną wodę i ugotuj 300 g klusek śląskich według opakowania, zwykle 3–4 min od wypłynięcia. Odcedź.",
  "Nałóż kluski na talerz i polej gorącym gulaszem.",
  "💡 Gulasz możesz zrobić dzień wcześniej – po odgrzaniu jest jeszcze smaczniejszy. W lodówce wytrzyma 3 dni."
],
"Kopytka z kurczakiem i kurkami w sosie śmietanowym": [
  "Cebulę obierz i posiekaj. 150 g piersi z kurczaka osusz i pokrój w kostkę ok. 1,5 cm. 150 g kurek oczyść z piasku suchą szczoteczką lub szybko opłucz i dokładnie osusz, większe przekrój na pół.",
  "Na patelni z powłoką nieprzywierającą rozgrzej kilka kropel oleju na średnio-dużym ogniu. Smaż kurczaka 4–5 min, aż się zarumieni i nie będzie różowy w środku. Dopraw szczyptą soli i pieprzu.",
  "Dodaj cebulę i smaż 3 min, aż się zeszkli. Dodaj kurki i smaż 5 min, aż puszczą sok i go odparują.",
  "W tym czasie zagotuj w garnku wodę z 1 łyżeczką soli i ugotuj 300 g kopytek według opakowania, zwykle 2–3 min od wypłynięcia. Odcedź.",
  "Zmniejsz ogień, wlej 2 łyżki śmietany wymieszane z 3 łyżkami wody. Gotuj 2 min, mieszając, aż sos lekko zgęstnieje. Dopraw solą i pieprzem.",
  "Dodaj kopytka, wymieszaj i podgrzewaj razem 1–2 min. Podawaj od razu.",
  "💡 Jeśli nie masz świeżych kurek, użyj mrożonych – wrzuć je na patelnię bez rozmrażania i smaż nieco dłużej."
],
"Placek po węgiersku": [
  "Cebulę obierz i pokrój w kostkę, paprykę umyj, usuń gniazdo nasienne i pokrój w paski. 150 g wołowiny pokrój w kostkę ok. 1,5 cm.",
  "Na patelni z powłoką nieprzywierającą rozgrzej kilka kropel oleju na dużym ogniu i obsmaż wołowinę 4 min, aż się zrumieni. Dopraw ½ łyżeczki soli, ½ łyżeczki papryki słodkiej i szczyptą pieprzu.",
  "Zmniejsz ogień do średniego, dodaj cebulę i smaż 3 min, następnie dodaj paprykę i smaż jeszcze 2 min.",
  "Wlej 200 g passaty i 100 ml wody, zagotuj, zmniejsz ogień na mały, przykryj i duś 30 min, aż wołowina będzie miękka. Dolewaj wodę, jeśli sos za mocno zgęstnieje.",
  "Pod koniec duszenia nagrzej piekarnik do 200°C. 250 g placków ziemniaczanych ułóż na blasze wyłożonej papierem i zapiekaj 8–10 min, aż się zrumienią i będą chrupiące.",
  "Placki przełóż na talerz, nałóż na nie gulasz, a na wierzch dodaj 2 łyżki śmietany.",
  "💡 Gulasz możesz zrobić wcześniej i odgrzać – ma wtedy intensywniejszy smak. Placki zapiekaj dopiero przed podaniem."
],
"Krupnik na pęczaku z indykiem": [
  "Marchewkę i 200 g ziemniaków obierz. Marchewkę pokrój w plasterki, ziemniaki w kostkę ok. 1,5 cm. 200 g indyka pokrój w kostkę ok. 1,5 cm. Natkę pietruszki opłucz i posiekaj.",
  "50 g kaszy pęczak przepłucz na sitku pod zimną wodą.",
  "Wlej 400 ml rosołu do garnka, dolej 200 ml wody i zagotuj. Wsyp kaszę, dodaj indyka i gotuj na małym ogniu 15 min, zbierając szumowiny.",
  "Dodaj marchewkę i ziemniaki, dopraw ½ łyżeczki soli, szczyptą pieprzu i liściem laurowym (jeśli masz). Gotuj jeszcze 15 min, aż kasza i warzywa będą miękkie, a indyk w środku całkiem biały.",
  "Jeśli zupa zbytnio zgęstnieje, dolej odrobinę wody. Spróbuj i dopraw do smaku.",
  "Wyjmij liść laurowy, nalej krupnik do miski i posyp natką.",
  "💡 Kasza chłonie płyn – następnego dnia zupa będzie gęstsza, więc dolej wody przy odgrzewaniu. W lodówce wytrzyma 2 dni."
],
"Żurek z jajkiem i kiełbasą": [
  "Obierz 150 g ziemniaków, pokrój w kostkę ok. 1,5 cm, wrzuć do garnka z osoloną wodą i gotuj 15 min, aż będą miękkie. W osobnym małym garnku ugotuj 2 jajka na twardo: zalej je zimną wodą, zagotuj i gotuj 9 min.",
  "Jajka przelej zimną wodą na 3 min, obierz i przekrój na połówki.",
  "60 g kiełbasy pokrój w plasterki lub kostkę. Smaż na suchej patelni na średnim ogniu 4–5 min, aż się zrumieni i wytopi tłuszcz.",
  "Wlej 500 ml żurku do garnka i zagotuj. Dodaj kiełbasę i odcedzone ziemniaki, gotuj 5 min na małym ogniu.",
  "Dopraw ¼ łyżeczki majeranku, szczyptą pieprzu, szczyptą czosnku granulowanego i w razie potrzeby solą. Spróbuj – żurek ma być kwaśny i wyrazisty.",
  "Nalej żurek do miski, dodaj połówki jajek i podawaj z kromką chleba.",
  "💡 Żurek jest jeszcze lepszy następnego dnia. W lodówce wytrzyma 3 dni."
],
"Ogórkowa na rosole z piersią z kurczaka": [
  "Obierz marchewkę i 200 g ziemniaków. Marchewkę zetrzyj na tarce o grubych oczkach, ziemniaki pokrój w kostkę ok. 1,5 cm. 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm.",
  "Wlej 400 ml rosołu i 200 ml wody do garnka i zagotuj. Dodaj ziemniaki, marchewkę, kurczaka i liść laurowy (jeśli masz) i gotuj 20 min na średnim ogniu, zbierając szumowiny.",
  "2 ogórki kiszone zetrzyj na tarce o grubych oczkach. Dodaj do zupy razem z 2–3 łyżkami zalewy z ogórków i gotuj 5 min.",
  "Wymieszaj 2 łyżki śmietany z 3 łyżkami gorącej zupy i wlej do garnka, mieszając. Nie gotuj już zupy, żeby śmietana się nie zważyła.",
  "Spróbuj i dopraw szczyptą pieprzu oraz solą. Jeśli zupa jest za mało kwaśna, dodaj więcej zalewy z ogórków.",
  "Nalej do miski i podawaj z 2 kromkami chleba.",
  "💡 Ogórkową najlepiej zjeść w ciągu 2 dni od ugotowania."
],
"Kapuśniak z kiszonej kapusty z żeberkami": [
  "150 g żeberek opłucz i włóż do garnka. Zalej 1 litrem zimnej wody, zagotuj i zbierz szumowiny. Dodaj ½ łyżeczki soli, liść laurowy i 2 ziela angielskie (jeśli masz). Gotuj na małym ogniu 40 min.",
  "W tym czasie 300 g kapusty kiszonej odciśnij, a jeśli jest bardzo kwaśna – przepłucz. Pokrój ją krócej. Marchewkę i cebulę obierz, marchewkę zetrzyj na tarce, a cebulę posiekaj. 200 g ziemniaków obierz i pokrój w kostkę ok. 1,5 cm.",
  "Do garnka z żeberkami dodaj kapustę, marchewkę i cebulę. Gotuj 15 min.",
  "Dodaj ziemniaki i gotuj kolejne 15 min, aż wszystko będzie miękkie, a mięso będzie odchodzić od kości.",
  "Wyjmij żeberka, oddziel mięso od kości, pokrój je i wróć do zupy. Wyjmij liść laurowy.",
  "Dopraw pieprzem i ewentualnie solą. Podawaj gorący z 2 kromkami chleba.",
  "💡 Kapuśniak smakuje lepiej po odstaniu. W lodówce wytrzyma 3 dni, można go też mrozić."
],
"Zupa z kurek z kurczakiem i koperkiem": [
  "Obierz 300 g ziemniaków i pokrój w kostkę ok. 1,5 cm. 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm. 200 g kurek oczyść i osusz. Koperek opłucz i posiekaj.",
  "Na patelni z powłoką nieprzywierającą podsmaż kurki na średnim ogniu 5 min, aż odparuje z nich woda i lekko się zrumienią. Dopraw szczyptą soli.",
  "Wlej 400 ml rosołu i 200 ml wody do garnka i zagotuj. Dodaj ziemniaki i kurczaka, gotuj 15 min na małym ogniu, aż ziemniaki będą miękkie, a kurczak w środku całkiem biały.",
  "Dodaj podsmażone kurki i gotuj 5 min. Dopraw ¼ łyżeczki soli i szczyptą pieprzu.",
  "Wymieszaj 2 łyżki śmietany z 3 łyżkami gorącej zupy i wlej do garnka, mieszając. Nie gotuj już zupy, żeby śmietana się nie zważyła.",
  "Posyp posiekanym koperkiem i podawaj od razu.",
  "💡 Zupa najlepiej smakuje świeża, w lodówce wytrzyma do 2 dni."
],
"Pulpety z indyka w sosie koperkowym z ryżem": [
  "70 g ryżu przepłucz i wsyp do garnka z 140 ml wrzącej osolonej wody. Przykryj i gotuj na małym ogniu 12–15 min, aż woda się wchłonie. Zdejmij z ognia i odstaw na 5 min.",
  "W misce wymieszaj 200 g mięsa mielonego z indyka z 1 jajkiem, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Zwilż ręce wodą i uformuj z masy kulki wielkości orzecha włoskiego.",
  "W szerokim garnku zagotuj 400 ml osolonej wody. Wrzuć pulpety, zmniejsz ogień na średni i gotuj 15 min bez przykrycia, aż wypłyną i będą w środku całkiem białe. Wyjmij je łyżką cedzakową, a wywar zachowaj.",
  "W rondelku wymieszaj 1 łyżkę mąki z 3 łyżkami zimnej wody na gładką pastę. Wlej ok. 200 ml wywaru z pulpetów, cały czas mieszając. Gotuj na małym ogniu 3 min, aż sos zgęstnieje.",
  "Zdejmij z ognia, wmieszaj 2 łyżki śmietany i dużą garść posiekanego koperku. Dopraw solą i pieprzem.",
  "Dodaj pulpety do sosu i podgrzewaj 2 min. Podawaj z ryżem.",
  "💡 Pulpety w sosie możesz zamrozić na okres do 2 miesięcy."
],
"Domowa fasolka po bretońsku z kiełbasą": [
  "Cebulę obierz i posiekaj w kostkę. 100 g kiełbasy pokrój w kostkę ok. 1 cm. 200 g fasoli z puszki odcedź i przepłucz.",
  "Rozgrzej głęboką patelnię lub garnek na średnim ogniu. Wrzuć kiełbasę i smaż 3–4 min, aż się zrumieni i wytopi tłuszcz. Dodaj cebulę i smaż 3 min, aż się zeszkli.",
  "Wmieszaj 1 łyżkę koncentratu pomidorowego i smaż 1 min.",
  "Wlej 200 g passaty i 100 ml wody, dodaj fasolę, 1 łyżeczkę majeranku, ¼ łyżeczki papryki słodkiej, ¼ łyżeczki czosnku granulowanego i szczyptę pieprzu.",
  "Zagotuj, zmniejsz ogień na mały i duś 20 min, mieszając od czasu do czasu, aż sos zgęstnieje. Jeśli jest za gęsty, dolej odrobinę wody.",
  "Spróbuj i dopraw solą oraz szczyptą cukru. Podawaj gorącą z 2 kromkami chleba.",
  "💡 Fasolka smakuje lepiej następnego dnia; w lodówce wytrzyma 3 dni, można ją też zamrozić."
],
"Kaczka z modrą kapustą i kluskami śląskimi": [
  "Nagrzej piekarnik do 170°C (góra-dół). 200 g kaczki (udko) osusz i natrzyj 1 łyżeczką soli, ¼ łyżeczki pieprzu i ½ łyżeczki majeranku. Ułóż skórą do góry w naczyniu żaroodpornym i wlej 50 ml wody.",
  "Piecz bez przykrycia 1 h 15 min, a po 40 min polej mięso wytopionym tłuszczem. Kaczka jest gotowa, gdy skóra jest rumiana i chrupiąca, a mięso łatwo odchodzi od kości; sok po nakłuciu jest przezroczysty.",
  "W czasie pieczenia, ok. 40 min przed końcem, poszatkuj cienko 200 g czerwonej kapusty. Jabłko obierz, usuń gniazdo nasienne i pokrój w kostkę.",
  "W garnku podgrzej łyżeczkę oleju lub trochę tłuszczu z kaczki. Dodaj kapustę, jabłko, 1 łyżeczkę miodu, szczyptę soli i 3 łyżki wody. Duś pod przykryciem 30 min na małym ogniu, mieszając od czasu do czasu, aż kapusta będzie miękka.",
  "Na koniec dodaj łyżeczkę octu lub soku z cytryny (jeśli masz), spróbuj i dopraw solą i pieprzem.",
  "Pod koniec pieczenia ugotuj 200 g klusek śląskich w osolonej wodzie według opakowania, zwykle 3–4 min od wypłynięcia. Odcedź.",
  "Kaczkę podaj z kapustą i kluskami, polaną sosem z naczynia.",
  "💡 Tłuszcz z kaczki możesz przechować w słoiku w lodówce – świetnie nadaje się do smażenia ziemniaków."
],
"Pstrąg pieczony z ziemniakami i masłem koperkowym": [
  "Nagrzej piekarnik do 200°C (góra-dół). Obierz 300 g ziemniaków, pokrój na połówki i gotuj w osolonej wodzie 20 min, aż będą miękkie.",
  "250 g pstrąga (wypatroszonego) opłucz i dokładnie osusz. Natnij skórę po obu stronach 2–3 razy. Natrzyj rybę ½ łyżeczki soli i pieprzem. Z połowy cytryny odkrój 2 plasterki i włóż je do brzucha, a resztą skrop rybę.",
  "Ułóż rybę na blasze wyłożonej papierem do pieczenia. Piecz na środkowej półce 20 min, aż mięso łatwo będzie odchodzić od ości, a skóra lekko chrupiąca.",
  "W międzyczasie 10 g miękkiego masła wymieszaj z 1 łyżką posiekanego koperku i szczyptą soli.",
  "Odetnij końcówki 150 g fasolki szparagowej i gotuj w osolonym wrzątku 6–8 min, aż będzie miękka, ale sprężysta. Odcedź.",
  "Połóż masło koperkowe na gorącej rybie, żeby się rozpuściło. Podaj z ziemniakami i fasolką.",
  "💡 Ości najłatwiej usunąć, gdy rybę delikatnie przesuniesz widelcem od kręgosłupa."
],
"Morszczuk po grecku z ryżem": [
  "70 g ryżu przepłucz i wsyp do garnka z 140 ml wrzącej osolonej wody. Przykryj i gotuj na małym ogniu 12–15 min, aż woda się wchłonie.",
  "2 marchewki, pasternak i cebulę obierz. Marchewki i pasternak zetrzyj na tarce o grubych oczkach, cebulę pokrój w drobną kostkę.",
  "Na patelni rozgrzej 2 łyżeczki oleju na średnim ogniu. Dodaj cebulę i smaż 3 min, następnie marchewkę i pasternak. Duś pod przykryciem 15 min, mieszając, aż warzywa zmiękną.",
  "Wlej 200 g passaty, dopraw ½ łyżeczki soli, szczyptą pieprzu, szczyptą cukru i liściem laurowym (jeśli masz). Gotuj 5 min, aż sos zgęstnieje.",
  "200 g morszczuka osusz, pokrój na kawałki, posól i obtocz w 1 łyżce mąki. Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą z 1 łyżeczką oleju i smaż rybę po 3 min z każdej strony, aż się zezłoci i będzie łatwo rozdzielać się widelcem.",
  "Rybę ułóż na talerzu i polej sosem z warzyw. Podawaj z ryżem.",
  "💡 Ryba po grecku jest dobra także na zimno. W lodówce wytrzyma 2 dni."
],
"Kotlet schabowy z ziemniakami i kapustą zasmażaną": [
  "Obierz 300 g ziemniaków, pokrój na połówki, zalej zimną osoloną wodą, zagotuj i gotuj 20 min, aż będą miękkie.",
  "W tym czasie 200 g kapusty kiszonej odciśnij i posiekaj. Wrzuć do garnka ze 100 ml wody i szczyptą pieprzu i duś pod przykryciem 20 min na małym ogniu, od czasu do czasu mieszając. Na koniec dopraw szczyptą cukru.",
  "150 g schabu pokrój w 1 plaster grubości ok. 1,5 cm i rozbij tłuczkiem do grubości ok. 7 mm. Posól i oprósz pieprzem.",
  "Przygotuj 2 talerze: na jednym roztrzep widelcem 1 jajko, na drugim wysyp 30 g bułki tartej. Obtocz kotlet w jajku, potem w bułce, lekko dociskając.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż kotlet po 3–4 min z każdej strony, aż będzie złoty, a mięso w środku nie będzie różowe. Przełóż na ręcznik papierowy.",
  "Odcedź ziemniaki i podaj je z kotletem i kapustą.",
  "💡 Żeby panierka była chrupiąca, smaż kotlet na dobrze rozgrzanym tłuszczu i nie przykrywaj go po usmażeniu."
],
"Mielone z wieprzowiny z buraczkami": [
  "Obierz 300 g ziemniaków, pokrój na połówki i gotuj w osolonej wodzie 20 min, aż będą miękkie.",
  "W misce wymieszaj 150 g mięsa mielonego wieprzowego z 1 jajkiem, 20 g bułki tartej, ½ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki majeranku. Wyrabiaj ok. 1 min, aż masa będzie jednolita. Uformuj 2 okrągłe kotlety grubości ok. 2 cm.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Smaż kotlety po 6–7 min z każdej strony, aż będą rumiane, a w środku nie będzie różowego.",
  "150 g buraczków (gotowych, startych lub ćwikły) podgrzej w rondelku 3 min z odrobiną soli, szczyptą cukru i kilkoma kroplami soku z cytryny lub octu.",
  "Odcedź ziemniaki i podaj je z mielonymi i buraczkami.",
  "💡 Kotlety w lodówce wytrzymają 2 dni; na zimno świetnie nadają się do kanapki."
],
"Polędwiczka wieprzowa z miodem i puree z pasternaku": [
  "Nagrzej piekarnik do 190°C (góra-dół). Wymieszaj 1 łyżeczkę musztardy z 1 łyżeczką miodu. 200 g polędwiczki osusz, posól i oprósz pieprzem.",
  "Rozgrzej kilka kropel oleju na patelni na dużym ogniu i obsmaż polędwiczkę ze wszystkich stron ok. 4 min, aż się zrumieni. Posmaruj ją mieszanką musztardowo-miodową.",
  "Przełóż do naczynia żaroodpornego i piecz 15 min na środkowej półce, aż mięso w środku nie będzie różowe (temperatura 68–70°C). Przykryj folią i odstaw na 5 min.",
  "W tym czasie 2 pasternaki i 200 g ziemniaków obierz, pokrój w kostkę ok. 2 cm i gotuj w osolonej wodzie 15–20 min, aż będą bardzo miękkie. Odcedź.",
  "Utłucz warzywa tłuczkiem, dodaj 10 g masła, 50 ml ciepłego mleka, szczyptę soli i pieprzu. Mieszaj do gładkości.",
  "Polędwiczkę pokrój w plastry grubości ok. 1,5 cm i podaj z puree, polane sokiem z naczynia.",
  "💡 Nie piecz polędwiczki zbyt długo, bo będzie sucha."
],
"Pieczony kurczak z ziemniakami i marchewką": [
  "Nagrzej piekarnik do 200°C (termoobieg lub góra-dół). 300 g udek z kurczaka osusz i natrzyj ½ łyżeczki soli, ½ łyżeczki papryki słodkiej i ¼ łyżeczki pieprzu.",
  "300 g ziemniaków umyj (lub obierz) i pokrój w ćwiartki. 2 marchewki obierz i pokrój w grube słupki ok. 1 cm.",
  "Wymieszaj warzywa w misce z 1 łyżką oliwy, szczyptą soli i 1 łyżeczką rozmarynu.",
  "Rozłóż warzywa na blasze w jednej warstwie, a udka ułóż na wierzchu skórą do góry.",
  "Piecz na środkowej półce 50 min, w połowie czasu przemieszaj warzywa. Kurczak jest gotowy, gdy skóra jest rumiana, a sok po nakłuciu przezroczysty, bez różowego.",
  "Odstaw na 5 min i podawaj z warzywami.",
  "💡 Resztki w lodówce wytrzymają 2 dni; odgrzewaj w piekarniku, żeby skóra znów była chrupiąca."
],
"Rostbef z puree i brukselką": [
  "Wyjmij 180 g rostbefu z lodówki 20 min wcześniej. Nagrzej piekarnik do 200°C. Osusz mięso, posól i oprósz pieprzem.",
  "Obierz 300 g ziemniaków, pokrój w kostkę ok. 3 cm, zalej zimną osoloną wodą i gotuj 20 min, aż będą miękkie.",
  "Rozgrzej kilka kropel oleju na patelni na bardzo dużym ogniu. Obsmażaj rostbef 1–2 min z każdej strony, a także boki, aż się zrumieni.",
  "Przełóż do naczynia i piecz 15 min na środkowej półce (w środku lekko różowy; dla pełnego wypieczenia 20 min). Wyjmij, przykryj folią i odstaw na 5 min.",
  "200 g brukselki oczyść i przekrój na pół, gotuj w osolonym wrzątku 8 min, aż będzie miękka, ale jędrna. Odcedź.",
  "Odcedzone ziemniaki utłucz z 10 g masła, 50 ml ciepłego mleka, solą i pieprzem.",
  "Rostbef pokrój w cienkie plastry w poprzek włókien i podaj z puree i brukselką.",
  "💡 Odstawienie mięsa po upieczeniu sprawia, że sok nie wycieka po pokrojeniu – nie pomijaj tego kroku."
],
"Roladki z indyka ze szpinakiem i fetą": [
  "Nagrzej piekarnik do 190°C (góra-dół). 200 g indyka pokrój na 2 cienkie plastry i rozbij do grubości ok. 5 mm. Posól i oprósz pieprzem.",
  "50 g szpinaku opłucz i osusz, a 40 g sera feta pokrusz widelcem.",
  "Na każdym plastrze ułóż szpinak i fetę, zwiń ciasno i zepnij wykałaczką lub zwiąż nitką.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu. Obsmaż roladki ze wszystkich stron 5 min. Przełóż do naczynia żaroodpornego i piecz 15 min, aż indyk w środku będzie biały.",
  "W tym czasie zalej 70 g kaszy bulgur 140 ml wrzącej osolonej wody, przykryj i zostaw na 12–15 min, aż wchłonie wodę. Rozluźnij widelcem.",
  "Roladki przekrój na ukośne plastry, usuń wykałaczki i podaj z bulgurem.",
  "💡 Indyk łatwo wysycha – nie piecz go dłużej niż trzeba."
],
"Spaghetti carbonara z boczkiem": [
  "Zagotuj w dużym garnku ok. 1,5 litra wody z 1½ łyżeczki soli. Wrzuć 100 g makaronu i gotuj według opakowania, zwykle 9–10 min, do stanu al dente. Zachowaj ½ szklanki wody z gotowania, potem odcedź.",
  "W tym czasie 40 g boczku pokrój w słupki. W misce roztrzep 2 jajka z 20 g startego parmezanu i dużą szczyptą świeżo zmielonego pieprzu.",
  "Wysmaż boczek na suchej patelni na średnim ogniu 5 min, aż się zrumieni i wytopi tłuszcz. Zdejmij z ognia.",
  "Gorący, odcedzony makaron dodaj do patelni z boczkiem i wymieszaj w tłuszczu.",
  "Patelnię zdejmij z ognia. Wlej jajka z parmezanem, energicznie mieszając przez 1–2 min. Dodawaj po łyżce wody z gotowania, aż sos będzie kremowy i gładki, bez ścięcia jajka.",
  "Podawaj od razu, posypane dodatkowym pieprzem.",
  "💡 Sos powstaje z ciepła makaronu – nie stawiaj patelni na ogniu po dodaniu jajek, bo zrobi się jajecznica."
]
});
Object.assign(KROKI_PELNE, {
"Makaron z soczewicy z bolognese z indyka": [
  "Cebulę obierz i posiekaj w drobną kostkę. Marchewkę obierz i zetrzyj na tarce o drobnych oczkach. W dużym garnku zagotuj wodę na makaron.",
  "Rozgrzej kilka kropel oleju w szerokiej patelni z powłoką nieprzywierającą na średnim ogniu. Smaż cebulę i marchewkę 5 min, mieszając, aż zmiękną, a cebula się zeszkli.",
  "Zwiększ ogień, dodaj 150 g mięsa mielonego z indyka i smaż 5 min, rozbijając łyżką grudki, aż mięso straci różowy kolor. Dopraw ½ łyżeczki soli, ¼ łyżeczki pieprzu i 1 łyżeczką suszonego oregano.",
  "Wlej 200 g passaty i 50 ml wody, zagotuj, zmniejsz ogień na mały i duś 15 min bez przykrycia, mieszając od czasu do czasu, aż sos zgęstnieje.",
  "W tym czasie ugotuj 90 g makaronu z soczewicy w osolonym wrzątku według opakowania, zwykle 6–8 min. Ten makaron łatwo się rozgotowuje, więc sprawdź go kilka minut wcześniej. Odcedź.",
  "Spróbuj sosu i dopraw solą i pieprzem. Wymieszaj makaron z sosem, przełóż na talerz i posyp 15 g startego parmezanu.",
  "💡 Sos bolognese można zamrozić na okres do 2 miesięcy – makaron zawsze gotuj świeży."
],
"Risotto z kurkami i kurczakiem": [
  "Zagotuj 300 ml rosołu w rondelku i trzymaj na małym ogniu. Cebulę obierz i posiekaj drobno. 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, a 150 g kurek oczyść i osusz.",
  "Na patelni z powłoką nieprzywierającą rozgrzej kilka kropel oleju na średnio-dużym ogniu. Smaż kurczaka 5 min, aż będzie złoty i całkiem biały w środku. Dopraw solą i pieprzem, przełóż na talerz. Na tej samej patelni smaż kurki 5 min, aż odparuje z nich woda. Odłóż.",
  "W szerokim garnku roztop połowę z 10 g masła (5 g) na średnim ogniu i zeszklij cebulę 3 min. Dodaj 80 g ryżu do risotto (np. arborio) i smaż 1 min, mieszając, aż ziarna staną się lekko szkliste.",
  "Wlewaj gorący rosół po 1 chochli, często mieszając. Gdy ryż wchłonie płyn, dodaj kolejną porcję. Całość zajmie ok. 18 min; ryż ma być miękki, ale lekko twardawy w środku, a risotto kremowe. Jeśli rosołu zabraknie, dolej gorącej wody.",
  "Zdejmij garnek z ognia. Wmieszaj kurczaka, kurki, pozostałe 5 g masła i 20 g startego parmezanu. Przykryj na 2 min.",
  "Spróbuj i dopraw solą i pieprzem. Podawaj od razu.",
  "💡 Risotto najlepiej zjeść od razu; odgrzewane traci kremową konsystencję, więc dodaj wtedy łyżkę wody."
],
"Penne arrabbiata z kurczakiem": [
  "Zagotuj w dużym garnku wodę z 1½ łyżeczki soli. Ugotuj 90 g makaronu penne według opakowania, zwykle 9–10 min. Zachowaj ½ szklanki wody z gotowania i odcedź.",
  "W tym czasie 150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm. 2 ząbki czosnku obierz i pokrój w cienkie plasterki. Papryczkę chili przekrój wzdłuż, usuń nasiona (dla łagodniejszego smaku) i posiekaj.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 5 min, mieszając, aż będzie złoty i całkiem biały w środku. Dopraw solą i pieprzem.",
  "Dodaj czosnek i chili i smaż 30 sekund, uważając, żeby czosnek się nie przypalił.",
  "Wlej 200 g sosu pomidorowego, dopraw ½ łyżeczki oregano i szczyptą soli. Gotuj 5 min na małym ogniu. Jeśli sos jest za gęsty, dolej łyżkę wody z gotowania makaronu.",
  "Dodaj makaron do sosu i wymieszaj. Przełóż na talerz i posyp 15 g startego parmezanu.",
  "💡 Ostrość regulujesz nasionami chili – im więcej nasion, tym pikantniej."
],
"Gnocchi z kurczakiem, szpinakiem i gorgonzolą": [
  "150 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i oprósz pieprzem. 40 g sera pleśniowego pokrusz widelcem.",
  "Rozgrzej kilka kropel oleju na dużej patelni na średnio-dużym ogniu. Smaż kurczaka 5 min, mieszając, aż będzie złoty i całkiem biały w środku.",
  "W tym czasie zagotuj wodę z 1 łyżeczką soli i ugotuj 300 g gnocchi według opakowania; zwykle są gotowe 2–3 min po wypłynięciu na powierzchnię. Odcedź, zachowując łyżkę wody z gotowania.",
  "Do kurczaka dodaj 80 g szpinaku i smaż 1–2 min, aż zwiędnie.",
  "Zmniejsz ogień, dodaj ser, 2 łyżki śmietany i łyżkę wody z gnocchi. Mieszaj 2 min, aż ser się rozpuści, a sos będzie gładki. Spróbuj i w razie potrzeby dopraw pieprzem – ser jest już słony.",
  "Dodaj gnocchi i delikatnie wymieszaj. Podgrzewaj 1 min i podawaj od razu.",
  "💡 Gnocchi możesz po ugotowaniu zrumienić na patelni, żeby miały chrupiącą skórkę."
],
"Lasagne z indykiem i cukinią": [
  "Nagrzej piekarnik do 190°C (góra-dół). Cukinię umyj i pokrój w drobną kostkę ok. 1 cm. 60 g mozzarelli pokrój w cienkie plasterki lub zetrzyj na tarce.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Smaż 150 g mięsa mielonego z indyka 5 min, rozbijając grudki, aż straci różowy kolor. Dopraw ½ łyżeczki soli, ¼ łyżeczki pieprzu i 1 łyżeczką oregano.",
  "Dodaj cukinię i smaż 3 min. Wlej 250 g passaty i 50 ml wody, zagotuj i duś 10 min, aż sos lekko zgęstnieje. Spróbuj i dopraw.",
  "W naczyniu żaroodpornym (ok. 15 x 20 cm) rozłóż cienką warstwę sosu, na nią ułóż płat makaronu z 80 g lasagne, a na to 1/3 z 100 g ricotty (ok. 33 g) i kolejną porcję sosu. Powtarzaj warstwy, kończąc sosem.",
  "Na wierzchu rozłóż mozzarellę. Przykryj naczynie folią aluminiową.",
  "Piecz 25 min pod folią, potem zdejmij folię i piecz jeszcze 10 min, aż ser się zrumieni, a sos będzie bulgotał. Odstaw na 5–10 min przed krojeniem, żeby warstwy się związały.",
  "💡 Lasagne przechowasz w lodówce 3 dni; pojedyncze porcje można zamrozić."
],
"Polenta z ragu wołowym": [
  "150 g wołowiny osusz i pokrój w drobną kostkę ok. 1 cm. Cebulę obierz i posiekaj, marchewkę obierz i pokrój w drobną kostkę.",
  "Rozgrzej kilka kropel oleju w garnku z grubym dnem na dużym ogniu. Obsmażaj wołowinę 4 min, aż się zrumieni. Dopraw ½ łyżeczki soli i ¼ łyżeczki pieprzu.",
  "Zmniejsz ogień do średniego, dodaj cebulę i marchewkę i smaż 5 min, aż cebula się zeszkli.",
  "Wlej 200 g passaty i 150 ml wody, dodaj ½ łyżeczki suszonego tymianku lub oregano. Zagotuj, zmniejsz ogień na najmniejszy, przykryj i duś 1 h, aż mięso będzie bardzo miękkie. Co 15 min zamieszaj, a w razie potrzeby dolej wody.",
  "Pod koniec duszenia zagotuj 250 ml osolonej wody i powoli wsyp 70 g polenty błyskawicznej, cały czas mieszając trzepaczką, żeby nie powstały grudki. Gotuj 5 min na małym ogniu, aż zgęstnieje. Wmieszaj 15 g parmezanu.",
  "Polentę przełóż na talerz, polej ragu i posyp szczyptą pieprzu.",
  "💡 Ragu możesz zamrozić; polentę lepiej gotować świeżą, bo szybko twardnieje."
],
"Saltimbocca z indyka z ziemniakami": [
  "Obierz 300 g ziemniaków, pokrój na połówki, zalej zimną osoloną wodą i gotuj 20 min, aż będą miękkie. Odcedź.",
  "200 g indyka pokrój na 2 plastry i rozbij tłuczkiem do grubości ok. 5 mm. Oprósz pieprzem i szczyptą soli (prosciutto jest słone).",
  "Na każdym kawałku ułóż liść szałwii i plaster prosciutto (razem 30 g). Dociśnij i w razie potrzeby zepnij wykałaczką.",
  "Rozgrzej 10 g masła na patelni na średnio-dużym ogniu. Smaż saltimbocca stroną z prosciutto do dołu 3 min, odwróć i smaż jeszcze 3 min, aż indyk w środku będzie biały.",
  "W tym czasie odetnij końcówki 150 g fasolki szparagowej i gotuj w osolonym wrzątku 6–8 min, aż będzie miękka, ale sprężysta. Odcedź.",
  "Indyka polej masłem z patelni i podaj z ziemniakami oraz fasolką.",
  "💡 Nie smaż indyka dłużej niż trzeba – cienkie plastry szybko wysychają."
],
"Makaron aglio olio z krewetkami": [
  "Zagotuj w dużym garnku wodę z 1½ łyżeczki soli. Ugotuj 100 g makaronu spaghetti według opakowania, zwykle 9–10 min. Zachowaj ½ szklanki wody z gotowania i odcedź.",
  "3 ząbki czosnku obierz i pokrój w cienkie plasterki. Papryczkę chili przekrój, usuń nasiona i posiekaj. Natkę posiekaj. 150 g krewetek (obranych; mrożone rozmroź) osusz ręcznikiem papierowym.",
  "Na patelni rozgrzej 1 łyżkę oliwy na średnim ogniu. Dodaj czosnek i chili i smaż 30–60 sekund, aż czosnek lekko się zezłoci, ale się nie przypali.",
  "Zwiększ ogień, dodaj krewetki i smaż 3 min, obracając, aż będą różowe i zwinięte w literę C. Dopraw szczyptą soli i pieprzu.",
  "Wrzuć odcedzony makaron, dolej 3–4 łyżki wody z gotowania i mieszaj 1 min, aż sos otuli makaron.",
  "Posyp natką i podawaj od razu.",
  "💡 Nie przesmażaj krewetek, bo będą gumowate."
],
"Pizza z kurczakiem, ajvarem i mozzarellą": [
  "Nagrzej piekarnik do 230°C (góra-dół) razem z blachą na środkowej półce. Pół gotowego spodu do pizzy połóż na kawałku papieru do pieczenia.",
  "100 g piersi z kurczaka pokrój w cienkie paski, posól i oprósz pieprzem. Smaż na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju 4–5 min na średnio-dużym ogniu, aż będzie całkiem biały w środku.",
  "Spód posmaruj 100 g sosu pomidorowego, zostawiając brzeg ok. 1 cm. Na sos rozsmaruj 30 g ajvaru.",
  "Rozłóż kurczaka i 80 g mozzarelli porwanej na kawałki.",
  "Przesuń pizzę razem z papierem na rozgrzaną blachę i piecz 12 min, aż ser się roztopi i zrumieni, a brzegi będą chrupiące.",
  "Posyp garścią rukoli, pokrój i podawaj od razu.",
  "💡 Rukolę dodawaj dopiero po upieczeniu, żeby pozostała świeża i chrupiąca."
],
"Makaron z pesto, cukinią i burratą": [
  "Zagotuj w dużym garnku wodę z 1½ łyżeczki soli. Ugotuj 100 g makaronu według opakowania, zwykle 9–10 min. Zachowaj ¼ szklanki wody z gotowania i odcedź.",
  "W tym czasie 100 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, a 1 cukinię umyj i pokrój w półplasterki grubości ok. 5 mm.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż kurczaka 5 min, aż będzie złoty i całkiem biały w środku. Dopraw solą i pieprzem i przełóż na talerz.",
  "Na tej samej patelni smaż cukinię 4–5 min, aż się zrumieni i lekko zmięknie.",
  "Dodaj kurczaka i makaron, wlej 30 g pesto i 2–3 łyżki wody z gotowania. Wymieszaj na wyłączonym lub bardzo małym ogniu przez 1 min.",
  "Przełóż na talerz, na wierzchu ułóż 60 g burraty rozerwanej na kawałki i posyp pieprzem.",
  "💡 Burratę dodawaj dopiero na talerzu, bo od gorąca wypływa z niej śmietankowy środek."
],
"Risotto z dynią, indykiem i kozim serem": [
  "Zagotuj 400 ml rosołu w rondelku i trzymaj na małym ogniu. 300 g dyni obierz i pokrój w kostkę ok. 1 cm. Cebulę obierz i posiekaj. 150 g indyka pokrój w kostkę ok. 1,5 cm.",
  "Smaż indyka na patelni z powłoką nieprzywierającą na kilku kroplach oleju 5–6 min, aż będzie złoty i całkiem biały w środku. Dopraw solą i pieprzem i odłóż na talerz.",
  "W szerokim garnku roztop połowę z 10 g masła (5 g) i zeszklij cebulę 3 min na średnim ogniu. Dodaj dynię i smaż 3 min.",
  "Wsyp 80 g ryżu do risotto i smaż 1 min, mieszając. Wlewaj gorący rosół po chochli, często mieszając; dolewaj kolejną porcję, gdy poprzednia się wchłonie. Gotuj ok. 20 min, aż ryż będzie miękki, a dynia zacznie się rozpadać i utworzy kremowy sos.",
  "Zdejmij garnek z ognia, wmieszaj indyka, pozostałe 5 g masła i 50 g pokruszonego sera koziego. Przykryj na 2 min.",
  "Spróbuj, dopraw solą i pieprzem i podawaj od razu.",
  "💡 Jeśli risotto jest zbyt gęste, dolej łyżkę gorącej wody."
],
"Tortellini z szynką i groszkiem w sosie śmietanowym": [
  "Zagotuj dużo osolonej wody. Ugotuj 200 g tortellini według opakowania, zwykle 3–4 min od wypłynięcia. Zachowaj kilka łyżek wody z gotowania i odcedź.",
  "80 g szynki pokrój w paski lub kostkę ok. 1 cm.",
  "Na patelni rozgrzej kilka kropel oleju na średnim ogniu. Smaż szynkę 2 min, dodaj 100 g groszku (mrożonego, nie trzeba rozmrażać) i smaż 3 min, aż się ogrzeje.",
  "Zmniejsz ogień, wlej 2 łyżki śmietany wymieszane z 2 łyżkami wody z gotowania. Dodaj 20 g startego parmezanu i mieszaj 1–2 min, aż sos będzie kremowy. Dopraw pieprzem.",
  "Dodaj tortellini, delikatnie wymieszaj i podgrzewaj 1 min. Spróbuj i w razie potrzeby dopraw solą (szynka bywa słona). Podawaj od razu.",
  "💡 Sos szybko gęstnieje, więc w razie potrzeby rozrzedź go łyżką wody z gotowania makaronu."
],
"Spaghetti z klopsikami wołowymi": [
  "W misce wymieszaj 180 g mielonej wołowiny z 1 jajkiem, ½ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki suszonego oregano. Zwilż ręce i uformuj ok. 8 klopsików wielkości orzecha włoskiego.",
  "Rozgrzej kilka kropel oleju na dużej patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Obsmażaj klopsiki 5 min, obracając, aż się zrumienią ze wszystkich stron.",
  "Wlej 250 g passaty i 50 ml wody, dopraw szczyptą soli i szczyptą cukru. Zagotuj, zmniejsz ogień na mały i duś pod przykryciem 15 min, aż klopsiki będą całkiem ugotowane, bez różowego w środku.",
  "W tym czasie zagotuj wodę z 1½ łyżeczki soli i ugotuj 90 g spaghetti według opakowania, zwykle 9–10 min. Odcedź.",
  "Umyj i porwij kilka listków bazylii i wmieszaj do sosu.",
  "Podaj makaron z klopsikami i sosem. Posyp 15 g startego parmezanu.",
  "💡 Klopsiki w sosie możesz zamrozić na okres do 2 miesięcy."
],
"Kurczak w sosie pomidorowym z polentą": [
  "180 g piersi z kurczaka przekrój na pół wzdłuż, żeby powstały 2 cieńsze filety. Posól i oprósz pieprzem.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 3 min z każdej strony, aż się zrumieni.",
  "Wlej 200 g sosu pomidorowego, dodaj ½ łyżeczki oregano i szczyptę soli. Zmniejsz ogień na mały, przykryj i duś 10 min, aż kurczak będzie w środku całkiem biały, a sok przezroczysty.",
  "W tym czasie zagotuj 250 ml osolonej wody w rondelku. Wsyp 70 g polenty błyskawicznej, mieszając trzepaczką, i gotuj 5 min na małym ogniu, aż zgęstnieje.",
  "Wmieszaj do polenty 20 g startego parmezanu i szczyptę pieprzu.",
  "Polentę przełóż na talerz, połóż na niej kurczaka i polej sosem.",
  "💡 Polenta szybko twardnieje, więc przygotuj ją na końcu i podaj od razu."
],
"Makaron z ciecierzycy z pesto i pomidorkami": [
  "Zagotuj w garnku wodę z 1 łyżeczką soli. Ugotuj 100 g makaronu z ciecierzycy według opakowania, zwykle 6–8 min, uważając, żeby go nie rozgotować. Zachowaj 2 łyżki wody z gotowania i odcedź.",
  "W tym czasie 150 g pomidorków koktajlowych umyj i przekrój na połówki. 40 g mozzarelli pokrój w kostkę lub porwij na kawałki.",
  "Gorący makaron wymieszaj w misce z 30 g pesto i łyżką wody z gotowania, aż pesto go otuli.",
  "Dodaj pomidorki i mozzarellę i delikatnie wymieszaj. Dopraw pieprzem i szczyptą soli.",
  "Przełóż na talerz, posyp garścią rukoli i 15 g wiórków parmezanu. Podawaj od razu.",
  "💡 Makaron z ciecierzycy smakuje też na zimno – jako sałatka następnego dnia."
],
"Risotto z bobem, indykiem i parmezanem": [
  "Zagotuj w rondelku 400 ml rosołu i trzymaj na małym ogniu. W innym garnku zagotuj osoloną wodę i gotuj 150 g bobu 5 min. Odcedź, przelej zimną wodą i obierz z grubej skórki.",
  "Cebulę obierz i posiekaj. 150 g indyka pokrój w kostkę ok. 1,5 cm i smaż na patelni z kilkoma kroplami oleju 5–6 min, aż będzie złoty i całkiem biały w środku. Dopraw solą i pieprzem.",
  "W szerokim garnku roztop połowę z 10 g masła (5 g) i zeszklij cebulę 3 min. Dodaj 80 g ryżu i smaż 1 min, mieszając.",
  "Wlewaj gorący rosół po chochli, często mieszając; gdy się wchłonie, dolej następną porcję. Gotuj ok. 18 min, aż ryż będzie miękki, ale lekko twardawy w środku, a risotto kremowe.",
  "Zdejmij z ognia, wmieszaj bób, indyka, pozostałe 5 g masła i 30 g startego parmezanu. Przykryj na 2 min.",
  "Spróbuj, dopraw solą i pieprzem i podawaj od razu.",
  "💡 Mrożony bób wystarczy zalać wrzątkiem na 3 min – i też trzeba go obrać ze skórki."
],
"Pad thai z kurczakiem": [
  "100 g makaronu ryżowego zalej gorącą (nie wrzącą) wodą i namocz 10 min według opakowania, aż będzie giętki, ale nie miękki. Odcedź.",
  "150 g piersi z kurczaka pokrój w cienkie paski. Limonkę przekrój: jedną połówkę wyciśnij, drugą pokrój w ćwiartki do podania. 20 g orzeszków ziemnych posiekaj grubo.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na dużym ogniu. Smaż kurczaka 4–5 min, aż będzie złoty i całkiem biały w środku. Przesuń na brzeg patelni.",
  "Wbij 1 jajko w wolne miejsce i mieszaj 1 min, aż się zetnie. Wymieszaj z kurczakiem.",
  "Dodaj makaron, 1 łyżkę sosu rybnego, sok z limonki i łyżkę wody. Smaż 2–3 min, mieszając, aż makaron zmięknie i wchłonie sos. Jeśli jest za twardy, dolej łyżkę wody.",
  "Dodaj 100 g kiełków i smaż 30 sekund. Przełóż na talerz, posyp 20 g orzeszków i podaj z ćwiartką limonki.",
  "💡 Sos rybny jest bardzo słony, więc nie dodawaj dodatkowej soli."
],
"Ramen z wieprzowiną i jajkiem": [
  "Zagotuj w małym garnku wodę, wrzuć jajko i gotuj dokładnie 7 min (żółtko lekko płynne). Przelej zimną wodą na 3 min, obierz i przekrój na pół.",
  "150 g schabu pokrój w bardzo cienkie plastry. Rozgrzej kilka kropel oleju na patelni na dużym ogniu i smaż 3–4 min, aż się zrumieni i będzie całkiem ugotowany w środku. Dopraw odrobiną pieprzu.",
  "Zagotuj 500 ml rosołu w garnku, po czym zmniejsz ogień. Przelej kilka łyżek bulionu do miseczki, rozpuść w nim 1 łyżkę pasty miso i wlej z powrotem do garnka (miso nie powinno się gotować). Dodaj 1 łyżkę sosu sojowego.",
  "W bulionie gotuj 100 g pak choi (przekrojonego na ćwiartki) 2 min, aż liście zwiędną.",
  "W osobnym garnku ugotuj 100 g noodli według opakowania, zwykle 3–4 min. Odcedź.",
  "Do miski włóż noodle, zalej bulionem z pak choi, ułóż schab i połówki jajka. Podawaj od razu.",
  "💡 Noodle gotuj osobno, żeby bulion nie zmętniał od skrobi."
],
"Kurczak hoisin z brokułem i ryżem": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody. Przykryj, gotuj na małym ogniu 12–15 min, aż woda się wchłonie, i odstaw na 5 min.",
  "180 g piersi z kurczaka pokrój w paski szerokości ok. 1 cm. 150 g brokułu rozdziel na małe różyczki.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na dużym ogniu. Smaż kurczaka 6 min, mieszając, aż będzie złoty i całkiem biały w środku.",
  "Dodaj brokuł i 2 łyżki wody, przykryj na 2 min, żeby brokuł się sparzył, po czym zdejmij pokrywkę.",
  "Wlej 2 łyżki sosu hoisin i smaż 1 min, mieszając, aż sos oblepi składniki. Brokuł ma być jędrny, ale miękki.",
  "Przełóż na ryż i posyp 1 łyżeczką sezamu.",
  "💡 Sos hoisin łatwo się przypala, więc dodawaj go dopiero na koniec smażenia."
],
"Bibimbap z wołowiną i kimchi": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw pod przykryciem.",
  "150 g wołowiny pokrój w cienkie paski, posól i dopraw pieprzem. Marchewkę obierz i pokrój w cienkie słupki.",
  "Rozgrzej ½ łyżeczki oleju na patelni na dużym ogniu. Smaż wołowinę 2–3 min, aż się zrumieni. Przełóż na talerz.",
  "Na tej samej patelni smaż marchewkę 2–3 min, następnie dodaj 50 g szpinaku i smaż 1 min, aż zwiędnie. Dopraw szczyptą soli.",
  "Na czystej patelni rozgrzej pozostałe ½ łyżeczki oleju na średnim ogniu i usmaż 1 jajko sadzone 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne.",
  "W misce ułóż ryż, na nim osobno wołowinę, marchewkę, szpinak i 100 g kimchi, a na wierzch jajko. Polej ostrym sosem do smaku i wymieszaj przed jedzeniem."
],
"Tofu teriyaki z ryżem i edamame": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody. Przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "200 g tofu wyjmij z opakowania, owiń ręcznikiem papierowym i połóż na nim ciężar na 10 min, żeby odciekło. Pokrój w kostkę ok. 2 cm.",
  "W tym czasie ugotuj 100 g edamame (mrożone) w osolonym wrzątku 4–5 min. Odcedź.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż tofu 6–8 min, obracając, aż będzie złote i chrupiące ze wszystkich stron.",
  "Wlej 2 łyżki sosu teriyaki i smaż 1–2 min, mieszając, aż sos zgęstnieje i oblepi tofu.",
  "Podaj tofu z ryżem i edamame, posyp 1 łyżeczką sezamu.",
  "💡 Im lepiej odciśnięte tofu, tym chrupiące będzie po usmażeniu."
],
"Kaczka z sosem hoisin w tortillach": [
  "200 g piersi z kaczki osusz. Skórę natnij w kratkę, nie przecinając mięsa. Posól i oprósz pieprzem.",
  "Połóż pierś skórą do dołu na zimnej patelni, ustaw na średnim ogniu i smaż 8 min, aż skóra będzie złota i chrupiąca, a tłuszcz się wytopi. Odlej nadmiar tłuszczu.",
  "Odwróć i smaż 6 min z drugiej strony, aż mięso będzie jędrne w dotyku. Jeśli sok po nakłuciu jest nadal mocno różowy, smaż jeszcze 2 min.",
  "Odstaw kaczkę na 5 min pod folią, potem pokrój w cienkie paski. W tym czasie umyj 1 ogórka i pokrój w słupki, a szczypiorek posiekaj.",
  "2 tortille podgrzej po 20 sekund z każdej strony na suchej patelni.",
  "Posmaruj każdą tortillę 1 łyżką sosu hoisin, ułóż kaczkę, ogórka i szczypiorek, zwiń i jedz od razu.",
  "💡 Wytopiony tłuszcz z kaczki możesz zachować – świetnie nadaje się do smażenia ziemniaków."
],
"Pierożki gyoza z sałatką z ogórka i edamame": [
  "1 ogórka umyj i pokrój w cienkie plasterki. 100 g edamame ugotuj w osolonym wrzątku 4–5 min, przelej zimną wodą i odcedź.",
  "Wymieszaj ogórka z edamame, 1 łyżką sosu sojowego i 1 łyżeczką sezamu. Odstaw.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z pokrywką na średnio-dużym ogniu. Ułóż 300 g pierożków gyoza płaską stroną w dół i smaż 2 min, aż spody będą złote.",
  "Wlej 80 ml wody, szybko przykryj i duś 5 min, aż woda odparuje, a ciasto będzie miękkie.",
  "Zdejmij pokrywkę i smaż jeszcze 1 min, aż spody znów będą chrupiące.",
  "Przełóż gyoza na talerz chrupiącą stroną do góry i podaj z sałatką z ogórka i edamame.",
  "💡 Pierożki ułóż na patelni z niewielkimi odstępami, żeby się nie posklejały."
],
"Zielone curry z krewetkami": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "Cukinię umyj i pokrój w półplasterki grubości ok. 1 cm. 200 g krewetek (obranych; mrożone rozmroź) osusz.",
  "Rozgrzej garnek lub głęboką patelnię na średnim ogniu. Smaż 1 łyżkę pasty curry 1 min, mieszając, aż zacznie pachnieć. Jeśli przywiera, dodaj łyżkę wody.",
  "Wlej 150 ml mleka kokosowego i 50 ml wody, wymieszaj i zagotuj. Dodaj cukinię i gotuj 5 min na średnim ogniu.",
  "Wrzuć krewetki i gotuj 3 min, aż będą różowe i zwinięte. Nie gotuj dłużej, bo będą gumowate.",
  "Dopraw sokiem z połowy limonki i szczyptą soli. Podaj z ryżem i ćwiartką limonki.",
  "💡 Pastę curry dozuj ostrożnie – bywa bardzo ostra, więc zacznij od mniejszej ilości."
],
"Smażony ryż z kurczakiem, jajkiem i groszkiem": [
  "Jeśli nie masz ryżu z poprzedniego dnia, ugotuj 80 g ryżu w 160 ml wody 12–15 min, rozsyp cienko na talerzu i wystudź 15–20 min – świeży ryż się klei. Marchewkę obierz i pokrój w drobną kostkę, a 150 g piersi z kurczaka pokrój w kostkę ok. 1 cm.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni lub woku na dużym ogniu. Smaż kurczaka 4–5 min, aż będzie złoty i całkiem biały w środku. Dopraw szczyptą pieprzu.",
  "Dodaj marchewkę i 100 g groszku i smaż 3 min, mieszając.",
  "Dodaj ryż i smaż 3 min, rozbijając grudki, aż ziarna będą gorące i lekko podsmażone.",
  "Przesuń ryż na bok patelni, wbij 2 jajka i mieszaj 1 min, aż się zetną w drobne kawałki, po czym wymieszaj z ryżem.",
  "Wlej 1 łyżkę sosu sojowego, wymieszaj, spróbuj i podawaj od razu.",
  "💡 Najlepszy jest wystudzony ryż z poprzedniego dnia – ziarna się nie sklejają."
],
"Wołowina z brokułem w sosie ostrygowym": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "180 g rostbefu pokrój w cienkie paski w poprzek włókien. 200 g brokułu rozdziel na małe różyczki. 1 ząbek czosnku obierz i posiekaj.",
  "Brokuł wrzuć na 2 min do wrzątku, odcedź i przelej zimną wodą, żeby zachował kolor.",
  "Rozgrzej 1 łyżeczkę oleju na patelni lub woku na bardzo dużym ogniu. Smaż wołowinę 2 min, mieszając, aż się zrumieni. Nie przepełniaj patelni – w razie potrzeby smaż w dwóch partiach.",
  "Dodaj brokuł i czosnek, smaż 1 min, po czym wlej 2 łyżki sosu ostrygowego i 2 łyżki wody. Smaż 2 min, aż sos oblepi składniki.",
  "Nałóż ugotowany ryż na talerz i połóż na nim wołowinę z brokułem, polewając sosem z patelni.",
  "💡 Wołowinę krój w poprzek włókien, a smaż krótko – dzięki temu zostanie miękka."
],
"Kurczak kung pao z orzeszkami": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "180 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm. 1 paprykę pokrój w kostkę ok. 2 cm. Papryczkę chili posiekaj (nasiona usuń dla łagodniejszego smaku).",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na dużym ogniu. Smaż kurczaka 5 min, mieszając, aż będzie złoty i całkiem biały w środku.",
  "Dodaj paprykę, chili i 25 g orzeszków ziemnych. Smaż 2 min.",
  "Wymieszaj 2 łyżki sosu sojowego z 1 łyżką wody i wlej na patelnię. Smaż 2 min, aż sos oblepi składniki.",
  "Nałóż ryż na talerz i połóż na nim kurczaka kung pao z sosem z patelni.",
  "💡 Jeśli sos wyjdzie za słony, dolej łyżkę wody i krótko zagotuj."
],
"Zupa miso z tofu, makaronem i jajkiem": [
  "Zagotuj w garnku wodę i ugotuj 2 jajka na miękko: gotuj 6 min, przelej zimną wodą i obierz.",
  "80 g makaronu ryżowego ugotuj w osobnym garnku według opakowania, zwykle 3–5 min. Odcedź.",
  "150 g tofu osusz i pokrój w kostkę ok. 1,5 cm. 100 g pak choi umyj i pokrój w grube paski.",
  "Zagotuj 500 ml bulionu w garnku, dodaj pak choi i gotuj 2 min. Zdejmij garnek z ognia.",
  "Rozpuść 2 łyżki pasty miso w kilku łyżkach gorącego bulionu w miseczce i wlej do garnka. Nie gotuj już zupy, bo miso straci aromat. Dodaj tofu.",
  "Makaron włóż do miski, zalej zupą i połóż na wierzchu połówki jajek. Podawaj od razu.",
  "💡 Miso dodawaj zawsze po zdjęciu zupy z ognia, żeby nie straciło smaku."
],
"Laksa – zupa curry z kurczakiem i makaronem": [
  "Rozgrzej garnek na średnim ogniu. Smaż 1 łyżkę pasty curry 1 min, mieszając, aż zacznie pachnieć.",
  "Wlej 300 ml rosołu i 150 ml mleka kokosowego i zagotuj. 150 g piersi z kurczaka pokrój w paski i dodaj do zupy. Gotuj na małym ogniu 10 min, aż kurczak będzie w środku całkiem biały.",
  "W osobnym garnku ugotuj 80 g makaronu ryżowego według opakowania, zwykle 3–5 min. Odcedź.",
  "Do zupy dodaj 50 g kiełków i gotuj 1 min.",
  "Dopraw sokiem z połowy limonki i szczyptą soli. Spróbuj i w razie potrzeby dodaj więcej soku lub soli.",
  "Makaron włóż do miski, zalej zupą i podaj z ćwiartką limonki.",
  "💡 Makaron trzymaj osobno od zupy, jeśli chcesz zjeść ją następnego dnia."
],
"Bun cha – wieprzowina z makaronem ryżowym i ziołami": [
  "150 g karkówki pokrój w cienkie plastry grubości ok. 3 mm. Wymieszaj z 1 łyżką sosu rybnego, 1 łyżeczką miodu i szczyptą pieprzu. Zamarynuj na 10 min.",
  "W tym czasie ugotuj 80 g makaronu ryżowego według opakowania, zwykle 3–5 min. Odcedź i przepłucz zimną wodą.",
  "Marchewkę obierz i pokrój w cienkie słupki, ogórka umyj i pokrój w słupki. 20 g orzeszków ziemnych posiekaj grubo.",
  "Rozgrzej patelnię grillową lub zwykłą na dużym ogniu. Smaż mięso 2–3 min z każdej strony, aż się zrumieni i nie będzie różowe w środku.",
  "Na talerzu ułóż makaron, mięso, marchewkę i ogórka. Posyp orzeszkami i świeżymi ziołami (mięta, kolendra), jeśli je masz.",
  "💡 Tradycyjnie podaje się z sosem do maczania – wymieszaj trochę sosu rybnego z wodą, szczyptą cukru i odrobiną soku z cytryny."
]
});
Object.assign(KROKI_PELNE, {
"Kurczak tikka masala z ryżem basmati": [
  "180 g piersi z kurczaka pokrój w kostkę ok. 2,5 cm. Wymieszaj z 75 g jogurtu naturalnego (połowa z 150 g), 1 łyżeczką curry i ¼ łyżeczki soli. Odstaw na min. 10 min (może dłużej w lodówce).",
  "80 g ryżu basmati przepłucz zimną wodą na sitku. Wsyp do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 10–12 min. Odstaw przykryty na 5 min.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na dużym ogniu. Smaż kurczaka porcjami 5–6 min, obracając, aż się zrumieni. Odłóż na talerz.",
  "Cebulę obierz i posiekaj drobno. Na tej samej patelni smaż ją na średnim ogniu 4 min, aż się zeszkli. Dodaj 2 łyżeczki curry i smaż 30 sekund, mieszając.",
  "Wlej 200 g passaty i 50 ml wody, dopraw ¼ łyżeczki soli i szczyptą cukru. Duś 10 min na małym ogniu, aż sos zgęstnieje.",
  "Dodaj kurczaka i duś jeszcze 5 min, aż mięso będzie całkiem białe w środku. Zdejmij z ognia i wmieszaj 2 łyżki śmietany. Spróbuj i w razie potrzeby dopraw solą.",
  "Podaj z ryżem i pozostałym jogurtem w miseczce.",
  "💡 Kurczak marynowany w jogurcie przez noc w lodówce będzie jeszcze bardziej miękki."
],
"Dal z soczewicy z chlebkiem naan": [
  "Cebulę obierz i posiekaj w drobną kostkę. 80 g czerwonej soczewicy przepłucz na sitku pod zimną wodą.",
  "W garnku rozgrzej kilka kropel oleju na średnim ogniu. Smaż cebulę 4–5 min, aż się zeszkli. Dodaj 1 łyżkę curry i smaż 30 sekund, mieszając.",
  "Dodaj soczewicę, 200 g pomidorów z puszki (rozgnieć je widelcem), 100 ml mleka kokosowego, 250 ml wody i ½ łyżeczki soli.",
  "Zagotuj, zmniejsz ogień na mały i gotuj 20 min bez przykrycia, mieszając od czasu do czasu, aż soczewica się rozpadnie, a dal zgęstnieje. W razie potrzeby dolej wody.",
  "Pod koniec gotowania podgrzej 1 naan w piekarniku (180°C, 3–4 min), na suchej patelni lub w tosterze.",
  "Spróbuj dalu i dopraw solą i pieprzem. Podaj z naanem i 150 g jogurtu naturalnego.",
  "💡 Dal po ostudzeniu gęstnieje – dolej łyżkę wody przy odgrzewaniu. W lodówce wytrzyma 3 dni."
],
"Szpinak z halloumi po indyjsku": [
  "Wsyp 70 g ryżu do garnka ze 140 ml wrzącej osolonej wody, przykryj, gotuj na małym ogniu 12–15 min i odstaw na 5 min. Cebulę obierz i posiekaj.",
  "120 g halloumi pokrój w kostkę ok. 1,5 cm. Smaż na suchej patelni na średnio-dużym ogniu 4–5 min, obracając, aż będzie złote ze wszystkich stron. Odłóż na talerz.",
  "Na tej samej patelni rozgrzej kilka kropel oleju i smaż cebulę 4 min, aż się zeszkli. Dodaj 1 łyżkę curry i smaż 30 sekund.",
  "Dodaj 200 g szpinaku i mieszaj 2–3 min, aż zwiędnie. Zdejmij z ognia i lekko przestudź.",
  "Zblenduj szpinak z cebulą i 150 g jogurtu naturalnego na gładki krem. Przelej z powrotem na patelnię i podgrzej 2 min na małym ogniu, nie doprowadzając do wrzenia. Dopraw szczyptą soli i pieprzu.",
  "Dodaj halloumi i wymieszaj. Podaj z ryżem.",
  "💡 Halloumi jest słone, więc sól dodawaj ostrożnie."
],
"Chana masala z ryżem i jajkiem": [
  "Wsyp 70 g ryżu do garnka ze 140 ml wrzącej osolonej wody, przykryj, gotuj na małym ogniu 12–15 min i odstaw na 5 min. W osobnym garnku ugotuj 2 jajka na twardo: gotuj 9 min od zagotowania, potem przelej zimną wodą i obierz.",
  "Cebulę obierz i posiekaj. 200 g ciecierzycy z puszki odcedź i przepłucz.",
  "Rozgrzej 1 łyżeczkę oleju w garnku na średnim ogniu. Smaż cebulę 4–5 min, aż się zeszkli. Dodaj 1 łyżkę curry i smaż 30 sekund, mieszając.",
  "Dodaj 200 g pomidorów z puszki, ciecierzycę, 50 ml wody i ½ łyżeczki soli. Duś pod przykryciem na małym ogniu 15 min, mieszając od czasu do czasu, aż sos zgęstnieje.",
  "Spróbuj, dopraw solą i pieprzem. Jajka przekrój na pół.",
  "Podaj ciecierzycę na ryżu, z połówkami jajek.",
  "💡 Część ciecierzycy możesz lekko rozgnieść widelcem – sos będzie gęstszy."
],
"Kurczak satay z ryżem i ogórkiem": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj, gotuj na małym ogniu 12–15 min i odstaw na 5 min.",
  "180 g piersi z kurczaka pokrój w paski ok. 1,5 cm, posól i oprósz pieprzem.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż będzie złoty i całkiem biały w środku.",
  "W rondelku wymieszaj 25 g masła orzechowego, 50 ml mleka kokosowego i 1 łyżkę sosu sojowego. Podgrzewaj na małym ogniu 2 min, mieszając, aż sos będzie gładki. W razie potrzeby dolej łyżkę wody.",
  "Ogórka umyj i pokrój w plasterki lub słupki.",
  "Kurczaka polej sosem satay i podaj z ryżem i ogórkiem.",
  "💡 Sos satay szybko gęstnieje po ostygnięciu – w razie potrzeby rozrzedź go łyżką wody."
],
"Wieprzowina słodko-kwaśna z ananasem": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "180 g schabu pokrój w kostkę ok. 2 cm, posól i oprósz pieprzem. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 2 cm. 150 g ananasa pokrój w kawałki.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni lub woku na dużym ogniu. Smaż schab 5–6 min, mieszając, aż się zezłoci i będzie całkiem ugotowany w środku.",
  "Dodaj paprykę i ananasa i smaż 3 min, aż papryka lekko zmięknie.",
  "Wlej 2 łyżki sosu słodko-kwaśnego i 2 łyżki wody, smaż 1–2 min, aż sos zgęstnieje i oblepi składniki.",
  "Nałóż ryż na talerz i połóż na nim wieprzowinę z papryką i ananasem, polewając sosem.",
  "💡 Mięso smaż porcjami, jeśli nie mieści się na patelni w jednej warstwie – wtedy się przyrumieni, a nie ugotuje."
],
"Poke z łososiem, edamame i mango": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Rozsyp na talerzu i ostudź.",
  "100 g edamame ugotuj w osolonym wrzątku 4–5 min, przelej zimną wodą i odcedź.",
  "150 g łososia pokrój w kostkę ok. 1,5 cm. Jeśli łosoś nie jest oznaczony jako nadający się do spożycia na surowo, podpiecz go: smaż na patelni 2–3 min z każdej strony, aż będzie nieprzezroczysty w środku, i ostudź.",
  "Pół mango obierz i pokrój w kostkę, 1 ogórka pokrój w cienkie plasterki.",
  "Wymieszaj łososia z 1 łyżką sosu sojowego.",
  "Do miski włóż ryż, wokół ułóż łososia, edamame, mango i ogórka. Posyp 5 g sezamu.",
  "💡 Surowego łososia jedz tylko świeżego, oznaczonego jako nadający się do spożycia na surowo."
],
"Udon z krewetkami i pak choi": [
  "100 g makaronu udon ugotuj według opakowania, zwykle 3–10 min zależnie od rodzaju (świeży krócej). Odcedź.",
  "2 ząbki czosnku obierz i pokrój w cienkie plasterki. 180 g krewetek (obranych; mrożone rozmroź) osusz ręcznikiem papierowym. 100 g pak choi umyj i pokrój w grube paski.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na dużym ogniu. Smaż czosnek 30 sekund, aż zacznie pachnieć.",
  "Dodaj krewetki i smaż 2–3 min, aż będą różowe. Dodaj pak choi i smaż 2 min, aż zwiędnie.",
  "Wrzuć makaron, wlej 1 łyżkę sosu sojowego i 2 łyżki wody. Mieszaj 1 min, aż wszystko się podgrzeje.",
  "Przełóż na talerz i podawaj od razu.",
  "💡 Nie przesmażaj krewetek – po zwinięciu w literę C są gotowe."
],
"Kalmary z czosnkiem i papryką z ryżem": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "250 g oczyszczonych kalmarów pokrój w krążki ok. 1 cm i dokładnie osusz. Paprykę pokrój w paski, 2 ząbki czosnku obierz i posiekaj. Natkę opłucz i posiekaj.",
  "Rozgrzej 1 łyżkę oliwy na dużej patelni na bardzo dużym ogniu. Smaż paprykę 2 min.",
  "Dodaj kalmary i czosnek i smaż 2 min, mieszając. Nie smaż dłużej, bo kalmary stają się gumowate.",
  "Dopraw szczyptą soli i pieprzu, skrop sokiem z połowy cytryny i posyp natką.",
  "Nałóż ryż na talerz i ułóż na nim kalmary z papryką, polewając sosem z patelni. Jedz od razu, póki są miękkie.",
  "💡 Dobrze osuszone kalmary nie puszczają wody i szybko się rumienią."
],
"Bulgogi z wołowiny z ryżem i kimchi": [
  "180 g wołowiny pokrój w cienkie plastry (łatwiej kroić lekko zamrożone mięso). 1 ząbek czosnku obierz i zetrzyj.",
  "Wymieszaj wołowinę z 1 łyżką sosu sojowego, 1 łyżeczką miodu, czosnkiem i szczyptą pieprzu. Odstaw na 10 min.",
  "W tym czasie wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min.",
  "Rozgrzej patelnię na bardzo dużym ogniu z kilkoma kroplami oleju. Smaż mięso porcjami po 3 min, aż się zrumieni i skarmelizuje.",
  "Podaj mięso z ryżem i 80 g kimchi, posyp 1 łyżeczką sezamu.",
  "💡 Mięso smaż w kilku partiach, żeby nie puściło za dużo soku i się przyrumieniło."
],
"Tempeh słodko-pikantny z brokułem": [
  "Wsyp 80 g ryżu do garnka ze 160 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "200 g tempehu pokrój w plastry grubości ok. 5 mm. 150 g brokułu rozdziel na małe różyczki.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż tempeh 3–4 min z każdej strony, aż będzie złoty.",
  "Dodaj brokuł i 3 łyżki wody, przykryj i duś 2 min, aż brokuł lekko zmięknie.",
  "Zdejmij pokrywkę, dodaj 2 łyżki sosu słodko-kwaśnego i 1 łyżeczkę sosu ostrego. Smaż 1–2 min, aż sos zgęstnieje i oblepi składniki.",
  "Nałóż ryż na talerz i połóż na nim tempeh z brokułem, polewając sosem z patelni.",
  "💡 Sos ostry dodawaj stopniowo – po spróbowaniu zawsze możesz dołożyć więcej."
],
"Stir-fry z seitanem i makaronem ryżowym": [
  "80 g makaronu ryżowego ugotuj według opakowania, zwykle 3–5 min. Odcedź i przepłucz zimną wodą, żeby się nie skleił.",
  "200 g seitanu pokrój w paski. Paprykę umyj i pokrój w paski, 100 g pak choi w grube paski, a 1 ząbek czosnku obierz i posiekaj.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na dużym ogniu. Smaż seitan 4 min, mieszając, aż się zrumieni.",
  "Dodaj paprykę, pak choi i czosnek. Smaż 3 min, mieszając, aż warzywa lekko zmiękną, ale pozostaną jędrne.",
  "Wrzuć makaron, wlej 1 łyżkę sosu sojowego i 2 łyżki wody. Mieszaj 1–2 min, aż makaron się podgrzeje i wchłonie sos.",
  "Przełóż na talerz i podawaj od razu.",
  "💡 Wok lub patelnię rozgrzej mocno przed dodaniem składników – warzywa się wtedy przysmażą, a nie ugotują."
],
"Tofu w curry z dynią": [
  "Wsyp 70 g ryżu do garnka ze 140 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "200 g tofu osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. 300 g dyni obierz i pokrój w kostkę ok. 2 cm.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż tofu 6–8 min, obracając, aż będzie złote. Odłóż na talerz.",
  "W garnku smaż 1 łyżkę pasty curry 1 min, mieszając. Dodaj dynię, 100 ml mleka kokosowego i 100 ml wody.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 15 min, aż dynia będzie miękka. Dopraw szczyptą soli.",
  "Dodaj tofu i podgrzewaj 2 min. Podaj z ryżem.",
  "💡 Pastę curry dodawaj ostrożnie – różne marki mają bardzo różną ostrość."
],
"Chili sin carne z granulatem sojowym": [
  "60 g granulatu sojowego zalej gorącą wodą i zostaw na 10 min. Odcedź i dobrze odciśnij.",
  "Cebulę obierz i posiekaj, paprykę pokrój w kostkę ok. 1,5 cm. 200 g fasoli i 100 g kukurydzy odcedź.",
  "Rozgrzej kilka kropel oleju w garnku na średnim ogniu. Smaż cebulę 4 min, dodaj granulat i paprykę i smaż 4 min, mieszając.",
  "Dodaj 1 łyżeczkę kuminu, 1 łyżeczkę papryki słodkiej, ½ łyżeczki chili i ½ łyżeczki soli. Smaż 30 sekund.",
  "Dodaj 400 g pomidorów z puszki, fasolę, kukurydzę i 100 ml wody. Zagotuj i duś na małym ogniu 15 min, mieszając od czasu do czasu.",
  "W tym czasie wsyp 70 g ryżu do 140 ml wrzącej osolonej wody, przykryj i gotuj 12–15 min.",
  "Spróbuj chili, dopraw solą i podaj z ryżem.",
  "💡 Chili smakuje lepiej następnego dnia; w lodówce wytrzyma 3 dni, można je też zamrozić."
],
"Burrito z wołowiną, ryżem i guacamole": [
  "Wsyp 50 g ryżu do garnka ze 100 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min.",
  "150 g wołowiny pokrój w cienkie paski. Wymieszaj z ½ łyżeczki kuminu, ½ łyżeczki papryki, szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię na dużym ogniu z kilkoma kroplami oleju. Smaż wołowinę 4–5 min, aż się zrumieni i nie będzie różowa. Przełóż na talerz. 80 g fasoli odcedź i podgrzej na patelni 2 min.",
  "1 tortillę podgrzej 20 sekund na suchej patelni. Na środku ułóż ryż, fasolę, mięso, 50 g salsy i 60 g guacamole.",
  "Zawiń boki do środka, a następnie zwiń burrito od dołu. Opiecz szwem do dołu na suchej patelni 1–2 min z każdej strony.",
  "Przekrój na pół i podaj od razu.",
  "💡 Nie nakładaj za dużo nadzienia – przepełnione burrito trudno zwinąć."
],
"Tacos z rybą i surówką z kapusty": [
  "200 g tilapii osusz i oprósz ½ łyżeczki papryki, ½ łyżeczki kuminu, ¼ łyżeczki soli i szczyptą pieprzu.",
  "150 g kapusty poszatkuj cienko i wymieszaj ze 100 g jogurtu naturalnego, sokiem z połowy limonki i szczyptą soli. Odstaw, żeby kapusta zmiękła.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż rybę po 3 min z każdej strony, aż będzie się łatwo rozdzielać widelcem.",
  "Podgrzej 2 tortille na suchej patelni po 20 sekund z każdej strony.",
  "Rybę rozdziel na kawałki, nałóż na tortille, na wierzch dodaj surówkę. Podaj z ćwiartką limonki do skropienia.",
  "💡 Rybę obracaj tylko raz i delikatnie, bo po usmażeniu łatwo się kruszy."
],
"Fajitas z kurczakiem i papryką": [
  "180 g piersi z kurczaka pokrój w paski szerokości ok. 1 cm. 2 papryki umyj, usuń gniazda nasienne i pokrój w paski, 1 cebulę obierz i pokrój w piórka.",
  "Wymieszaj ½ łyżeczki kuminu, ½ łyżeczki papryki, ¼ łyżeczki soli i ¼ łyżeczki pieprzu. Obtocz kurczaka w przyprawach.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni na dużym ogniu. Smaż kurczaka 5 min, aż będzie złoty i całkiem biały w środku.",
  "Dodaj paprykę i cebulę i smaż 3 min, aż zmiękną, ale pozostaną jędrne.",
  "Podgrzej 2 tortille na suchej patelni po 20 sekund z każdej strony.",
  "Na tortille nałóż mięso z warzywami, dodaj 50 g salsy i 50 g jogurtu greckiego i zwiń.",
  "💡 Warzywa smaż krótko na dużym ogniu – mają zostać lekko chrupiące."
],
"Quesadilla z kurczakiem, fasolą i cheddarem": [
  "120 g piersi z kurczaka pokrój w kostkę ok. 1 cm, posól i oprósz pieprzem. Smaż na kilku kroplach oleju na średnio-dużym ogniu 5 min, aż będzie złoty i biały w środku.",
  "80 g fasoli odcedź i rozgnieć widelcem. 40 g cheddara zetrzyj na tarce.",
  "Na 1 tortillę rozsmaruj fasolę, rozłóż kurczaka i posyp serem. Przykryj drugą tortillą i lekko dociśnij.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Smaż quesadillę 2–3 min z każdej strony, aż będzie złota, a ser się roztopi.",
  "Pokrój w trójkąty i podaj z 50 g salsy.",
  "💡 Quesadillę obracaj szeroką łopatką lub przekładając ją na talerz, żeby farsz nie wypadł."
],
"Bowl po meksykańsku z indykiem i salsą": [
  "Wsyp 70 g ryżu do garnka ze 140 ml wrzącej osolonej wody, przykryj i gotuj na małym ogniu 12–15 min. Odstaw na 5 min.",
  "180 g indyka pokrój w kostkę ok. 1,5 cm. Wymieszaj z ½ łyżeczki kuminu, ½ łyżeczki papryki, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Rozgrzej kilka kropel oleju na patelni z powłoką nieprzywierającą na średnio-dużym ogniu. Smaż indyka 5–6 min, aż będzie złoty i całkiem biały w środku.",
  "100 g fasoli i 80 g kukurydzy odcedź i podgrzej na patelni lub w mikrofali 2 min.",
  "Pół awokado obierz, wyjmij pestkę i pokrój w plasterki.",
  "W misce ułóż ryż, indyka, fasolę, kukurydzę, 80 g salsy i awokado. Podawaj od razu.",
  "💡 Bowl dobrze nadaje się do pudełka na lunch – awokado dodaj dopiero przed jedzeniem."
],
"Nachos zapiekane z wołowiną i fasolą": [
  "Nagrzej piekarnik do 200°C (góra-dół).",
  "Rozgrzej patelnię z kilkoma kroplami oleju na dużym ogniu. Smaż 150 g mielonej wołowiny 5 min, rozbijając grudki, aż się zrumieni i nie będzie różowa. Dopraw ½ łyżeczki kuminu, ½ łyżeczki papryki i szczyptą soli.",
  "Dodaj 100 g odcedzonej fasoli i smaż 2 min, mieszając.",
  "W naczyniu żaroodpornym rozłóż 60 g nachosów, przykryj mięsem z fasolą i posyp 40 g startego cheddara.",
  "Piecz 8 min na środkowej półce, aż ser się roztopi.",
  "Podaj od razu z 80 g salsy i 50 g jogurtu greckiego.",
  "💡 Nachos jedz od razu po wyjęciu z piekarnika, bo szybko miękną."
],
"Chili z indykiem i bulgurem": [
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1,5 cm. 150 g fasoli odcedź i przepłucz.",
  "Rozgrzej kilka kropel oleju w garnku na średnio-dużym ogniu. Smaż 180 g mięsa mielonego z indyka 5 min, rozbijając grudki, aż straci różowy kolor. Dodaj paprykę i smaż 3 min.",
  "Dodaj 1 łyżeczkę kuminu, 1 łyżeczkę papryki słodkiej, ½ łyżeczki chili, 1 łyżeczkę kakao i ½ łyżeczki soli. Smaż 30 sekund, mieszając.",
  "Dodaj 400 g pomidorów z puszki, fasolę i 100 ml wody. Zagotuj, zmniejsz ogień i duś 20 min bez przykrycia, od czasu do czasu mieszając, aż sos zgęstnieje.",
  "W tym czasie zalej 70 g kaszy bulgur 140 ml wrzącej osolonej wody, przykryj i zostaw na 12–15 min. Rozluźnij widelcem.",
  "Spróbuj chili, dopraw solą i podaj z bulgurem.",
  "💡 Chili możesz zamrozić w porcjach na okres do 2 miesięcy."
],
"Szarpana wieprzowina BBQ w bułce": [
  "Nagrzej piekarnik do 160°C (góra-dół). 180 g karkówki natrzyj ½ łyżeczki soli, ½ łyżeczki papryki wędzonej lub słodkiej, ¼ łyżeczki czosnku granulowanego i ¼ łyżeczki pieprzu.",
  "Włóż mięso do naczynia żaroodpornego, wlej 50 ml wody i szczelnie przykryj pokrywką lub folią. Piecz 2 h 15 min, aż będzie bardzo miękkie i łatwo rozpadnie się pod widelcem.",
  "Rozszarp mięso dwoma widelcami i wymieszaj z 2 łyżkami sosu BBQ oraz odrobiną soku z naczynia.",
  "W tym czasie 150 g kapusty poszatkuj cienko, 1 marchewkę obierz i zetrzyj na tarce. Wymieszaj z 1 łyżką majonezu i szczyptą soli i pieprzu – to surówka coleslaw.",
  "1 bułkę do burgerów przekrój i podgrzej 2–3 min w piekarniku.",
  "Nałóż mięso do bułki, dodaj surówkę i podawaj od razu.",
  "💡 Mięso możesz upiec dzień wcześniej i podgrzać z łyżką wody. W lodówce wytrzyma 3 dni."
],
"Burger wołowy z cheddarem i frytkami z piekarnika": [
  "Nagrzej piekarnik do 220°C (termoobieg). Rozłóż 200 g frytek na blasze wyłożonej papierem i piecz według opakowania, zwykle 20–25 min, raz przemieszaj.",
  "150 g mielonej wołowiny posól, oprósz pieprzem i uformuj kotlet grubości ok. 2 cm, w środku zrób lekkie wgłębienie, żeby się nie wybrzuszył.",
  "Rozgrzej patelnię na średnio-dużym ogniu. Smaż kotlet 3–4 min z każdej strony, aż w środku nie będzie różowy. Pod koniec połóż na nim 20 g cheddara i przykryj na 1 min, żeby się roztopił.",
  "Bułkę do burgerów przekrój i opiecz na suchej patelni 1 min.",
  "1 pomidora pokrój w plasterki. Na dole bułki ułóż garść sałaty, pomidora i kotlet z serem, dodaj 1 łyżkę ketchupu i przykryj górą bułki. Podaj burgera od razu z gorącymi frytkami.",
  "💡 Kotlet formuj z zimnego mięsa i nie wyrabiaj go zbyt długo – burger będzie soczystszy."
],
"Szawarma z kurczakiem w picie z tzatziki": [
  "180 g piersi z kurczaka pokrój w cienkie paski. Wymieszaj z ½ łyżeczki kuminu, ½ łyżeczki papryki, ¼ łyżeczki czosnku granulowanego i ¼ łyżeczki soli.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu. Smaż kurczaka 6–7 min, aż będzie rumiany i całkiem biały w środku.",
  "W tym czasie pomidora pokrój w kostkę, ogórka w półplasterki, a cebulę w cienkie piórka.",
  "2 pity podgrzej po 20–30 sekund z każdej strony na suchej patelni i rozetnij z boku.",
  "Do każdej pity włóż kurczaka, warzywa i 40 g tzatziki (razem 80 g). Podawaj od razu, póki kurczak jest ciepły.",
  "💡 Jeśli nie masz tzatziki, wymieszaj jogurt naturalny z tartym ogórkiem i odrobiną czosnku."
],
"Kofta z jagnięciny z bulgurem i jogurtem": [
  "Zalej 70 g kaszy bulgur 140 ml wrzącej osolonej wody, przykryj i zostaw na 12–15 min.",
  "Cebulę obierz i zetrzyj na tarce, odciśnij sok. Natkę opłucz i posiekaj.",
  "Wymieszaj 180 g mielonej jagnięciny z cebulą, natką, ½ łyżeczki kuminu, ½ łyżeczki papryki, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Uformuj 4 podłużne kotleciki.",
  "Rozgrzej patelnię grillową na średnio-dużym ogniu. Smaż kofty 10 min, obracając, aż będą rumiane, a w środku nie będzie różowego.",
  "1 ogórka zetrzyj na tarce, odciśnij i wymieszaj ze 100 g jogurtu naturalnego i szczyptą soli.",
  "Podaj kofty z bulgurem i jogurtem.",
  "💡 Masę mięsną możesz przygotować wcześniej i trzymać w lodówce do 1 dnia."
],
"Kurczak z cytryną i oliwkami z kuskusem": [
  "250 g udek z kurczaka osusz, posól i oprósz pieprzem. Cebulę obierz i pokrój w piórka. Pół cytryny pokrój w cienkie plasterki.",
  "Rozgrzej 1 łyżeczkę oliwy w garnku na średnio-dużym ogniu. Smaż udka po 5 min z każdej strony, aż będą złote.",
  "Dodaj cebulę i smaż 3 min, aż się zeszkli.",
  "Dodaj plasterki cytryny, 40 g oliwek i 200 ml wody. Zagotuj, zmniejsz ogień na mały, przykryj i duś 30 min, aż kurczak będzie miękki, a sok po nakłuciu przezroczysty.",
  "Pod koniec duszenia zalej 70 g kuskusu 90 ml wrzącej osolonej wody, przykryj na 5 min i rozluźnij widelcem.",
  "Podaj kurczaka z sosem i kuskusem.",
  "💡 Oliwki są słone, więc sól dodawaj do sosu dopiero po spróbowaniu."
],
"Musaka z bakłażanem i indykiem": [
  "Nagrzej piekarnik do 190°C (góra-dół). 1 bakłażana pokrój w plastry grubości ok. 7 mm, a 200 g ziemniaków obierz i pokrój w cienkie plastry ok. 3 mm. Posól bakłażana i odstaw na 10 min, po czym osusz ręcznikiem papierowym.",
  "Ułóż bakłażana i ziemniaki na blasze wyłożonej papierem, skrop kilkoma kroplami oleju. Piecz 15 min, aż lekko zmiękną.",
  "W tym czasie rozgrzej patelnię i smaż 150 g mięsa mielonego z indyka 5 min, aż straci różowy kolor. Dodaj 200 g passaty, ½ łyżeczki cynamonu (jeśli masz), sól i pieprz. Duś 10 min.",
  "W rondelku wymieszaj 1 łyżkę mąki ze 100 ml zimnego mleka i podgrzewaj na średnim ogniu 3–4 min, ciągle mieszając, aż zgęstnieje. Dopraw solą i szczyptą gałki muszkatołowej (jeśli masz).",
  "W naczyniu żaroodpornym ułóż warstwę ziemniaków, mięsa, bakłażana, potem znów mięsa. Polej sosem i posyp 20 g parmezanu.",
  "Piecz 30 min, aż wierzch się zrumieni. Odstaw na 10 min przed podaniem, żeby się dobrze kroiła.",
  "💡 Musaka w lodówce wytrzyma 3 dni; po odgrzaniu smakuje jeszcze lepiej."
],
"Falafel z hummusem, kuskusem i jajkiem": [
  "Nagrzej piekarnik do 200°C. Ułóż 120 g falafela na blasze i podgrzewaj 10 min, aż będzie gorący i lekko chrupiący.",
  "W tym czasie w garnku ugotuj 1 jajko na twardo: gotuj 9 min od zagotowania wody. Przelej zimną wodą, obierz i przekrój na pół.",
  "50 g kuskusu zalej 60 ml wrzącej osolonej wody, przykryj na 5 min i rozluźnij widelcem.",
  "Pomidora i ogórka pokrój w kostkę.",
  "Na talerzu ułóż kuskus, falafel, 40 g hummusu, warzywa i jajko.",
  "Polej całość 100 g jogurtu naturalnego i podawaj od razu.",
  "💡 Falafel najlepiej podgrzewać w piekarniku, a nie w mikrofali – zachowa chrupkość."
],
"Kurczak z pieczonym fenkułem i ziemniakami": [
  "Nagrzej piekarnik do 200°C (termoobieg). 1 fenkuł umyj, odetnij łodygi i pokrój bulwę w ósemki. 300 g ziemniaków umyj i pokrój w ćwiartki.",
  "Wymieszaj warzywa z 1 łyżką oliwy, 1 łyżeczką rozmarynu, ½ łyżeczki soli i szczyptą pieprzu. Rozłóż na blasze w jednej warstwie.",
  "Piecz 20 min na środkowej półce.",
  "W tym czasie 200 g piersi z kurczaka przekrój wzdłuż na 2 cieńsze filety, skrop sokiem z połowy cytryny, posól i oprósz pieprzem.",
  "Dołóż kurczaka do warzyw i piecz kolejne 20 min, aż mięso będzie w środku całkiem białe, a sok po nakłuciu przezroczysty. W połowie czasu przemieszaj warzywa.",
  "Odstaw na 5 min, żeby mięso odpoczęło, po czym podaj kurczaka z warzywami prosto z blachy.",
  "💡 Resztki w lodówce wytrzymają 2 dni; odgrzewaj w piekarniku, żeby warzywa nie rozmokły."
]
});
Object.assign(KROKI_PELNE, {
"Krewetki w sosie pomidorowym z fetą i kaszą orkiszową": [
  "Przepłucz 70 g kaszy orkiszowej na sitku pod zimną wodą. Wsyp do garnka z 200 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min, aż kasza wchłonie wodę i będzie miękka. Rozgrzej piekarnik do 200°C (góra-dół).",
  "Jeśli 180 g krewetek jest mrożonych, rozmroź je w misce z zimną wodą (ok. 10 min), odcedź i dokładnie osusz ręcznikiem papierowym. Posól szczyptą soli.",
  "W patelni, która może trafić do piekarnika (albo w małym garnku, a potem w naczyniu żaroodpornym), rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Wlej 200 g sosu pomidorowego, dodaj ¼ łyżeczki suszonego oregano, szczyptę soli i pieprzu i podgrzewaj 3 min, aż sos zacznie delikatnie bulgotać.",
  "Wrzuć krewetki do sosu i zanurz je w nim, żeby były przykryte. Na wierzchu pokrusz 40 g sera typu feta.",
  "Wstaw na środkową półkę piekarnika na 8 min, aż krewetki zrobią się różowe i zwiną się w literę C, a feta lekko się zarumieni.",
  "Kaszę rozluźnij widelcem i przełóż na talerz. Obok połóż krewetki z sosem i fetą, posyp świeżo zmielonym pieprzem.",
  "💡 Nie przedłużaj pieczenia, bo przegotowane krewetki robią się gumowate. Resztki sosu z fetą smakują świetnie z kawałkiem pieczywa."
],
"Ciepła sałatka z komosą, kurczakiem i granatem": [
  "Przepłucz 60 g komosy ryżowej na drobnym sitku pod zimną wodą przez 1 min, żeby usunąć gorzką otoczkę. Wsyp do garnka ze 120 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na małym ogniu 12–15 min, aż woda zniknie, a przy ziarenkach pojawi się biały pierścień. Odstaw pod przykryciem na 5 min.",
  "W tym czasie osusz 150 g piersi z kurczaka i pokrój w paski szerokości ok. 1,5 cm. Posól, popieprz i oprósz ¼ łyżeczki papryki słodkiej.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Smaż kurczaka 6–7 min z kilkoma kroplami oleju (jeśli masz), obracając co 2 min, aż będzie rumiany, a w środku nie będzie różowy. Odstaw na 2 min.",
  "Z pół granatu wyjmij pestki: przekrój go, połówkę trzymaj nad miską pestkami w dół i opukuj z wierzchu drewnianą łyżką. Usuń białe błonki. 15 g orzechów włoskich posiekaj grubo.",
  "W dużej misce wymieszaj ciepłą komosę z garścią rukoli, kurczakiem, 40 g sera typu feta pokruszonego na kawałki i połową pestek granatu.",
  "Skrop 1 łyżką oliwy, dopraw solą i pieprzem i delikatnie wymieszaj. Na wierzch posyp orzechami i resztą granatu. Podawaj od razu, póki sałatka jest ciepła."
],
"Gyros z kurczaka z frytkami i surówką": [
  "Rozgrzej piekarnik do 220°C (termoobieg). Rozłóż 250 g frytek w jednej warstwie na blasze wyłożonej papierem do pieczenia i piecz 20–25 min, przewracając w połowie, aż będą złote i chrupiące. Posól dopiero po upieczeniu.",
  "W tym czasie osusz 180 g piersi z kurczaka i pokrój w cienkie paski szerokości ok. 1 cm. W misce wymieszaj z przyprawą gyros: 1 łyżeczką oregano, 1 łyżeczką papryki słodkiej, ½ łyżeczki czosnku granulowanego, ½ łyżeczki kminu rzymskiego lub kolendry, ¼ łyżeczki soli i szczyptą pieprzu. Odstaw na 10 min.",
  "150 g kapusty poszatkuj bardzo cienko, 1 marchewkę obierz i zetrzyj na tarce o grubych oczkach. Wymieszaj w misce ze szczyptą soli i pieprzu i ugniataj 1 min, aż kapusta zmięknie i puści sok.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnio-dużym ogniu (dodaj kilka kropel oleju, jeśli masz). Wrzuć kurczaka i smaż 7–8 min, często mieszając, aż mięso będzie rumiane, a w środku zupełnie białe.",
  "Na talerzu ułóż frytki, mięso gyros i surówkę. Obok nałóż 80 g tzatziki. Podawaj od razu, póki frytki są chrupiące."
],
"Kofta wołowa z sosem tahini w picie": [
  "W misce wymieszaj 180 g mielonej wołowiny z 2 łyżkami drobno posiekanej natki (resztę zostaw do posypania), ½ łyżeczki kminu rzymskiego, ½ łyżeczki papryki słodkiej, szczyptą cynamonu, ¼ łyżeczki soli i szczyptą pieprzu. Wyrabiaj ręką 1–2 min, aż farsz będzie jednolity.",
  "Zwilż dłonie wodą i uformuj z mięsa 4–5 podłużnych wałeczków długości ok. 7 cm. Jeśli chcesz, nadziej je na patyczki do szaszłyków.",
  "Rozgrzej suchą patelnię z powłoką nieprzywierającą lub grillową na średnio-dużym ogniu. Smaż kofty 8–10 min, obracając co 2 min, aż będą równomiernie zrumienione, a w środku nie będzie różowego mięsa.",
  "W tym czasie przygotuj sos: w małej miseczce rozmieszaj 15 g tahini ze 100 g jogurtu naturalnego, 1–2 łyżkami wody i szczyptą soli, aż będzie gładki i lejący.",
  "1 pomidor pokrój w cienkie plasterki. Pitę podgrzej na suchej patelni lub w tosterze po 30 sekund z każdej strony, a potem nacięciem otwórz kieszeń.",
  "Do pity włóż pomidor i kofty, polej sosem tahini i posyp resztą natki. Jedz od razu.",
  "💡 Surowe kofty możesz uformować dzień wcześniej i trzymać pod przykryciem w lodówce – smażą się wtedy równie dobrze."
],
"Pieczone udka z ciecierzycą i papryką": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). 200 g ciecierzycy z puszki przepłucz na sitku i dobrze osusz. 1 paprykę umyj, usuń gniazdo nasienne i pokrój w paski ok. 2 cm. 1 cebulę obierz i pokrój w grube piórka.",
  "Na dużej blasze wymieszaj ciecierzycę, paprykę i cebulę z 1 łyżeczką oliwy, ½ łyżeczki papryki wędzonej, szczyptą soli i pieprzu. Rozłóż w jednej warstwie.",
  "Osusz 300 g udek z kurczaka ręcznikiem papierowym. Natrzyj je pozostałą ½ łyżeczki papryki wędzonej, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Ułóż udka skórą do góry na warzywach i ciecierzycy. Wstaw do piekarnika i piecz 45 min, a po 25 min wymieszaj warzywa wokół udek, nie ruszając mięsa.",
  "Udka są gotowe, gdy skóra jest złota i chrupiąca, a sok wypływający po nakłuciu przy kości jest przezroczysty, bez różowego. Przed podaniem odstaw je na 5 min.",
  "💡 Resztki w zamkniętym pojemniku wytrzymają w lodówce 2–3 dni. Odgrzewaj w piekarniku, żeby skóra znów była chrupiąca."
],
"Halloumi z kuskusem, cukinią i miętą": [
  "Wsyp 70 g kuskusu do miski, dodaj szczyptę soli i zalej 90 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, a potem rozluźnij widelcem.",
  "1 cukinię umyj, odetnij końcówki i pokrój wzdłuż w plastry grubości ok. 5 mm. 100 g halloumi pokrój w plastry grubości ok. 1 cm i osusz ręcznikiem papierowym.",
  "Rozgrzej patelnię grillową lub zwykłą na średnio-dużym ogniu i natłuść ją 1 łyżeczką oliwy. Smaż cukinię 2–3 min z każdej strony, aż pojawią się brązowe pręgi i zmięknie. Oprósz szczyptą soli i zdejmij z patelni.",
  "Na tej samej patelni smaż halloumi 1–2 min z każdej strony, bez dodatkowego tłuszczu, aż się zrumieni. Nie solij – ser jest słony.",
  "1 pomidor pokrój w kostkę, a garść liści mięty posiekaj. Wymieszaj z kuskusem, szczyptą pieprzu i kilkoma kroplami oliwy.",
  "Na talerzu ułóż kuskus, grillowaną cukinię i halloumi. Obok nałóż 150 g jogurtu greckiego i posyp odrobiną mięty. Jedz od razu, póki ser jest ciepły."
],
"Sałatka nicejska z tuńczykiem i ziemniakami": [
  "250 g ziemniaków umyj i pokrój w grubą kostkę ok. 2–3 cm. Włóż do garnka z zimną osoloną wodą, zagotuj i gotuj 12–15 min, aż nóż będzie wchodzić bez oporu.",
  "W tym czasie w osobnym garnku zagotuj wodę. Delikatnie włóż 2 jajka łyżką i gotuj 9 min na twardo. Zalej zimną wodą na 3 min, obierz i przekrój na połówki.",
  "100 g fasolki szparagowej oczyść z końcówek i dorzuć do garnka z ziemniakami na ostatnie 5 min gotowania. Odcedź ziemniaki z fasolką i przelej zimną wodą, żeby fasolka zachowała kolor. Ostudź.",
  "1 pomidor pokrój w ósemki, 30 g oliwek odcedź. 1 puszkę tuńczyka odcedź i rozdziel widelcem na duże kawałki.",
  "Sos: w małej miseczce wymieszaj 1 łyżkę oliwy, ½ łyżeczki musztardy, 1 łyżeczkę soku z cytryny (jeśli masz), szczyptę soli i pieprzu.",
  "Na dużym talerzu ułóż ziemniaki, fasolkę, pomidor, jajka, oliwki i tuńczyka. Polej sosem i od razu podawaj.",
  "💡 Składniki możesz ugotować dzień wcześniej i trzymać osobno w lodówce, a sałatkę złożyć tuż przed jedzeniem."
],
"Kebab na talerzu z ryżem i sałatką": [
  "Przepłucz 70 g ryżu na sitku zimną wodą. Włóż do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na mały i gotuj 12 min. Zdejmij z ognia i odstaw pod przykryciem na 5 min.",
  "W tym czasie 1 pomidor pokrój w ósemki, 1 ogórek w półplasterki, a garść sałaty porwij na mniejsze kawałki. Wymieszaj w misce ze szczyptą soli i pieprzu.",
  "Rozgrzej patelnię na średnio-dużym ogniu. Jeśli mięso nie jest tłuste, dodaj kilka kropel oleju. Wrzuć 200 g mięsa kebab i smaż 6–8 min, często mieszając, aż będzie zrumienione na brzegach. Mięso musi być gorące na wskroś.",
  "Ryż rozluźnij widelcem i nałóż na jedną stronę talerza. Obok połóż sałatkę z warzyw i gorące mięso.",
  "Polej całość 50 g sosu czosnkowego i podawaj od razu."
],
"Łosoś teriyaki z batatem i brokułem": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 300 g batatów dokładnie umyj i pokrój w słupki grubości ok. 1,5 cm (nie musisz ich obierać). Rozłóż na blasze z papierem do pieczenia, skrop kilkoma kroplami oleju, oprósz szczyptą soli i piecz 25 min, przewracając w połowie.",
  "150 g łososia osusz, ułóż skórą do dołu w małym naczyniu żaroodpornym i posmaruj 2 łyżkami sosu teriyaki. Odstaw na 10 min do zamarynowania.",
  "Gdy bataty piekły się już 13 min, wstaw naczynie z łososiem do piekarnika i piecz razem 12 min, aż ryba łatwo się rozdziela widelcem, a mięso jest nieprzezroczyste.",
  "W tym czasie rozbierz 150 g brokułu na różyczki. Gotuj na parze w garnku z wkładką nad 1–2 cm wrzącej wody, pod przykryciem, 5–6 min, aż będą jasnozielone i lekko jędrne. Oprósz szczyptą soli.",
  "Na talerzu ułóż bataty, brokuł i łososia. Polej łososia sosem z naczynia i posyp 1 łyżeczką sezamu.",
  "💡 Nie marynuj łososia dłużej niż 30 min – sos teriyaki jest słony i ryba robi się zbyt słona."
],
"Bowl z tofu, kaszą jaglaną i sosem tahini": [
  "Przepłucz 60 g kaszy jaglanej na sitku, najpierw zimną, a potem gorącą wodą. Wsyp do garnka ze 150 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na małym ogniu 12–15 min. Odstaw pod przykryciem na 5 min.",
  "100 g edamame (mrożonych, bez strąków lub w strąkach) wrzuć do wrzątku z odrobiną soli i gotuj 4–5 min. Odcedź.",
  "200 g tofu mocno osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnio-dużym ogniu i smaż tofu 8 min, obracając co 2 min, aż będzie złote ze wszystkich stron.",
  "Sos: w miseczce wymieszaj 15 g tahini z 1 łyżką sosu sojowego i 2–3 łyżkami wody, aż będzie gładki i lejący.",
  "1 marchewkę obierz i zetrzyj na tarce o grubych oczkach.",
  "W misce ułóż w osobnych sekcjach kaszę, tofu, edamame i startą marchewkę. Polej sosem tahini i podawaj od razu."
],
"Sałatka z kaczką, pomarańczą i roszponką": [
  "Wyjmij 180 g piersi z kaczki z lodówki na 15 min. Skórę natnij w kratkę ostrym nożem, nie przecinając mięsa. Posól i popieprz z obu stron.",
  "Połóż pierś skórą do dołu na zimnej, suchej patelni. Włącz średni ogień i smaż 8–10 min, aż skóra będzie złota i chrupiąca, a tłuszcz się wytopi. Odlej nadmiar tłuszczu do miseczki.",
  "Odwróć pierś i smaż 4–5 min z drugiej strony. Przełóż na deskę i odstaw na 5 min. Mięso kaczki może być w środku lekko różowe; jeśli wolisz mocniej wysmażone, dopiecz je jeszcze 3–4 min.",
  "1 pomarańczę obierz, odcinając skórkę razem z białą częścią, i pokrój w półplasterki. Odrobinę soku z resztek wyciśnij do miseczki. 15 g orzechów włoskich posiekaj grubo.",
  "Dressing: do soku z pomarańczy dodaj 1 łyżeczkę miodu, 1 łyżeczkę oliwy, szczyptę soli i pieprzu i wymieszaj.",
  "Kaczkę pokrój w cienkie plastry. W misce delikatnie wymieszaj 50 g roszponki z pomarańczą i dressingiem. Przełóż na talerz, dołóż plastry kaczki i posyp orzechami. Podawaj z 2 kromkami chleba.",
  "💡 Wytopiony tłuszcz z kaczki zachowaj – pysznie smakują na nim pieczone ziemniaki. W słoiczku w lodówce wytrzyma do 2 tygodni."
],
"Ciepła sałatka z kurczakiem, batatem i kozim serem": [
  "Rozgrzej piekarnik do 210°C (góra-dół). 250 g batatów obierz i pokrój w kostkę ok. 2 cm. Wymieszaj z 1 łyżeczką oliwy (łącznie użyjesz 1 łyżki), szczyptą soli i pieprzu. Rozłóż na blasze w jednej warstwie i piecz 25 min, mieszając w połowie, aż bataty będą miękkie z lekko przypieczonymi brzegami.",
  "180 g piersi z kurczaka osusz, przekrój wzdłuż na 2 cieńsze płaty i dopraw solą, pieprzem i ½ łyżeczki papryki słodkiej.",
  "Rozgrzej patelnię na średnio-dużym ogniu z 1 łyżeczką oliwy. Smaż kurczaka 4–5 min z każdej strony, aż będzie złoty, a w środku biały i soczysty. Odstaw na 3 min i pokrój w paski.",
  "Dressing: wymieszaj 1 łyżeczkę miodu, ostatnią 1 łyżeczkę oliwy, szczyptę soli i pieprzu.",
  "W misce delikatnie wymieszaj garść rukoli z ciepłymi batatami i kurczakiem. Dodaj 50 g pokruszonego sera koziego i polej dressingiem. Podawaj od razu, póki sałatka jest ciepła."
],
"Polski bowl z wołowiną, kaszą i ogórkiem kiszonym": [
  "Przepłucz 70 g kaszy gryczanej, wsyp do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 15 min. Odstaw pod przykryciem na 5 min.",
  "W tym czasie wrzuć 1 jajko do wrzącej wody i gotuj 9 min na twardo. Zalej zimną wodą na 3 min, obierz i przekrój na połówki.",
  "150 g wołowiny osusz i pokrój w cienkie paski ok. 1 cm. Posól i popieprz tuż przed smażeniem.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu. Wrzuć wołowinę i smaż 3–4 min, mieszając, aż się zrumieni. W środku może być lekko różowa; jeśli wolisz mocniej wysmażoną, smaż jeszcze 2 min.",
  "2 ogórki kiszone pokrój w plasterki lub słupki. 100 g buraczków odsącz i pokrój w kostkę.",
  "W misce ułóż kaszę, wołowinę, buraczki, ogórki i jajko. Posyp szczyptą pieprzu i podawaj."
],
"Sałatka z soczewicą, buraczkami i kozim serem": [
  "Przepłucz 70 g soczewicy (zielonej lub brązowej) na sitku. Zalej 250 ml wody, zagotuj i gotuj na małym ogniu 18–20 min, aż będzie miękka, ale nie rozpadnięta. Odcedź, osusz i ostudź.",
  "W tym czasie osusz 100 g piersi z kurczaka, posól i popieprz. Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i smaż 5–6 min z każdej strony, aż mięso będzie rumiane, a w środku zupełnie białe. Odstaw na 3 min i pokrój w paski.",
  "200 g buraczków pokrój w kostkę ok. 1,5 cm. 15 g orzechów włoskich posiekaj grubo.",
  "Dressing: wymieszaj 1 łyżkę oliwy z 1 łyżeczką octu balsamicznego (jeśli masz), szczyptą soli i pieprzu.",
  "W dużej misce połącz soczewicę, buraczki, garść rukoli i kurczaka. Polej dressingiem i delikatnie wymieszaj.",
  "Na wierzch pokrusz 50 g sera koziego i posyp orzechami. Podawaj od razu."
],
"Bowl z krewetkami, mango i ryżem jaśminowym": [
  "Przepłucz 80 g ryżu jaśminowego kilka razy w zimnej wodzie, aż woda będzie prawie przejrzysta. Włóż do garnka ze 130 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 12 min. Odstaw pod przykryciem na 5 min.",
  "Jeśli 180 g krewetek jest mrożonych, rozmroź je w zimnej wodzie i dobrze osusz. Rozgrzej patelnię z kilkoma kroplami oleju na dużym ogniu i smaż krewetki 3 min, obracając raz, aż będą różowe. Dopraw szczyptą soli i pieprzu.",
  "Pół mango obierz i pokrój w kostkę ok. 1 cm. Pół awokado obierz i pokrój w plasterki. 1 ogórek pokrój w półplasterki.",
  "Dressing: wymieszaj 1 łyżkę sosu sojowego z sokiem z połowy limonki. Drugą połowę limonki zostaw do skropienia.",
  "W misce ułóż ryż, krewetki, mango, awokado i ogórek. Polej dressingiem i skrop resztą soku z limonki. Podawaj od razu."
],
"Sałatka z kurczakiem, kaszą orkiszową i pieczoną papryką": [
  "Przepłucz 70 g kaszy orkiszowej, wsyp do garnka z 200 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min, aż będzie miękka. Odcedź ewentualny nadmiar wody i rozłóż kaszę na talerzu do przestudzenia.",
  "W tym czasie osusz 150 g piersi z kurczaka, posól, popieprz i oprósz ½ łyżeczki papryki słodkiej. Smaż na patelni z powłoką nieprzywierającą na średnim ogniu po 5–6 min z każdej strony, aż mięso będzie złote, a w środku białe. Odstaw na 3 min i pokrój w kostkę.",
  "100 g papryki pieczonej ze słoika odsącz i pokrój w paski. 40 g sera typu feta pokrusz.",
  "W misce połącz kaszę, kurczaka, paprykę i garść rukoli. Skrop 1 łyżką oliwy, dopraw szczyptą soli i pieprzu i delikatnie wymieszaj.",
  "Na wierzchu rozsyp fetę. Podawaj ciepłą lub schłodzoną.",
  "💡 Sałatka dobrze sprawdza się jako obiad do pracy – przechowuj ją w pojemniku w lodówce do 2 dni, a fetę i rukolę dodaj tuż przed jedzeniem."
],
"Bowl z indykiem, pęczakiem i brukselką": [
  "Rozgrzej piekarnik do 200°C (termoobieg). 200 g brukselki oczyść z zewnętrznych liści, odetnij końcówki i przekrój na połówki. Wymieszaj z ½ łyżki oliwy, szczyptą soli i pieprzu. Rozłóż przekrojem do dołu na blasze i piecz 20 min, aż będzie rumiana i miękka.",
  "Przepłucz 70 g kaszy pęczak. Wsyp do garnka z 200 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min, aż będzie miękka. Odcedź, jeśli zostanie woda.",
  "Osusz 180 g indyka i pokrój w paski ok. 1,5 cm. Posól i popieprz. Rozgrzej na patelni ½ łyżki oliwy i smaż na średnio-dużym ogniu 6–8 min, mieszając, aż będzie rumiany, a w środku zupełnie biały.",
  "15 g pestek dyni uprażaj 2 min na suchej patelni, aż zaczną strzelać.",
  "Dressing: wymieszaj 1 łyżeczkę miodu, 1 łyżeczkę musztardy, 1 łyżeczkę wody i szczyptę soli.",
  "W misce ułóż pęczak, brukselkę i indyka, polej dressingiem i posyp pestkami dyni."
],
"Morszczuk w panierce z ziemniakami i kiszoną kapustą": [
  "300 g ziemniaków obierz, pokrój na połówki lub ćwiartki o podobnej wielkości, zalej zimną osoloną wodą, zagotuj i gotuj 18–20 min, aż nóż będzie wchodzić bez oporu.",
  "Surówka: 200 g kapusty kiszonej odciśnij z soku i posiekaj drobniej. 1 marchewkę obierz i zetrzyj na tarce o grubych oczkach. Wymieszaj w misce z kilkoma kroplami oleju i szczyptą pieprzu. Nie solij, bo kapusta jest już słona.",
  "200 g morszczuka osusz ręcznikiem papierowym i oprósz solą oraz pieprzem. Przygotuj dwa talerze: na jednym roztrzepane widelcem 1 jajko, na drugim 30 g bułki tartej.",
  "Obtocz rybę najpierw w jajku, potem w bułce tartej, delikatnie dociskając, żeby panierka dobrze przylegała.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż rybę 3–4 min z każdej strony, aż panierka będzie złota i chrupiąca, a mięso łatwo rozdzieli się widelcem.",
  "Odsącz rybę na ręczniku papierowym. Ziemniaki odcedź i podawaj z rybą oraz surówką z kapusty."
],
"Łosoś z kaszą perłową i sosem koperkowym": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Przepłucz 70 g kaszy perłowej, wsyp do garnka z 250 ml wody i szczyptą soli, zagotuj i gotuj na małym ogniu 30 min, aż będzie miękka. Odcedź.",
  "Osusz 150 g łososia, posól i popieprz. Ułóż skórą do dołu na blasze z papierem do pieczenia i piecz 15 min, aż ryba łatwo będzie się rozdzielać widelcem, a mięso będzie jednolicie różowo-pomarańczowe.",
  "W tym czasie 150 g fasolki szparagowej oczyść z końcówek i wrzuć do wrzątku z odrobiną soli na 6–8 min, aż będzie miękka, ale jędrna. Odcedź.",
  "Sos: 100 g jogurtu naturalnego wymieszaj z 2 łyżkami posiekanego koperku, szczyptą soli i pieprzu. Jeśli masz, dodaj kilka kropel soku z cytryny.",
  "Na talerzu ułóż kaszę i fasolkę, połóż łososia i polej sosem koperkowym."
],
"Pstrąg z migdałami, brokułem i ryżem": [
  "Przepłucz 70 g ryżu. Wsyp do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 12 min. Odstaw pod przykryciem na 5 min.",
  "150 g brokułu rozbierz na różyczki i ugotuj w osolonym wrzątku 4–5 min lub na parze, aż będą jasnozielone i lekko jędrne. Odcedź.",
  "250 g pstrąga (sprawionej ryby) osusz z obu stron, natrzyj solą i pieprzem także od środka. Jeśli to filety, skórę natnij kilka razy.",
  "Rozgrzej 10 g masła na patelni na średnim ogniu. Smaż pstrąga 4–5 min z jednej strony, ostrożnie odwróć i smaż kolejne 4–5 min.",
  "Pod koniec smażenia wsyp 15 g migdałów (najlepiej płatków) obok ryby i smaż 1 min, mieszając, aż się zrumienią. Ryba jest gotowa, gdy mięso przy ości łatwo się oddziela.",
  "Skrop pstrąga sokiem z połowy cytryny i podawaj z ryżem i brokułem. Polej masłem z migdałami z patelni."
],
"Małże w sosie pomidorowym z bagietką": [
  "400 g małży przepłucz w misce pod zimną wodą, szorując muszle szczoteczką i usuwając brody. Wyrzuć te, które są pęknięte albo otwarte i nie zamykają się po stuknięciu.",
  "2 ząbki czosnku obierz i posiekaj drobno. Natkę posiekaj.",
  "W szerokim garnku z pokrywką rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Dodaj czosnek i smaż 30 sekund, mieszając, aż zacznie pachnieć (nie przypal go).",
  "Wlej 200 g passaty, dopraw szczyptą soli i pieprzu oraz ¼ łyżeczki suszonego oregano. Zagotuj i gotuj 3 min.",
  "Wrzuć małże, przykryj i gotuj 5 min na średnim ogniu, raz potrząsając garnkiem. Małże powinny się otworzyć. Wyrzuć te, które pozostały zamknięte.",
  "100 g bagietki pokrój w kromki i podgrzej 2–3 min w tosterze lub na suchej patelni. Małże przełóż do głębokiego talerza, polej sosem, posyp natką i jedz z bagietką."
],
"Dorsz pieczony z warzywami korzeniowymi": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 1 pasternak i 2 marchewki obierz i pokrój w słupki grubości ok. 1 cm. 200 g ziemniaków obierz i pokrój w ćwiartki lub kostkę ok. 2 cm.",
  "Wymieszaj warzywa na blasze z połową z 1 łyżki oliwy, ½ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie i piecz 20 min.",
  "200 g dorsza osusz papierowym ręcznikiem. Posól, popieprz i skrop resztą oliwy.",
  "Wyjmij blachę, przewróć warzywa i zrób w nich miejsce dla ryby. Połóż dorsza i piecz kolejne 15 min, aż ryba będzie nieprzezroczysta i łatwo rozdzieli się widelcem.",
  "Posyp całość posiekanym koperkiem i podawaj od razu."
],
"Makaron puttanesca z tuńczykiem": [
  "Zagotuj w dużym garnku 1,5 litra wody, posól (1 łyżeczka soli) i ugotuj 100 g makaronu według opakowania, zwykle 9–10 min, do stanu al dente. Odcedź, zostawiając pół szklanki wody z gotowania.",
  "W tym czasie 1 ząbek czosnku obierz i posiekaj, 30 g oliwek pokrój w krążki, a 1 łyżkę kaparów odsącz.",
  "Na patelni rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Dodaj czosnek i smaż 30 sekund, aż zacznie pachnieć.",
  "Wlej 200 g passaty, dodaj kapary, oliwki, szczyptę oregano i pieprzu. Gotuj 5 min, aż sos lekko zgęstnieje. Sól dodawaj ostrożnie, bo kapary i oliwki są słone.",
  "1 puszkę tuńczyka odsącz, rozdziel na kawałki i delikatnie wmieszaj do sosu na 1 min.",
  "Dodaj makaron do patelni, wymieszaj z sosem, w razie potrzeby dolej odrobinę wody z gotowania i podawaj od razu."
],
"Paella z kurczakiem i krewetkami": [
  "100 g piersi z kurczaka pokrój w kostkę ok. 2 cm, posól i popieprz. 1 paprykę umyj i pokrój w paski ok. 1 cm. 300 ml rosołu podgrzej w osobnym garnku do gorącego.",
  "W szerokiej patelni lub płytkim garnku rozgrzej 1 łyżkę oliwy na średnio-dużym ogniu. Smaż kurczaka 4 min, mieszając, aż się zrumieni. Dodaj paprykę i smaż 2 min.",
  "Wsyp 80 g ryżu i 1 łyżeczkę papryki wędzonej i smaż 1 min, mieszając, aż ziarna staną się lekko szkliste.",
  "Wlej gorący rosół, dopraw szczyptą soli i pieprzu, zamieszaj raz i zagotuj. Zmniejsz ogień na mały i gotuj 13 min bez mieszania i bez przykrywania.",
  "Jeśli krewetki są mrożone, rozmroź je i osusz. Rozłóż 100 g krewetek i 100 g groszku na ryżu, lekko wciskając. Gotuj kolejne 5 min, aż ryż wchłonie płyn, a krewetki będą różowe.",
  "Zdejmij z ognia, przykryj ściereczką na 3 min, a potem podawaj prosto z patelni. Sprawdź, czy kurczak jest zupełnie biały w środku."
],
"Śledź z ziemniakami i kefirem": [
  "300 g ziemniaków dokładnie wyszoruj. Włóż do garnka w mundurkach, zalej zimną osoloną wodą, zagotuj i gotuj 20–25 min, aż nóż będzie wchodzić bez oporu. Odcedź.",
  "150 g śledzi odsącz z zalewy (jeśli są solone, namocz je 20–30 min w zimnej wodzie lub mleku i osusz). Pokrój w kawałki ok. 2–3 cm.",
  "1 cebulę obierz i pokrój w cienkie piórka lub półplasterki. Wymieszaj ze śledziami.",
  "Koperek posiekaj drobno. Ziemniaki obierz lub zostaw w skórce, przekrój na pół i posyp koperkiem oraz szczyptą pieprzu.",
  "Podawaj gorące ziemniaki ze śledziem i cebulą, a obok 300 ml kefiru – do popicia lub do polania ziemniaków."
],
"Łosoś z soczewicą po francusku": [
  "1 marchewkę obierz i pokrój w drobną kostkę, 1 cebulę obierz i posiekaj. Przepłucz 70 g zielonej lub brązowej soczewicy.",
  "W garnku zagotuj 250 ml wody ze szczyptą soli. Wsyp soczewicę, marchew i cebulę, zmniejsz ogień i gotuj 20 min, aż soczewica będzie miękka, a woda prawie się wchłonie. Odcedź nadmiar wody.",
  "Do soczewicy wmieszaj 1 łyżeczkę musztardy, szczyptę pieprzu i w razie potrzeby szczyptę soli. Trzymaj pod przykryciem, żeby nie wystygła.",
  "Osusz 150 g łososia i posól z obu stron. Rozgrzej patelnię z kilkoma kroplami oleju na średnio-dużym ogniu. Połóż rybę skórą do dołu i smaż 5 min, nie ruszając, aż skóra będzie chrupiąca.",
  "Odwróć łososia i smaż 2–3 min z drugiej strony, aż ryba łatwo będzie się rozdzielać widelcem.",
  "Soczewicę nałóż na talerz, na niej ułóż łososia i posyp posiekaną natką."
],
"Fish and chips z morszczuka z groszkiem": [
  "Rozgrzej piekarnik do 220°C (termoobieg). Rozłóż 200 g frytek w jednej warstwie na blasze i piecz 20–25 min, przewracając w połowie, aż będą złote. Posól po upieczeniu.",
  "Osusz 200 g morszczuka, pokrój na 2–3 większe kawałki, posól i popieprz.",
  "Ciasto: w misce wymieszaj 40 g mąki, 1 roztrzepane jajko, szczyptę soli i 2–3 łyżki zimnej wody tak, aby powstało gęste, gładkie ciasto jak na naleśniki.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Zanurz rybę w cieście, pozwól spłynąć nadmiarowi i od razu połóż na patelni. Smaż 4 min z każdej strony, aż ciasto będzie złote, a ryba nieprzezroczysta i łatwo rozdzieli się widelcem.",
  "W tym czasie wrzuć 100 g groszku do wrzątku z odrobiną soli na 3 min. Odcedź i lekko rozgnieć widelcem ze szczyptą pieprzu.",
  "Rybę odsącz na ręczniku papierowym i podawaj z frytkami i groszkiem."
],
"Gulasz z ciecierzycy i batatów z kuskusem": [
  "250 g batatów obierz i pokrój w kostkę ok. 2 cm. 200 g ciecierzycy z puszki przepłucz i odsącz.",
  "W garnku rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Wsyp 1 łyżeczkę curry i smaż 30 sekund, mieszając, aż zacznie pachnieć.",
  "Dodaj bataty, ciecierzycę, 200 g pomidorów z puszki z sokiem i 100 ml wody. Dopraw ¼ łyżeczki soli i szczyptą pieprzu. Zagotuj, przykryj, zmniejsz ogień na mały i duś 20 min, mieszając co 5 min, aż bataty będą miękkie.",
  "W tym czasie wsyp 60 g kuskusu do miski, dodaj szczyptę soli i zalej 75 ml wrzątku. Przykryj na 5 min i rozluźnij widelcem.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Podawaj z kuskusem i 150 g jogurtu greckiego na wierzchu.",
  "💡 Gulasz możesz zamrozić do 2 miesięcy. Przed podaniem odgrzej go, a jogurt dodaj świeży."
],
"Kotlety z soczewicy z ziemniakami i tzatziki": [
  "Przepłucz 80 g soczewicy czerwonej. Zagotuj ją w 250 ml wody i gotuj na małym ogniu 12–15 min, aż będzie bardzo miękka, a woda się wchłonie. Odcedź, jeśli zostanie woda, i ostudź 5 min.",
  "300 g ziemniaków obierz, pokrój w ćwiartki i gotuj w osolonej wodzie 18–20 min, aż będą miękkie.",
  "Soczewicę rozgnieć widelcem lub tłuczkiem, ale nie na gładką papkę. Dodaj 1 jajko, 20 g bułki tartej, szczyptę soli i pieprzu oraz ½ łyżeczki kminu rzymskiego. Wymieszaj i odstaw na 5 min, żeby masa się związała.",
  "Zwilż dłonie i uformuj z masy 3–4 kotlety grubości ok. 1,5 cm.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Smaż kotlety 3–4 min z każdej strony, aż będą rumiane, obracając je ostrożnie szeroką łopatką.",
  "Odcedź ziemniaki i podawaj z kotletami i 80 g tzatziki.",
  "💡 Masa z soczewicy jest delikatna – jeśli się rozpada, dodaj łyżkę bułki tartej lub schłodź ją w lodówce 15 min."
],
"Pieczony kalafior z tahini, ciecierzycą i bulgurem": [
  "Rozgrzej piekarnik do 210°C (góra-dół). 400 g kalafiora rozbierz na różyczki wielkości ok. 4 cm. 200 g ciecierzycy przepłucz i dobrze osusz.",
  "Wymieszaj kalafior i ciecierzycę na blasze z 1 łyżką oliwy, ½ łyżeczki kminu rzymskiego, ½ łyżeczki papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie.",
  "Piecz 25 min, mieszając w połowie, aż kalafior będzie złoty i miękki, a ciecierzyca lekko chrupiąca.",
  "W tym czasie zalej w garnku 70 g kaszy bulgur 140 ml wody ze szczyptą soli, zagotuj, przykryj i gotuj 10–12 min na małym ogniu. Odstaw na 5 min i rozluźnij widelcem.",
  "Sos: 20 g tahini wymieszaj z 2–3 łyżkami wody, kilkoma kroplami soku z cytryny (jeśli masz) i szczyptą soli, aż będzie gładki i lejący. Natkę posiekaj.",
  "Na talerzu ułóż bulgur, a na nim kalafior z ciecierzycą. Polej sosem tahini i posyp natką."
]
});
Object.assign(KROKI_PELNE, {
"Kasza orkiszowa z kurkami i jajkiem sadzonym": [
  "Przepłucz 70 g kaszy orkiszowej na sitku. Wsyp do garnka z 200 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min, aż kasza będzie miękka. Odcedź ewentualny nadmiar wody.",
  "W tym czasie oczyść 200 g kurek z piasku i igieł suchą szczoteczką albo szybko opłucz i dokładnie osusz. Większe sztuki przekrój na pół. 1 cebulę obierz i posiekaj w drobną kostkę.",
  "Podziel 10 g masła na dwie równe części. Pierwszą część (5 g) rozgrzej na patelni na średnim ogniu i zeszklij na niej cebulę 3 min. Dodaj kurki i smaż 6–8 min, aż odparuje woda, a grzyby lekko się zrumienią. Dopraw szczyptą soli i pieprzu.",
  "Wmieszaj kaszę do kurek, dodaj połowę z 20 g startego parmezanu (resztę zostaw do posypania) i mieszaj 1 min na małym ogniu.",
  "Na osobnej patelni rozgrzej drugą część masła (5 g) na średnim ogniu. Wbij 2 jajka, posól i smaż 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne.",
  "Nałóż kaszę z kurkami na talerz, połóż na niej jajka sadzone i posyp resztą parmezanu oraz świeżo zmielonym pieprzem."
],
"Stek z masłem czosnkowym i batatami": [
  "Rozgrzej piekarnik do 220°C (góra-dół). 300 g batatów umyj i pokrój w słupki grubości ok. 1,5 cm. Wymieszaj z ½ łyżki oliwy, szczyptą soli i pieprzu, rozłóż na blasze w jednej warstwie i piecz 25 min, przewracając w połowie.",
  "Wyjmij 200 g steku z lodówki na 20 min przed smażeniem. Osusz ręcznikiem papierowym, posól i popieprz z obu stron.",
  "Masło czosnkowe: 10 g miękkiego masła rozgnieć widelcem z 1 ząbkiem czosnku przeciśniętym przez praskę i szczyptą soli.",
  "Rozgrzej patelnię (najlepiej żeliwną) na dużym ogniu z ½ łyżki oliwy, aż lekko zadymi. Połóż stek i smaż 3 min bez ruszania, odwróć i smaż jeszcze 3 min dla średnio wysmażonego. Grubszy stek wymaga dłuższego smażenia.",
  "Przełóż stek na talerz, połóż na nim masło czosnkowe i odstaw na 5 min, żeby soki się rozeszły, a masło rozpuściło.",
  "Podawaj z batatami i garścią sałaty, polewając stek rozpuszczonym masłem."
],
"Gulasz z karkówki z kaszą gryczaną i papryką": [
  "200 g karkówki osusz i pokrój w kostkę ok. 2 cm. 1 cebulę obierz i posiekaj w drobną kostkę. 1 paprykę umyj, usuń gniazdo nasienne i pokrój w paski ok. 1 cm.",
  "Rozgrzej 1 łyżeczkę oleju w szerokim garnku na dużym ogniu. Obsmażaj mięso 5 min, mieszając co minutę, aż się zrumieni ze wszystkich stron. Dodaj cebulę, zmniejsz ogień na średni i smaż 3 min, aż się zeszkli.",
  "Wmieszaj 1 łyżkę koncentratu pomidorowego i 1 łyżeczkę papryki słodkiej i smaż 30 sekund, mieszając. Wlej 250 ml wody, dodaj ½ łyżeczki soli i szczyptę pieprzu, zeskrob drewnianą łyżką przypieczone kawałki z dna.",
  "Zagotuj, przykryj i duś na małym ogniu 35 min. Dodaj paprykę i duś kolejne 15 min, aż mięso będzie miękkie i łatwo rozpadnie się pod widelcem. Jeśli sos zbytnio zgęstnieje, dolej odrobinę wody.",
  "W tym czasie przepłucz 80 g kaszy gryczanej, wsyp do garnka ze 160 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. Odstaw pod przykryciem na 5 min.",
  "Spróbuj gulaszu i dopraw solą oraz pieprzem. Kaszę rozluźnij widelcem i podawaj z gulaszem.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia. Przechowuj go do 3 dni w lodówce lub zamroź na 2 miesiące."
],
"Pieczeń z indyka w majeranku z puree i buraczkami": [
  "Rozgrzej piekarnik do 180°C (góra-dół). 220 g indyka osusz i natrzyj 1 łyżką oleju, 1 łyżeczką majeranku, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Jeśli udziec jest rozwinięty, zwiń go i zwiąż sznurkiem kuchennym.",
  "Włóż mięso do małego naczynia żaroodpornego, wlej 50 ml wody i szczelnie przykryj folią aluminiową. Piecz 50 min.",
  "Zdejmij folię i piecz jeszcze 10 min, żeby mięso się zrumieniło. Pieczeń jest gotowa, gdy sok jest przezroczysty, a w środku nie ma różowego (temperatura w środku ok. 75°C).",
  "W tym czasie obierz 300 g ziemniaków, pokrój w ćwiartki i gotuj w osolonej wodzie 18–20 min, aż będą miękkie. Odcedź.",
  "Ziemniaki utłucz tłuczkiem z 50 ml ciepłego mleka, 10 g masła i szczyptą soli, aż puree będzie gładkie.",
  "Upieczone mięso odstaw na 10 min, a potem pokrój w cienkie plastry. 150 g buraczków podgrzej w garnku lub na patelni 3–4 min i dopraw szczyptą pieprzu.",
  "Na talerzu ułóż puree, plastry pieczeni i buraczki. Polej pieczeń sosem z naczynia."
],
"Kotlety pożarskie z ziemniakami i surówką z kapusty": [
  "250 g ziemniaków obierz, pokrój w ćwiartki, zalej zimną osoloną wodą i gotuj od momentu wrzenia 18–20 min, aż nóż będzie wchodzić bez oporu.",
  "W misce wymieszaj 200 g mielonego mięsa z kurczaka z 1 jajkiem, ½ łyżeczki soli i szczyptą pieprzu. Wyrabiaj ręką 2 min, aż masa będzie jednolita i lepka.",
  "Zwilż dłonie, podziel mięso na 2 porcje i uformuj z nich owalne kotlety grubości ok. 2 cm. Obtocz je w 20 g bułki tartej.",
  "Rozgrzej 2 łyżeczki oleju na patelni na średnim ogniu. Smaż kotlety 5–6 min z każdej strony, aż będą złote, a w środku nie będzie różowe. Odsącz na ręczniku papierowym.",
  "Surówka: 150 g kapusty poszatkuj cienko, a 1 marchewkę obierz i zetrzyj na tarce o grubych oczkach. Wymieszaj ze szczyptą soli i pieprzu oraz 1 łyżeczką octu (jeśli masz), ugniataj 1 min, aż warzywa zmiękną.",
  "Ziemniaki odcedź. Podawaj kotlety z ziemniakami i surówką.",
  "💡 Masa na kotlety z mielonego kurczaka jest wilgotna – jeśli klei się do rąk, zwilżaj dłonie zimną wodą."
],
"Zrazy z indyka z pieczarkami i kaszą gryczaną": [
  "220 g indyka pokrój na 2 plastry i rozbij tłuczkiem między dwiema warstwami folii na grubość ok. 5 mm. Posól i popieprz. 1 cebulę obierz i posiekaj, a 150 g pieczarek pokrój w drobną kostkę.",
  "Rozgrzej ½ łyżeczki oleju na patelni na średnim ogniu. Zeszklij cebulę 3 min, dodaj pieczarki i smaż 6–8 min, aż odparuje woda. Dopraw solą i pieprzem i ostudź kilka minut.",
  "Na każdy płat indyka nałóż farsz, zwiń w roladkę i zepnij wykałaczką lub zwiąż nitką.",
  "Na tej samej patelni rozgrzej pozostałą ½ łyżeczki oleju na średnio-dużym ogniu i obsmażaj roladki 6 min, obracając, aż będą zrumienione ze wszystkich stron.",
  "Wlej 250 ml wody, zagotuj, przykryj i duś na małym ogniu 25 min, aż indyk będzie miękki, a w środku nie będzie różowy.",
  "W tym czasie przepłucz 80 g kaszy gryczanej, ugotuj ją w 160 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 15 min i odstaw na 5 min.",
  "Do sosu wmieszaj 2 łyżki śmietany (najpierw rozrób ją łyżką gorącego sosu) i podgrzewaj 1 min, nie gotując. Wyjmij wykałaczki. Podawaj z kaszą i ogórkiem kiszonym."
],
"Gołąbki z kaszą gryczaną i wołowiną w sosie grzybowym": [
  "Wytnij głąb z 300 g kapusty i zanurz całą w osolonym wrzątku na 5–8 min, odrywając po kolei miękkie liście. Odłóż 4–5 liści, żeby dobrze się ostudziły, a grube nerwy przy nasadzie przytnij nożem.",
  "Przepłucz 50 g kaszy gryczanej i ugotuj w 100 ml wody ze szczyptą soli, pod przykryciem, na małym ogniu 12 min. Ostudź.",
  "1 cebulę obierz i posiekaj. Połowę wymieszaj w misce z 180 g mielonej wołowiny, kaszą, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Wyrabiaj ręką, aż masa będzie jednolita.",
  "Na każdy liść nałóż 2–3 łyżki farszu, zawiń boki do środka i zwiń szczelnie. Ułóż gołąbki zakładką do dołu w garnku, przykryj resztą liści.",
  "Podlej 200 ml wody, przykryj i duś na małym ogniu 45 min, aż liście będą miękkie, a mięso w środku ugotowane, bez różowego.",
  "Sos: 150 g pieczarek pokrój w plasterki. Smaż je z resztą cebuli na patelni z powłoką nieprzywierającą (lub z kilkoma kroplami oleju) 8 min, aż będą rumiane.",
  "Dodaj 2 łyżki śmietany (rozrobionej w łyżce gorącego płynu z garnka) i 50 ml wody z gołąbków, podgrzewaj 2 min i dopraw solą oraz pieprzem. Polej gołąbki sosem.",
  "💡 Gołąbki smakują jeszcze lepiej na drugi dzień. W lodówce wytrzymają 3 dni, można je też zamrozić."
],
"Schab duszony w suszonych śliwkach z kaszą jęczmienną": [
  "200 g schabu pokrój na 2 plastry grubości ok. 1,5 cm, rozbij lekko tłuczkiem, posól i popieprz. 1 cebulę obierz i pokrój w piórka. 40 g suszonych śliwek przekrój na połówki.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Obsmaż schab po 2 min z każdej strony, aż się zrumieni. Wyjmij na talerz.",
  "Do garnka włóż cebulę, zmniejsz ogień na średni i smaż 4 min, aż się zeszkli. Wlej 200 ml wody i zeskrob drewnianą łyżką przypieczone kawałki z dna.",
  "Włóż schab z powrotem, dodaj śliwki, przykryj i duś na małym ogniu 30 min, aż mięso będzie miękkie, a sos lekko zgęstnieje.",
  "W tym czasie przepłucz 70 g kaszy jęczmiennej i ugotuj w 250 ml osolonej wody 30–35 min, aż będzie miękka. 150 g fasolki szparagowej oczyść z końcówek, gotuj w osolonym wrzątku 6–8 min i odcedź.",
  "Podawaj schab z kaszą i fasolką, polany sosem ze śliwkami."
],
"Potrawka z kurczaka z marchewką, groszkiem i ryżem": [
  "220 g piersi z kurczaka pokrój w kostkę ok. 2 cm. 1 marchewkę obierz i pokrój w półplasterki grubości ok. 5 mm.",
  "W garnku zagotuj 400 ml wody z ½ łyżeczki soli. Wrzuć kurczaka i marchew, zmniejsz ogień i gotuj 15 min, zbierając szumowiny łyżką. Kurczak powinien być biały w środku.",
  "W tym czasie przepłucz 70 g ryżu i ugotuj w 140 ml wody ze szczyptą soli, pod przykryciem, na małym ogniu 12 min. Odstaw na 5 min.",
  "Do garnka dodaj 100 g groszku i gotuj 3 min.",
  "W kubku rozmieszaj 1 łyżkę mąki z 2 łyżkami śmietany i 3 łyżkami zimnej wody, aż nie będzie grudek. Wlej do garnka, mieszając, i gotuj 2–3 min, aż sos zgęstnieje.",
  "Zdejmij z ognia, wmieszaj 10 g masła, dopraw solą i pieprzem. Podawaj z ryżem."
],
"Pierogi ruskie z twarożkiem ze szczypiorkiem": [
  "Zagotuj w dużym garnku ok. 2 litry wody z łyżeczką soli. Wrzuć 220 g pierogów ruskich, delikatnie zamieszaj, żeby nie przywarły do dna, i gotuj według opakowania, zwykle 3–4 min od wypłynięcia, aż będą miękkie.",
  "W tym czasie obierz 1 cebulę i pokrój w drobną kostkę. Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu i smaż cebulę 6–8 min, mieszając, aż będzie złota.",
  "Szczypiorek posiekaj drobno. 150 g twarogu rozgnieć widelcem z 2 łyżkami jogurtu naturalnego, większością szczypiorku, szczyptą soli i pieprzu.",
  "Pierogi odcedź, przełóż na talerz i posyp smażoną cebulką. Obok nałóż twarożek, posyp resztą szczypiorku i podawaj od razu."
],
"Domowy bigos z karkówką i kiełbasą": [
  "Przygotuj 400 g kapusty (połowa kiszona, połowa świeża): kiszoną przepłucz, jeśli jest bardzo kwaśna, i posiekaj, świeżą poszatkuj cienko. Włóż do garnka, zalej 200 ml wody i gotuj pod przykryciem na średnim ogniu 30 min.",
  "W tym czasie 150 g karkówki pokrój w kostkę ok. 1,5 cm, 60 g kiełbasy w półplasterki, 50 g pieczarek w plasterki, a 1 cebulę w drobną kostkę.",
  "Na suchej patelni z powłoką nieprzywierającą smaż kiełbasę 3 min, aż odda tłuszcz. Dodaj karkówkę i smaż 5 min do zrumienienia. Dodaj cebulę i pieczarki i smaż kolejne 5 min.",
  "Przełóż mięso z patelni do kapusty. Dodaj 1 łyżkę koncentratu pomidorowego, 2 ziela angielskie, 1 liść laurowy, ¼ łyżeczki pieprzu i szczyptę soli.",
  "Duś na małym ogniu pod przykryciem 45 min, często mieszając i w razie potrzeby dolewając po 2–3 łyżki wody. Mięso powinno być miękkie, a kapusta gęsta.",
  "Wyjmij liść laurowy i ziele angielskie, spróbuj i dopraw. Podawaj z 2 kromkami chleba.",
  "💡 Bigos najlepiej smakuje po przegryzieniu się smaków, po 1–2 dniach w lodówce. Wytrzyma 4 dni, można go też zamrozić."
],
"Pierś z kurczaka w sosie chrzanowym z kaszą orkiszową": [
  "Przepłucz 80 g kaszy orkiszowej, wsyp do garnka z 220 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min.",
  "2 marchewki obierz i pokrój w słupki długości ok. 5 cm. Gotuj w osolonym wrzątku 8–10 min, aż będą miękkie. Odcedź.",
  "220 g piersi z kurczaka pokrój w paski ok. 1,5 cm, posól i popieprz. Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu i smaż 4–5 min, mieszając, aż będą zrumienione.",
  "Wlej 120 ml wody, zmniejsz ogień, przykryj i duś 8 min, aż kurczak będzie zupełnie biały w środku.",
  "W miseczce rozmieszaj 2 łyżki śmietany z 1 łyżeczką mąki i 1 łyżką chrzanu. Wlej na patelnię, mieszając, i gotuj 2 min, aż sos zgęstnieje.",
  "Spróbuj i dopraw solą oraz pieprzem. Podawaj z kaszą i marchewką."
],
"Kurczak w sosie koperkowym z młodymi ziemniakami i mizerią": [
  "300 g młodych ziemniaków wyszoruj, zalej zimną osoloną wodą i gotuj od wrzenia 15–20 min, aż będą miękkie. Odcedź.",
  "220 g piersi z kurczaka pokrój w kostkę ok. 2 cm, posól i popieprz. Rozgrzej 10 g masła na patelni na średnio-dużym ogniu i smaż kurczaka 4 min, mieszając, aż będzie rumiany.",
  "Wlej 150 ml wody, zmniejsz ogień, przykryj i duś 10 min, aż kurczak będzie zupełnie biały w środku.",
  "W miseczce rozmieszaj 2 łyżki śmietany z 1 łyżeczką mąki i 3 łyżkami zimnej wody. Wlej na patelnię, mieszając, i gotuj 2 min do zgęstnienia. Dodaj 3 łyżki posiekanego koperku, dopraw solą i pieprzem.",
  "Mizeria: 1 ogórek obierz i pokrój w cienkie plasterki. Wymieszaj ze 100 g jogurtu naturalnego, szczyptą soli i pieprzu oraz łyżką koperku.",
  "Podawaj kurczaka w sosie z ziemniakami i mizerią."
],
"Sznycel z indyka z jajkiem sadzonym i ziemniakami": [
  "250 g ziemniaków obierz, pokrój w ćwiartki i gotuj w osolonej wodzie 18–20 min, aż będą miękkie. Odcedź.",
  "200 g indyka (filet) pokrój w poprzek na 2 plastry i rozbij między folią na grubość ok. 5 mm. Posól i popieprz.",
  "Przygotuj dwa talerze: na jednym roztrzepane widelcem 1 jajko, na drugim 20 g bułki tartej. Obtocz sznycle najpierw w jajku, potem w bułce.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż sznycle 3–4 min z każdej strony, aż będą złote, a w środku zupełnie białe. Odsącz na ręczniku papierowym.",
  "Na tej samej patelni (usuń przypalone okruszki bułki) wbij drugie jajko i smaż 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne. Połóż na sznyclu.",
  "Podawaj z ziemniakami i ogórkiem kiszonym."
],
"Kotlet de volaille z ziemniakami i surówką z marchewki": [
  "Rozgrzej piekarnik do 190°C (góra-dół). 10 g masła zmieszaj z 1 łyżką posiekanej natki (jeśli masz) i szczyptą soli, uformuj wałeczek i wstaw do zamrażarki na 15 min, aż będzie twarde.",
  "200 g piersi z kurczaka przekrój wzdłuż, nie przecinając do końca, rozłóż jak książkę i rozbij tłuczkiem na cienki płat grubości ok. 5 mm. Posól i popieprz.",
  "Połóż masło na środku płata, zawiń boki, a potem zwiń szczelnie w wałeczek. Jeśli trzeba, zepnij wykałaczką.",
  "Obtocz w roztrzepanym 1 jajku, potem w 25 g bułki tartej. Dla pewności obtocz jeszcze raz w jajku i bułce, żeby masło nie wyciekło.",
  "Rozgrzej 2 łyżeczki oleju na patelni na średnim ogniu. Smaż kotlet 2–3 min z każdej strony, aż będzie złoty. Przełóż na blachę i piecz 15 min, aż w środku nie będzie różowy.",
  "W tym czasie obierz 200 g ziemniaków i gotuj w osolonej wodzie 18–20 min. 2 marchewki obierz, zetrzyj na tarce o drobnych oczkach i wymieszaj z kilkoma kroplami soku z cytryny (jeśli masz), szczyptą soli i cukru.",
  "Podawaj kotlet z ziemniakami i surówką. Uważaj przy krojeniu, bo masło w środku jest gorące."
],
"Łazanki z kapustą kiszoną, kiełbasą i kurczakiem": [
  "250 g kapusty kiszonej przepłucz pod zimną wodą, odciśnij i posiekaj. Wrzuć do garnka, zalej 150 ml wody, dodaj ½ łyżeczki kminku i duś pod przykryciem na małym ogniu 20 min, mieszając od czasu do czasu.",
  "W tym czasie 120 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, 50 g kiełbasy w półplasterki, 100 g pieczarek w plasterki, a 1 cebulę w drobną kostkę.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż kiełbasę 2 min, dodaj kurczaka i smaż 5 min, aż zbieleje i lekko się zrumieni. Dodaj cebulę i pieczarki i smaż kolejne 5 min.",
  "Ugotuj 80 g makaronu łazanki w osolonym wrzątku według opakowania, zwykle 8–10 min. Odcedź.",
  "Do kapusty dodaj mięso z patelni i makaron, wymieszaj i podgrzewaj razem 2 min. Dopraw pieprzem, a solą ostrożnie, bo kapusta i kiełbasa są słone."
],
"Polędwica wołowa z sosem kurkowym i kopytkami": [
  "Wyjmij 170 g polędwicy z lodówki na 15 min. Osusz i natrzyj pieprzem, a solą dopiero tuż przed smażeniem.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu, aż lekko zadymi. Smaż polędwicę 3–4 min z każdej strony dla średnio wysmażonego mięsa (grubszy kawałek smaż dłużej). Przełóż na talerz, przykryj folią i odstaw na 5 min.",
  "1 cebulę obierz i posiekaj, 150 g kurek oczyść i większe przekrój. Na tej samej patelni na średnim ogniu zeszklij cebulę 3 min, dodaj kurki i smaż 6–8 min, aż odparuje woda. Dopraw solą i pieprzem.",
  "Zmniejsz ogień na mały, wlej 1 łyżkę śmietany rozrobioną z 2 łyżkami wody i gotuj 1 min.",
  "W tym czasie ugotuj 180 g kopytek w osolonym wrzątku, zwykle 3–4 min od wypłynięcia. Odcedź.",
  "Mięso pokrój w plastry. Kopytka ułóż na talerzu, obok połóż mięso i polej sosem kurkowym."
],
"Karkówka duszona w cebuli z ziemniakami i buraczkami": [
  "180 g karkówki pokrój na 2 plastry grubości ok. 2 cm, rozbij lekko, posól i popieprz. Posmaruj plastry z obu stron 1 łyżką musztardy.",
  "Rozgrzej 1 łyżeczkę oleju w garnku z grubym dnem na dużym ogniu. Obsmaż karkówkę po 3 min z każdej strony, aż się zrumieni. Wyjmij na talerz.",
  "2 cebule obierz i pokrój w cienkie piórka. W tym samym garnku na średnim ogniu smaż cebulę 8 min, mieszając, aż będzie złota.",
  "Włóż mięso z powrotem, wlej 250 ml wody, zagotuj, przykryj i duś na małym ogniu 1 godz., aż mięso będzie miękkie i będzie się rozpadać pod widelcem. Co 20 min sprawdź, czy nie brakuje płynu.",
  "W tym czasie obierz 300 g ziemniaków, pokrój w ćwiartki i gotuj w osolonej wodzie 18–20 min. Odcedź.",
  "150 g buraczków podgrzej w garnku 3–4 min. Podawaj mięso z sosem cebulowym, ziemniakami i buraczkami."
],
"Zupa fasolowa z kiełbasą i kurczakiem": [
  "60 g kiełbasy pokrój w półplasterki, 1 cebulę w drobną kostkę, 1 marchewkę w półplasterki, 150 g ziemniaków w kostkę ok. 1,5 cm, a 100 g piersi z kurczaka w kostkę ok. 1,5 cm.",
  "W garnku na średnim ogniu smaż kiełbasę 3 min, aż odda tłuszcz. Dodaj cebulę i smaż 3 min, aż się zeszkli.",
  "Wrzuć kurczaka, ziemniaki i marchew, wlej 500 ml bulionu. Zagotuj, zmniejsz ogień i gotuj pod przykryciem 20 min, aż warzywa będą miękkie, a kurczak biały w środku.",
  "250 g fasoli białej z puszki przepłucz i odcedź. Wsyp do zupy i gotuj 5 min.",
  "Wyjmij ok. 1 chochlę zupy z warzywami i zmiksuj blenderem, a potem wlej z powrotem – zupa będzie gęstsza.",
  "Dopraw 1 łyżeczką majeranku, solą i pieprzem. Spróbuj i podawaj gorącą.",
  "💡 Zupa po przestudzeniu zgęstnieje – przy odgrzewaniu dolej odrobinę bulionu lub wody. W lodówce wytrzyma 3 dni."
],
"Barszcz ukraiński z wołowiną i fasolą": [
  "150 g wołowiny opłucz, pokrój w kawałki ok. 3 cm i włóż do garnka z 1 litrem zimnej wody i ½ łyżeczki soli. Zagotuj, zbierz szumowiny łyżką i gotuj na małym ogniu pod przykryciem 50 min.",
  "W tym czasie obierz 200 g buraków i zetrzyj na tarce o grubych oczkach. 150 g ziemniaków pokrój w kostkę ok. 1,5 cm, 150 g kapusty poszatkuj, a 1 marchewkę obierz i zetrzyj.",
  "Do garnka dodaj buraki, ziemniaki, kapustę i marchew. Gotuj 20 min, aż warzywa będą miękkie.",
  "Wmieszaj 150 g fasoli (odsączonej z puszki) i 1 łyżkę koncentratu pomidorowego i gotuj 5 min. Dopraw sokiem z ½ cytryny (jeśli masz), solą i pieprzem – kwaśny składnik utrzyma kolor buraków.",
  "Spróbuj i w razie potrzeby dopraw. Nalej barszcz do miski i podawaj z 2 łyżkami śmietany.",
  "💡 Barszcz jest lepszy następnego dnia. W lodówce wytrzyma 3 dni, można go też zamrozić."
],
"Zupa grzybowa z indykiem i pęczakiem": [
  "200 g indyka pokrój w kostkę ok. 1,5 cm. 200 g pieczarek pokrój w plasterki. 1 marchewkę obierz i pokrój w półplasterki, a 200 g ziemniaków w kostkę ok. 1,5 cm.",
  "W garnku rozgrzej kilka kropel oleju na średnio-dużym ogniu. Smaż indyka z pieczarkami 7–8 min, mieszając, aż mięso zbieleje, a pieczarki oddadzą wodę i zrumienią się.",
  "Wlej 500 ml bulionu, dodaj 50 g przepłukanej kaszy pęczak i marchew. Zagotuj, zmniejsz ogień i gotuj pod przykryciem 15 min.",
  "Dodaj ziemniaki i gotuj kolejne 15 min, aż wszystkie składniki będą miękkie, a indyk zupełnie biały w środku.",
  "Wmieszaj 2 łyżki śmietany rozrobionej wcześniej z łyżką gorącej zupy. Dopraw solą i pieprzem, spróbuj i posyp natką lub koperkiem (jeśli masz)."
],
"Zupa brokułowa z kurczakiem i pestkami dyni": [
  "150 g ziemniaków obierz i pokrój w kostkę ok. 1,5 cm. 400 g brokułu rozbierz na różyczki, a łodygę obierz i pokrój w plasterki.",
  "W garnku zagotuj 500 ml bulionu. Dodaj ziemniaki i gotuj 5 min, następnie dorzuć brokuł i gotuj kolejne 10 min, aż wszystko będzie miękkie.",
  "220 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm. Wrzuć do zupy na ostatnie 10 min gotowania – mięso powinno być zupełnie białe w środku.",
  "Wyjmij łyżką ok. ¼ różyczek brokułu i połowę kurczaka i odłóż na talerz. Resztę zupy zmiksuj blenderem na gładki krem.",
  "Do zmiksowanej zupy wmieszaj 2 łyżki śmietany, dopraw solą i pieprzem i podgrzej bez gotowania. Włóż z powrotem odłożone kawałki.",
  "20 g pestek dyni uprażaj 2 min na suchej patelni, aż zaczną strzelać. Nalej zupę do miski i posyp pestkami."
],
"Zupa jarzynowa z indykiem i kaszą jaglaną": [
  "200 g indyka pokrój w kostkę ok. 1,5 cm. 300 g włoszczyzny (marchew, pietruszka, seler, por) obierz i pokrój w kostkę ok. 1 cm, a 150 g ziemniaków w kostkę ok. 1,5 cm.",
  "W garnku zagotuj 500 ml bulionu, wrzuć indyka i gotuj 5 min, zbierając szumowiny łyżką.",
  "Dodaj włoszczyznę i ziemniaki, zmniejsz ogień i gotuj pod przykryciem 15 min.",
  "50 g kaszy jaglanej przepłucz na sitku najpierw zimną, potem gorącą wodą. Wsyp do zupy razem ze 100 g groszku i gotuj kolejne 15 min, aż kasza będzie miękka, a indyk zupełnie biały w środku.",
  "Dopraw solą i pieprzem, spróbuj, a na koniec posyp posiekanym koperkiem.",
  "💡 Kasza jaglana chłonie płyn, więc po przestudzeniu zupa mocno zgęstnieje. Przy odgrzewaniu dolej wody lub bulionu."
],
"Kurczak cacciatore z oliwkami i ziemniakami": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 250 g ziemniaków pokrój w kostkę ok. 2 cm, wymieszaj z kilkoma kroplami oleju, szczyptą soli i pieprzu. Rozłóż na blasze i piecz 30 min, mieszając w połowie.",
  "220 g piersi z kurczaka pokrój na duże kawałki ok. 3 cm, posól i popieprz. 1 cebulę obierz i pokrój w piórka, a 1 paprykę w paski ok. 1 cm.",
  "Rozgrzej 1 łyżkę oliwy w szerokim garnku lub głębokiej patelni na średnio-dużym ogniu. Obsmaż kurczaka 5 min, aż się zrumieni. Wyjmij na talerz.",
  "Do garnka dodaj cebulę i paprykę i smaż 5 min. Wlej 400 g pomidorów z puszki (rozgnieć je łyżką), dodaj 30 g oliwek, 1 łyżeczkę rozmarynu, szczyptę soli i pieprzu.",
  "Włóż kurczaka z powrotem, zagotuj, przykryj i duś na małym ogniu 25 min, aż mięso będzie miękkie, a w środku nie będzie różowe. Ostatnie 5 min duś bez przykrycia, żeby sos zgęstniał.",
  "Spróbuj i dopraw solą oraz pieprzem. Podawaj z pieczonymi ziemniakami."
],
"Toskańska wołowina duszona z białą fasolą": [
  "180 g wołowiny osusz i pokrój w kostkę ok. 2 cm. Posól i popieprz. 1 cebulę obierz i posiekaj, a 1 marchewkę obierz i pokrój w półplasterki.",
  "Rozgrzej 1 łyżeczkę oliwy w garnku z grubym dnem na dużym ogniu. Obsmażaj wołowinę 5 min, mieszając, aż się zrumieni ze wszystkich stron.",
  "Dodaj cebulę i marchew, zmniejsz ogień na średni i smaż 5 min, aż cebula się zeszkli.",
  "Wlej 400 g pomidorów z puszki (rozgnieć je łyżką), dodaj 1 łyżeczkę rozmarynu, ½ łyżeczki soli i szczyptę pieprzu. Zagotuj.",
  "Przykryj i duś na najmniejszym ogniu 1 h 15 min, mieszając co 20 min i w razie potrzeby dolewając po 2–3 łyżki wody. Mięso ma się rozpadać pod widelcem.",
  "200 g fasoli białej z puszki przepłucz i dodaj do garnka na ostatnie 10 min duszenia. Spróbuj i dopraw solą oraz pieprzem.",
  "💡 Potrawa jest jeszcze lepsza na drugi dzień. Wytrzyma 3 dni w lodówce lub 2 miesiące w zamrażarce."
],
"Makaron alla Norma z mielonym indykiem": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Pół bakłażana pokrój w kostkę ok. 2 cm, wymieszaj z ½ łyżeczki oliwy i szczyptą soli i rozłóż na blasze. Piecz 20 min, mieszając w połowie, aż będzie miękki i zrumieniony.",
  "Zagotuj w dużym garnku 1,5 litra osolonej wody i ugotuj 90 g makaronu według opakowania, zwykle 9–10 min, do stanu al dente. Odcedź, zachowując pół szklanki wody z gotowania.",
  "Na patelni rozgrzej pozostałą ½ łyżeczki oliwy na średnio-dużym ogniu. Smaż 150 g mielonego mięsa z indyka 6 min, rozdrabniając grudki łyżką, aż będzie zupełnie białe.",
  "Wlej 200 g passaty, dodaj upieczonego bakłażana, ¼ łyżeczki soli, szczyptę pieprzu i oregano. Duś 10 min na małym ogniu.",
  "Wymieszaj makaron z sosem, w razie potrzeby dolej odrobinę wody z gotowania.",
  "Przełóż na talerz, na wierzchu połóż 30 g ricotty w kawałkach i porwane liście bazylii."
],
"Tagliatelle z polędwiczką wieprzową i pieczarkami": [
  "180 g polędwiczki oczyść z błon i pokrój w medaliony grubości ok. 2 cm. Posól i popieprz. 150 g pieczarek pokrój w plasterki.",
  "Zagotuj w dużym garnku 1,5 litra osolonej wody i ugotuj 100 g tagliatelle według opakowania, zwykle 8–10 min. Odcedź, zachowując pół szklanki wody z gotowania.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na dużym ogniu. Smaż medaliony po 3–4 min z każdej strony, aż się zrumienią, a w środku nie będą surowe. Przełóż na talerz i przykryj.",
  "Na tej samej patelni na średnim ogniu smaż pieczarki 6–7 min, aż odparuje woda i się zarumienią. Dopraw solą i pieprzem.",
  "Dodaj 2 łyżki śmietany i 3–4 łyżki wody z makaronu, wymieszaj i gotuj 1 min. Wmieszaj makaron i mieszaj, aż pokryje się sosem.",
  "Na makaronie ułóż medaliony i polej sokiem z talerza. Mięso w środku powinno być jasne, lekko różowawe; jeśli wolisz mocniej wysmażone, smaż je o 1–2 min dłużej."
],
"Orzo z kurczakiem, cytryną i szpinakiem": [
  "200 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. Połówkę cytryny sparz wrzątkiem, zetrzyj z niej skórkę, a potem wyciśnij sok.",
  "Rozgrzej 1 łyżeczkę oliwy w szerokim garnku na średnio-dużym ogniu. Smaż kurczaka 5 min, mieszając, aż się zrumieni.",
  "Wsyp 90 g orzo i smaż 1 min, mieszając. Wlej 300 ml bulionu, zagotuj i gotuj na średnim ogniu 10 min, często mieszając, aż orzo będzie miękkie, a płyn zgęstnieje. Kurczak ma być zupełnie biały w środku.",
  "Dodaj garść szpinaku i mieszaj 1 min, aż zwiędnie. Zdejmij z ognia.",
  "Wmieszaj 20 g startego parmezanu oraz skórkę i sok z cytryny. Dopraw solą i pieprzem i podawaj od razu."
],
"Risotto szafranowe z kurczakiem i groszkiem": [
  "200 g piersi z kurczaka pokrój w kostkę ok. 1,5 cm, posól i popieprz. 1 cebulę obierz i posiekaj w drobną kostkę. 400 ml bulionu podgrzej w osobnym garnku do gorącego i wrzuć do niego kilka nitek szafranu.",
  "Rozgrzej połowę z 1 łyżeczki masła na patelni na średnim ogniu i obsmaż kurczaka 5–6 min, aż będzie złoty i biały w środku. Przełóż na talerz.",
  "W szerokim garnku rozgrzej resztę masła na średnim ogniu i zeszklij cebulę 3 min. Dodaj 80 g ryżu arborio i smaż 1 min, mieszając, aż ziarna staną się szkliste.",
  "Wlewaj gorący bulion szafranowy po 1 chochli, mieszając. Dolewaj kolejną porcję dopiero wtedy, gdy ryż wchłonie poprzednią. Całość zajmie ok. 18 min.",
  "Na ostatnie 3 min dodaj 100 g groszku. Gotowe risotto powinno być kremowe i lekko płynne, a ziarna miękkie, ale z lekkim oporem.",
  "Wmieszaj kurczaka i 20 g startego parmezanu, dopraw solą i pieprzem, przykryj na 2 min i podawaj od razu.",
  "💡 Risotto trzeba jeść od razu – po kilku minutach gęstnieje. Jeśli zrobi się zbyt zwarte, wmieszaj łyżkę gorącej wody."
],
"Lasagne z kurczakiem, szpinakiem i beszamelem": [
  "Rozgrzej piekarnik do 180°C (góra-dół). 200 g piersi z kurczaka posiekaj bardzo drobno lub zmiel w robocie kuchennym. Posól i popieprz.",
  "Rozgrzej kilka kropel oleju na patelni na średnim ogniu i smaż kurczaka 5–6 min, rozdrabniając grudki, aż będzie zupełnie biały. Dodaj 200 g passaty, szczyptę oregano, soli i pieprzu i duś 10 min.",
  "Beszamel: w małym garnku rozmieszaj 1 łyżkę mąki z kilkoma łyżkami z 150 ml zimnego mleka na gładką pastę, a potem wlej resztę mleka. Podgrzewaj na średnim ogniu, ciągle mieszając trzepaczką, 4–5 min, aż sos zgęstnieje. Dopraw solą, pieprzem i szczyptą gałki muszkatołowej.",
  "100 g szpinaku wrzuć na patelnię na średnim ogniu na 1–2 min, aż zwiędnie. Odciśnij, posiekaj i wmieszaj do beszamelu.",
  "W małym naczyniu żaroodpornym ułóż warstwę sosu mięsnego, płaty z 70 g makaronu lasagne (połam je, żeby pasowały) i beszamel. Powtórz warstwy, kończąc beszamelem.",
  "Posyp wierzch 40 g startej mozzarelli. Przykryj folią i piecz 25 min, potem zdejmij folię i piecz jeszcze 10 min, aż wierzch się zarumieni.",
  "Odstaw lasagne na 10 min przed krojeniem – wtedy się ścina i nie rozpada."
]
});
Object.assign(KROKI_PELNE, {
"Gnocchi zapiekane z mielonym indykiem i mozzarellą": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 1 cebulę obierz i posiekaj w drobną kostkę.",
  "Rozgrzej kilka kropel oleju w szerokiej patelni na średnim ogniu. Zeszklij cebulę 3 min, dodaj 150 g mielonego mięsa z indyka i smaż 6 min, rozdrabniając grudki łyżką, aż mięso będzie zupełnie białe.",
  "Wlej 200 g passaty, dopraw ¼ łyżeczki soli, szczyptą pieprzu i oregano. Duś na małym ogniu 10 min, aż sos lekko zgęstnieje.",
  "Zagotuj osoloną wodę i wrzuć 200 g gnocchi. Gotuj 2 min, do momentu wypłynięcia. Odcedź i wymieszaj z sosem.",
  "Przełóż do małego naczynia żaroodpornego i posyp 50 g mozzarelli pokrojonej w kostkę lub startej.",
  "Zapiekaj 15 min na środkowej półce, aż ser się rozpuści i zarumieni. Posyp porwanymi liśćmi bazylii i podawaj od razu."
],
"Cannelloni z mielonym indykiem i szpinakiem": [
  "Rozgrzej piekarnik do 190°C (góra-dół). 1 cebulę obierz i posiekaj w drobną kostkę.",
  "Na patelni rozgrzej kilka kropel oleju na średnim ogniu. Zeszklij cebulę 3 min, dodaj 180 g mielonego mięsa z indyka i smaż 6 min, rozdrabniając grudki, aż będzie zupełnie białe. Dopraw solą i pieprzem.",
  "Dodaj 100 g szpinaku i duś 2 min, aż zwiędnie. Odparuj nadmiar płynu i ostudź farsz 5 min.",
  "Nadziewaj farszem 80 g surowych rurek cannelloni, używając łyżeczki, i układaj je w jednej warstwie w naczyniu żaroodpornym.",
  "Zalej 200 g passaty rozrzedzonej 50 ml wody, z dodatkiem szczypty soli i oregano. Wszystkie rurki muszą być przykryte sosem, żeby zmiękły.",
  "Posyp 40 g startej mozzarelli. Szczelnie przykryj folią i piecz 30 min, potem zdejmij folię i piecz jeszcze 10 min, aż ser się zarumieni, a makaron będzie miękki."
],
"Makaron alla genovese z wołowiną duszoną w cebuli": [
  "Osusz 170 g wołowiny i pokrój w duże kawałki ok. 4 cm. Posól i popieprz. 250 g cebuli obierz i pokrój w cienkie piórka.",
  "Rozgrzej 1 łyżeczkę oliwy w garnku z grubym dnem na średnio-dużym ogniu. Obsmaż mięso 5 min, aż się zrumieni. Wyjmij na talerz.",
  "Do garnka wsyp cebulę, wlej 100 ml wody i dodaj ½ łyżeczki soli. Wymieszaj i połóż mięso na wierzchu.",
  "Przykryj i duś na najmniejszym ogniu 1 h 30 min, mieszając co 20 min i w razie potrzeby dolewając po łyżce wody. Cebula ma się rozpaść w gęsty, złoty sos, a mięso łatwo rozdzielać widelcem.",
  "W tym czasie ugotuj 80 g makaronu (np. ziti lub penne) w osolonej wodzie według opakowania, zwykle 10–12 min. Odcedź, zachowując odrobinę wody z gotowania.",
  "Rozdrobnij mięso widelcem w sosie, wymieszaj z makaronem i posyp 15 g startego parmezanu. Dopraw pieprzem.",
  "💡 Danie smakuje jeszcze lepiej po dniu w lodówce. Sos z mięsem można zamrozić osobno do 2 miesięcy."
],
"Pappardelle z ragu z wieprzowiny": [
  "180 g łopatki wieprzowej pokrój w kostkę ok. 2 cm. Posól i popieprz. 1 cebulę obierz i posiekaj, a 1 marchewkę obierz i zetrzyj na tarce o grubych oczkach.",
  "Rozgrzej kilka kropel oleju w garnku z grubym dnem na średnio-dużym ogniu. Obsmażaj mięso 5–6 min, aż będzie zrumienione. Dodaj cebulę i marchew i smaż 5 min.",
  "Wlej 200 g passaty i 200 ml wody, dopraw ½ łyżeczki soli, pieprzem i szczyptą oregano. Zagotuj.",
  "Przykryj i duś na najmniejszym ogniu 1 h 30 min, mieszając co 20 min. Mięso ma być miękkie, a sos gęsty. Jeśli sos jest zbyt rzadki, ostatnie 10 min gotuj bez pokrywki.",
  "Rozdrobnij mięso dwoma widelcami wprost w sosie.",
  "Ugotuj 90 g pappardelle w osolonym wrzątku według opakowania, zwykle 8–10 min. Odcedź i wymieszaj z ragu. Posyp 15 g startego parmezanu.",
  "💡 Ragu możesz ugotować na zapas i zamrozić do 2 miesięcy – wystarczy tylko ugotować świeży makaron."
],
"Kurczak parmigiana z mozzarellą i spaghetti": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 200 g piersi z kurczaka przekrój poziomo na 2 cienkie płaty (grubość ok. 1 cm). Posól i popieprz.",
  "Przygotuj dwa talerze: na jednym roztrzepane widelcem 1 jajko, na drugim 20 g bułki tartej. Obtocz płaty najpierw w jajku, potem w bułce, dociskając.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż kurczaka po 2 min z każdej strony, tylko do zrumienienia.",
  "Ułóż płaty w małym naczyniu żaroodpornym. Polej 200 g passaty wymieszanej ze szczyptą soli, pieprzu i oregano i posyp 40 g mozzarelli w plasterkach.",
  "Piecz 20 min, aż ser się rozpuści i lekko zarumieni, a kurczak będzie zupełnie biały w środku.",
  "W tym czasie ugotuj 60 g spaghetti w osolonym wrzątku według opakowania, zwykle 9–10 min, i odcedź. Podawaj z kurczakiem."
],
"Tagliata wołowa z rukolą, parmezanem i pieczonymi ziemniakami": [
  "Rozgrzej piekarnik do 200°C (góra-dół). 250 g ziemniaków pokrój w ćwiartki, wymieszaj z ½ łyżki oliwy, szczyptą soli i pieprzu. Rozłóż na blasze i piecz 30 min, mieszając w połowie.",
  "Wyjmij 180 g steku z lodówki 20 min wcześniej. Osusz go, posól i popieprz.",
  "Rozgrzej patelnię na bardzo dużym ogniu. Smaż stek 3 min z każdej strony dla średnio wysmażonego mięsa (grubszy dłużej). Przełóż na talerz i odstaw na 5 min.",
  "W tym czasie przekrój 100 g pomidorków koktajlowych na połówki, a 15 g parmezanu zetrzyj na wiórki albo ostruż obieraczką.",
  "Stek pokrój w cienkie plastry w poprzek włókien.",
  "Na talerzu ułóż garść rukoli, pomidorki i plastry mięsa. Skrop ½ łyżki oliwy i posyp wiórkami parmezanu. Podawaj z pieczonymi ziemniakami."
],
"Czerwone curry tajskie z kurczakiem i batatem": [
  "Przepłucz 60 g ryżu jaśminowego. Włóż do garnka ze 100 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 12 min. Odstaw pod przykryciem na 5 min.",
  "200 g piersi z kurczaka pokrój w kostkę ok. 2 cm. 150 g batatów obierz i pokrój w kostkę ok. 1,5 cm. 1 paprykę umyj, usuń gniazdo nasienne i pokrój w paski.",
  "W garnku na średnim ogniu smaż 1 łyżkę pasty curry 1 min, aż zacznie pachnieć. Wlej 80 ml mleka kokosowego i 100 ml wody i wymieszaj.",
  "Dodaj bataty i gotuj 10 min na małym ogniu pod przykryciem, aż zaczną mięknąć.",
  "Wrzuć kurczaka i paprykę i gotuj 8 min, aż kurczak będzie zupełnie biały w środku, a bataty miękkie. Dopraw szczyptą soli.",
  "Ryż rozluźnij widelcem i podawaj z curry."
],
"Panang curry z wieprzowiną i orzeszkami": [
  "Przepłucz 60 g ryżu jaśminowego. Ugotuj w 100 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "180 g schabu pokrój w cienkie paski ok. 5 mm. 1 paprykę pokrój w paski. 15 g orzeszków ziemnych posiekaj grubo.",
  "W garnku lub woku na średnim ogniu smaż 1 łyżkę pasty curry z 1 łyżką mleka kokosowego (z 70 ml) 1 min, aż zacznie pachnieć.",
  "Dodaj schab i smaż 3 min, mieszając, aż zmieni kolor.",
  "Wlej resztę mleka kokosowego i 50 ml wody, dodaj paprykę. Duś 5 min, aż mięso będzie miękkie, a papryka lekko chrupiąca.",
  "Posyp orzeszkami i podawaj z ryżem."
],
"Massaman curry z wołowiną i ziemniakami": [
  "Osusz 180 g wołowiny i pokrój w kostkę ok. 2 cm. 200 g ziemniaków obierz i pokrój w kostkę ok. 2,5 cm. 1 cebulę obierz i pokrój w ćwiartki.",
  "W garnku z grubym dnem na średnim ogniu smaż 1 łyżkę pasty curry 1 min, aż zacznie pachnieć. Dodaj wołowinę i obsmażaj 5 min, mieszając.",
  "Wlej 80 ml mleka kokosowego i 250 ml wody, zagotuj, zmniejsz ogień na najmniejszy i duś pod przykryciem 1 godz., aż mięso będzie prawie miękkie.",
  "Dodaj ziemniaki i cebulę, przykryj i gotuj 20 min, aż ziemniaki będą miękkie, a sos zgęstnieje. Dopraw szczyptą soli.",
  "15 g orzeszków ziemnych posiekaj i posyp curry tuż przed podaniem.",
  "💡 Curry smakuje jeszcze lepiej po nocy w lodówce. Przy odgrzewaniu dolej łyżkę wody, bo sos gęstnieje."
],
"Larb z mielonego kurczaka z ryżem i ogórkiem": [
  "Przepłucz 80 g ryżu. Włóż do garnka ze 160 ml wody i szczyptą soli, zagotuj, przykryj, zmniejsz ogień na najmniejszy i gotuj 12 min. Odstaw pod przykryciem na 5 min.",
  "1 czerwoną cebulę obierz i pokrój w cienkie półplasterki. 1 ogórek pokrój w plastry grubości ok. 5 mm. Garść liści mięty posiekaj grubo. Limonkę umyj i wyciśnij z niej sok.",
  "Rozgrzej suchą patelnię z powłoką nieprzywierającą na średnio-dużym ogniu. Wrzuć 250 g mielonego kurczaka i smaż 6–7 min, rozdrabniając grudki łyżką, aż mięso będzie zupełnie białe i lekko zrumienione.",
  "Zdejmij patelnię z ognia i odstaw na 1 min. Wmieszaj 1 łyżkę sosu rybnego, sok z limonki i szczyptę pieprzu.",
  "Dodaj cebulę i miętę i wymieszaj. Spróbuj – larb ma być słono-kwaśny i świeży.",
  "Podawaj larb na ryżu, a obok ułóż plastry ogórka."
],
"Kurczak z bazylią po tajsku z jajkiem sadzonym": [
  "Przepłucz 70 g ryżu jaśminowego i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "Posiekaj 200 g piersi z kurczaka ostrym nożem na bardzo drobne kawałki ok. 5 mm. 1 papryczkę chili posiekaj drobno (usuń nasiona, jeśli wolisz łagodniej), 1 paprykę pokrój w paski. Garść bazylii zerwij z łodyg.",
  "Rozgrzej ½ łyżki oleju w woku lub dużej patelni na dużym ogniu. Smaż kurczaka z chili i szczyptą czosnku granulowanego 5 min, mieszając, aż mięso będzie zupełnie białe.",
  "Dodaj paprykę i smaż 2 min. Wlej 1 łyżkę sosu rybnego i mieszaj 1 min.",
  "Zdejmij z ognia i wmieszaj bazylię – wystarczy, że zwiędnie od ciepła.",
  "Na drugiej patelni rozgrzej ½ łyżki oleju na dużym ogniu i wbij jajko. Smaż 2 min, polewając białko gorącym olejem łyżką, aż będzie chrupiące, a żółtko płynne.",
  "Na talerzu ułóż ryż, kurczaka, a na wierzchu jajko sadzone."
],
"Kurczak generała Tso z ryżem i brokułem": [
  "Przepłucz 70 g ryżu i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "150 g brokułu rozbierz na różyczki i ugotuj w osolonym wrzątku 4–5 min lub na parze, aż będą jasnozielone i lekko jędrne. Odcedź.",
  "220 g piersi z kurczaka pokrój w kostkę ok. 2 cm i osusz. Obtocz w 1 łyżce mąki ze szczyptą soli i pieprzu.",
  "Sos: w miseczce wymieszaj 2 łyżki sosu sojowego, 1 łyżkę miodu, 2 łyżki wody, 1 łyżeczkę octu (jeśli masz) i szczyptę chili w płatkach.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż będzie złoty, a w środku zupełnie biały.",
  "Wlej sos, zmniejsz ogień i gotuj 2 min, mieszając, aż sos zgęstnieje i oblepi mięso. Podawaj od razu z ryżem i brokułem."
],
"Wieprzowina mu shu z kapustą, jajkiem i ryżem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "Roztrzep 2 jajka ze szczyptą soli. Na patelni z powłoką nieprzywierającą rozgrzej kilka kropel oleju na średnim ogniu, wlej jajka i smaż 1–2 min, aż się zetną w cienki omlet. Zwiń, ostudź i pokrój w paski.",
  "170 g schabu pokrój w cienkie paski. 200 g kapusty pekińskiej pokrój w paski ok. 1 cm, a 100 g pieczarek w plasterki.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni na dużym ogniu. Smaż schab 4 min, mieszając, aż będzie zrumieniony, a w środku biały.",
  "Dodaj kapustę i pieczarki i smaż 4 min, aż kapusta zmięknie, a pieczarki się zrumienią.",
  "Wmieszaj 2 łyżki sosu hoisin i paski omletu i podgrzewaj 1 min. Podawaj z ryżem."
],
"Bakłażan po syczuańsku z mielonym indykiem i ryżem": [
  "Przepłucz 70 g ryżu i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "1 bakłażan pokrój w słupki grubości ok. 1,5 cm i długości 5 cm. 2 ząbki czosnku obierz i posiekaj drobno.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni na średnio-dużym ogniu. Smaż bakłażana 8 min, mieszając, aż się zrumieni i zmięknie. Przełóż na talerz.",
  "Na tej samej patelni rozgrzej drugą łyżeczkę oleju, dodaj 180 g mielonego indyka i smaż 5 min, rozdrabniając grudki, aż będzie zupełnie biały. Dodaj czosnek na 30 sekund.",
  "Sos: wymieszaj 2 łyżki sosu sojowego, 1 łyżkę sosu chili, 1 łyżeczkę miodu i 3 łyżki wody. Wlej na patelnię, dodaj bakłażana i duś 3 min, aż sos zgęstnieje. Podawaj gorące, z ryżem."
],
"Kurczak czosnkowo-imbirowy z pak choi i ryżem": [
  "Przepłucz 70 g ryżu i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "220 g piersi z kurczaka pokrój w paski ok. 1 cm. 3 ząbki czosnku posiekaj drobno, 1 łyżkę imbiru zetrzyj. 200 g pak choi umyj i przekrój wzdłuż na połówki.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na dużym ogniu. Smaż kurczaka 5 min, mieszając, aż będzie złoty.",
  "Dodaj czosnek, imbir i pak choi. Smaż 3 min, aż łodygi lekko zmiękną, a liście zwiędną.",
  "Wlej 2 łyżki sosu sojowego wymieszane z 1 łyżeczką miodu i 2 łyżkami wody, wymieszaj i gotuj 1 min. Kurczak ma być zupełnie biały w środku. Podawaj od razu z ryżem."
],
"Wołowina po mongolsku z ryżem": [
  "Przepłucz 70 g ryżu i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "180 g rostbefu pokrój w cienkie paski ok. 5 mm w poprzek włókien. Obtocz w 1 łyżce mąki, strząsając nadmiar.",
  "Sos: wymieszaj 2 łyżki sosu sojowego, 1 łyżeczkę miodu, 3 łyżki wody i ¼ łyżeczki czosnku granulowanego. Szczypiorek posiekaj.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na bardzo dużym ogniu. Smaż wołowinę partiami w jednej warstwie po 1–2 min, aż się zrumieni. Przełóż na talerz, dolej drugą łyżeczkę oleju i usmaż resztę mięsa.",
  "Włóż całe mięso na patelnię, wlej sos i gotuj 1–2 min, mieszając, aż zgęstnieje i oblepi mięso.",
  "Posyp szczypiorkiem i podawaj z ryżem."
],
"Mie goreng z krewetkami i kapustą pekińską": [
  "Ugotuj 80 g makaronu jajecznego w osolonym wrzątku według opakowania, zwykle 4–5 min. Odcedź i przelej zimną wodą.",
  "Jeśli krewetki są mrożone, rozmroź je i osusz. 150 g kapusty pekińskiej pokrój w paski ok. 1 cm, a 1 marchewkę w cienkie słupki.",
  "Rozgrzej 1 łyżkę oleju w woku lub dużej patelni na dużym ogniu. Smaż 200 g krewetek 2 min, aż będą różowe. Odłóż na talerz.",
  "Wrzuć kapustę i marchew i smaż 3 min, mieszając.",
  "Przesuń warzywa na bok, wbij 1 jajko i mieszaj 30 sekund, aż się zetnie, a potem wymieszaj z warzywami.",
  "Dodaj makaron, krewetki i 2 łyżki sosu sojowego i smaż 2 min, mieszając. Podawaj od razu."
],
"Rendang wołowy z ryżem i fasolką": [
  "Osusz 200 g wołowiny i pokrój w kostkę ok. 2,5 cm. 1 cebulę obierz i zmiksuj blenderem z 1 łyżką pasty curry i 3 łyżkami wody na gładką pastę.",
  "W garnku z grubym dnem rozgrzej kilka kropel oleju na średnim ogniu. Smaż pastę 5 min, mieszając, aż zacznie pachnieć i zgęstnieje.",
  "Dodaj wołowinę i obsmażaj 5 min, mieszając. Wlej 60 ml mleka kokosowego i 200 ml wody, dopraw szczyptą soli.",
  "Zagotuj, zmniejsz ogień na najmniejszy, przykryj i duś 1 h 30 min, mieszając co 20 min.",
  "Odkryj garnek, zwiększ ogień na średni i gotuj 10–15 min, mieszając, aż sos odparuje i oblepi mięso, a mięso będzie miękkie.",
  "W tym czasie ugotuj 60 g ryżu w 120 ml wody pod przykryciem 12 min. 100 g fasolki szparagowej oczyść z końcówek, gotuj w osolonym wrzątku 6–8 min i odcedź. Podawaj wszystko razem.",
  "💡 Rendang jest najlepszy po nocy w lodówce, kiedy smaki się przegryzą. Wytrzyma 3 dni, można go zamrozić."
],
"Katsu curry z kurczakiem i ryżem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "Rozgrzej piekarnik do 200°C (góra-dół). 1 marchewkę i 100 g ziemniaków obierz i pokrój w kostkę ok. 1 cm. Gotuj w 250 ml wody 15 min, aż będą miękkie. Dodaj 1 łyżeczkę curry i zmiksuj blenderem na gęsty sos, w razie potrzeby dolewając wody.",
  "200 g piersi z kurczaka przekrój poziomo na 2 cienkie płaty i rozbij tłuczkiem. Posól i popieprz.",
  "Obtocz płaty w roztrzepanym 1 jajku, a potem w 20 g bułki tartej. Rozgrzej 2 łyżeczki oleju na patelni na średnio-dużym ogniu i smaż po 2 min z każdej strony do zrumienienia.",
  "Przełóż kotlety na blachę i dopiecz 10 min, aż w środku nie będą różowe.",
  "Pokrój kotlet w paski. Podawaj z ryżem i polej sosem curry."
],
"Oyakodon – kurczak z jajkiem na ryżu": [
  "Przepłucz 80 g ryżu i ugotuj w 160 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "1 cebulę obierz i pokrój w cienkie piórka. 200 g piersi z kurczaka pokrój w kawałki ok. 2 cm.",
  "W małej patelni lub garnku zagotuj 120 ml wody, 2 łyżki sosu sojowego i 1 łyżeczkę miodu. Wrzuć cebulę i kurczaka i gotuj na średnim ogniu 8 min, aż mięso będzie zupełnie białe w środku, a cebula miękka.",
  "Roztrzep 2 jajka widelcem, ale nie na gładko. Wlej je równomiernie na kurczaka, zmniejsz ogień na mały, przykryj i gotuj 2 min, aż jajka lekko się zetną, ale będą jeszcze kremowe.",
  "Ryż przełóż do miski, a na wierzch wyłóż kurczaka z jajkiem i sosem z patelni."
],
"Gyudon – wołowina z cebulą na ryżu": [
  "Przepłucz 80 g ryżu i ugotuj w 160 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "W tym czasie wrzuć 1 jajko do wrzącej wody i gotuj 6 min na miękko. Zalej zimną wodą i obierz.",
  "180 g wołowiny pokrój w bardzo cienkie plastry (łatwiej, gdy mięso jest lekko podmrożone). 1 cebulę obierz i pokrój w piórka.",
  "W patelni zagotuj 120 ml wody z 2 łyżkami sosu sojowego i 1 łyżeczką miodu. Wrzuć cebulę i gotuj 5 min, aż zmięknie.",
  "Dodaj wołowinę, rozdzielając plastry, i gotuj 3 min, aż straci różowy kolor.",
  "Ryż nałóż do miski, na wierzch połóż wołowinę z cebulą i sosem, a na to jajko na miękko przekrojone na połówki."
],
"Yaki udon z wieprzowiną i kapustą": [
  "Ugotuj 80 g makaronu udon według opakowania, zwykle 2–3 min dla świeżego lub 8–10 min dla suszonego. Odcedź.",
  "200 g schabu pokrój w cienkie paski. 200 g kapusty poszatkuj cienko, a 1 marchewkę obierz i pokrój w cienkie słupki.",
  "Rozgrzej 1 łyżeczkę oleju w woku lub dużej patelni na dużym ogniu. Smaż schab 4 min, mieszając, aż będzie zrumieniony, a w środku biały.",
  "Dodaj kapustę i marchew i smaż 4 min, aż kapusta lekko zmięknie, ale zostanie chrupiąca.",
  "Wmieszaj makaron i 2 łyżki sosu sojowego i smaż 2 min, mieszając. Dopraw pieprzem i podawaj od razu."
],
"Tonkatsu z surówką z kapusty i ryżem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "180 g schabu rozbij tłuczkiem między folią na grubość ok. 1 cm. Natnij brzegi, żeby mięso się nie zwijało. Posól i popieprz.",
  "Obtocz mięso najpierw w roztrzepanym 1 jajku, potem w 20 g bułki tartej, dociskając.",
  "Rozgrzej 2 łyżeczki oleju na patelni na średnim ogniu. Smaż kotlet 4 min z każdej strony, aż będzie złoty, a w środku nie będzie różowy. Odsącz na ręczniku papierowym.",
  "150 g kapusty poszatkuj bardzo cienko i skrop kilkoma kroplami octu lub soku z cytryny (jeśli masz).",
  "Kotlet pokrój w paski szerokości ok. 2 cm i podawaj z ryżem i kapustą."
],
"Dakgalbi – pikantny kurczak z kapustą i batatem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "200 g piersi z kurczaka pokrój w kawałki ok. 2 cm. Wymieszaj z marynatą z 1 łyżki sosu sriracha, 2 łyżek sosu sojowego i 1 łyżeczki miodu. Odstaw na 10 min.",
  "150 g batatów obierz i pokrój w plastry grubości ok. 5 mm. 200 g kapusty pokrój w kawałki ok. 3 cm.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na średnim ogniu. Smaż bataty 5 min, mieszając, aż zaczną mięknąć.",
  "Dodaj kurczaka z marynatą i kapustę. Smaż 10 min, często mieszając, aż kurczak będzie zupełnie biały w środku, bataty miękkie, a sos lekko skarmelizowany. Podawaj gorące, z ryżem."
],
"Japchae z wołowiną i warzywami": [
  "Namocz lub ugotuj 60 g makaronu ryżowego według opakowania, zwykle 5–8 min. Odcedź i przelej zimną wodą.",
  "150 g wołowiny pokrój w cienkie paski i wymieszaj z 1 łyżką sosu sojowego. 1 marchewkę pokrój w cienkie słupki, 1 paprykę w paski, a 100 g pieczarek w plasterki.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu. Smaż wołowinę 3–4 min, aż się zrumieni. Przełóż na talerz.",
  "Na tej samej patelni smaż marchew, paprykę i pieczarki 4 min, mieszając. Dodaj garść szpinaku na ostatnie 30 sekund, aż zwiędnie.",
  "Roztrzep 1 jajko, usmaż cienki omlet na patelni z kilkoma kroplami oleju, zwiń i pokrój w paski.",
  "Do patelni dodaj makaron, wołowinę, 1 łyżkę sosu sojowego i kilka kropel oleju sezamowego (jeśli masz) i smaż 2 min. Na wierzch połóż paski omletu."
],
"Pho bo – zupa z wołowiną i makaronem ryżowym": [
  "W garnku zagotuj 500 ml bulionu z 1 anyżkiem gwiazdkowatym, kawałkiem laski cynamonu i 3 plasterkami imbiru. Gotuj na małym ogniu pod przykryciem 15 min.",
  "70 g makaronu ryżowego ugotuj według opakowania, zwykle 3–5 min. Odcedź i przełóż do miski.",
  "180 g polędwicy wołowej pokrój w bardzo cienkie plastry (łatwiej, gdy mięso jest lekko podmrożone). Ułóż je na makaronie.",
  "Z bulionu wyjmij przyprawy. Wmieszaj 1 łyżkę sosu rybnego i szczyptę pieprzu, a bulion doprowadź do mocnego wrzenia.",
  "Zalej makaron i wołowinę wrzącym bulionem. Cienkie plastry ścinają się od gorąca w kilkadziesiąt sekund.",
  "Dodaj garść kiełków, kolendrę i sok z limonki. Jedz od razu, póki zupa jest gorąca."
],
"Butter chicken z ryżem basmati": [
  "220 g piersi z kurczaka pokrój w kostkę ok. 2,5 cm. Wymieszaj ze 100 g jogurtu, 1 łyżeczką garam masala, ¼ łyżeczki soli i szczyptą pieprzu. Odstaw na 15 min.",
  "Przepłucz 70 g ryżu basmati i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "Rozpuść 10 g masła na patelni na średnio-dużym ogniu. Obsmaż kurczaka razem z marynatą 5 min, mieszając.",
  "Wlej 200 g passaty, zmniejsz ogień i duś 10 min, aż kurczak będzie zupełnie biały w środku, a sos zgęstnieje.",
  "Wmieszaj 2 łyżki śmietany i podgrzewaj 1 min, nie gotując. Dopraw solą i pieprzem. Podawaj z ryżem."
],
"Kurczak korma z migdałami i ryżem": [
  "Przepłucz 70 g ryżu basmati i ugotuj w 140 ml wody ze szczyptą soli pod przykryciem na najmniejszym ogniu 12 min, a potem odstaw na 5 min.",
  "1 cebulę obierz i posiekaj. 15 g migdałów zmiel w moździerzu lub posiekaj bardzo drobno. 220 g piersi z kurczaka pokrój w kostkę ok. 2 cm.",
  "Rozgrzej kilka kropel oleju na patelni na średnim ogniu. Zeszklij cebulę 4 min, dodaj 1 łyżeczkę curry i smaż 30 sekund.",
  "Dodaj kurczaka i smaż 5 min, mieszając.",
  "Wlej 50 ml mleka kokosowego i 100 g jogurtu, dodaj migdały i szczyptę soli. Duś na małym ogniu 10 min, aż kurczak będzie zupełnie biały w środku. Nie gotuj na dużym ogniu, żeby jogurt się nie zważył. Podawaj z ryżem."
],
"Rogan josh z jagnięciną i ryżem": [
  "Osusz 200 g jagnięciny i pokrój w kostkę ok. 2,5 cm. 1 cebulę obierz i pokrój w cienkie piórka.",
  "Rozgrzej kilka kropel oleju w garnku z grubym dnem na średnim ogniu. Smaż cebulę 10 min, mieszając, aż będzie ciemnozłota.",
  "Dodaj 1 łyżeczkę garam masala, ½ łyżeczki papryki słodkiej i szczyptę soli i smaż 30 sekund. Wrzuć jagnięcinę i obsmażaj 5 min.",
  "Wlej 150 g passaty i 100 ml wody, zagotuj. Zmniejsz ogień na najmniejszy, przykryj i duś 1 h 15 min, aż mięso będzie miękkie.",
  "W tym czasie przepłucz 60 g ryżu basmati i ugotuj w 120 ml wody ze szczyptą soli pod przykryciem 12 min. Odstaw na 5 min.",
  "Zdejmij garnek z ognia na 2 min, wmieszaj 50 g jogurtu. Dopraw solą i pieprzem i podawaj z ryżem.",
  "💡 Nie dodawaj jogurtu do wrzącego sosu, bo się zważy. Danie wytrzyma 3 dni w lodówce."
]
});
Object.assign(KROKI_PELNE, {
"Keema matar – mielona wołowina z groszkiem i naan": [
  "Cebulę obierz i posiekaj w drobną kostkę. Jeśli 150 g groszku jest mrożone, zalej je wrzątkiem na 2 min i odcedź; groszek świeży lub z puszki wystarczy odsączyć na sitku.",
  "Rozgrzej szeroką patelnię lub płaski garnek na średnim ogniu i skrop go kilkoma kroplami oleju. Wsyp cebulę i smaż 5 min, często mieszając, aż się zeszkli i lekko zezłoci.",
  "Dodaj 180 g mielonej wołowiny, zwiększ ogień na duży i smaż 6–7 min, rozbijając grudki łopatką, aż mięso straci różowy kolor i zacznie się rumienić.",
  "Wsyp 1 łyżeczkę garam masala, ½ łyżeczki czosnku granulowanego, ¼ łyżeczki soli i szczyptę pieprzu. Smaż 30 sekund, mieszając, aż przyprawy zaczną pachnieć, ale się nie przypalą.",
  "Dodaj 200 g pomidorów z puszki i rozgnieć je łyżką. Zmniejsz ogień na mały i duś 15 min bez przykrycia, od czasu do czasu mieszając, aż sos wyraźnie zgęstnieje i oblepi mięso.",
  "Wmieszaj groszek i gotuj jeszcze 5 min, aż będzie ciepły i miękki. Spróbuj i dopraw solą.",
  "Naan podgrzej na suchej patelni po 1 min z każdej strony albo 3 min w piekarniku nagrzanym do 180°C. Nałóż keemę na talerz i podawaj z ciepłym naanem do maczania.",
  "💡 Keema smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku wytrzyma 3 dni w lodówce i dobrze znosi mrożenie."
],
"Kurczak madras z ryżem basmati i szpinakiem": [
  "Przepłucz 80 g ryżu basmati na sitku, aż woda będzie prawie przejrzysta. Wsyp do garnka ze 160 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na najmniejszy i gotuj pod przykryciem 12 min. Odstaw przykryty na 5 min.",
  "W tym czasie obierz cebulę i posiekaj ją w drobną kostkę. 220 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm.",
  "Rozgrzej 1 łyżkę oleju w szerokiej patelni lub garnku na średnim ogniu. Dodaj cebulę i smaż 4 min, aż się zeszkli.",
  "Wsyp 1 łyżkę curry oraz szczyptę chili w proszku i smaż 1 min, ciągle mieszając, aż przyprawy intensywnie zapachną.",
  "Dodaj kurczaka i smaż 3 min, aż ze wszystkich stron zbieleje. Wlej 200 g pomidorów z puszki, rozgnieć je łyżką i dopraw ¼ łyżeczki soli.",
  "Zmniejsz ogień na mały i duś 15 min, mieszając co kilka minut. Kurczak jest gotowy, gdy w środku nie ma różowego, a sos zgęstnieje; jeśli jest za gęsty, dolej 2–3 łyżki wody.",
  "Wmieszaj garść szpinaku i gotuj 1–2 min, aż zwiędnie. Spróbuj i dopraw solą. Ryż rozluźnij widelcem i podawaj z kurczakiem w sosie.",
  "💡 Ostrość regulujesz ilością chili – zacznij od szczypty, a więcej dodaj na końcu, jeśli lubisz pikantnie."
],
"Wieprzowina vindaloo z ziemniakami i ryżem": [
  "Osusz 200 g łopatki wieprzowej i pokrój w kostkę ok. 2 cm. Wymieszaj w misce z 1 łyżką octu, 1 łyżeczką curry, szczyptą chili w proszku, ½ łyżeczki czosnku granulowanego i ¼ łyżeczki soli. Odstaw na 15 min.",
  "W tym czasie obierz cebulę i pokrój ją w półpiórka. 200 g ziemniaków obierz i pokrój w kostkę ok. 2 cm, a następnie zalej wodą, żeby nie ciemniały.",
  "Rozgrzej szeroki garnek z grubym dnem na średnim ogniu, skrop kilkoma kroplami oleju i wsyp cebulę. Smaż 8 min, często mieszając, aż będzie złota i miękka.",
  "Dodaj zamarynowane mięso i obsmażaj 5 min, mieszając, aż ze wszystkich stron zmieni kolor.",
  "Wlej 200 g pomidorów z puszki i 100 ml wody, rozgnieć pomidory łyżką. Zagotuj, przykryj, zmniejsz ogień na mały i duś 35 min, od czasu do czasu mieszając.",
  "Dodaj odsączone ziemniaki. Jeśli sos jest zbyt gęsty, dolej odrobinę wody, i gotuj pod przykryciem kolejne 20 min, aż ziemniaki i mięso będą miękkie, a sos gęsty.",
  "W tym czasie przepłucz 60 g ryżu i ugotuj go według opakowania, zwykle 12–15 min. Spróbuj sosu i dopraw solą.",
  "Podawaj mięso z ziemniakami na ryżu.",
  "💡 Vindaloo jest lepsze następnego dnia, gdy smaki się przegryzą. W lodówce przechowasz je 3 dni."
],
"Biryani z kurczakiem i migdałami": [
  "Pokrój 220 g piersi z kurczaka w kostkę ok. 2,5 cm. Wymieszaj z 100 g jogurtu naturalnego, 1 łyżeczką garam masala i ¼ łyżeczki soli. Odstaw na 10–15 min, a w tym czasie przygotuj resztę.",
  "Cebulę obierz i pokrój w cienkie półpiórka. Rozgrzej 1 łyżeczkę oleju w szerokim garnku z pokrywką na średnim ogniu i smaż cebulę 8 min, często mieszając, aż się zrumieni. Połowę cebuli odłóż na talerz do posypania.",
  "Do garnka z resztą cebuli dodaj kurczaka razem z marynatą. Smaż 8 min, mieszając, aż mięso zbieleje, a sos lekko zgęstnieje.",
  "W drugim garnku zagotuj 1 litr osolonej wody i wsyp 80 g przepłukanego ryżu basmati. Gotuj 5 min, aż ziarna będą miękkie na zewnątrz, a w środku jeszcze twarde. Odcedź.",
  "Przykryj kurczaka równą warstwą ryżu i nie mieszaj. Wlej 3 łyżki wody, szczelnie przykryj i gotuj na najmniejszym ogniu 15 min. Kurczak ma być w środku całkiem biały, a ryż miękki.",
  "W tym czasie uprażaj 20 g migdałów na suchej patelni 2–3 min, aż lekko się zarumienią, a potem posiekaj je grubo nożem.",
  "Delikatnie wymieszaj ryż z kurczakiem, przełóż na talerz i posyp odłożoną cebulą oraz migdałami.",
  "💡 Biryani odgrzewaj z łyżką wody pod przykryciem – w lodówce wytrzyma 2 dni."
],
"Krewetki w curry po goańsku z ryżem": [
  "Przepłucz 80 g ryżu basmati na sitku. Wsyp do garnka ze 160 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Jeśli 250 g krewetek jest mrożonych, rozmroź je w zimnej wodzie przez ok. 10 min. Obierz je, jeśli mają skorupki, i dokładnie osusz ręcznikiem papierowym. Cebulę obierz i posiekaj drobno.",
  "Na patelni z powłoką nieprzywierającą podsmaż cebulę z kilkoma kroplami oleju na średnim ogniu 4 min, aż się zeszkli.",
  "Dodaj 1 łyżkę pasty curry i smaż 1 min, mieszając. Wlej 200 g pomidorów z puszki, rozgnieć je łyżką i duś 10 min na małym ogniu, aż sos wyraźnie zgęstnieje.",
  "Wlej 100 ml mleka kokosowego, wymieszaj i doprowadź do lekkiego wrzenia. Dopraw szczyptą soli.",
  "Wrzuć krewetki i gotuj 3–4 min, aż zrobią się różowe i nieprzezroczyste. Nie gotuj dłużej, bo staną się gumowate.",
  "Ryż rozluźnij widelcem i przełóż na talerz. Polej krewetkami w sosie i posyp posiekaną kolendrą (jeśli masz).",
  "💡 Sos możesz zrobić z wyprzedzeniem, a krewetki dodać dopiero przed podaniem."
],
"Zupa meksykańska z mieloną wołowiną i fasolą": [
  "Cebulę obierz i posiekaj w drobną kostkę. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Fasolę (150 g) i kukurydzę (80 g) odsącz z zalewy na sitku.",
  "Rozgrzej garnek na średnim ogniu, skrop kilkoma kroplami oleju i wsyp cebulę. Smaż 3 min, aż się zeszkli.",
  "Dodaj 180 g mielonej wołowiny i smaż 6 min, rozbijając grudki łopatką, aż mięso straci różowy kolor i lekko się zrumieni. Dodaj paprykę i smaż 2 min.",
  "Wsyp ½ łyżeczki kuminu, ¼ łyżeczki soli i szczyptę pieprzu. Smaż 30 sekund, mieszając.",
  "Wlej 400 ml bulionu i 200 g pomidorów z puszki, rozgnieć je łyżką. Zagotuj, zmniejsz ogień i gotuj bez przykrycia 15 min.",
  "Dodaj fasolę i kukurydzę i gotuj kolejne 5 min. Spróbuj i dopraw solą oraz pieprzem.",
  "Nalej zupę do miski i posyp 20 g startego sera cheddar, który zacznie się rozpuszczać od gorącej zupy.",
  "💡 Zupa dobrze się mrozi (do 2 miesięcy) – ser dodawaj dopiero na talerzu."
],
"Carnitas – szarpana wieprzowina w tortillach z salsą": [
  "Osusz 180 g łopatki wieprzowej i pokrój na 3–4 większe kawałki. Natrzyj ½ łyżeczki kuminu, 1 łyżeczką oregano, ½ łyżeczki soli i szczyptą pieprzu. Cebulę obierz i pokrój w ćwiartki.",
  "Włóż mięso do garnka z grubym dnem razem z cebulą i zalej 250 ml wody. Zagotuj na dużym ogniu.",
  "Zmniejsz ogień na najmniejszy, przykryj i duś 1 godz. 30 min, obracając mięso co 30 min, aż będzie tak miękkie, że rozpada się pod widelcem.",
  "Wyjmij mięso na talerz i rozdrobnij widelcami na włókna. Cebulę posiekaj. Z garnka odlej większość płynu, zostaw 3–4 łyżki.",
  "Rozgrzej suchą patelnię na dużym ogniu, wyłóż mięso z cebulą i podlej łyżką płynu z duszenia. Smaż 5 min, rzadko mieszając, aż brzegi się zrumienią i będą chrupiące.",
  "Tortille podgrzej po 30 sekund z każdej strony na suchej patelni, żeby były miękkie i giętkie. Kolendrę posiekaj.",
  "Na każdą tortillę nałóż mięso, a następnie salsę i guacamole (razem 50 g salsy i 50 g guacamole na obie tortille). Posyp kolendrą i skrop sokiem z połowy limonki.",
  "💡 Mięso możesz ugotować dzień wcześniej – w lodówce wytrzyma 3 dni, a przed podaniem podsmaż je na chrupko."
],
"Tacos al pastor z wieprzowiną i ananasem": [
  "Pokrój 180 g schabu w cienkie paski grubości ok. 3 mm; najłatwiej to zrobić, gdy mięso jest lekko przemrożone. 100 g ananasa pokrój w kostkę ok. 1 cm. Trzy kawałki ananasa rozgnieć widelcem, żeby puściły sok.",
  "Wymieszaj mięso w misce z 1 łyżeczką papryki wędzonej, ½ łyżeczki kuminu, szczyptą soli i sokiem z rozgniecionego ananasa. Odstaw na 10 min.",
  "Cebulę obierz i posiekaj drobno, kolendrę posiekaj. 50 g salsy przełóż do miseczki.",
  "Rozgrzej na dużym ogniu patelnię z 1 łyżeczką oleju. Wrzuć połowę mięsa i smaż 3 min, mieszając, aż się zrumieni. Przełóż na talerz, a drugą porcję usmaż tak samo – dzięki temu mięso się nie zaparzy.",
  "Wróć całe mięso na patelnię, dodaj resztę ananasa i smaż 2 min, aż ananas lekko się skarmelizuje. Mięso ma być w całości ścięte, bez różowych miejsc.",
  "Tortille podgrzej po 30 sekund z każdej strony na suchej patelni.",
  "Nałóż mięso z ananasem na 2 tortille, posyp cebulą i kolendrą, dodaj salsę i od razu podawaj.",
  "💡 Tacos jedz od razu, póki tortille są ciepłe i miękkie."
],
"Białe chili z kurczakiem i fasolą": [
  "Cebulę obierz i posiekaj drobno. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Fasolę (200 g) i kukurydzę (100 g) odsącz na sitku, a 220 g piersi z kurczaka pokrój w kostkę ok. 2 cm.",
  "Rozgrzej garnek na średnim ogniu, skrop kilkoma kroplami oleju. Wsyp cebulę i paprykę i smaż 5 min, aż zmiękną.",
  "Dodaj ½ łyżeczki kuminu i ½ łyżeczki oregano, smaż 30 sekund, aż zaczną pachnieć.",
  "Dodaj kurczaka, wlej 300 ml bulionu, dopraw ¼ łyżeczki soli i szczyptą pieprzu. Zagotuj i gotuj na małym ogniu 15 min, aż kurczak będzie biały w środku.",
  "Wsyp fasolę i kukurydzę. Widelcem rozgnieć na boku garnka kilka łyżek fasoli, żeby zupa zgęstniała, i gotuj jeszcze 5 min.",
  "Spróbuj i dopraw solą oraz pieprzem. Nalej chili do miski, dodaj 2 łyżki śmietany i posyp 20 g startego sera cheddar.",
  "💡 Chili dobrze się odgrzewa; w lodówce wytrzyma 3 dni."
],
"Meksykańska zapiekanka z batatów i mielonego indyka": [
  "Nagrzej piekarnik do 190°C (góra-dół). Bataty (200 g) obierz i pokrój w plastry grubości ok. 3 mm. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Fasolę (100 g) odsącz.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Dodaj paprykę i smaż 2 min.",
  "Dodaj 180 g mielonego indyka i smaż 6 min, rozbijając grudki, aż mięso będzie całkiem białe. Wsyp ½ łyżeczki kuminu, ½ łyżeczki papryki wędzonej, ¼ łyżeczki soli i szczyptę pieprzu.",
  "Dodaj fasolę i 100 g passaty, wymieszaj i duś 5 min, aż farsz zgęstnieje. Spróbuj i dopraw.",
  "W naczyniu do zapiekania ułóż połowę batatów, a na nich połowę farszu. Powtórz warstwy i posyp wierzch 30 g startego sera cheddar.",
  "Przykryj folią aluminiową i piecz 20 min na środkowej półce. Zdejmij folię i piecz jeszcze 15 min, aż bataty będą miękkie, a ser zrumieniony.",
  "Odstaw na 5 min, żeby zapiekanka się związała, i dopiero wtedy kroić.",
  "💡 Zapiekankę możesz złożyć wieczorem i upiec rano – w lodówce poczeka do 1 dnia."
],
"Sałatka taco z wołowiną, fasolą i nachosami": [
  "Fasolę (100 g) i kukurydzę (80 g) odsącz na sitku i przepłucz zimną wodą. Pomidora pokrój w kostkę ok. 1 cm, sałatę porwij na kawałki.",
  "Rozgrzej patelnię na dużym ogniu, wsyp 160 g mielonej wołowiny i dodaj kilka kropel oleju. Smaż 5–6 min, rozbijając grudki, aż mięso będzie rozsypane i zrumienione, a w środku nie będzie różowe.",
  "Dopraw ½ łyżeczki kuminu, ½ łyżeczki papryki wędzonej i szczyptą soli. Smaż jeszcze 1 min i zdejmij z ognia.",
  "Na talerzu ułóż sałatę, pomidora, fasolę i kukurydzę. Na wierzchu rozłóż ciepłe mięso i posyp 30 g startego sera cheddar, który lekko się rozpuści.",
  "Pokrusz 30 g nachosów na sałatkę i polej 2 łyżkami jogurtu naturalnego. Jedz od razu, żeby nachosy zostały chrupiące.",
  "💡 Do pudełka zapakuj nachosy i jogurt osobno, a połącz je dopiero przed jedzeniem."
],
"Tinga z kurczaka w tortillach ze śmietaną": [
  "Włóż 220 g piersi z kurczaka do garnka, zalej wodą tak, żeby ją przykryła, i dodaj ½ łyżeczki soli. Zagotuj, zmniejsz ogień na mały i gotuj 18 min. Kurczak jest gotowy, gdy w środku nie ma różowego. Wyjmij go (wodę zachowaj) i rozdrobnij widelcami na włókna.",
  "Cebulę obierz i posiekaj drobno. Papryczkę chili umyj, usuń gniazdo nasienne i posiekaj drobno (po pracy umyj ręce, a oczu nie dotykaj).",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu i smaż cebulę 4 min, aż się zeszkli.",
  "Dodaj chili, 200 g pomidorów z puszki rozgniecionych łyżką i ½ łyżeczki papryki wędzonej. Duś 5 min, aż sos zgęstnieje, i dopraw szczyptą soli.",
  "Wmieszaj kurczaka i podgrzewaj 3 min. Jeśli sos jest zbyt gęsty, dodaj 2–3 łyżki wody z gotowania kurczaka.",
  "Tortille podgrzej po 30 sekund z każdej strony na suchej patelni, żeby były giętkie.",
  "Nałóż tingę na tortille, na wierzch dodaj 2 łyżki śmietany i zwiń lub złóż na pół.",
  "💡 Tingę możesz przygotować na 2–3 dni i podgrzewać na patelni – nadaje się też do mrożenia."
],
"Papryki faszerowane po meksykańsku z wołowiną i cheddarem": [
  "Nagrzej piekarnik do 190°C (góra-dół). Wsyp 40 g ryżu do garnka z 80 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min.",
  "Papryki (2 szt.) umyj, przekrój wzdłuż na pół razem z szypułką i usuń gniazda nasienne.",
  "Na patelni rozgrzej kilka kropel oleju. Wsyp 160 g mielonej wołowiny i smaż 6 min, rozbijając grudki, aż straci różowy kolor. Dopraw ½ łyżeczki kuminu, ½ łyżeczki papryki wędzonej i ¼ łyżeczki soli.",
  "Do mięsa dodaj ugotowany ryż, 100 g odsączonej fasoli i 50 g passaty. Wymieszaj i podgrzewaj 2 min.",
  "Na dno naczynia do zapiekania wlej pozostałe 50 g passaty. Ułóż papryki przekrojem do góry i nadziej je farszem.",
  "Posyp 30 g startego sera cheddar, przykryj folią i piecz na środkowej półce 20 min. Zdejmij folię i piecz jeszcze 10 min, aż papryki będą miękkie, a ser zrumieniony.",
  "💡 Faszerowane papryki zamrozisz po upieczeniu – odgrzewaj w piekarniku 15 min w 180°C."
],
"Souvlaki z kurczaka z ryżem, tzatziki i sałatką": [
  "Pokrój 250 g piersi z kurczaka w kostkę ok. 2,5 cm. Wymieszaj z 1 łyżką oliwy, 1 łyżeczką oregano, ¼ łyżeczki soli i szczyptą pieprzu. Jeśli masz cytrynę, dodaj kilka kropel soku. Odstaw na 15 min.",
  "W tym czasie wsyp 70 g ryżu do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Pomidora i ogórka umyj, pokrój w kostkę ok. 1 cm i wymieszaj w misce ze szczyptą soli i ½ łyżeczki oregano.",
  "Nadziej kurczaka na patyczki do szaszłyków; drewniane wcześniej zamocz na 10 min w wodzie, żeby się nie przypaliły.",
  "Rozgrzej patelnię grillową lub zwykłą na średnio-dużym ogniu. Smaż szaszłyki 10 min, obracając co 2–3 min, aż ze wszystkich stron się zarumienią. Kurczak ma być w środku biały.",
  "Podawaj szaszłyki z ryżem, 100 g tzatziki i sałatką z pomidora i ogórka.",
  "💡 Kurczaka możesz zamarynować wieczorem i trzymać w lodówce do rana."
],
"Pastitsio z mielonym indykiem": [
  "Nagrzej piekarnik do 180°C (góra-dół). Ugotuj 60 g makaronu w osolonej wodzie 2 min krócej niż podaje opakowanie, zwykle 7–8 min, tak by był lekko twardy. Odcedź.",
  "Na patelni rozgrzej kilka kropel oleju na średnim ogniu. Wsyp 150 g mielonego indyka i smaż 6 min, rozbijając grudki, aż mięso będzie całkiem białe. Dopraw ½ łyżeczki oregano, szczyptą cynamonu, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Dodaj 200 g passaty i duś na małym ogniu 10 min, aż sos zgęstnieje.",
  "W małym garnuszku rozmieszaj 1 łyżkę mąki z 2 łyżkami zimnego mleka na gładką pastę. Dolej resztę z 150 ml mleka i podgrzewaj na średnim ogniu 3–4 min, ciągle mieszając, aż zgęstnieje. Zdejmij z ognia i przestudź 5 min.",
  "Do letniego beszamelu wmieszaj 1 jajko, połowę z 15 g startego parmezanu i szczyptę soli.",
  "W naczyniu do zapiekania ułóż warstwę makaronu, na nim sos mięsny, a na wierzchu rozłóż beszamel. Posyp resztą parmezanu.",
  "Piecz 30 min na środkowej półce, aż wierzch będzie złoty. Odstaw na 5 min, żeby łatwiej się kroiło.",
  "💡 Pastitsio dobrze się odgrzewa; w lodówce wytrzyma 2 dni."
],
"Stifado – grecki gulasz wołowy z cebulkami i orzo": [
  "Szalotki (200 g) zalej wrzątkiem na 2 min, odcedź i obierz – skórki zejdą łatwiej. Odetnij końcówki, ale cebulki zostaw w całości.",
  "180 g wołowiny osusz ręcznikiem papierowym i pokrój w kostkę ok. 3 cm. Oprósz szczyptą soli i pieprzu.",
  "W garnku z grubym dnem rozgrzej 1 łyżeczkę oliwy na dużym ogniu. Obsmażaj mięso 6 min w dwóch partiach, aż zrumieni się ze wszystkich stron.",
  "Dodaj cebulki i smaż 3 min, mieszając. Wlej 200 g pomidorów z puszki, rozgnieć je łyżką, dodaj 250 ml wody, ¼ łyżeczki cynamonu, 3 ziarna ziela angielskiego, 1 liść laurowy i ½ łyżeczki soli.",
  "Zagotuj, zmniejsz ogień na najmniejszy, przykryj i duś 1 godz. 20 min, aż mięso będzie miękkie i łatwo się rozpadnie. W razie potrzeby dolewaj po 2 łyżki wody.",
  "Na 10 min przed końcem ugotuj 70 g makaronu orzo w osolonym wrzątku, według opakowania, zwykle 8–9 min. Odcedź.",
  "Wyjmij liść laurowy i ziele angielskie, spróbuj i dopraw solą. Podawaj stifado na orzo.",
  "💡 Stifado nabiera smaku przez noc – w lodówce wytrzyma 3 dni."
],
"Grecki kurczak z cytrynowymi ziemniakami i fetą": [
  "Nagrzej piekarnik do 200°C (góra-dół). Ziemniaki (350 g) obierz i pokrój w łódeczki, każdy na ok. 6 cząstek.",
  "W naczyniu do zapiekania wymieszaj ziemniaki z 1 łyżką oliwy, sokiem z 1 cytryny, 1 łyżeczką oregano, ½ łyżeczki soli, szczyptą pieprzu i 100 ml wody.",
  "Piecz ziemniaki 25 min na środkowej półce, raz mieszając w połowie czasu.",
  "W tym czasie pokrój 250 g piersi z kurczaka w kostkę ok. 3 cm i oprósz solą oraz pieprzem.",
  "Dodaj kurczaka do ziemniaków, wymieszaj i piecz kolejne 20 min. Kurczak jest gotowy, gdy w środku nie ma różowego, a ziemniaki są miękkie i złociste. Jeśli płyn wyparuje, dolej 3 łyżki wody.",
  "Rozkrusz 40 g sera feta, posyp nim wierzch i piecz jeszcze 3 min, aż ser lekko się podgrzeje. Podawaj prosto z naczynia.",
  "💡 Danie jest dobre również na zimno; w lodówce wytrzyma 2 dni."
],
"Iskender z wołowiną, jogurtem i pitą": [
  "Wołowinę (200 g) pokrój w bardzo cienkie plastry ok. 2 mm; najłatwiej to zrobić, gdy jest lekko przemrożona. Oprósz solą i pieprzem.",
  "W garnuszku podgrzej 150 g passaty z 1 łyżeczką papryki słodkiej i szczyptą soli. Gotuj na małym ogniu 5 min, aż sos lekko zgęstnieje.",
  "W osobnym małym naczyniu rozpuść 10 g masła na małym ogniu 1–2 min, aż się spieni. Zdejmij z ognia.",
  "Pitę podgrzej na suchej patelni po 1 min z każdej strony i pokrój w kwadraty ok. 2 cm. Ułóż je na talerzu.",
  "Rozgrzej mocno suchą patelnię na dużym ogniu. Smaż plastry wołowiny w dwóch partiach po 2 min, mieszając, aż się zrumienią. Nie wkładaj wszystkiego naraz, bo mięso się zaparzy.",
  "Na pitę wyłóż mięso, polej sosem pomidorowym i dodaj 150 g jogurtu naturalnego. Polej całość roztopionym masłem i podawaj od razu.",
  "💡 Jedz od razu, bo pita szybko namięka od sosu."
],
"Turecki kurczak z bulgurem pomidorowym i jogurtem": [
  "Pokrój 250 g piersi z kurczaka na 2–3 płaskie kawałki. Natrzyj 1 łyżeczką papryki słodkiej, ½ łyżeczki kuminu i ¼ łyżeczki soli. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm.",
  "Rozgrzej ½ łyżeczki oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 10 min, obracając co 3 min, aż się zrumieni. Mięso jest gotowe, gdy w środku nie ma różowego.",
  "W tym czasie w garnku rozgrzej na średnim ogniu pozostałe ½ łyżeczki oliwy, wsyp 80 g bulguru i smaż 1 min. Dodaj 1 łyżkę koncentratu pomidorowego i paprykę, wymieszaj.",
  "Wlej 200 ml gorącej wody, dodaj ¼ łyżeczki soli, zagotuj, przykryj i gotuj na małym ogniu 12 min, aż kasza wchłonie wodę.",
  "Wymieszaj 150 g jogurtu greckiego z ¼ łyżeczki czosnku granulowanego, 1 łyżeczką suszonej mięty i szczyptą soli.",
  "Kurczaka pokrój w paski. Nałóż bulgur na talerz, ułóż na nim kurczaka, a obok podaj jogurt miętowy.",
  "💡 Jogurt z miętą możesz przygotować dzień wcześniej."
],
"Bakłażan faszerowany wołowiną po turecku z ryżem": [
  "Nagrzej piekarnik do 200°C (góra-dół). Bakłażana przekrój wzdłuż na pół i nacięj miąższ w kratkę na głębokość 1 cm, nie przecinając skórki. Posmaruj połową z 1 łyżeczki oliwy i posól.",
  "Ułóż połówki przekrojem do góry na blasze i piecz 15 min. W tym czasie wsyp 60 g ryżu do garnka ze 120 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min.",
  "Cebulę obierz i posiekaj, paprykę pokrój w kostkę ok. 1 cm, a pomidora w kostkę. Na patelni rozgrzej resztę oliwy i smaż cebulę 3 min.",
  "Dodaj 180 g mielonej wołowiny i smaż 6 min, rozbijając grudki, aż straci różowy kolor. Dodaj paprykę i smaż 3 min, potem pomidora, ¼ łyżeczki soli i szczyptę pieprzu. Duś 3 min.",
  "Wyjmij bakłażana z piekarnika. Łyżką delikatnie wgnieć środek, wyjęty miąższ posiekaj i dodaj do farszu.",
  "Nadziej bakłażana farszem, przykryj folią i piecz kolejne 20 min, aż będzie bardzo miękki.",
  "Podawaj bakłażana z ugotowanym ryżem.",
  "💡 Danie możesz przygotować do momentu pieczenia i trzymać w lodówce do rana."
],
"Musakhan – kurczak z cebulą i migdałami na picie": [
  "Cebule (2 szt.) obierz i pokrój w cienkie półpiórka. Rozgrzej 1 łyżkę oliwy w szerokiej patelni na średnim ogniu, wsyp cebulę i szczyptę soli.",
  "Duś cebulę 15 min, często mieszając, aż będzie miękka i złota. Dodaj 1 łyżeczkę sumaku i ¼ łyżeczki ziela angielskiego, wymieszaj. Przełóż na talerz, a na patelni zostaw nieco tłuszczu.",
  "250 g piersi z kurczaka pokrój w paski szerokości 1 cm i oprósz solą oraz pieprzem.",
  "Smaż kurczaka na tej samej patelni na średnio-dużym ogniu 6–7 min, mieszając, aż będzie złoty. Kawałek jest gotowy, gdy w środku nie ma różowego.",
  "Na osobnej suchej patelni uprażaj 20 g migdałów 2–3 min, aż się zarumienią, i posiekaj je grubo.",
  "Pitę podgrzej w piekarniku w 180°C przez 3 min lub na suchej patelni po 1 min z każdej strony.",
  "Na pitę nałóż cebulę, a na niej kurczaka. Posyp migdałami i podawaj na ciepło.",
  "💡 Danie można zwinąć w pitę lub jeść widelcem – najlepiej smakuje na ciepło."
],
"Harira – marokańska zupa z jagnięciną i ciecierzycą": [
  "Jagnięcinę (150 g) osusz i pokrój w kostkę ok. 2 cm. Cebulę obierz i posiekaj. Ciecierzycę (100 g) odsącz, a soczewicę (50 g) przepłucz na sitku.",
  "W garnku rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Wsyp cebulę i smaż 3 min, aż się zeszkli. Dodaj mięso i obsmażaj 5 min, aż zbieleje.",
  "Dodaj ½ łyżeczki kurkumy, ½ łyżeczki imbiru, ¼ łyżeczki cynamonu, ½ łyżeczki soli i szczyptę pieprzu. Smaż 1 min, mieszając.",
  "Wlej 1 litr wody, zagotuj, zmniejsz ogień na mały, przykryj i gotuj 35 min, aż mięso zmięknie.",
  "Dodaj soczewicę, 200 g pomidorów z puszki rozgniecionych łyżką i ciecierzycę. Gotuj bez przykrycia 25 min, aż soczewica będzie miękka, a zupa lekko zgęstnieje.",
  "Spróbuj i dopraw solą. Nalej do miski i posyp posiekaną kolendrą. Jeśli masz cytrynę, skrop zupę kilkoma kroplami soku.",
  "💡 Zupa jest jeszcze lepsza na drugi dzień; w lodówce wytrzyma 3 dni."
],
"Tagine z kurczakiem, morelami i kuskusem": [
  "Pokrój 220 g piersi z kurczaka w kostkę ok. 3 cm. Cebulę obierz i posiekaj w drobną kostkę. Suszone morele (30 g) pokrój w paski.",
  "W szerokim garnku rozgrzej 1 łyżeczkę oliwy na średnio-dużym ogniu i obsmaż kurczaka 3–4 min, aż się zarumieni. Przełóż na talerz.",
  "Do tego samego garnka dodaj cebulę i smaż 4 min. Wsyp ½ łyżeczki cynamonu, ½ łyżeczki kuminu, ¼ łyżeczki soli i szczyptę pieprzu, smaż 30 sekund.",
  "Wróć z kurczakiem do garnka, wlej 200 g pomidorów z puszki rozgniecionych łyżką i 100 ml wody, dodaj morele. Zagotuj.",
  "Zmniejsz ogień na mały, przykryj i duś 25 min, aż kurczak będzie biały w środku, a sos zgęstnieje.",
  "W tym czasie wsyp 60 g kuskusu do miski, dodaj szczyptę soli i zalej 60 ml wrzątku. Przykryj na 5 min, a potem rozluźnij widelcem. Migdały (15 g) uprażaj 2 min na suchej patelni i posiekaj.",
  "Nałóż kuskus na talerz, połóż na nim kurczaka z sosem i posyp migdałami.",
  "💡 Danie można przygotować wcześniej – w lodówce wytrzyma 2 dni."
],
"Fattoush z grillowanym kurczakiem i hummusem": [
  "Nagrzej piekarnik do 200°C. Pitę pokrój w kwadraty ok. 2 cm, ułóż na blasze i piecz 5 min, aż będzie chrupiąca.",
  "Przekrój 220 g piersi z kurczaka poziomo na dwa cieńsze płaty. Natrzyj ½ łyżeczki sumaku lub papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Rozgrzej patelnię grillową lub zwykłą na średnio-dużym ogniu z kilkoma kroplami oliwy. Smaż kurczaka po 4–5 min z każdej strony, aż się zarumieni. Mięso jest gotowe, gdy w środku nie ma różowego.",
  "Pomidora i ogórka pokrój w kostkę ok. 1,5 cm, rzodkiewki w cienkie plasterki, a sałatę porwij na kawałki.",
  "W dużej misce wymieszaj 1 łyżkę oliwy, sok z pół cytryny i szczyptę soli. Dodaj warzywa i wymieszaj.",
  "Kurczaka pokrój w paski. Pitę dodaj do sałatki tuż przed podaniem, żeby została chrupiąca, i połóż na wierzchu kurczaka.",
  "Podawaj z 50 g hummusu, który możesz rozsmarować na dnie talerza lub nałożyć obok.",
  "💡 Pitę i warzywa trzymaj osobno, jeśli przygotowujesz danie do pudełka."
],
"Kurczak paprykarz z domowymi galuszkami": [
  "Cebulę obierz i posiekaj. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. 220 g piersi z kurczaka pokrój w kostkę ok. 2 cm.",
  "Rozgrzej garnek na średnim ogniu z kilkoma kroplami oleju. Smaż cebulę 4 min, aż się zeszkli.",
  "Zdejmij garnek z ognia, wsyp 1 łyżkę papryki słodkiej i szybko wymieszaj, żeby się nie przypaliła. Dodaj kurczaka i paprykę, a potem ponownie postaw garnek na ogniu.",
  "Wlej 200 ml wody, dodaj ½ łyżeczki soli i szczyptę pieprzu. Zagotuj, zmniejsz ogień i duś pod przykryciem 20 min, aż kurczak będzie biały w środku.",
  "W tym czasie wymieszaj 80 g mąki z 1 jajkiem, 3 łyżkami wody i szczyptą soli na gęste, lepkie ciasto.",
  "Zagotuj garnek osolonej wody. Nabieraj ciasto łyżeczką zanurzoną w wodzie i wrzucaj do wrzątku. Gotuj 3 min od wypłynięcia galuszek, a potem odcedź.",
  "Do sosu wlej 3 łyżki śmietany wymieszane z 2 łyżkami gorącego sosu i podgrzej 1 min, nie gotując. Podawaj z galuszkami.",
  "💡 Galuszki najlepsze są od razu po ugotowaniu."
],
"Gulasz segedyński z kapustą kiszoną i ziemniakami": [
  "Ziemniaki (250 g) obierz i pokrój w ćwiartki. Wrzuć do osolonej wody i gotuj 20 min, aż będą miękkie, po czym odcedź.",
  "Kapustę kiszoną (300 g) przepłucz krótko pod zimną wodą, jeśli jest bardzo kwaśna, potem odciśnij i grubo posiekaj. Cebulę obierz i posiekaj. 180 g wieprzowej łopatki pokrój w kostkę ok. 2 cm.",
  "W garnku rozgrzej 1 łyżeczkę oleju na średnio-dużym ogniu. Obsmażaj mięso 5 min, aż się zrumieni. Dodaj cebulę i smaż 3 min.",
  "Zdejmij garnek z ognia, wsyp 1 łyżkę papryki słodkiej i wymieszaj. Dodaj kapustę, ½ łyżeczki kminku, szczyptę pieprzu i 250 ml wody.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 50 min, od czasu do czasu mieszając. Mięso ma być miękkie.",
  "Zabiel gulasz 2 łyżkami śmietany wymieszanymi z łyżką gorącego sosu i podgrzej 2 min. Spróbuj i dopraw solą.",
  "Podawaj gulasz z ziemniakami, które możesz polać odrobiną sosu.",
  "💡 Gulasz na drugi dzień jest lepszy; w lodówce wytrzyma 3 dni."
],
"Ćevapčići z ajvarem, ryżem i cebulą": [
  "W misce wymieszaj 200 g mielonej wołowiny z ½ łyżeczki soli, ¼ łyżeczki pieprzu, ½ łyżeczki czosnku granulowanego i szczyptą sody. Wyrabiaj ręką 2 min, aż masa będzie lepka. Przykryj i odstaw do lodówki na 10 min.",
  "W tym czasie wsyp 70 g ryżu do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Zwilż dłonie wodą i formuj z masy małe walcowate kiełbaski długości ok. 6 cm i grubości 2 cm (wyjdzie ok. 8 sztuk).",
  "Rozgrzej suchą patelnię z powłoką nieprzywierającą na średnim ogniu. Smaż kiełbaski 8–10 min, obracając co 2 min, aż będą rumiane. Są gotowe, gdy w środku nie ma różowego.",
  "Cebulę obierz i posiekaj w drobną kostkę, a pomidora pokrój w plasterki.",
  "Podawaj ćevapčići z ryżem, 50 g ajvaru, surową cebulą i pomidorem.",
  "💡 Masę możesz przygotować dzień wcześniej – odpocznie w lodówce, a smak będzie lepszy."
],
"Pljeskavica w picie z sałatką szopską": [
  "Cebulę obierz i przekrój na pół. Jedną połowę posiekaj w bardzo drobną kostkę, drugą pokrój w cienkie piórka.",
  "W misce wymieszaj 200 g mielonej wołowiny z posiekaną cebulą, ½ łyżeczki soli i ¼ łyżeczki pieprzu. Wyrabiaj 2 min, aż masa będzie zwarta.",
  "Uformuj duży płaski kotlet o średnicy ok. 14 cm i grubości 2 cm, a w środku zrób palcem lekkie wgłębienie, żeby się nie wybrzuszył.",
  "Rozgrzej suchą patelnię z powłoką nieprzywierającą na średnim ogniu. Smaż kotlet po 5 min z każdej strony, aż będzie rumiany. Jest gotowy, gdy sok jest przezroczysty, a w środku nie ma różowego.",
  "Pomidora i ogórka pokrój w kostkę ok. 1 cm, wymieszaj z cebulą w piórkach i szczyptą soli. Posyp 30 g pokruszonej fety.",
  "Pitę podgrzej po 30 sekund z każdej strony, rozetnij i włóż kotlet z odrobiną sałatki. Resztę sałatki podawaj obok.",
  "💡 Formowanie kotleta wilgotnymi dłońmi ułatwia pracę."
],
"Duwecz – bałkańska wieprzowina z ryżem i warzywami": [
  "Nagrzej piekarnik do 180°C (góra-dół). Cebulę obierz i posiekaj. Paprykę i pół cukinii pokrój w kostkę ok. 1,5 cm. 180 g schabu pokrój w kostkę ok. 2 cm. Ryż (70 g) przepłucz na sitku.",
  "W żaroodpornym garnku z pokrywką rozgrzej 1 łyżeczkę oleju na średnio-dużym ogniu i obsmaż schab 4 min.",
  "Dodaj cebulę i smaż 3 min. Zdejmij z ognia, wsyp 1 łyżeczkę papryki słodkiej i wymieszaj. Dodaj paprykę, cukinię i 200 g pomidorów z puszki rozgniecionych łyżką.",
  "Wsyp ryż, wlej 250 ml wody, dodaj ½ łyżeczki soli i szczyptę pieprzu. Wymieszaj i zagotuj.",
  "Przykryj i piecz 40 min na środkowej półce, nie mieszając, aż ryż wchłonie płyn, a mięso będzie miękkie.",
  "Odstaw na 5 min pod przykryciem, potem delikatnie wymieszaj widelcem. Spróbuj i dopraw solą.",
  "💡 Danie możesz też gotować na małym ogniu na kuchence, pod przykryciem, przez ok. 40 min."
],
"Rakott krumpli – węgierska zapiekanka z ziemniaków, jajek i szynki": [
  "Ziemniaki (300 g) umyj i ugotuj w mundurkach w osolonej wodzie 20–25 min, aż nóż wejdzie bez oporu. Jajka (3 szt.) ugotuj na twardo: 9 min od zagotowania wody, a potem zalej zimną wodą.",
  "Nagrzej piekarnik do 190°C (góra-dół). Ziemniaki obierz i pokrój w plastry grubości ok. 5 mm, jajka obierz i pokrój w plastry. 80 g szynki pokrój w paski.",
  "Rozmieszaj 2 łyżki śmietany z 3 łyżkami wody i ½ łyżeczki papryki słodkiej.",
  "Naczynie do zapiekania wysmaruj odrobiną oleju. Ułóż warstwę ziemniaków, oprósz solą i pieprzem, na to połóż jajka i szynkę, a następnie polej łyżką sosu śmietanowego.",
  "Powtórz warstwy, kończąc ziemniakami. Polej resztą sosu i posyp 20 g startego sera żółtego.",
  "Piecz 25 min na środkowej półce, aż wierzch będzie złoty. Odstaw na 5 min i dopiero wtedy kroić.",
  "💡 Zapiekankę odgrzejesz w piekarniku; w lodówce wytrzyma 2 dni."
]
});
Object.assign(KROKI_PELNE, {
"Ražnjići – szaszłyki z karkówki z ajvarem i ziemniakami": [
  "Nagrzej piekarnik do 200°C (góra-dół). Ziemniaki (300 g) umyj i pokrój w ćwiartki lub w cząstki grubości ok. 2 cm. Wymieszaj na blasze z ½ łyżeczki oleju, szczyptą soli i pieprzu.",
  "Włóż ziemniaki na środkową półkę i piecz 30 min, w połowie pieczenia obróć je łopatką.",
  "W tym czasie pokrój 200 g karkówki w kostkę ok. 2,5 cm. Natrzyj ½ łyżeczki oleju, 1 łyżeczką papryki słodkiej, ½ łyżeczki soli i ¼ łyżeczki pieprzu.",
  "Nadziej mięso na 2–3 patyczki do szaszłyków (drewniane zamocz wcześniej w wodzie na 10 min), zostawiając kawałki lekko luźne, żeby upiekły się równo.",
  "Gdy do końca pieczenia ziemniaków zostanie 15 min, ułóż szaszłyki obok ziemniaków i piecz, obracając po 7 min. Karkówka jest gotowa, gdy sok z mięsa jest przezroczysty, a w środku nie ma różowego.",
  "Cebulę obierz i pokrój w cienkie piórka. Podawaj szaszłyki z ziemniakami, 50 g ajvaru i surową cebulą.",
  "💡 Szaszłyki możesz też usmażyć na patelni grillowej, po ok. 3 min z każdej z 4 stron."
],
"Łosoś w pestkach dyni z kaszą jaglaną i brokułem": [
  "Nagrzej piekarnik do 200°C (góra-dół). 70 g kaszy jaglanej przepłucz na sitku gorącą wodą. Wsyp do garnka ze 180 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. Odstaw pod przykryciem na 10 min.",
  "Pestki dyni (15 g) posiekaj grubo nożem. 160 g łososia osusz, skrop sokiem z ¼ cytryny, posól i oprósz pieprzem.",
  "Ułóż rybę na blasze wyłożonej papierem do pieczenia i obtocz wierzch w posiekanych pestkach, dociskając je palcami.",
  "Piecz łososia 15 min na środkowej półce. Ryba jest gotowa, gdy łatwo rozdziela się widelcem, a środek jest nieprzezroczysty.",
  "W tym czasie podziel 150 g brokułu na różyczki. Gotuj w osolonym wrzątku 4–5 min, aż będzie miękki, ale nadal zielony. Odcedź.",
  "Kaszę rozluźnij widelcem. Podawaj z łososiem i brokułem, a resztę cytryny pokrój w ćwiartki i skrop nią danie do smaku.",
  "💡 Pestki dyni najlepiej smakują, gdy wcześniej krótko uprażysz je na suchej patelni."
],
"Curry z dorsza i szpinaku z ryżem basmati": [
  "Przepłucz 80 g ryżu basmati na sitku. Wsyp do garnka ze 160 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Cebulę obierz i posiekaj w drobną kostkę. 250 g filetu z dorsza osusz ręcznikiem papierowym i pokrój w kostkę ok. 3 cm, delikatnie posól.",
  "Rozgrzej 1 łyżeczkę oleju w szerokiej patelni na średnim ogniu. Smaż cebulę 4 min, aż się zeszkli.",
  "Dodaj 1 łyżeczkę curry i smaż 30 sekund, mieszając. Wlej 100 ml mleka kokosowego i 50 ml wody, wymieszaj i zagotuj. Dopraw szczyptą soli.",
  "Wrzuć kawałki dorsza, przykryj i gotuj na małym ogniu 6 min, aż ryba będzie nieprzezroczysta i łatwo się rozdzieli widelcem. Mieszaj bardzo delikatnie, żeby nie rozpadła się na drobne kawałki.",
  "Dodaj garść szpinaku i delikatnie wymieszaj, gotuj 1 min, aż zwiędnie. Spróbuj i dopraw solą.",
  "Ryż rozluźnij widelcem, przełóż na talerz i polej curry.",
  "💡 Jeśli używasz dorsza mrożonego, rozmroź go w lodówce i dokładnie osusz, żeby sos nie rozwodnił się."
],
"Mintaj w panierce z puree i fasolką szparagową": [
  "Ziemniaki (300 g) obierz, pokrój na mniejsze kawałki i ugotuj w osolonej wodzie 20 min, aż będą bardzo miękkie.",
  "Fasolkę (150 g) obetnij z końców i gotuj w osolonym wrzątku 8 min, aż będzie miękka. Odcedź.",
  "250 g mintaja (jeśli jest mrożony, wcześniej rozmroź) dokładnie osusz ręcznikiem papierowym, posól i oprósz pieprzem. Jajko roztrzep w głębokim talerzu, a 20 g bułki tartej wsyp na drugi talerz.",
  "Zanurz rybę najpierw w jajku, a potem obtocz w bułce tartej, dociskając, żeby panierka dobrze się trzymała.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnio-dużym ogniu. Smaż mintaja po 4 min z każdej strony, aż panierka będzie złota. Ryba jest gotowa, gdy łatwo rozdziela się widelcem. Przełóż na ręcznik papierowy, żeby odsączyć nadmiar tłuszczu.",
  "Odcedź ziemniaki, dodaj 50 ml podgrzanego mleka i szczyptę soli. Utłucz tłuczkiem na gładkie puree.",
  "Podawaj rybę z puree i fasolką.",
  "💡 Panierowaną rybę przed smażeniem dobrze osusz – dzięki temu panierka lepiej się trzyma."
],
"Sandacz z masłem szałwiowym, ziemniakami i brokułem": [
  "Ziemniaki (350 g) obierz, pokrój na mniejsze kawałki i gotuj w osolonej wodzie 18 min, aż będą miękkie.",
  "Brokuł (150 g) podziel na różyczki i gotuj w osolonej wodzie 5 min do miękkości. Odcedź.",
  "250 g sandacza (filet ze skórą) osusz ręcznikiem papierowym i posól z obu stron.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Połóż rybę skórą w dół i smaż 4 min bez ruszania, aż skóra będzie chrupiąca. Odwróć i smaż 2 min, aż mięso będzie nieprzezroczyste.",
  "Wyjmij rybę na talerz. Na patelnię wrzuć 10 g masła i 5–6 liści szałwii. Smaż 1 min na średnim ogniu, aż masło się spieni i zacznie pachnieć orzechowo.",
  "Odcedź ziemniaki. Rybę ułóż na talerzu, polej masłem szałwiowym i podawaj z ziemniakami i brokułem.",
  "💡 Nie przypiekaj masła na zbyt dużym ogniu, bo szybko się przypali i zrobi gorzkie."
],
"Jambalaya z krewetkami, kurczakiem i kiełbasą": [
  "Cebulę obierz i posiekaj. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę 1 cm. 50 g selera naciowego pokrój w cienkie plasterki. 50 g kiełbasy pokrój w plasterki, a 100 g piersi z kurczaka w kostkę 2 cm.",
  "W szerokim garnku rozgrzej kilka kropel oleju na średnio-dużym ogniu. Obsmażaj kiełbasę i kurczaka 4 min, aż się zrumienią.",
  "Dodaj cebulę, paprykę i seler i smaż 5 min, mieszając, aż warzywa zmiękną.",
  "Wsyp 70 g ryżu, 1 łyżeczkę papryki wędzonej, ½ łyżeczki tymianku, ½ łyżeczki soli i szczyptę pieprzu. Wymieszaj i smaż 1 min.",
  "Wlej 200 g pomidorów z puszki rozgniecionych łyżką i 250 ml wody. Zagotuj, zmniejsz ogień na mały, przykryj i gotuj 18 min, od czasu do czasu mieszając.",
  "Na 4 min przed końcem dodaj 150 g obranych krewetek, przykryj i gotuj, aż będą różowe i nieprzezroczyste. Kurczak ma być w środku biały.",
  "Odstaw na 3 min pod przykryciem, wymieszaj i dopraw solą.",
  "💡 Jambalaya jest ostra tylko tyle, ile dodasz papryki – dla odrobiny pikanterii dodaj szczyptę chili."
],
"Tuńczyk w sezamie z makaronem soba i edamame": [
  "Zagotuj garnek wody. Wsyp 80 g makaronu soba i gotuj według opakowania, zwykle 4–5 min. Na ostatnie 3 min dorzuć 100 g edamame. Odcedź i przepłucz zimną wodą, żeby makaron się nie sklejał.",
  "Na talerz wsyp 1 łyżkę sezamu. Tuńczyka (200 g, świeży filet) osusz ręcznikiem papierowym, posól i dokładnie obtocz w sezamie z każdej strony.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na dużym ogniu, aż zacznie lekko dymić. Połóż tuńczyka i smaż po 1–2 min z każdej strony. Środek ma zostać różowy, a sezam rumiany. Używaj tylko świeżego tuńczyka bardzo dobrej jakości, przeznaczonego do jedzenia na surowo lub w środku różowego.",
  "Przełóż rybę na deskę i odstaw na 2 min, żeby soki się rozeszły.",
  "Makaron wymieszaj z edamame i 2 łyżkami sosu sojowego.",
  "Tuńczyka pokrój ostrym nożem w plastry grubości ok. 1 cm, ułóż na makaronie i podawaj od razu."
],
"Tilapia w panierce kokosowej z batatami i fasolką": [
  "Nagrzej piekarnik do 200°C (góra-dół). Bataty (250 g) obierz i pokrój w słupki grubości ok. 1 cm. Wymieszaj w misce z 1 łyżeczką oleju i szczyptą soli, rozłóż na blasze wyłożonej papierem.",
  "Piecz bataty 13 min na środkowej półce.",
  "W tym czasie osusz 250 g tilapii ręcznikiem papierowym, posól i oprósz pieprzem. Jajko roztrzep w głębokim talerzu, na drugi talerz wsyp 15 g wiórków kokosowych.",
  "Zanurz rybę w jajku, a potem dokładnie obtocz w wiórkach, dociskając.",
  "Wyjmij blachę, przesuń bataty na bok i połóż rybę. Piecz razem 12 min, aż panierka będzie złota, a ryba łatwo rozdziela się widelcem. Bataty mają być miękkie.",
  "W międzyczasie obetnij końce 150 g fasolki i gotuj ją w osolonej wodzie 8 min, aż zmięknie. Odcedź. Podawaj rybę z batatami i fasolką.",
  "💡 Wiórki kokosowe szybko się przypalają – pilnuj ryby w ostatnich minutach pieczenia."
],
"Ośmiornica po galicyjsku z ziemniakami": [
  "Ośmiornicę (250 g) opłucz i odetnij ewentualne resztki. Włóż do garnka i zalej zimną wodą z odrobiną soli tak, by ją przykryła. Zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 35 min.",
  "Ziemniaki (350 g) obierz i pokrój w plastry grubości 1 cm. Po 35 min wsyp je do tej samej wody i gotuj kolejne 15 min.",
  "Ośmiornica jest gotowa, gdy nóż lub widelec wchodzi w najgrubszą część bez oporu. Jeśli jest jeszcze twarda, gotuj ją dodatkowe 10 min.",
  "Fasolkę (150 g) obetnij z końców i ugotuj w osolonym wrzątku 8 min, a potem odcedź.",
  "Wyjmij ośmiornicę i ziemniaki z wody. Macki pokrój w plastry grubości ok. 1 cm.",
  "Ziemniaki ułóż na talerzu, na nich plastry ośmiornicy. Polej 1 łyżką oliwy, posyp 1 łyżeczką papryki wędzonej i szczyptą soli. Podawaj z fasolką.",
  "💡 Wodę z gotowania możesz zostawić jako bazę do zupy rybnej lub sosu – jest bardzo aromatyczna."
],
"Makrela pieczona z kaszą gryczaną i kiszoną kapustą": [
  "Nagrzej piekarnik do 200°C (góra-dół). 180 g makreli osusz, natnij skórę 3 razy w poprzek i natrzyj solą, pieprzem oraz sokiem z pół cytryny.",
  "Ułóż rybę na blasze z papierem do pieczenia i piecz 20 min na środkowej półce, aż skóra będzie lekko zarumieniona, a mięso łatwo się rozdzieli widelcem.",
  "W tym czasie wsyp 70 g kaszy gryczanej do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. Odstaw pod przykryciem na 5 min.",
  "Marchewkę obierz i zetrzyj na tarce o grubych oczkach. Kapustę kiszoną (150 g) odciśnij z nadmiaru soku i pokrój na krótsze kawałki.",
  "Wymieszaj kapustę z marchewką i kilkoma kroplami oleju; jeśli kapusta jest bardzo kwaśna, dodaj szczyptę pieprzu.",
  "Kaszę rozluźnij widelcem. Podawaj makrelę z kaszą i surówką, a resztę cytryny pokrój w ćwiartki do skropienia ryby.",
  "💡 Makrela wydziela intensywny zapach – otwórz okno lub włącz okap."
],
"Halibut pieczony z puree z selera i groszkiem": [
  "Nagrzej piekarnik do 200°C (góra-dół). Seler (300 g) i ziemniaki (250 g) obierz i pokrój w kostkę ok. 2 cm. Gotuj w osolonej wodzie 20 min, aż będą bardzo miękkie.",
  "220 g halibuta osusz, ułóż w naczyniu żaroodpornym, skrop 1 łyżeczką oleju i szczyptą soli, a następnie oprósz pieprzem. Jeśli masz cytrynę, dodaj kilka kropel soku.",
  "Wstaw rybę do piekarnika na środkową półkę i piecz 12–15 min, aż będzie nieprzezroczysta i łatwo rozdzieli się widelcem.",
  "Odcedź seler z ziemniakami i przełóż do garnka. Dodaj 50 ml ciepłego mleka, 10 g masła i szczyptę soli. Zmiksuj blenderem ręcznym na gładkie puree.",
  "100 g groszku wrzuć do wrzątku i gotuj 3 min. Odcedź.",
  "Rozłóż puree na talerzu, połóż na nim rybę, a obok ułóż groszek.",
  "💡 Puree z selera możesz zrobić dzień wcześniej i odgrzać z łyżką mleka."
],
"Dorsz pod pierzynką warzywną z ziemniakami": [
  "Nagrzej piekarnik do 190°C (góra-dół). Ziemniaki (300 g) obierz, pokrój na mniejsze kawałki i ugotuj w osolonej wodzie 20 min, aż będą miękkie.",
  "250 g dorsza (mrożonego wcześniej rozmroź) osusz i ułóż w naczyniu do zapiekania. Posól i oprósz pieprzem.",
  "Marchewkę obierz i zetrzyj na tarce o drobnych oczkach. Cebulę obierz i posiekaj drobno.",
  "Na patelni rozgrzej kilka kropel oleju i smaż cebulę z marchewką 4 min na średnim ogniu, aż zmiękną. Przełóż do miski, przestudź 2 min i wymieszaj z 1 łyżką majonezu.",
  "Rozłóż masę warzywną na rybie i posyp 30 g startego sera żółtego.",
  "Piecz 25 min na środkowej półce, aż wierzch będzie złoty, a ryba łatwo się rozdziela widelcem. Podawaj z ugotowanymi ziemniakami, które możesz posypać odrobiną soli.",
  "💡 Zamiast ziemniaków możesz podać chleb – ryba z pierzynką smakuje też na zimno."
],
"Pad see ew z tofu, brokułem i jajkiem": [
  "Makaron ryżowy (60 g) namocz w gorącej wodzie według opakowania, zwykle 8–10 min, aż będzie giętki. Odcedź. Tofu (200 g) osusz ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm.",
  "Brokuł (150 g) podziel na małe różyczki. Jajka (2 szt.) wbij do miseczki i lekko roztrzep widelcem.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni lub woku na średnio-dużym ogniu. Smaż tofu 6 min, mieszając co minutę, aż będzie złote. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć brokuł, podlej 2 łyżkami wody i smaż 3 min, aż będzie lekko miękki, ale jędrny.",
  "Przesuń brokuł na bok, dolej 1 łyżeczkę oleju i wlej jajka. Mieszaj 1 min, aż się zetną, a potem połącz z brokułem.",
  "Dodaj makaron, tofu i 2 łyżki sosu sojowego. Smaż 2 min, mieszając, aż makaron będzie gorący i pokryty sosem.",
  "Spróbuj i w razie potrzeby dopraw pieprzem. Podawaj od razu, póki makaron jest ciepły."
],
"Tofu w sosie orzechowym z ryżem, edamame i marchewką": [
  "Nagrzej piekarnik do 200°C (góra-dół). Tofu (250 g) osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Rozłóż na blasze wyłożonej papierem i piecz 20 min, obracając po 10 min.",
  "W tym czasie wsyp 60 g ryżu do garnka ze 120 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Edamame (100 g) ugotuj w osolonym wrzątku 4 min i odcedź. Marchewkę obierz i zetrzyj na tarce o grubych oczkach.",
  "W miseczce rozmieszaj 1 łyżkę masła orzechowego z 2 łyżkami sosu sojowego i 2–3 łyżkami gorącej wody na gładki sos. Jeśli masz limonkę, dodaj kilka kropel soku.",
  "Upieczone tofu wymieszaj z sosem w misce, aż kostki będą dokładnie pokryte.",
  "Ryż rozluźnij widelcem i podawaj z tofu, edamame i startą marchewką.",
  "💡 Sos możesz przygotować z większej ilości i trzymać w lodówce do 3 dni."
],
"Tempeh po koreańsku z ryżem i kimchi": [
  "Wsyp 70 g ryżu do garnka ze 140 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Tempeh (200 g) pokrój w plastry grubości ok. 5 mm.",
  "W miseczce wymieszaj 2 łyżki sosu sojowego, 1 łyżeczkę miodu, 1 łyżkę sosu sriracha i 2 łyżki wody.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż tempeh po 3 min z każdej strony, aż się zarumieni.",
  "Wlej sos i gotuj 1–2 min, obracając plastry, aż sos zgęstnieje i oblepi tempeh.",
  "Ryż rozluźnij widelcem, przełóż na talerz, połóż tempeh i dołóż 100 g kimchi.",
  "💡 Kimchi dodaj na talerz zimne, żeby zachować jego chrupkość."
],
"Gulasz z seitanu z pieczarkami i kaszą gryczaną": [
  "Wsyp 80 g kaszy gryczanej do garnka ze 160 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. Odstaw pod przykryciem na 5 min.",
  "Seitan (200 g) pokrój w kostkę ok. 2 cm. Cebulę obierz i posiekaj. Pieczarki (150 g) wytrzyj wilgotną ściereczką i pokrój w ćwiartki. Paprykę usuń z gniazda nasiennego i pokrój w kostkę 1,5 cm.",
  "W szerokim garnku rozgrzej 1 łyżeczkę oleju na średnio-dużym ogniu. Smaż seitan 4 min, aż się lekko zrumieni. Dodaj cebulę i smaż 3 min.",
  "Dodaj pieczarki i smaż 4 min, aż puszczą wodę i trochę się zarumienią. Dodaj paprykę.",
  "Wmieszaj 1 łyżkę koncentratu pomidorowego i 1 łyżeczkę papryki słodkiej, smaż 30 sekund. Wlej 250 ml wody, dopraw ½ łyżeczki soli i szczyptą pieprzu.",
  "Zagotuj, zmniejsz ogień na mały i duś pod przykryciem 20 min, aż sos zgęstnieje. Spróbuj i dopraw.",
  "Kaszę rozluźnij widelcem i podawaj z gulaszem.",
  "💡 Gulasz dobrze znosi mrożenie – wytrzyma 2 miesiące."
],
"Bolognese z soczewicy i granulatu sojowego z makaronem": [
  "Granulat sojowy (50 g) zalej 150 ml gorącej wody z ½ łyżeczki soli, odstaw na 10 min, a potem odcedź i mocno odciśnij.",
  "Cebulę obierz i posiekaj drobno, marchewkę obierz i zetrzyj na tarce o drobnych oczkach. Soczewicę czerwoną (40 g) przepłucz na sitku.",
  "W szerokim garnku rozgrzej kilka kropel oleju na średnim ogniu i smaż cebulę z marchewką 5 min, aż zmiękną.",
  "Dodaj granulat i smaż 3 min. Wsyp soczewicę, 1 łyżeczkę oregano, ½ łyżeczki soli i szczyptę pieprzu.",
  "Wlej 200 g passaty i 250 ml wody. Zagotuj, zmniejsz ogień i gotuj bez przykrycia 20 min, mieszając co kilka minut, aż soczewica się rozpadnie, a sos zgęstnieje.",
  "W międzyczasie ugotuj 80 g makaronu w osolonej wodzie według opakowania, zwykle 9–10 min. Odcedź.",
  "Wymieszaj makaron z sosem lub nałóż sos na makaron i posyp 15 g startego parmezanu.",
  "💡 Sos możesz zrobić w większej ilości i zamrozić na 2 miesiące."
],
"Makaron z soczewicy z brokułem, twarogiem i orzechami": [
  "Zagotuj garnek osolonej wody. Wsyp 100 g makaronu z soczewicy i gotuj według opakowania, zwykle 7–8 min. Na ostatnie 4 min dorzuć 200 g różyczek brokułu.",
  "Orzechy włoskie (15 g) grubo posiekaj. Ząbek czosnku obierz i zetrzyj na drobnej tarce.",
  "Przed odcedzeniem odlej szklankę wody z gotowania, a potem odcedź makaron z brokułem.",
  "W misce rozgnieć widelcem 150 g twarogu z czosnkiem, 15 g startego parmezanu, szczyptą soli i pieprzu. Dodaj 3–4 łyżki wody z makaronu i mieszaj na kremowy sos.",
  "Wymieszaj makaron z brokułem i sosem. Jeśli jest zbyt gęsty, dolej więcej wody z gotowania.",
  "Posyp orzechami i podawaj od razu, póki makaron jest gorący."
],
"Curry z ciecierzycy i tofu ze szpinakiem": [
  "Wsyp 50 g ryżu do garnka ze 100 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem. Tofu (200 g) osusz i pokrój w kostkę ok. 2 cm. Ciecierzycę (150 g) odsącz.",
  "W szerokim garnku rozgrzej kilka kropel oleju na średnim ogniu. Dodaj 1 łyżkę pasty curry i smaż 1 min, mieszając.",
  "Wlej 200 g pomidorów z puszki rozgniecionych łyżką i 50 ml mleka kokosowego. Dodaj ciecierzycę i ¼ łyżeczki soli.",
  "Zagotuj i gotuj 10 min na małym ogniu, aż sos lekko zgęstnieje.",
  "Dodaj tofu i garść szpinaku. Gotuj 5 min, delikatnie mieszając, aż szpinak zwiędnie, a tofu się podgrzeje.",
  "Spróbuj i dopraw solą. Ryż rozluźnij widelcem i podawaj z curry.",
  "💡 Curry smakuje jeszcze lepiej następnego dnia; w lodówce wytrzyma 3 dni."
],
"Kotlety jaglano-twarogowe z surówką z kapusty": [
  "Wsyp 50 g kaszy jaglanej, przepłukanej gorącą wodą, do garnka ze 120 ml wody i szczyptą soli. Zagotuj, przykryj i gotuj na najmniejszym ogniu 15 min. Odstaw przykryty na 10 min, potem rozłóż na talerzu i ostudź.",
  "W misce rozgnieć widelcem 200 g twarogu. Dodaj ostudzoną kaszę, 1 jajko, ½ łyżeczki soli i szczyptę pieprzu. Jeśli masz koperek, dodaj 1 łyżkę posiekanego. Wymieszaj dokładnie.",
  "Zwilż dłonie i formuj 4 kotlety grubości ok. 1,5 cm. Obtocz je w 20 g bułki tartej.",
  "Rozgrzej 2 łyżeczki oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Smaż kotlety po 4 min z każdej strony, aż będą złote.",
  "W tym czasie drobno poszatkuj 150 g kapusty, marchewkę obierz i zetrzyj na tarce o grubych oczkach. Wymieszaj z 2 łyżkami jogurtu naturalnego i szczyptą soli i pieprzu.",
  "Podawaj gorące kotlety z chrupiącą surówką z kapusty i marchewki.",
  "💡 Kotlety możesz przygotować dzień wcześniej i odgrzać na suchej patelni."
],
"Jajka w sosie musztardowym z ziemniakami i fasolką": [
  "Ziemniaki (300 g) obierz i pokrój w kostkę ok. 2 cm. Gotuj w osolonej wodzie 15 min do miękkości. Jajka (4 szt.) ugotuj na twardo: 9 min od zagotowania wody, a potem zalej zimną wodą.",
  "Fasolkę (150 g) obetnij z końców i gotuj w osolonym wrzątku 8 min. Odcedź.",
  "W garnuszku rozmieszaj 1 łyżkę mąki z 200 ml zimnej wody na gładko, bez grudek. Gotuj na średnim ogniu 2 min, ciągle mieszając, aż sos zgęstnieje. Zdejmij z ognia.",
  "W miseczce wymieszaj 150 g jogurtu greckiego z 3 łyżkami ciepłego sosu, a potem wlej do garnuszka. Dodaj 1 łyżkę musztardy, szczyptę soli i pieprzu. Nie gotuj dalej, żeby jogurt się nie zważył.",
  "Jajka obierz i przekrój na pół. Ułóż ziemniaki i fasolkę na talerzu, dodaj jajka i polej sosem.",
  "💡 Sos możesz podgrzać w razie potrzeby, ale tylko na małym ogniu i bez gotowania."
],
"Chili z tempehem, czarną fasolą i ryżem": [
  "Wsyp 50 g ryżu do garnka ze 100 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem.",
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę 1 cm. Fasolę (150 g) i kukurydzę (80 g) odsącz. Tempeh (150 g) rozkrusz palcami na drobne kawałki.",
  "W szerokim garnku rozgrzej kilka kropel oleju na średnim ogniu. Smaż tempeh 4 min, aż się zrumieni, dodaj paprykę i smaż 3 min.",
  "Dodaj ½ łyżeczki kuminu, szczyptę chili w proszku i ¼ łyżeczki soli i smaż 30 sekund, mieszając.",
  "Wlej 200 g pomidorów z puszki rozgniecionych łyżką, dodaj fasolę i kukurydzę. Zagotuj i duś na małym ogniu 15 min, aż chili zgęstnieje.",
  "Spróbuj i dopraw solą. Podawaj z ryżem i 2 łyżkami jogurtu naturalnego.",
  "💡 Chili dobrze się mrozi – wytrzyma w zamrażarce 2 miesiące."
],
"Curry z jajkami i groszkiem z ryżem basmati": [
  "Przepłucz 60 g ryżu basmati na sitku, wsyp do garnka ze 120 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na najmniejszym ogniu 12 min. Odstaw pod przykryciem na 5 min.",
  "Jajka (4 szt.) ugotuj na twardo: 9 min od zagotowania wody, potem zalej zimną wodą i obierz.",
  "Cebulę obierz i posiekaj. Na patelni rozgrzej kilka kropel oleju na średnim ogniu i smaż cebulę 4 min, aż się zeszkli.",
  "Dodaj 1 łyżeczkę garam masala i ¼ łyżeczki soli i smaż 30 sekund. Wlej 200 g pomidorów z puszki rozgniecionych łyżką i duś 10 min, aż sos zgęstnieje.",
  "Dodaj 100 g groszku i gotuj 3 min. Zdejmij z ognia. Wymieszaj 50 g jogurtu z 2 łyżkami sosu i wlej z powrotem, mieszając.",
  "Włóż jajka przekrojone na pół do sosu i podgrzewaj 2 min na małym ogniu, bez gotowania.",
  "Podawaj z ryżem i resztą jogurtu (50 g).",
  "💡 Jeśli dodasz jogurt do zbyt gorącego sosu, może się zważyć – zawsze zdejmij garnek z ognia."
],
"Soczewica duszona z warzywami i jajkami w koszulkach": [
  "Soczewicę (80 g) przepłucz na sitku. Cebulę obierz i posiekaj, marchewkę obierz i pokrój w kostkę ok. 1 cm.",
  "W szerokim garnku rozgrzej 1 łyżeczkę oliwy na średnim ogniu. Smaż cebulę z marchewką 5 min, aż zmiękną.",
  "Dodaj soczewicę, 200 g pomidorów z puszki rozgniecionych łyżką, 300 ml wody, ½ łyżeczki oregano, ½ łyżeczki soli i szczyptę pieprzu.",
  "Zagotuj, zmniejsz ogień na mały i gotuj pod przykryciem 25 min, od czasu do czasu mieszając, aż soczewica będzie miękka.",
  "Łyżką zrób w gulaszu 3 dołki i wbij do każdego jajko (3 szt.). Przykryj i gotuj 5 min na małym ogniu, aż białko się zetnie, a żółtko pozostanie lekko płynne.",
  "Kromkę chleba podpiecz w tosterze lub na suchej patelni. Nałóż soczewicę z jajkami na talerz i podawaj z chlebem.",
  "💡 Jeśli wolisz twarde żółtko, gotuj jajka 2 min dłużej."
],
"Arroz con pollo – kurczak z ryżem z jednego garnka": [
  "Pokrój 220 g piersi z kurczaka w kostkę ok. 2 cm, posól i oprósz pieprzem. Paprykę umyj, usuń gniazdo nasienne i pokrój w paski ok. 1 cm.",
  "W szerokim garnku z pokrywką rozgrzej 1 łyżeczkę oliwy na średnio-dużym ogniu. Smaż kurczaka 4 min, aż się zrumieni. Dodaj paprykę i smaż 2 min.",
  "Wsyp 70 g ryżu i 1 łyżeczkę papryki wędzonej, wymieszaj i smaż 1 min.",
  "Wlej 200 g pomidorów z puszki rozgniecionych łyżką i 300 ml bulionu. Zagotuj i raz wymieszaj.",
  "Zmniejsz ogień na najmniejszy, szczelnie przykryj i gotuj 13 min bez mieszania.",
  "Dodaj 100 g groszku i 20 g oliwek, przykryj i gotuj jeszcze 5 min, aż ryż wchłonie płyn, a kurczak będzie biały w środku.",
  "Odstaw na 5 min pod przykryciem, wymieszaj widelcem i podawaj.",
  "💡 Nie mieszaj ryżu w trakcie gotowania, bo zrobi się kleisty."
],
"Indyk z blachy z batatami i brukselką": [
  "Nagrzej piekarnik do 200°C (góra-dół). Bataty (250 g) obierz i pokrój w kostkę ok. 2 cm. Brukselkę (200 g) obetnij z końców i przekrój na pół. Cebulę obierz i pokrój w ćwiartki.",
  "Na dużej blasze wymieszaj warzywa z 1 łyżką oliwy, ½ łyżeczki tymianku, ½ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie.",
  "Piecz 20 min na środkowej półce, w połowie pieczenia raz zamieszaj.",
  "250 g indyka pokrój w kostkę ok. 2,5 cm, posól i oprósz pieprzem.",
  "Wymieszaj indyka z warzywami na blasze i piecz kolejne 20 min. Mięso jest gotowe, gdy w środku nie ma różowego, a warzywa są miękkie i lekko zrumienione.",
  "Spróbuj i w razie potrzeby dopraw solą.",
  "💡 Danie smakuje dobrze także na zimno, w pudełku do pracy."
],
"Schab pieczony z jabłkami i ziemniakami na jednej blasze": [
  "Nagrzej piekarnik do 200°C (góra-dół). Ziemniaki (300 g) obierz, pokrój w kostkę ok. 2 cm i wymieszaj na blasze z ½ łyżki oleju i szczyptą soli. Piecz 20 min.",
  "200 g schabu natrzyj 1 łyżeczką majeranku, ½ łyżeczki soli, szczyptą pieprzu i pozostałą ½ łyżki oleju.",
  "Jabłko umyj, przekrój na ćwiartki i usuń gniazda nasienne. Cebulę obierz i pokrój w ćwiartki.",
  "Wyjmij blachę, przesuń ziemniaki na bok i połóż schab, jabłko i cebulę. Wstaw z powrotem do piekarnika.",
  "Piecz kolejne 30 min, w połowie pieczenia obróć mięso i zamieszaj ziemniaki. Schab jest gotowy, gdy sok jest przezroczysty, a w środku nie ma różowego.",
  "Odstaw mięso na 5 min, a następnie pokrój w plastry grubości ok. 1 cm. Podawaj z ziemniakami, jabłkiem i cebulą.",
  "💡 Odpoczynek mięsa po pieczeniu sprawi, że będzie soczyste."
],
"Makaron z jednego garnka z kurczakiem, pomidorami i mozzarellą": [
  "Pokrój 220 g piersi z kurczaka w kostkę ok. 2 cm, posól i oprósz pieprzem.",
  "W szerokim garnku rozgrzej kilka kropel oleju na średnio-dużym ogniu. Smaż kurczaka 4 min, aż zbieleje i lekko się zrumieni.",
  "Dodaj 80 g suchego makaronu, 400 g pomidorów z puszki rozgniecionych łyżką, 300 ml bulionu, ½ łyżeczki oregano, szczyptę soli i pieprzu. Zagotuj.",
  "Zmniejsz ogień na średnio-mały i gotuj 12 min bez przykrycia, często mieszając, żeby makaron nie przywarł do dna. Płyn ma się prawie całkowicie wchłonąć.",
  "Wmieszaj garść szpinaku i 50 g porwanej mozzarelli. Przykryj i odstaw na 2 min, aż ser się rozpuści, a szpinak zwiędnie. Kurczak ma być w środku biały.",
  "Spróbuj i dopraw solą oraz pieprzem.",
  "💡 Jeśli sos zrobi się za gęsty, dolej 2–3 łyżki wody."
],
"Kurczak z blachy z kalafiorem i ciecierzycą w kurkumie": [
  "Nagrzej piekarnik do 210°C (góra-dół). Kalafior (300 g) podziel na różyczki wielkości ok. 3 cm. Ciecierzycę (150 g) odsącz i osusz ręcznikiem papierowym.",
  "Na blasze wymieszaj kalafior i ciecierzycę z 1 łyżką oliwy, 1 łyżeczką kurkumy, ½ łyżeczki kuminu, ½ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie i piecz 15 min na środkowej półce.",
  "W tym czasie pokrój 250 g piersi z kurczaka w kostkę ok. 3 cm, posól i oprósz pieprzem.",
  "Dodaj kurczaka do warzyw, wymieszaj i piecz kolejne 20 min, aż kalafior się zarumieni, a kurczak będzie w środku biały.",
  "Wymieszaj 150 g jogurtu naturalnego z ¼ łyżeczki czosnku granulowanego i szczyptą soli.",
  "Nałóż kurczaka z warzywami na talerz i podawaj z jogurtem.",
  "💡 Danie dobrze smakuje także następnego dnia, na zimno."
],
"Udka z kurczaka pieczone z dynią i bulgurem": [
  "Nagrzej piekarnik do 200°C (góra-dół). Dynię (300 g) obierz (hokkaido można zostawić ze skórką) i pokrój w kostkę ok. 2,5 cm.",
  "Wymieszaj dynię z 1 łyżeczką oleju, 1 łyżeczką papryki słodkiej, ½ łyżeczki tymianku i szczyptą soli. Rozłóż na blasze.",
  "Udka (300 g, bez kości) osusz, natrzyj solą, pieprzem i szczyptą papryki. Ułóż na blasze obok dyni.",
  "Piecz 35 min na środkowej półce, w połowie pieczenia obróć mięso i wymieszaj dynię. Udka są gotowe, gdy sok jest przezroczysty, a w środku nie ma różowego.",
  "W tym czasie wsyp 60 g bulguru do garnka ze 150 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na małym ogniu 10 min. Odstaw pod przykryciem na 5 min i rozluźnij widelcem.",
  "Podawaj udka z dynią i bulgurem, a sok z blachy polej na bulgur.",
  "💡 Resztki udek możesz następnego dnia dodać do sałatki."
]
});
Object.assign(KROKI_PELNE, {
"Indyk po prowansalsku z ratatouille i bulgurem": [
  "Nagrzej piekarnik do 200°C (góra-dół). Cukinię, ½ bakłażana, paprykę (bez gniazda nasiennego) i cebulę pokrój w kostkę ok. 2 cm.",
  "Na dużej blasze wymieszaj warzywa z 1 łyżką oliwy, 1 łyżeczką ziół prowansalskich, ½ łyżeczki soli i szczyptą pieprzu. Rozłóż w jednej warstwie.",
  "Piecz 20 min na środkowej półce, w połowie pieczenia raz zamieszaj.",
  "250 g indyka pokrój w kostkę ok. 2,5 cm, posól i oprósz pieprzem.",
  "Wymieszaj indyka z warzywami na blasze i piecz kolejne 20 min, aż mięso będzie w środku całkiem białe, a warzywa miękkie i lekko zrumienione.",
  "W międzyczasie wsyp 70 g bulguru do garnka ze 170 ml wody i szczyptą soli, zagotuj, przykryj i gotuj na małym ogniu 10 min. Odstaw pod przykryciem na 5 min i rozluźnij widelcem.",
  "Spróbuj warzyw i w razie potrzeby dopraw solą. Podawaj bulgur z indykiem i warzywami.",
  "💡 Ratatouille dobrze smakuje także na zimno, a w lodówce wytrzyma 2 dni."
],
"Szybki kurczak z kuskusem, papryką i cukinią": [
  "Wsyp 80 g kuskusu do miski, dodaj szczyptę soli i zalej 80 ml wrzątku. Przykryj talerzem na 5 min, potem rozluźnij widelcem.",
  "220 g kurczaka pokrój w paski szerokości ok. 1 cm. Paprykę umyj, usuń gniazdo nasienne i pokrój w paski, a pół cukinii w półplasterki grubości 5 mm.",
  "Rozgrzej 1 łyżkę oliwy na dużej patelni na średnio-dużym ogniu. Smaż kurczaka 6 min, mieszając, aż się zarumieni. Dopraw ¼ łyżeczki soli i szczyptą pieprzu.",
  "Dodaj paprykę i cukinię i smaż 4 min, aż warzywa będą miękkie, ale nadal jędrne. Kurczak ma być w środku biały.",
  "Wymieszaj kuskus z kurczakiem i warzywami. Spróbuj i dopraw solą oraz pieprzem.",
  "Przełóż na talerz i podawaj z 2 łyżkami jogurtu naturalnego.",
  "💡 Danie nadaje się do pudełka na wynos – jogurt zapakuj osobno."
],
"Wrap z indykiem, hummusem i warzywami": [
  "200 g indyka pokrój w paski szerokości ok. 1 cm. Wymieszaj z 1 łyżeczką papryki słodkiej, ¼ łyżeczki soli i szczyptą pieprzu.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnio-dużym ogniu. Smaż indyka 6 min, mieszając, aż mięso będzie w środku całkiem białe.",
  "Pomidora pokrój w cienkie plasterki, sałatę porwij na paski.",
  "Podgrzej 2 tortille po 30 sekund z każdej strony na suchej patelni, żeby były giętkie.",
  "Na każdą tortillę rozsmaruj po 25 g hummusu (razem 50 g), zostawiając wolny brzeg 2 cm. Połóż sałatę, pomidora i ciepłego indyka.",
  "Zawiń boki do środka, a następnie ciasno zroluj. Przekrój na pół i podawaj od razu.",
  "💡 Wrap zapakowany w papier do pieczenia nadaje się do pudełka na wynos."
],
"Ryż z kimchi, krewetkami i jajkiem sadzonym": [
  "Jeśli ryż nie jest jeszcze ugotowany, ugotuj 70 g suchego ryżu według opakowania, zwykle 12–15 min, i ostudź. Najlepszy jest ryż z poprzedniego dnia. Krewetki (200 g) obierz, jeśli mają skorupki, i osusz. Kimchi (100 g) posiekaj na kawałki ok. 1 cm.",
  "Rozgrzej ½ łyżki oleju na dużej patelni na dużym ogniu. Smaż krewetki 2 min, aż będą różowe. Przełóż na talerz.",
  "Na tej samej patelni smaż kimchi 2 min, mieszając, aż nieco się zrumieni.",
  "Dodaj ryż i 1 łyżkę sosu sojowego, rozbij grudki i smaż 3 min, mieszając, aż ryż będzie gorący.",
  "Wmieszaj krewetki i przełóż ryż na talerz.",
  "Na tej samej patelni rozgrzej resztę oleju (½ łyżki) na średnim ogniu. Wbij jajko i smaż 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne. Połóż jajko na ryżu i podawaj od razu.",
  "💡 Ostrość dania zależy od kimchi – możesz dodać więcej lub mniej."
],
"Makaron z indykiem w kremowym sosie z ajvaru": [
  "Zagotuj osoloną wodę i ugotuj 90 g makaronu według opakowania, zwykle 9–10 min. Przed odcedzeniem odlej ½ szklanki wody z gotowania.",
  "200 g indyka pokrój w paski szerokości ok. 1 cm, posól i oprósz pieprzem.",
  "Rozgrzej patelnię z powłoką nieprzywierającą, skrop kilkoma kroplami oleju i smaż indyka 6 min na średnio-dużym ogniu, aż będzie w środku całkiem biały.",
  "Dodaj 50 g ajvaru, 2 łyżki śmietany i 3 łyżki wody z makaronu. Wymieszaj i podgrzewaj 2 min.",
  "Wrzuć garść szpinaku i gotuj 1 min, aż zwiędnie.",
  "Dodaj odcedzony makaron, wymieszaj i w razie potrzeby dolej więcej wody z gotowania. Podawaj posypane 15 g startego parmezanu.",
  "💡 Ajvar bywa łagodny lub ostry – sprawdź wcześniej jego smak i dopasuj ilość."
],
"Indyk z patelni z fasolką szparagową i makaronem ryżowym": [
  "Makaron ryżowy (70 g) namocz według opakowania, zwykle 8–10 min w gorącej wodzie, i odcedź. 200 g fasolki obetnij z końców, przekrój na pół i gotuj w osolonym wrzątku 5 min. Odcedź.",
  "220 g indyka pokrój w paski szerokości ok. 1 cm. 2 ząbki czosnku obierz i pokrój w cienkie plasterki.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni lub woku na dużym ogniu. Smaż indyka 5 min, mieszając, aż mięso będzie w środku całkiem białe.",
  "Dodaj fasolkę i czosnek i smaż 3 min, mieszając, żeby czosnek się nie przypalił.",
  "Wymieszaj 2 łyżki sosu sojowego z 1 łyżeczką miodu i 2 łyżkami wody. Wlej na patelnię.",
  "Dodaj makaron i mieszaj 1 min, aż będzie pokryty sosem. Podawaj od razu."
],
"Kuskus z krewetkami, cukinią i fetą": [
  "Wsyp 70 g kuskusu do miski, dodaj szczyptę soli i zalej 70 ml wrzątku. Przykryj talerzem na 5 min, potem rozluźnij widelcem.",
  "Pół cukinii pokrój w kostkę ok. 1 cm. 200 g krewetek obierz, jeśli mają skorupki, i dokładnie osusz.",
  "Rozgrzej 1 łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż cukinię 4 min, aż się zrumieni.",
  "Dodaj krewetki, szczyptę soli i pieprzu i smaż 3 min, aż będą różowe i nieprzezroczyste.",
  "Wymieszaj kuskus z cukinią i krewetkami oraz sokiem z ½ cytryny.",
  "Posyp 40 g pokruszonego sera feta i podawaj od razu."
],
"Makaron cytrynowy z kurczakiem i groszkiem": [
  "Zagotuj osoloną wodę. Wsyp 90 g makaronu i gotuj według opakowania, zwykle 9–10 min. Na 3 min przed końcem dorzuć 100 g groszku. Przed odcedzeniem odlej ½ szklanki wody z gotowania.",
  "200 g kurczaka pokrój w paski szerokości ok. 1 cm, posól i oprósz pieprzem.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6 min, mieszając, aż będzie złoty, a w środku nie będzie różowego.",
  "Z cytryny zetrzyj skórkę na drobnej tarce, a następnie wyciśnij sok z połowy.",
  "Dodaj do kurczaka odcedzony makaron z groszkiem, skórkę, sok z cytryny, 20 g startego parmezanu i 3–4 łyżki wody z makaronu. Mieszaj 1 min, aż powstanie lekki sos.",
  "Spróbuj i dopraw solą oraz pieprzem. Podawaj od razu."
],
"x-lunch-1": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka i pokrój w kostkę ok. 2 cm. Obtocz dokładnie w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zarumieni, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła prosto z zamrażarki, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż brokuł zmięknie.",
  "Wyjmij woreczek z ryżem z wody, odsącz, rozetnij nożyczkami i wyłóż ryż na talerz. Dołóż kurczaka z brokułem, a obok 100 g gotowej surówki z marchewki i jabłka.",
  "💡 Woreczek z ryżem możesz ugotować dzień wcześniej i odgrzać w mikrofalówce."
],
"x-lunch-2": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zarumieni, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż brokuł zmięknie.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Posyp danie 15 g pestek dyni, które możesz wcześniej uprażyć 2 min na suchej patelni.",
  "💡 Pestki dyni dodane na końcu zachowają chrupkość."
],
"x-lunch-3": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i dokładnie obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu i smaż kurczaka 6–7 min, mieszając, aż będzie złoty, a w środku nie będzie różowego.",
  "Dodaj 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Wyjmij woreczek z ryżem, odsącz, rozetnij i przełóż ryż na talerz. Obok połóż kurczaka z brokułem, a 2 ogórki kiszone pokrojone w plasterki dołóż do talerza."
],
"x-lunch-4": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zarumieni, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Odsącz woreczek z ryżem, rozetnij nożyczkami i wyłóż ryż na talerz razem z kurczakiem i brokułem.",
  "Pokrój 60 g świeżego awokado w plasterki, oprósz szczyptą soli i dołóż na talerz. Jedz od razu, bo awokado szybko ciemnieje."
],
"x-lunch-5": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż będzie złoty, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Pomidorki koktajlowe (50 g) umyj i przekrój na pół. Rukolę opłucz i osusz.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Obok dołóż garść rukoli i pomidorki."
],
"x-lunch-7": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż będzie złoty, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Do posiłku podaj szklankę (200 ml) soku pomarańczowego 100%."
],
"x-lunch-8": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zarumieni, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin."
],
"x-lunch-9": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż będzie złoty, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "W miseczce wymieszaj 60 g miksu sałat z kilkoma kroplami oliwy, szczyptą soli i pieprzu – to prosty winegret.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Obok podaj sałatę."
],
"x-lunch-10": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu.",
  "W tym czasie osusz 180 g piersi z kurczaka, pokrój w kostkę ok. 2 cm i obtocz w przyprawie gyros.",
  "Rozgrzej łyżkę oliwy na patelni na średnio-dużym ogniu. Smaż kurczaka 6–7 min, mieszając, aż się zarumieni, a w środku nie będzie różowego.",
  "Dorzuć 150 g mrożonego brokuła, podlej 2–3 łyżkami wody, przykryj i duś 4–5 min, aż zmięknie.",
  "Odsącz woreczek z ryżem, rozetnij i wyłóż ryż na talerz razem z kurczakiem i brokułem. Obok dołóż 100 g gotowych tartych buraczków ze słoika, odsączonych z nadmiaru zalewy."
],
"x-lunch-11": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię na średnio-dużym ogniu z odrobiną oleju. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół (np. oregano lub bazylii), szczyptę soli i pieprzu. Duś 3–4 min, aż sos lekko zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Obok dołóż 100 g gotowej surówki z marchewki i jabłka.",
  "💡 Sos możesz zrobić na zapas – w lodówce wytrzyma 3 dni."
],
"x-lunch-12": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię na średnio-dużym ogniu z odrobiną oleju. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Na koniec posyp danie 15 g pestek dyni, wcześniej uprażonych 2 min na suchej patelni."
],
"x-lunch-13": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie podsmaż 160 g mielonego indyka na odrobinie oleju na średnio-dużym ogniu 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Pokrój 2 ogórki kiszone w plasterki i dołóż na talerz."
],
"x-lunch-14": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię z odrobiną oleju na średnio-dużym ogniu. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Pokrój 60 g świeżego awokado w plasterki i dołóż na talerz. Jedz od razu, bo awokado szybko ciemnieje."
],
"x-lunch-15": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie podsmaż 160 g mielonego indyka na odrobinie oleju na średnio-dużym ogniu 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Pomidorki koktajlowe (50 g) umyj i przekrój na pół. Rukolę opłucz i osusz.",
  "Odcedź makaron i wymieszaj z sosem. Obok dołóż garść rukoli i pomidorki."
],
"x-lunch-16": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię z odrobiną oleju na średnio-dużym ogniu. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Na koniec posyp danie 20 g startego parmezanu lub Grana Padano."
],
"x-lunch-17": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie podsmaż 160 g mielonego indyka na odrobinie oleju na średnio-dużym ogniu 5–6 min, rozbijając grudki, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Do posiłku podaj szklankę (200 ml) soku pomarańczowego 100%."
],
"x-lunch-18": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię z odrobiną oleju na średnio-dużym ogniu. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin."
],
"x-lunch-19": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie podsmaż 160 g mielonego indyka na odrobinie oleju na średnio-dużym ogniu 5–6 min, rozbijając grudki łopatką, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "W miseczce wymieszaj 60 g miksu sałat z kilkoma kroplami oliwy, szczyptą soli i pieprzu – to prosty winegret.",
  "Odcedź makaron i wymieszaj z sosem. Obok podaj sałatę."
],
"x-lunch-20": [
  "Zagotuj garnek osolonej wody i wsyp 100 g pełnoziarnistego makaronu penne. Gotuj al dente, 10–11 min.",
  "W tym czasie rozgrzej patelnię z odrobiną oleju na średnio-dużym ogniu. Smaż 160 g mielonego indyka 5–6 min, rozbijając grudki, aż mięso nie będzie już różowe.",
  "Wlej 150 g passaty pomidorowej, dodaj ½ łyżeczki ziół, szczyptę soli i pieprzu. Duś 3–4 min, aż sos zgęstnieje.",
  "Odcedź makaron i wymieszaj z sosem. Obok dołóż 100 g gotowych tartych buraczków ze słoika, odsączonych z nadmiaru zalewy."
],
"x-lunch-21": [
  "Wsyp 100 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 150 ml wrzątku. Przykryj talerzem i odstaw na 3 min.",
  "W tym czasie odsącz tuńczyka z puszki z zalewy, a 60 g kukurydzy odcedź na sitku.",
  "Spulchnij kuskus widelcem, dodaj łyżkę oliwy, tuńczyka i kukurydzę. Delikatnie wymieszaj, żeby nie rozdrobnić ryby, i dopraw pieprzem.",
  "Obok dołóż 100 g gotowej surówki z marchewki i jabłka."
],
"x-lunch-22": [
  "Wsyp 100 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 150 ml wrzątku. Przykryj talerzem i odstaw na 3 min.",
  "W tym czasie odsącz tuńczyka z puszki z zalewy, a 60 g kukurydzy odcedź na sitku.",
  "Spulchnij kuskus widelcem, dodaj łyżkę oliwy, tuńczyka i kukurydzę. Delikatnie wymieszaj i dopraw pieprzem.",
  "Na koniec posyp danie 15 g pestek dyni, które możesz wcześniej uprażyć 2 min na suchej patelni."
]
});
Object.assign(KROKI_PELNE, {
"x-lunch-23": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-24": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-25": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-26": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-27": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-28": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-29": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-30": [
  "Wsyp 100 g kaszy kuskus do miski i wymieszaj ze szczyptą soli. Zagotuj wodę w czajniku, odmierz ok. 150 ml i zalej nią kuskus tak, żeby był całkowicie przykryty.",
  "Przykryj miskę talerzykiem lub pokrywką i odstaw na 3 min, aż kasza wchłonie całą wodę i napęcznieje.",
  "W tym czasie otwórz puszkę tuńczyka w sosie własnym i odlej zalewę przez sitko, lekko dociskając rybę widelcem. Odsącz też 60 g kukurydzy z puszki.",
  "Spulchnij kuskus widelcem, rozcierając grudki, aż ziarenka będą luźne. Dodaj 1 łyżkę oliwy i wymieszaj, żeby kasza się nie sklejała.",
  "Rozdrobnij tuńczyka widelcem na mniejsze kawałki, dodaj go do kuskusu razem z kukurydzą i delikatnie wymieszaj. Dopraw ¼ łyżeczki pieprzu, spróbuj i w razie potrzeby dosól szczyptą soli.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Danie jest gotowe w kilka minut i dobrze nadaje się do lunchboxa – w szczelnym pojemniku wytrzyma w lodówce do 1 dnia."
],
"x-lunch-31": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-32": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-33": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-34": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-35": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-36": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-37": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-38": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-39": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-40": [
  "Napełnij duży garnek ok. 2 litrami wody, dodaj 1 łyżeczkę soli i zagotuj na dużym ogniu.",
  "Wrzuć do wrzącej wody 400 g pierogów z mięsem (całe opakowanie), po kilka sztuk naraz, i od razu delikatnie zamieszaj drewnianą łyżką, żeby nie przywarły do dna. Gotuj od wypłynięcia 3–4 min, aż będą gorące w środku. Jeśli wolisz pierogi zrumienione, pomiń gotowanie i smaż je na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju po 3–4 min z każdej strony, pod przykryciem, aż będą gorące w środku.",
  "W tym czasie w miseczce wymieszaj 150 g skyru naturalnego ze szczyptą soli i ¼ łyżeczki pieprzu na gładki sos. Jeśli jest zbyt gęsty, rozrzedź go łyżką wody.",
  "Wyjmij pierogi łyżką cedzakową (albo z patelni), dobrze odsącz z wody i przełóż na talerz, a obok nałóż sos ze skyru.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Skyr podawaj schłodzony, nie podgrzewaj go razem z pierogami. Ugotowane pierogi wytrzymają w lodówce 1 dzień – odgrzej je na patelni."
],
"x-lunch-41": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-42": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-43": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-44": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-45": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-46": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-47": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-48": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-49": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-50": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w paski szerokości ok. 1,5 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wrzuć kurczaka i smaż 6–7 min, mieszając co minutę, aż mięso zbieleje i lekko się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odsącz 80 g czerwonej fasoli z puszki i przepłucz na sitku. Dodaj do kurczaka i podgrzewaj razem 1–2 min, aż fasola będzie gorąca. Zdejmij patelnię z ognia, a farsz przełóż na talerz.",
  "30 g sera zetrzyj na tarce o grubych oczkach. Rozłóż 2 placki tortilli na blacie i posmaruj każdy cienko sosem czosnkowym na jogurcie (ok. 1 łyżka na placek), zostawiając wolny brzeg ok. 2 cm.",
  "Na środku każdego placka ułóż połowę farszu i posyp połową startego sera. Zegnij boki do środka i zwiń tortillę ciasno w rulon.",
  "Rozgrzej tę samą patelnię (wytartą ręcznikiem papierowym) na średnim ogniu, bez tłuszczu. Połóż tortille szwem do dołu i smaż po ok. 1 min z każdej strony, aż ser się roztopi, a placki lekko się zarumienią. Przekrój tortille ukośnie na pół i przełóż na talerz.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Zawinięte tortille możesz przygotować wieczorem – w folii wytrzymają w lodówce do 1 dnia. Odgrzej je na suchej patelni po 1–2 min z każdej strony."
],
"x-lunch-51": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-52": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
]
});
Object.assign(KROKI_PELNE, {
"x-lunch-53": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Dodatkowo pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i dołóż do plasterków, które już leżą na talerzu.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-54": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-55": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-56": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-57": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-58": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-59": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-60": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek kaszy gryczanej (100 g) i gotuj na średnim ogniu 12 min, według opakowania.",
  "W czasie gotowania pokrój ogórek kiszony w plasterki grubości ok. 3 mm. Wbij 3 jajka po jednym do osobnej miseczki – dzięki temu łatwo wyłowisz ewentualne skorupki.",
  "Gdy kasza gotuje się już ok. 8 min, rozgrzej na patelni 1 łyżeczkę masła klarowanego na średnim ogniu, aż się rozpuści i lekko zapieni.",
  "Delikatnie wsuń jajka na patelnię i smaż 3–4 min na średnim ogniu, aż białko całkowicie się zetnie. Żółtka możesz zostawić płynne albo ściąć dłużej – jak lubisz. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Wyjmij woreczek z kaszą z wody szczypcami i odsącz. Rozetnij go nożyczkami i wysyp kaszę na talerz, rozluźniając widelcem.",
  "Na kaszy ułóż jajka sadzone, obok dołóż plasterki ogórka. 300 ml kefiru nalej do szklanki i podaj do picia.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Jajka najlepiej smakują od razu po usmażeniu. Kaszę możesz ugotować wcześniej – w lodówce wytrzyma do 2 dni, odgrzej ją z łyżką wody."
],
"x-lunch-61": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-62": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-63": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-64": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-65": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-66": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-67": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-68": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-69": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "W miseczce wymieszaj kilka kropel soku z cytryny z kilkoma kroplami oliwy, szczyptą soli i szczyptą pieprzu. Polej tym winegretem 60 g umytego i osuszonego miksu sałat i podaj obok dania.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-70": [
  "Wsyp 90 g kaszy kuskus do miski, dodaj szczyptę soli i zalej ok. 130 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min, aż kasza wchłonie wodę i napęcznieje.",
  "140 g filetu z łososia osusz dokładnie ręcznikiem papierowym, posól szczyptą soli i oprósz szczyptą pieprzu. Z cytryny wyciśnij sok – potrzebujesz ok. 1 łyżki.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Połóż łososia skórą do dołu (jeśli filet ma skórę) i smaż 4 min bez przesuwania, aż spód się zrumieni. Odwróć i smaż 3 min, aż ryba będzie nieprzezroczysta i zacznie rozchodzić się na płatki. Przełóż na talerz.",
  "Na tę samą patelnię wrzuć garść opłukanego świeżego szpinaku i mieszaj ok. 1 min na średnim ogniu, aż zwiędnie. Dopraw szczyptą soli i zdejmij z ognia.",
  "Spulchnij kuskus widelcem i wymieszaj ze szpinakiem. Przełóż na talerz, na wierzchu ułóż łososia i skrop go sokiem z cytryny.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Łosoś najlepiej smakuje zaraz po usmażeniu. Resztki przechowuj w lodówce do 1 dnia i nie odgrzewaj długo, bo ryba się wysuszy."
],
"x-lunch-71": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-72": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-73": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-74": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-75": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-76": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-77": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-78": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-79": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-80": [
  "Zagotuj w garnku ok. 1 litra wody z 1 łyżeczką soli. Wrzuć woreczek z ryżem jaśminowym (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie osusz 170 g polędwiczek z indyka ręcznikiem papierowym, usuń ewentualne błony i pokrój w paski szerokości ok. 1 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż indyka 5–6 min, mieszając co minutę, aż będzie biały w środku i lekko zrumieniony. Przekrój największy kawałek – nie może być różowy.",
  "Wlej 120 g gotowego sosu słodko-kwaśnego ze słoika, zmniejsz ogień na mały i podgrzewaj 2 min, mieszając, aż sos zacznie lekko bulgotać i otuli mięso.",
  "Wyjmij woreczek z ryżem z wody szczypcami i dokładnie odsącz. Rozetnij go nożyczkami, wysyp ryż na talerz i rozluźnij widelcem, a obok lub na wierzchu ułóż indyka w sosie.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Ryż i indyka z sosem przechowuj osobno. W szczelnych pojemnikach wytrzymają w lodówce 2 dni, a ryż odgrzewaj z łyżką wody."
],
"x-lunch-81": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-82": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
]
});
Object.assign(KROKI_PELNE, {
"x-lunch-83": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-84": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-85": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-86": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-87": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-88": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-89": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-90": [
  "Zagotuj w dużym garnku ok. 1 litra wody z 1 łyżeczką soli. Wsyp 100 g makaronu i gotuj al dente, zwykle 8–10 min (według opakowania), od czasu do czasu mieszając. Przed odcedzeniem zachowaj pół szklanki wody z gotowania.",
  "W tym czasie osusz 140 g kurczaka ręcznikiem papierowym i pokrój w kostkę ok. 1,5 cm. Oprósz szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 6–7 min, mieszając co minutę, aż się zrumieni. Przekrój największy kawałek – w środku nie może być różowy.",
  "Odcedź makaron i przełóż na patelnię do kurczaka. Zdejmij patelnię z ognia, dodaj 25 g zielonego pesto i dokładnie wymieszaj. Jeśli makaron jest suchy, dolej 2–3 łyżki wody z gotowania.",
  "40 g mozzarelli odsącz z zalewy i porwij palcami na kawałki. Makaron przełóż na talerz i rozłóż na nim mozzarellę – od ciepła lekko się rozmiękczy.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Pesto dodawaj poza ogniem – przy podgrzewaniu traci świeży zapach i może zgorzknieć. Resztki makaronu wytrzymają w lodówce 1 dzień."
],
"x-lunch-91": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-92": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-93": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-94": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-95": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-96": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-97": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-98": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-99": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-100": [
  "150 g piersi z kurczaka osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Oprósz szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej, wymieszaj.",
  "Rozgrzej rondel lub głęboką patelnię z kilkoma kroplami oleju na średnim ogniu. Smaż kurczaka 5–6 min, mieszając co minutę, aż zbieleje ze wszystkich stron i lekko się zrumieni.",
  "Odsącz 120 g ciecierzycy ze słoika i przepłucz na sitku pod zimną wodą. Dodaj do kurczaka razem ze 150 g passaty i ½ łyżeczki suszonego oregano.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i duś 4–5 min, od czasu do czasu mieszając. Jeśli sos zrobi się zbyt gęsty, dolej 2–3 łyżki wody.",
  "Przekrój największy kawałek kurczaka – w środku ma być biały, bez różowych śladów. Spróbuj gulaszu i dopraw solą oraz pieprzem.",
  "W czasie duszenia podgrzej dużą bułkę grahamkę 1–2 min w tosterze lub piekarniku, aż będzie ciepła i lekko chrupiąca. Gulasz przełóż do głębokiego talerza i podaj z bułką.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Gulasz smakuje jeszcze lepiej następnego dnia – w zamkniętym pojemniku w lodówce wytrzyma 3 dni. Bułkę dokup lub podgrzej osobno."
],
"x-lunch-101": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Obok dania ułóż 100 g gotowej surówki z marchewki i jabłka i podawaj od razu, póki całość jest ciepła.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-102": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Na wierzch posyp 15 g pestek dyni. Jeśli chcesz, wcześniej uprażyj je 1–2 min na suchej patelni, aż zaczną lekko strzelać i pachnieć.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-103": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Pokrój 2 ogórki kiszone w plasterki grubości ok. 3 mm i ułóż je obok dania – ich kwaskowość dobrze równoważy resztę talerza.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-104": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Przekrój 60 g świeżego awokado wzdłuż, wyjmij pestkę, wydrąż miąższ łyżką i pokrój w plasterki. Ułóż obok dania i oprósz szczyptą soli. Awokado kroj tuż przed jedzeniem, bo szybko ciemnieje.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-105": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Garść rukoli opłucz i osusz. 50 g pomidorków koktajlowych umyj i przekrój na pół. Ułóż rukolę i pomidorki obok dania, a pomidorki oprósz szczyptą soli.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-106": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Zetrzyj 20 g parmezanu lub Grana Padano na drobnej tarce i posyp nim danie tuż przed podaniem, żeby ser zachował aromat.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-107": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Do posiłku nalej szklankę (200 ml) dobrze schłodzonego soku pomarańczowego 100%.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-108": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Tuż przed podaniem skrop danie łyżeczką (5 ml) oliwy extra virgin – nie podgrzewaj jej, żeby zachowała pełny aromat.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-109": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "W miseczce wymieszaj kilka kropel oliwy ze szczyptą soli i szczyptą pieprzu – to prosty winegret (jeśli masz, dodaj kilka kropel soku z cytryny). Dodaj 60 g umytego i osuszonego miksu sałat, delikatnie przemieszaj i podaj obok dania.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
],
"x-lunch-110": [
  "100 g chudej szynki pokrój w kostkę ok. 1 cm. Szczypiorek opłucz, osusz i posiekaj drobno. 80 g twarogu rozgnieć widelcem na grudki.",
  "Wyjmij 300 g gotowych kopytek z opakowania i rozdziel te, które się skleiły. Rozgrzej patelnię z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, wrzuć kopytka i smaż 5–6 min, mieszając co minutę, aż się zrumienią i będą gorące w środku.",
  "Dodaj pokrojoną szynkę i smaż razem jeszcze 2 min, aż szynka lekko się podsmaży.",
  "Zdejmij patelnię z ognia, wkrusz twaróg, dodaj większość szczypiorku i ¼ łyżeczki pieprzu. Delikatnie wymieszaj, spróbuj i dopraw odrobiną soli – szynka jest już słona. Przełóż kopytka na talerz i posyp resztą szczypiorku.",
  "Odsącz 100 g gotowych tartych buraczków ze słoika z nadmiaru zalewy na sitku i ułóż je obok dania.",
  "💡 Otwarte opakowanie kopytek zużyj w ciągu 1–2 dni. Danie najlepiej smakuje od razu, gdy twaróg jest jeszcze lekko ciepły."
]
});
