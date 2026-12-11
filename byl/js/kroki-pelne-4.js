/* Pełne przepisy – przekąski i szejki. Klucz: nazwa przepisu z aplikacji albo numer posiłku z planu (x-…).
   Każdy przepis to lista kroków na 1 porcję; pozycje zaczynające się od 💡 to wskazówki. */
var KROKI_PELNE = KROKI_PELNE || {};
Object.assign(KROKI_PELNE, {
"Szejk kawowy z odżywką i bananem": [
  "Zaparz espresso (ok. 30–40 ml) i odstaw na kilka minut, aż całkiem ostygnie – gorąca kawa mogłaby zważyć białko z odżywki i zepsuć konsystencję. Jeśli się spieszysz, wstaw filiżankę na 5 min do zamrażarki.",
  "Obierz 1 banana i pokrój go w grube plasterki. Do kielicha blendera wlej 300 ml mleka, dodaj banana, 20 g płatków owsianych i 30 g odżywki białkowej.",
  "Dolej ostudzone espresso i miksuj 40–60 sekund na wysokich obrotach, aż płatki całkiem się rozdrobnią, a szejk będzie gładki i spieniony.",
  "Spróbuj. Jeśli chcesz, dodaj kilka kostek lodu i zmiksuj jeszcze 10 sekund. Przelej do szklanki i wypij od razu.",
  "💡 Banana możesz wcześniej obrać, pokroić i zamrozić – szejk będzie gęstszy i zimny bez dodawania lodu."
],
"Zielony koktajl ze szpinakiem i kefirem": [
  "Przepłucz 50 g szpinaku pod zimną wodą, odsącz i odetnij ewentualne grube łodygi. Obierz 1 banana i pokrój go w kawałki.",
  "Do kielicha blendera wlej 400 ml kefiru, a potem dodaj szpinak, banana, 15 g siemienia lnianego i 30 g odżywki białkowej. Płyn na dole pomaga ostrzom złapać liście.",
  "Miksuj 1 min na najwyższych obrotach, aż w koktajlu nie będzie widać kawałków liści. Jeśli jest za gęsty, dolej 2–3 łyżki zimnej wody i zmiksuj jeszcze 10 sekund.",
  "Przelej do wysokiej szklanki i wypij od razu, bo siemię lniane z czasem zagęszcza koktajl.",
  "💡 Banan słodzi koktajl, więc miód nie jest potrzebny. Szpinaku w smaku prawie nie czuć, a daje intensywnie zielony kolor."
],
"Kanapki z masłem orzechowym i bananem + mleko": [
  "Obierz 1 banana i pokrój go w plasterki grubości ok. 5 mm.",
  "Rozsmaruj łącznie 30 g masła orzechowego na 2 kromkach chleba, aż do brzegów, żeby banan miał się do czego przykleić.",
  "Na kromki ułóż plasterki banana, lekko zachodzące na siebie. Możesz złożyć je w jedną kanapkę albo zostawić dwie otwarte.",
  "Jedz od razu, popijając 250 ml mleka (zimnego albo lekko podgrzanego przez 1 min w mikrofalówce)."
],
"Twaróg z borówkami, orzechami i miodem": [
  "Wyłóż 200 g twarogu do miski i rozgnieć go widelcem. Dodaj 1–2 łyżki mleka lub wody i mieszaj, aż masa będzie kremowa, bez dużych grudek.",
  "Przepłucz 100 g borówek na sitku i dobrze odsącz. Posiekaj nożem 15 g orzechów włoskich na kawałki wielkości ziarenek grochu.",
  "Na twaróg wsyp borówki i orzechy, a na wierzch polej 1 łyżeczką miodu. Delikatnie wymieszaj albo zostaw warstwami i jedz od razu.",
  "💡 Orzechy dodawaj tuż przed jedzeniem, żeby zostały chrupiące."
],
"Jajka na twardo z hummusem i warzywami": [
  "Włóż 3 jajka do małego garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu, aż żółtka będą całkiem ścięte.",
  "Odlej wrzątek i zalej jajka zimną wodą na 3 min, żeby łatwiej się obierały. Obierz je i przekrój na połówki.",
  "W tym czasie umyj 1 paprykę, usuń gniazdo nasienne i pokrój ją w słupki grubości ok. 1 cm. Marchewkę obierz i pokrój w słupki podobnej wielkości.",
  "Nałóż 60 g hummusu do małej miseczki. Na talerzu ułóż jajka i słupki warzyw, posyp jajka szczyptą soli i pieprzu, a warzywa maczaj w hummusie.",
  "💡 Ugotowane jajka w skorupkach wytrzymają w lodówce do 3 dni, więc możesz ugotować je na zapas."
],
"Wafle ryżowe z twarogiem i dżemem": [
  "Rozgnieć 150 g twarogu widelcem w miseczce, żeby był miękki i łatwy do smarowania. Jeśli jest bardzo suchy, dodaj łyżkę mleka lub wody.",
  "Rozsmaruj twaróg równo na 4 waflach ryżowych, nie dociskając zbyt mocno, bo wafle łatwo się kruszą.",
  "Na wierzch każdego wafla nałóż łyżeczką porcję dżemu (łącznie 30 g) i rozsmaruj. Jedz od razu, dopóki wafle są chrupiące."
],
"Domowe batony owsiane z orzechami": [
  "Rozgrzej piekarnik do 180°C (góra-dół) i wyłóż blaszkę lub formę ok. 15 x 20 cm papierem do pieczenia.",
  "Obierz 1 banana i rozgnieć go widelcem w misce na gładką papkę. Posiekaj 10 g orzechów włoskich i 10 g gorzkiej czekolady na małe kawałki.",
  "Do banana dodaj 40 g płatków owsianych, 15 g masła orzechowego, 15 g odżywki białkowej, orzechy i czekoladę. Mieszaj łyżką, aż składniki połączą się w zwartą, lepką masę.",
  "Wyłóż masę na papier i dociśnij mokrą łyżką w prostokąt grubości ok. 1,5 cm. Piecz na środkowej półce 20 min, aż brzegi się lekko zrumienią.",
  "Wyjmij z piekarnika i zostaw na blaszce na 10 min, aż stwardnieją. Potem przenieś na kratkę i po całkowitym ostygnięciu pokrój w batony.",
  "💡 Batony w szczelnym pojemniku wytrzymają w lodówce 4 dni."
],
"Jogurt proteinowy z granolą i kiwi": [
  "Obierz 2 kiwi cienko nożem lub obieraczką, a następnie pokrój w półplasterki albo w kostkę ok. 1 cm.",
  "Przełóż 1 jogurt proteinowy do miski i wyrównaj powierzchnię łyżką. Ułóż na nim kiwi.",
  "Tuż przed jedzeniem posyp 40 g granoli, żeby zachowała chrupkość. Wymieszaj delikatnie albo jedz warstwami, najlepiej prosto z lodówki.",
  "💡 Wybierz dojrzałe kiwi, lekko miękkie przy ściśnięciu – będzie słodsze."
],
"Kefir z płatkami owsianymi i malinami": [
  "Do miski lub dużego słoika wsyp 40 g płatków owsianych i zalej je 400 ml kefiru. Wymieszaj dokładnie łyżką.",
  "Odstaw na 5 min, aż płatki napęcznieją, a kefir lekko zgęstnieje. Jeśli wolisz miększe płatki, zostaw na dłużej.",
  "Przepłucz 100 g malin i odsącz. Dodaj je do kefiru, polej 1 łyżeczką miodu i delikatnie wymieszaj. Jedz łyżką albo pij."
],
"Proteinowy mus czekoladowy ze skyru": [
  "Obierz 1 banana i przekrój go na pół. Jedną połowę pokrój w grube plasterki i odłóż do podania.",
  "Do wysokiego naczynia włóż 250 g skyru, 10 g kakao, 1 łyżeczkę miodu i drugą połowę banana. Miksuj blenderem ręcznym 30–40 sekund, aż mus będzie jednolity i bez grudek kakao.",
  "Przełóż mus do miseczki lub szklanki, ułóż na wierzchu plasterki banana i zetrzyj 10 g gorzkiej czekolady na tarce o drobnych oczkach.",
  "💡 Jeśli lubisz gęstszy deser, wstaw mus na 15 min do lodówki."
],
"Skyr pitny z mieszanką studencką i jabłkiem": [
  "Umyj 1 jabłko pod bieżącą wodą i osusz. Możesz zjeść je w całości ze skórką albo pokroić w ćwiartki i usunąć gniazda nasienne.",
  "Przesyp 40 g mieszanki studenckiej do woreczka lub pojemnika. 330 ml skyru pitnego wstrząśnij przed otwarciem.",
  "Jedz jabłko i garść mieszanki na przemian, popijając skyrem. Zestaw dobrze znosi transport w torbie, a skyr najlepiej smakuje schłodzony."
],
"Zawijaniec z masłem orzechowym i bananem + mleko": [
  "Obierz 1 banana. Połóż 1 tortillę płasko na talerzu i rozgrzej ją przez 20 sekund w mikrofalówce albo na suchej patelni, żeby była elastyczna i się nie łamała.",
  "Rozsmaruj 20 g masła orzechowego po całej tortilli, zostawiając wolny brzeg ok. 2 cm.",
  "Połóż banana przy brzegu tortilli i zwiń ciasno w rulon, podwijając boki. Możesz przekroić zawijaniec na pół po skosie.",
  "Jedz od razu, popijając 250 ml mleka."
],
"Muffinki bananowo-owsiane (2 sztuki)": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Przygotuj 2 foremki na muffinki – silikonowe albo papilotki wstawione do formy.",
  "Obierz 1 banana i rozgnieć go widelcem w misce na gładką papkę. Dodaj 1 jajko i energicznie wymieszaj, aż masa będzie jednolita.",
  "Wsyp 40 g płatków owsianych i 15 g odżywki białkowej, wymieszaj i odstaw na 3 min, żeby płatki wchłonęły płyn. Na końcu delikatnie wmieszaj 20 g borówek.",
  "Przełóż ciasto do 2 foremek, wypełniając je do ok. ¾ wysokości. Piecz 18 min, aż wierzch się zrumieni, a patyczek wbity w środek będzie suchy.",
  "Wyjmij i zostaw na 5 min w foremkach, żeby muffinki się ustabilizowały, a potem przełóż na kratkę.",
  "💡 Ostudzone muffinki w pojemniku trzymaj w lodówce do 3 dni."
],
"Szejk gruszkowo-cynamonowy na kefirze": [
  "Umyj 1 gruszkę, przekrój ją na ćwiartki, usuń gniazda nasienne i pokrój w kawałki, ze skórką lub bez.",
  "Do kielicha blendera wlej 400 ml kefiru i dodaj gruszkę, 30 g odżywki białkowej, 20 g płatków owsianych oraz ¼ łyżeczki cynamonu.",
  "Miksuj 40–60 sekund, aż płatki się rozdrobnią, a szejk będzie gładki. Spróbuj i w razie potrzeby dodaj jeszcze szczyptę cynamonu.",
  "Przelej do szklanki i wypij od razu."
],
"Szejk pomarańczowo-marchewkowy z jogurtem": [
  "Obierz 1 pomarańczę z białych skórek, podziel na cząstki i usuń widoczne pestki. Obierz 1 marchewkę i zetrzyj ją na tarce o drobnych oczkach.",
  "Do kielicha blendera włóż pomarańczę, marchewkę, 200 g jogurtu greckiego, 30 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 1 min na wysokich obrotach, aż nie będzie wyczuwalnych drobinek marchwi. Jeśli szejk jest za gęsty, dolej 50–100 ml wody i zmiksuj jeszcze 10 sekund.",
  "Przelej do szklanki i pij od razu, dopóki jest zimny i spieniony."
],
"Kanapki z tuńczykiem i ogórkiem kiszonym": [
  "Odsącz tuńczyka z zalewy na sitku, żeby pasta nie była wodnista. Przełóż do miseczki i rozdrobnij widelcem.",
  "Pokrój 1 ogórek kiszony w drobną kostkę ok. 3 mm i lekko odciśnij nadmiar soku. Dodaj do tuńczyka razem z 1 łyżką jogurtu naturalnego.",
  "Dopraw szczyptą pieprzu i wymieszaj na jednolitą pastę. Spróbuj – ogórek jest słony, więc sól zwykle nie jest potrzebna.",
  "Rozłóż pastę na 3 kromkach chleba i jedz od razu, żeby chleb nie zdążył nasiąknąć.",
  "💡 Samą pastę możesz zrobić dzień wcześniej i trzymać w lodówce w zamkniętym pojemniku."
],
"Jabłko z masłem orzechowym i skyrem": [
  "Umyj 2 jabłka, przekrój każde na pół, a następnie na ćwiartki. Wytnij gniazda nasienne.",
  "Włóż 30 g masła orzechowego do małej miseczki, a 200 g skyru przełóż do drugiej. Jeśli masło jest twarde, podgrzej je 10 sekund w mikrofalówce.",
  "Maczaj ćwiartki jabłek w maśle orzechowym i jedz na przemian ze skyrem.",
  "💡 Jeśli kroisz jabłka wcześniej, skrop je kilkoma kroplami soku z cytryny (jeśli masz), żeby nie ciemniały."
],
"Kabanosy z papryką, serem i waflami": [
  "Umyj 1 paprykę, usuń gniazdo nasienne i pokrój ją w paski szerokości ok. 1 cm.",
  "Pokrój 30 g sera żółtego w kostkę ok. 1 cm, a 60 g kabanosów w kawałki długości ok. 5 cm albo zostaw w całości.",
  "Ułóż na talerzu lub w pojemniku kabanosy, ser, paski papryki i 2 wafle ryżowe. Paski papryki możesz maczać w odrobinie jogurtu naturalnego (jeśli masz).",
  "💡 Na wynos wafle trzymaj osobno, żeby nie zmiękły od wilgoci papryki."
],
"Placuszki z serka wiejskiego": [
  "Do miski włóż 200 g serka wiejskiego, odlewając nadmiar płynu z opakowania. Dodaj 1 jajko i rozgnieć wszystko widelcem na bardziej jednolitą masę.",
  "Wsyp 30 g mąki i mieszaj, aż nie będzie suchych grudek. Ciasto powinno być gęste i spadać z łyżki z oporem.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją 1 łyżeczką oleju, rozprowadzając go papierowym ręcznikiem.",
  "Nakładaj ciasto łyżką, formując placuszki o średnicy ok. 6 cm. Smaż po 2 min z każdej strony, aż się zrumienią, a brzegi się zetną.",
  "Przełóż na talerz i polej 1 łyżeczką miodu. Jedz od razu, póki są ciepłe.",
  "💡 Nie smaż na zbyt dużym ogniu – środek musi zdążyć się dobrze ściąć."
],
"Lody z mrożonego banana z odżywką": [
  "Wyjmij 2 mrożone banany z zamrażarki i zostaw na 3 min, żeby lekko zmiękły, jeśli są w dużych kawałkach.",
  "Do blendera wrzuć banany, 30 g odżywki białkowej i 10 g kakao, a następnie wlej 50 ml mleka. Zacznij miksować na niskich obrotach, a w razie potrzeby przerwij i zgarnij masę ze ścianek.",
  "Miksuj 1–2 min, aż powstanie gęsty, kremowy krem przypominający lody. Jeśli blender się zacina, dolej łyżkę mleka.",
  "Przełóż do miseczki i jedz od razu, zanim lody zaczną się topić."
],
"Ciasteczka owsiano-bananowe (3–4 sztuki)": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Obierz 1 banana i rozgnieć go widelcem w misce na gładką papkę. Posiekaj 10 g orzechów włoskich.",
  "Dodaj 50 g płatków owsianych, 15 g odżywki białkowej, 15 g rodzynek i orzechy. Wymieszaj dokładnie, aż masa będzie lepka i zwarta.",
  "Mokrą łyżką nakładaj kopczyki masy na blachę i spłaszcz je palcami do grubości ok. 1 cm. Uformuj 3–4 ciasteczka w odstępach ok. 2 cm.",
  "Piecz 15 min, aż brzegi się zrumienią. Ostudź 5 min na blasze, a potem przełóż na kratkę.",
  "💡 Ciasteczka w pojemniku zachowają świeżość 3 dni."
],
"Sałatka owocowa ze skyrem": [
  "Umyj owoce. Obierz 1 banana i pokrój w plasterki. Z 1 jabłka usuń gniazdo nasienne i pokrój je w kostkę ok. 1,5 cm.",
  "Obierz 1 kiwi i pokrój w plasterki, a następnie na ćwiartki. 100 g winogron przekrój na połówki i usuń pestki, jeśli są.",
  "Posiekaj 15 g orzechów włoskich na grubsze kawałki.",
  "Włóż owoce do miski, dodaj 250 g skyru i delikatnie wymieszaj, żeby nie rozgnieść banana. Posyp orzechami i podawaj od razu.",
  "💡 Jeśli nie zjesz od razu, skrop jabłko i banana kilkoma kroplami soku z cytryny (jeśli masz), żeby nie ściemniały."
],
"Mini wrap z szynką i hummusem": [
  "Połóż 1 tortillę na desce i rozsmaruj na niej 40 g hummusu, zostawiając wolny brzeg ok. 2 cm.",
  "Na hummusie ułóż 80 g szynki, układając plastry lekko na siebie, a na wierzch rozsyp 30 g rukoli. Jeśli rukola jest mokra po umyciu, wcześniej dokładnie ją osusz.",
  "Zawiń boki do środka i zwiń tortillę ciasno w rulon, dociskając, żeby nadzienie nie wypadało. Przekrój po skosie ostrym nożem na 2 części i podawaj od razu.",
  "💡 Jeśli zabierasz wrap ze sobą, owiń go papierem do pieczenia lub folią – w lodówce wytrzyma do kilku godzin."
],
"Granola z mlekiem i bananem": [
  "Obierz 1 banana i pokrój w plasterki grubości ok. 5 mm.",
  "Do miski wsyp 60 g granoli i ułóż na niej plasterki banana. Zalej 300 ml mleka dopiero tuż przed jedzeniem, żeby granola nie rozmiękła.",
  "Zamieszaj łyżką i jedz od razu, najpóźniej po 1–2 min, gdy granola lekko zmięknie, ale nadal będzie chrupiąca.",
  "💡 Mleko może być zimne albo lekko podgrzane."
],
"Koktajl borówkowy z siemieniem lnianym": [
  "Jeśli 150 g borówek jest świeżych, przepłucz je i odsącz. Mrożone możesz użyć prosto z zamrażarki.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj borówki, 15 g siemienia lnianego i 30 g odżywki białkowej.",
  "Miksuj 1 min na wysokich obrotach, aż kolor będzie jednolity, a skórki borówek całkiem rozdrobnione. Przelej do szklanki i pij od razu."
]
});
Object.assign(KROKI_PELNE, {
"Ciasto czekoladowe z kubka (mug cake)": [
  "Wsyp 40 g płatków owsianych do blendera lub młynka i zmiel na drobną mąkę, ok. 20–30 sekund.",
  "Do dużego kubka (ok. 300 ml, nadającego się do mikrofalówki) przesyp zmielone płatki, dodaj 15 g odżywki białkowej i 10 g kakao. Wymieszaj widelcem.",
  "Dodaj 1 jajko, 50 ml mleka i 1 łyżeczkę miodu. Mieszaj dokładnie 1 min, także przy dnie, aż nie będzie suchych grudek.",
  "Wstaw kubek do mikrofalówki i podgrzewaj 90 sekund na pełnej mocy. Ciasto urośnie i będzie sprężyste w dotyku. Jeśli w środku jest jeszcze płynne, dogrzej 15–20 sekund.",
  "Zostaw na 1 min, żeby ciasto się ustabilizowało, i jedz łyżeczką prosto z kubka. Uważaj, bo kubek jest gorący."
],
"Kefir z owocami leśnymi i chia": [
  "Do kielicha blendera wlej 400 ml kefiru, dodaj 100 g mrożonych owoców leśnych (nie trzeba ich rozmrażać) i 15 g odżywki białkowej.",
  "Miksuj ok. 1 min, aż koktajl będzie gładki, a pestki owoców rozdrobnione.",
  "Przelej do dużego słoika lub szklanki, wsyp 15 g nasion chia i energicznie wymieszaj łyżką. Odstaw na 5 min, a potem wymieszaj jeszcze raz, żeby nasiona nie skleiły się w grudki. Koktajl lekko zgęstnieje."
],
"Banany w gorzkiej czekoladzie ze skyrem": [
  "Obierz 2 banany i pokrój każdy w grube plasterki ok. 2 cm. Posiekaj nożem 15 g orzechów włoskich na drobne kawałki.",
  "Połam 20 g gorzkiej czekolady do miseczki i roztop w mikrofalówce, podgrzewając po 20 sekund i mieszając po każdym razie, aż będzie gładka (ok. 1 min łącznie). Możesz też roztopić ją w kąpieli wodnej.",
  "Nabijaj kawałki banana na wykałaczki lub maczaj widelcem w czekoladzie, a potem posypuj orzechami. Układaj na talerzu wyłożonym papierem do pieczenia.",
  "Wstaw do zamrażarki na 5 min, aż czekolada stwardnieje. Podawaj ze 200 g skyru w miseczce."
],
"Jajka faszerowane tuńczykiem": [
  "Włóż 3 jajka do małego garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę, zalej jajka zimną na 3 min, a następnie obierz.",
  "Przekrój jajka wzdłuż na połówki. Delikatnie wyjmij żółtka łyżeczką do miseczki, a białka ułóż na talerzu wgłębieniem do góry.",
  "Do żółtek dodaj pół puszki dobrze odsączonego tuńczyka, 1 łyżkę jogurtu naturalnego i 1 łyżkę posiekanego szczypiorku. Dopraw szczyptą soli i pieprzu i rozgnieć widelcem na gładką pastę.",
  "Nałóż pastę łyżeczką w białka, tworząc kopczyki. Posyp resztą szczypiorku i podawaj od razu albo po 10 min w lodówce.",
  "💡 Faszerowane jajka najlepiej zjeść w ciągu 1 dnia, trzymając je w lodówce pod przykryciem."
],
"Skyr z kiwi i pestkami dyni": [
  "Obierz 2 kiwi i pokrój je w plasterki albo w kostkę ok. 1 cm.",
  "Przełóż 250 g skyru do miseczki i wyrównaj powierzchnię łyżką. Ułóż na nim kiwi i polej 1 łyżeczką miodu.",
  "Posyp 15 g pestek dyni tuż przed jedzeniem, żeby były chrupiące. Jedz od razu, najlepiej prosto z lodówki, gdy skyr jest zimny.",
  "💡 Pestki dyni możesz wcześniej uprażyć 2 min na suchej patelni – będą bardziej aromatyczne. Wybierz dojrzałe kiwi, bo jest słodsze."
],
"Drożdżówka z serem i kefir (w drodze)": [
  "Wyjmij 1 drożdżówkę z serem z opakowania. Jeśli masz piekarnik lub toster, podgrzej ją 3–4 min w 180°C, żeby była ciepła. Możesz też zjeść ją w temperaturze pokojowej.",
  "Wstrząśnij 400 ml kefiru przed otwarciem i przelej do szklanki albo pij prosto z butelki. Kefir najlepiej smakuje schłodzony.",
  "Jedz drożdżówkę na przemian z kefirem, jako szybki posiłek w biegu. Zjedz ją w ciągu kilku godzin od zakupu, żeby nie wyschła.",
  "💡 To opcja awaryjna, gdy nie masz nic przygotowanego. Jeśli masz chwilę, dołóż owoc, na przykład jabłko lub banana."
],
"Gorące kakao proteinowe": [
  "Do rondelka wlej 300 ml mleka, wsyp 10 g kakao i rozmieszaj trzepaczką, żeby nie było grudek.",
  "Podgrzewaj na średnim ogniu 3–4 min, mieszając, aż mleko będzie gorące i zacznie parować. Nie doprowadzaj do wrzenia.",
  "Zdejmij z ognia i odstaw na 2 min, aż lekko przestygnie. Wsyp 30 g odżywki białkowej, dodaj 1 łyżeczkę miodu i mieszaj trzepaczką ok. 30 sekund, aż nie będzie grudek.",
  "Przelej do kubka i pij na ciepło.",
  "💡 Odżywki nie dodawaj do wrzącego mleka – białko się zważy i napój będzie grudkowaty."
],
"Tost z masłem orzechowym i dżemem + mleko": [
  "Opiekaj 2 kromki chleba tostowego w tosterze lub na suchej patelni, po 1–2 min z każdej strony, aż będą złociste.",
  "Gorące kromki posmaruj 20 g masła orzechowego, równomiernie do brzegów. Na jedną kromkę nałóż 20 g dżemu i rozsmaruj.",
  "Złóż kromki w kanapkę i przekrój po przekątnej. Jedz od razu, popijając 250 ml mleka."
],
"Koktajl malinowy z twarogiem": [
  "Do kielicha blendera wlej 250 ml mleka, dodaj 150 g twarogu, 100 g malin (świeżych lub mrożonych) i 1 łyżeczkę miodu.",
  "Miksuj 1 min na wysokich obrotach, aż koktajl będzie kremowy i bez grudek twarogu. Jeśli twaróg jest bardzo zbity, rozgnieć go wcześniej widelcem.",
  "Jeśli nie lubisz pestek malin, przecedź koktajl przez sitko. Przelej do szklanki i pij od razu."
],
"Orzechy i rodzynki z kefirem": [
  "Wsyp 30 g orzechów włoskich i 20 g rodzynek do miseczki lub woreczka. Orzechy możesz grubo posiekać.",
  "Wstrząśnij 400 ml kefiru i przelej do szklanki lub miski. Kefir powinien być dobrze schłodzony.",
  "Jedz orzechy i rodzynki na przemian z kefirem albo wsyp je do kefiru i wymieszaj łyżką. Rodzynki lekko zmiękną w kefirze po ok. 5 min, więc możesz chwilę poczekać.",
  "💡 Zestaw możesz zabrać ze sobą – kefir trzymaj w lodówce lub torbie termicznej, najdłużej do 2 godz. poza lodówką."
],
"Wafle ryżowe z awokado i jajkiem": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min na średnim ogniu, następnie odlej wodę i zalej jajka zimną na 3 min. Obierz je.",
  "W tym czasie przekrój pół awokado, usuń pestkę (jeśli została) i wydrąż miąższ łyżką do miseczki. Rozgnieć widelcem ze szczyptą soli, szczyptą pieprzu i kilkoma kroplami soku z cytryny (jeśli masz).",
  "Pokrój jajka w plastry grubości ok. 5 mm.",
  "Posmaruj 4 wafle ryżowe pastą z awokado, ułóż plastry jajek i posyp odrobiną soli i pieprzu. Jedz od razu, póki wafle są chrupiące."
],
"Bułka z szynką i serem + sok pomarańczowy": [
  "Przekrój 1 bułkę wzdłuż nożem do chleba, nie przecinając do końca. Jeśli lubisz, podpiecz ją 2 min w tosterze.",
  "Na dolną część ułóż 50 g szynki i 1 plaster sera żółtego, a następnie przykryj górną połową bułki. Jeśli masz, dołóż liść sałaty lub plasterek pomidora.",
  "Jedz od razu, popijając 250 ml schłodzonego soku pomarańczowego.",
  "💡 Jeśli bułka jest czerstwa, skrop ją kilkoma kroplami wody i podgrzej 2 min w 180°C – odzyska chrupkość."
],
"Koktajl na noc: mleko, banan i twaróg": [
  "Obierz 1 banana i pokrój w kawałki. Do kielicha blendera wlej 300 ml mleka, dodaj banana, 100 g twarogu i 1 łyżeczkę miodu.",
  "Miksuj 1 min, aż koktajl będzie gładki i kremowy. Jeśli twaróg jest bardzo zbity, rozgnieć go wcześniej widelcem.",
  "Przelej do szklanki i pij powoli, najlepiej schłodzony."
],
"Czekoladowy pudding chia": [
  "W słoiku lub miseczce wymieszaj 250 ml mleka z 10 g kakao, 15 g odżywki białkowej i 1 łyżeczką miodu trzepaczką lub widelcem, aż nie będzie grudek.",
  "Wsyp 30 g nasion chia i mieszaj 1 min. Odstaw na 10 min i zamieszaj jeszcze raz, żeby nasiona nie skleiły się na dnie.",
  "Przykryj i wstaw do lodówki na minimum 2 godz., a najlepiej na całą noc, aż masa zgęstnieje do konsystencji budyniu.",
  "Przed jedzeniem zamieszaj. Jeśli pudding jest zbyt gęsty, rozrzedź go łyżką mleka.",
  "💡 Gotowy pudding wytrzyma w lodówce do 3 dni."
],
"Kulki mocy z masłem orzechowym i kokosem": [
  "W misce wymieszaj 30 g płatków owsianych, 20 g masła orzechowego, 10 g kakao, 1 łyżkę miodu i 15 g odżywki białkowej. Ugniataj łyżką, a potem rękami, aż masa zacznie się kleić.",
  "Jeśli masa się kruszy, dodaj 1 łyżkę wody i wymieszaj. Powinna dać się lepić w kulki bez rozpadania.",
  "Na talerzu rozsyp 15 g wiórków kokosowych. Z masy formuj mokrymi dłońmi 6–8 kulek wielkości orzecha włoskiego i obtaczaj je w wiórkach.",
  "Przełóż kulki do pojemnika i schłodź w lodówce co najmniej 30 min, aż stwardnieją.",
  "💡 Kulki wytrzymają w lodówce do 5 dni."
],
"Pudding proteinowy z bananem i granolą": [
  "Obierz 1 banana i pokrój w plasterki grubości ok. 5 mm.",
  "Przełóż 1 pudding proteinowy do miseczki, wyrównaj powierzchnię łyżką i ułóż na nim plasterki banana, lekko zachodzące na siebie.",
  "Tuż przed jedzeniem posyp 30 g granoli, żeby pozostała chrupiąca. Wymieszaj delikatnie albo jedz warstwami, zaczynając od banana z puddingiem i granolą.",
  "💡 Banan szybko ciemnieje, więc kroj go tuż przed podaniem. Gotowy pudding trzymaj w lodówce do terminu podanego na opakowaniu."
],
"Napój proteinowy i orzeszki ziemne": [
  "Schłodź 330 ml napoju proteinowego w lodówce i wstrząśnij przed otwarciem.",
  "Przesyp 30 g orzeszków ziemnych do miseczki lub woreczka. Surowe, niesolone orzeszki możesz wcześniej uprażyć 2 min na suchej patelni.",
  "Jedz orzeszki powoli, popijając napojem proteinowym. Napój najlepiej smakuje dobrze schłodzony.",
  "💡 Zestaw nadaje się na wynos, bo napój jest gotowy do picia. Jeśli wolisz mniej słony smak, wybierz orzeszki niesolone."
],
"Daktyle z masłem orzechowym + skyr pitny": [
  "Nacięj 4 daktyle wzdłuż, nie przecinając ich do końca, i usuń pestki.",
  "Nałóż małą łyżeczką masło orzechowe do wnętrza każdego daktyla, łącznie 20 g, i delikatnie dociśnij brzegi palcem, żeby nadzienie się trzymało. Ułóż daktyle na talerzyku.",
  "Podawaj od razu z 350 ml schłodzonego skyru pitnego.",
  "💡 Jeśli daktyle są twarde, zalej je na 5 min gorącą wodą, odsącz i osusz – zmiękną i łatwiej je nadziać."
],
"Serek homogenizowany z malinami i orzechami": [
  "Posiekaj 15 g orzechów włoskich nożem na drobne kawałki. Przepłucz 100 g malin i delikatnie osusz.",
  "Do miski przełóż 200 g serka homogenizowanego, dodaj 10 g odżywki białkowej i mieszaj widelcem 1 min, aż nie będzie grudek.",
  "Dodaj maliny i orzechy. Wymieszaj bardzo delikatnie albo ułóż na wierzchu i jedz od razu."
],
"Pieczywo chrupkie z pastą z tuńczyka": [
  "Odsącz tuńczyka z puszki na sitku i dobrze odciśnij. Przełóż do miski i rozgnieć widelcem.",
  "Pokrój 1 ogórek kiszony w drobną kostkę ok. 3 mm i lekko odciśnij. Dodaj do tuńczyka razem z 1 łyżką jogurtu naturalnego i szczyptą pieprzu. Wymieszaj na jednolitą pastę.",
  "Rozłóż pastę na 6 kromkach pieczywa chrupkiego tuż przed jedzeniem, żeby nie rozmiękły.",
  "💡 Pasta wytrzyma w zamkniętym pojemniku w lodówce do 2 dni, ale na pieczywie najlepiej jeść ją od razu."
],
"Bajgiel z serkiem śmietankowym i szynką": [
  "Przekrój 1 bajgla poziomo na dwie połówki. Opiekaj je w tosterze lub na suchej patelni 2 min, aż będą lekko złociste.",
  "Dolną połówkę posmaruj 30 g serka śmietankowego, ułóż na niej 50 g szynki i garść rukoli.",
  "Przykryj górną połówką, lekko dociśnij i przekrój na pół, jeśli chcesz. Jedz od razu, póki bajgiel jest ciepły.",
  "💡 Bajgla możesz przygotować rano i zawinąć w papier – do południa zachowa świeżość. Rukolę dodaj dopiero przed jedzeniem, żeby nie zwiotczała."
],
"Smoothie z mango i skyrem": [
  "Obierz pół mango, odkrój miąższ od pestki i pokrój w kawałki ok. 2 cm. Możesz użyć mrożonego mango – wtedy smoothie będzie gęstsze.",
  "Do kielicha blendera wlej 150 ml mleka, dodaj mango, 200 g skyru i 1 łyżeczkę miodu.",
  "Miksuj 1 min na wysokich obrotach, aż smoothie będzie gładkie i bez włókien. Jeśli jest za gęste, dolej łyżkę mleka.",
  "Przelej do szklanki i pij od razu."
],
"Serek wiejski z ananasem, kokosem i migdałami": [
  "Jeśli ananas jest świeży, obierz go, usuń twardy środek i pokrój w kostkę ok. 1,5 cm. Ananas z puszki dobrze odsącz. Potrzebujesz 150 g.",
  "Posiekaj 15 g migdałów nożem na grube kawałki.",
  "Przełóż 150 g serka wiejskiego do miseczki, dodaj ananasa i delikatnie wymieszaj. Posyp 10 g wiórków kokosowych i migdałami. Jedz od razu."
],
"Shake na masę: gainer, mleko i banan": [
  "Obierz 1 banana i pokrój go w kawałki. Do kielicha blendera wlej 300 ml mleka, a następnie dodaj banana i 80 g gainera.",
  "Miksuj ok. 45 sekund, aż proszek całkiem się rozpuści, a shake będzie gładki. Jeśli używasz shakera, rozgnieć banana wcześniej widelcem, wrzuć go razem z resztą i wstrząsaj 30 sekund.",
  "Przelej do szklanki i wypij od razu."
],
"Parówki na ciepło z bułką i ketchupem": [
  "Zagotuj w małym garnku ok. 500 ml wody, a następnie zdejmij garnek z ognia – parówki nie powinny się gotować na dużym ogniu, bo pękną.",
  "Włóż 3 parówki do gorącej wody, przykryj i zostaw na 5 min, aż będą gorące w środku.",
  "W tym czasie przekrój 1 bułkę wzdłuż i, jeśli chcesz, opiecz ją 1–2 min w tosterze.",
  "Wyjmij parówki łyżką cedzakową i odsącz. Podawaj z bułką, 1 łyżką ketchupu i 1 łyżeczką musztardy."
],
"Jogurt grecki z daktylami i pistacjami": [
  "Posiekaj 3 daktyle w drobną kostkę ok. 5 mm, a 15 g pistacji grubo, nożem.",
  "W miseczce wymieszaj 200 g jogurtu greckiego z 15 g odżywki białkowej łyżką lub trzepaczką, aż nie będzie grudek, ok. 1 min.",
  "Wmieszaj daktyle i połowę pistacji, a resztę pistacji posyp na wierzchu. Podawaj od razu albo schłodź 10 min w lodówce, żeby smaki się połączyły.",
  "💡 Użyj pistacji łuskanych i niesolonych. Jogurt możesz przygotować wieczorem i zostawić w lodówce do rana, a pistacje posypać tuż przed jedzeniem."
],
"Tosty z kremem czekoladowym i bananem + skyr pitny": [
  "Obierz 1 banana i pokrój go w plasterki grubości ok. 5 mm.",
  "Opiekaj 2 kromki chleba tostowego w tosterze 2 min, aż będą rumiane.",
  "Posmaruj gorące kromki cienko 15 g kremu czekoladowego i ułóż na nich plasterki banana. Przekrój tosty po przekątnej.",
  "Jedz od razu, póki chleb jest ciepły, a krem lekko miękki. Popij 350 ml skyru pitnego.",
  "💡 Krem nakładaj cienko – zbyt gruba warstwa będzie wypływać z tostów."
],
"Brzoskwinie z truskawkami, skyrem i migdałami": [
  "Umyj 2 brzoskwinie, przekrój wzdłuż, usuń pestki i pokrój w cienkie cząstki. Umyj 100 g truskawek, odetnij szypułki i przekrój na połówki lub ćwiartki.",
  "Posiekaj 15 g migdałów na grube kawałki.",
  "Przełóż 200 g skyru do miski i wyrównaj. Ułóż na nim owoce, polej 1 łyżeczką miodu i posyp migdałami. Jedz od razu."
]
});
Object.assign(KROKI_PELNE, {
"Croissant z szynką i serem na ciepło": [
  "Rozgrzej piekarnik do 180°C (góra-dół) albo rozgrzej na średnim ogniu patelnię z pokrywką.",
  "Przekrój 1 croissanta wzdłuż, nie przecinając do końca. Włóż do środka 40 g szynki i 1 plaster sera żółtego.",
  "Podgrzewaj 3 min w piekarniku na środkowej półce albo na patelni pod przykryciem, obracając raz, aż ser się rozpuści, a croissant będzie ciepły.",
  "Jedz od razu, póki ser jest roztopiony."
],
"Ricotta ze skyrem, gruszką i orzechami": [
  "Umyj 1 gruszkę, usuń gniazda nasienne i pokrój w kostkę ok. 1 cm. Posiekaj 15 g orzechów włoskich na grubsze kawałki.",
  "W misce wymieszaj 125 g ricotty ze 100 g skyru, aż masa będzie jednolita i kremowa.",
  "Dodaj gruszkę, polej 1 łyżeczką miodu i posyp orzechami. Przełóż do miseczki lub szklanki i jedz od razu, żeby gruszka nie ściemniała.",
  "💡 Wybierz dojrzałą, ale jędrną gruszkę. Deser możesz przygotować 1 godz. wcześniej i trzymać w lodówce, a orzechy posypać tuż przed jedzeniem."
],
"Wiśniowy koktajl proteinowy z owsem": [
  "Jeśli 150 g wiśni jest świeżych, umyj je i usuń pestki. Mrożone możesz dodać prosto z zamrażarki, upewnij się tylko, że nie mają pestek.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj wiśnie, 30 g odżywki białkowej i 30 g płatków owsianych.",
  "Miksuj ok. 1 min, aż płatki całkiem się rozdrobnią, a koktajl będzie gładki i różowy. Przelej do szklanki i pij od razu."
],
"Pieczone śliwki z jogurtem i granolą": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Blaszkę lub naczynie żaroodporne wyłóż papierem do pieczenia.",
  "Umyj 5 śliwek, przekrój je na połówki wzdłuż i usuń pestki. Ułóż połówki przekrojem do góry na blaszce i posyp szczyptą cynamonu.",
  "Piecz 10 min na środkowej półce, aż śliwki zmiękną i puszczą sok, a brzegi lekko się zarumienią.",
  "W tym czasie wymieszaj w miseczce 200 g jogurtu greckiego z 15 g odżywki białkowej, aż nie będzie grudek.",
  "Ułóż pieczone śliwki na jogurcie, polej sokiem, który wypłynął na blaszkę, i posyp 30 g granoli. Podawaj ciepłe."
],
"Domowy budyń proteinowy z malinami": [
  "Z 400 ml mleka odlej ok. 100 ml do kubka. Wsyp do niego proszek z 1 budyniu i wymieszaj na gładko, bez grudek.",
  "Pozostałe ok. 300 ml mleka zagotuj w garnku na średnim ogniu, mieszając od czasu do czasu.",
  "Zdejmij garnek z ognia, wlej rozrobiony budyń i szybko mieszaj trzepaczką. Postaw z powrotem na małym ogniu i gotuj 1 min, ciągle mieszając, aż zgęstnieje.",
  "Odstaw na 5 min, aż lekko przestygnie, a następnie wmieszaj 25 g odżywki białkowej trzepaczką, aż masa będzie gładka. Zbyt gorący budyń zważyłby białko.",
  "Przelej do miseczki, a na wierzch ułóż 100 g malin. Podawaj ciepły lub schłodzony.",
  "💡 Żeby na wierzchu nie zrobił się kożuch, przykryj powierzchnię folią spożywczą."
],
"Koktajl z napoju owsianego, banana i masła orzechowego": [
  "Obierz 1 banana i pokrój w kawałki.",
  "Do kielicha blendera wlej 300 ml napoju owsianego, dodaj banana, 20 g masła orzechowego i 20 g odżywki białkowej.",
  "Miksuj 1 min, aż koktajl będzie gładki i kremowy. Jeśli jest zbyt gęsty, dolej 2–3 łyżki wody i zmiksuj jeszcze 10 sekund.",
  "Przelej do szklanki i pij od razu, dopóki jest zimny i spieniony.",
  "💡 Jeśli masło orzechowe jest bardzo gęste, rozpuść je wcześniej 10 sekund w mikrofalówce. Zamrożony banan da gęstszy koktajl."
],
"Pieczywo chrupkie z ricottą, szynką i pomidorami suszonymi": [
  "Odsącz 20 g pomidorów suszonych z zalewy (jeśli są w oleju) i pokrój w cienkie paseczki.",
  "Rozsmaruj 100 g ricotty na 5 kromkach pieczywa chrupkiego, równo do brzegów. Możesz doprawić ją szczyptą pieprzu.",
  "Na ricottę ułóż 50 g szynki, paski pomidorów i garść rukoli. Jedz od razu, żeby pieczywo pozostało chrupkie.",
  "💡 Jeśli pomidory są twarde, zalej je na 5 min gorącą wodą i osusz."
],
"Skyr z bakaliami: pistacje, daktyle i gorzka czekolada": [
  "Posiekaj 20 g pistacji, 3 daktyle i 15 g gorzkiej czekolady na kawałki ok. 5 mm. Nóż możesz zwilżyć, bo daktyle się kleją.",
  "Przełóż 200 g skyru do miseczki i dodaj posiekane składniki, zostawiając odrobinę na wierzch.",
  "Wymieszaj i posyp resztą bakalii. Jedz od razu, żeby bakalie pozostały chrupiące.",
  "💡 Skyr możesz przygotować wieczorem, ale czekolada i pistacje lepiej smakują dodane tuż przed jedzeniem."
],
"Jajka na twardo z pieczywem chrupkim + grejpfrut": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj, a od wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek, zalej jajka zimną wodą na 3 min, żeby łatwiej się obierały, i obierz je.",
  "Przekrój 1 grejpfruta na pół. Wytnij miąższ między błonkami małym nożem albo jedz łyżeczką, usuwając pestki.",
  "Podawaj jajka z 3 kromkami pieczywa chrupkiego i szczyptą soli, a grejpfruta na deser."
],
"Pudding chia z odżywką w słoikach (na zapas)": [
  "Do dużej miski wlej 250 ml mleka, dodaj 25 g odżywki białkowej i 1 łyżeczkę miodu. Mieszaj trzepaczką 1 min, aż odżywka się rozpuści.",
  "Wsyp 30 g nasion chia i dokładnie wymieszaj. Podziel masę na słoiki (ilości podane są na 1 porcję, więc przy kilku słoikach pomnóż składniki).",
  "Po 10 min zamieszaj zawartość słoików jeszcze raz, żeby nasiona nie skleiły się w grudki, i zakręć je.",
  "Wstaw do lodówki na minimum 2 godz. Przed jedzeniem zamieszaj i ułóż na wierzchu 100 g malin.",
  "💡 Pudding wytrzyma w lodówce do 4 dni. Owoce dodawaj dopiero przy podawaniu."
],
"Batony owsiane z masłem orzechowym (na zapas)": [
  "Wyłóż małą formę (np. 15 x 15 cm) papierem do pieczenia, tak żeby papier wystawał po bokach.",
  "W misce wymieszaj 40 g płatków owsianych, 20 g masła orzechowego, 20 g odżywki białkowej i 1 łyżkę miodu. Ugniataj łyżką, a potem rękami, aż masa będzie zwarta i lepka (przy kilku porcjach pomnóż składniki).",
  "Przełóż masę do formy i dociśnij mocno łyżką, tworząc równą warstwę grubości ok. 1,5 cm.",
  "Połam 15 g gorzkiej czekolady do miseczki i roztop w mikrofalówce, podgrzewając po 20 sekund i mieszając, aż będzie gładka. Polej nią masę i rozsmaruj.",
  "Wstaw do lodówki na 1 godz., aż czekolada stwardnieje. Wyjmij za papier i pokrój na batony.",
  "💡 Batony w szczelnym pojemniku wytrzymają w lodówce do tygodnia."
],
"Shake bananowy z kazeiną na wieczór": [
  "Obierz 1 banana i pokrój go w kawałki.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj banana, 30 g kazeiny i szczyptę cynamonu.",
  "Miksuj 40–60 sekund, aż shake będzie gładki i lekko spieniony. Kazeina gęstnieje z upływem czasu, więc nie odstawiaj shake'a na później.",
  "Przelej do wysokiej szklanki i wypij powoli, najlepiej schłodzony, ok. 1–2 godz. przed snem.",
  "💡 Kazeina daje gęstszy shake niż inne odżywki. Jeśli wolisz rzadszy, dolej 50 ml mleka lub wody i zmiksuj ponownie."
],
"Koktajl malinowy z białkiem roślinnym": [
  "Do kielicha blendera wlej 300 ml napoju owsianego, dodaj 100 g malin (mogą być mrożone), 30 g białka roślinnego i 1 łyżkę płatków owsianych.",
  "Miksuj 1 min na wysokich obrotach, aż koktajl będzie gładki. Jeśli nie lubisz pestek malin, przecedź go przez sitko.",
  "Przelej do szklanki i pij od razu."
],
"Shake z masłem orzechowym i izolatem": [
  "Obierz 1 banana i pokrój w kawałki (zamrożony da gęstszy shake).",
  "Do kielicha blendera wlej 300 ml mleka, dodaj banana, 30 g izolatu i 15 g masła orzechowego.",
  "Miksuj ok. 1 min, aż masło orzechowe się rozpuści, a shake będzie gładki. Przelej do szklanki lub shakera i wypij od razu, najlepiej schłodzony.",
  "💡 Zamrożony banan da gęsty, zimny shake bez lodu. Jeśli shake jest za gęsty, dolej 50 ml mleka."
],
"Koktajl matcha z izolatem i szpinakiem": [
  "Przepłucz garść szpinaku i odsącz. Obierz 1 banana i pokrój w kawałki.",
  "Do kielicha blendera wlej 300 ml napoju migdałowego, dodaj szpinak, banana, 30 g izolatu i 1 łyżeczkę matchy.",
  "Miksuj 1 min na wysokich obrotach, aż nie zostaną kawałki liści, a kolor będzie jednolicie zielony. Przelej do szklanki i pij od razu.",
  "💡 Matchę wsyp do płynu, a nie na samo dno kielicha – łatwiej się rozpuści."
],
"Koktajl z kefiru, truskawek i odżywki": [
  "Umyj 150 g truskawek i odetnij szypułki. Większe owoce przekrój na połówki.",
  "Do kielicha blendera wlej 400 ml kefiru, dodaj truskawki i 20 g odżywki białkowej.",
  "Miksuj 40–60 sekund, aż koktajl będzie gładki i różowy, bez widocznych kawałków truskawek. Jeśli jest za gęsty, dolej 2–3 łyżki wody.",
  "Przelej do wysokiej szklanki i pij od razu, dopóki jest zimny.",
  "💡 Mrożone truskawki dadzą gęstszy koktajl. Jeśli kefir jest bardzo kwaśny, dodaj 1 łyżeczkę miodu."
],
"Shake z mlekiem proteinowym, owsem i kakao": [
  "Obierz 1 banana i pokrój w kawałki.",
  "Do kielicha blendera wlej 330 ml mleka proteinowego, dodaj banana, 30 g płatków owsianych i 1 łyżeczkę kakao.",
  "Miksuj 1 min na wysokich obrotach, aż płatki całkiem się rozdrobnią, a shake będzie gładki. Przelej do dużej szklanki i wypij od razu, bo zaczyna gęstnieć.",
  "💡 Do słodszego smaku użyj bardzo dojrzałego banana. Płatki możesz namoczyć w mleku na 5 min przed miksowaniem – shake będzie gładszy."
],
"Mango lassi z odżywką białkową": [
  "Obierz pół mango, odkrój miąższ od pestki i pokrój w kawałki ok. 2 cm.",
  "Do kielicha blendera wlej 100 ml mleka i 200 g jogurtu naturalnego, dodaj mango, 20 g odżywki białkowej oraz szczyptę kardamonu (jeśli masz).",
  "Miksuj 1 min, aż lassi będzie gładkie i kremowe. Podawaj dobrze schłodzone."
],
"Koktajl wiśniowy z twarogiem": [
  "Jeśli 150 g wiśni jest świeżych, umyj je i usuń pestki. Mrożone użyj bez rozmrażania, sprawdź tylko, że są bez pestek.",
  "Do kielicha blendera wlej 200 ml mleka, dodaj wiśnie, 150 g twarogu i 1 łyżeczkę miodu.",
  "Miksuj 1–2 min, aż koktajl będzie gładki. Jeśli twaróg jest bardzo zbity, rozgnieć go wcześniej widelcem. Pij od razu."
],
"Zielony koktajl z kiwi, szpinakiem i izolatem": [
  "Obierz 2 kiwi i pokrój je w ćwiartki. Przepłucz garść szpinaku.",
  "Do kielicha blendera wlej 250 ml wody kokosowej, dodaj kiwi, szpinak, 30 g izolatu i 1 łyżkę siemienia lnianego.",
  "Miksuj 1 min na wysokich obrotach, aż koktajl będzie gładki. Pij od razu, bo siemię z czasem go zagęszcza."
],
"Shake piernikowy z kazeiną i daktylami": [
  "Wypestkuj 2 daktyle i pokrój je na mniejsze kawałki, żeby łatwiej się zmiksowały.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj daktyle, 30 g kazeiny, 1 łyżeczkę kakao i ¼ łyżeczki cynamonu. Jeśli masz, dodaj po szczypcie imbiru i goździków.",
  "Miksuj ok. 1 min, aż daktyle się całkiem rozdrobnią, a shake będzie gładki. Wypij od razu."
],
"Koktajl jagodowy z serkiem proteinowym": [
  "Jeśli 100 g borówek jest świeżych, przepłucz je i odsącz.",
  "Do kielicha blendera wlej 150 ml mleka, dodaj 200 g serka proteinowego, borówki, 20 g płatków owsianych i 1 łyżeczkę miodu.",
  "Miksuj 1 min, aż koktajl będzie gęsty i gładki. Jeśli jest zbyt gęsty, dolej łyżkę mleka. Podawaj od razu."
],
"Shake czekoladowy z awokado": [
  "Przekrój pół awokado, usuń pestkę (jeśli została) i wydrąż miąższ łyżką.",
  "Do kielicha blendera wlej 250 ml mleka, dodaj awokado, 30 g odżywki białkowej, 1 łyżeczkę kakao i 1 łyżeczkę miodu.",
  "Miksuj 1 min na wysokich obrotach, aż shake będzie gładki i kremowy, bez grudek awokado. Przelej do szklanki i wypij od razu."
],
"Koktajl owsiany na drogę z jogurtem pitnym": [
  "Obierz 1 banana i pokrój w kawałki.",
  "Do kielicha blendera wlej 250 ml jogurtu pitnego, dodaj banana, 30 g płatków owsianych i 20 g odżywki białkowej.",
  "Miksuj 1 min, aż płatki się rozdrobnią, a koktajl będzie gładki. Spróbuj i w razie potrzeby dodaj kilka kropel miodu (jeśli masz), a potem zmiksuj jeszcze 10 sekund.",
  "Przelej do butelki lub bidonu i schłodź w lodówce do wyjścia z domu.",
  "💡 Przed wypiciem butelkę wstrząśnij, bo koktajl z czasem gęstnieje. W lodówce wytrzyma kilka godzin."
],
"Koktajl ananasowo-kokosowy z izolatem": [
  "Pokrój 150 g ananasa w kawałki ok. 2 cm (świeży obierz i usuń twardy środek, z puszki odsącz).",
  "Do kielicha blendera wlej 200 ml mleka i 50 ml mleka kokosowego, dodaj ananasa i 30 g izolatu.",
  "Miksuj 1 min na wysokich obrotach, aż koktajl będzie gładki i kremowy. Podawaj schłodzony."
],
"Shake z masłem migdałowym i daktylami": [
  "Wypestkuj 3 daktyle i pokrój je na mniejsze kawałki.",
  "Do kielicha blendera wlej 300 ml napoju migdałowego, dodaj daktyle, 30 g białka roślinnego i 15 g masła migdałowego.",
  "Miksuj ok. 1 min, aż daktyle całkiem się rozdrobnią, a shake będzie gładki. Wypij od razu, najlepiej dobrze schłodzony.",
  "💡 Jeśli daktyle są twarde, namocz je 5 min w gorącej wodzie przed miksowaniem."
],
"Koktajl rabarbarowo-truskawkowy ze skyrem": [
  "Umyj 100 g rabarbaru, odetnij końcówki i pokrój w kawałki ok. 1 cm. Jeśli skórka jest gruba i włóknista, zdejmij ją nożem.",
  "Włóż rabarbar do małego garnka z 1 łyżką wody, przykryj i duś na małym ogniu 5 min, aż zmięknie. Zdejmij z ognia i ostudź do temperatury pokojowej, ok. 10 min.",
  "Umyj 100 g truskawek i odetnij szypułki.",
  "Do kielicha blendera wlej 100 ml mleka, dodaj rabarbar z sokiem, truskawki, 200 g skyru, 1 łyżeczkę miodu i 30 g płatków owsianych.",
  "Miksuj 1 min, aż koktajl będzie gładki. Spróbuj i w razie potrzeby dosłódź jeszcze odrobiną miodu, bo rabarbar jest kwaśny."
],
"Shake z gainerem i bananem po treningu": [
  "Obierz 1 banana i pokrój w kawałki.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj banana i 50 g gainera.",
  "Miksuj ok. 45 sekund, aż proszek całkiem się rozpuści, a shake będzie gładki, bez grudek gainera. Jeśli jest za gęsty, dolej 50 ml mleka.",
  "Przelej do dużej szklanki i wypij od razu po treningu.",
  "💡 Jeśli nie masz blendera, użyj shakera: rozgnieć banana widelcem i wstrząsaj ok. 30 sekund. Gainer najlepiej rozpuszcza się w zimnym mleku."
],
"Koktajl dyniowy z cynamonem i odżywką": [
  "Użyj 150 g ostudzonej, upieczonej lub ugotowanej dyni. Pokrój ją w kawałki ok. 2 cm.",
  "Do kielicha blendera wlej 200 ml mleka, dodaj dynię, 30 g odżywki białkowej, 20 g płatków owsianych, 1 łyżeczkę syropu klonowego i ½ łyżeczki cynamonu.",
  "Miksuj 1 min, aż koktajl będzie gładki i bez grudek dyni. Spróbuj i w razie potrzeby dodaj szczyptę cynamonu. Pij od razu."
]
});
Object.assign(KROKI_PELNE, {
"Koktajl wiśniowo-kakaowy z kazeiną": [
  "Jeśli 150 g wiśni jest świeżych, umyj je i usuń pestki. Mrożone możesz użyć prosto z zamrażarki.",
  "Do kielicha blendera wlej 300 ml mleka, dodaj wiśnie, 30 g kazeiny i 1 łyżeczkę kakao.",
  "Miksuj ok. 1 min, aż koktajl będzie gładki i czekoladowy. Przelej do wysokiej szklanki i pij od razu, bo kazeina gęstnieje.",
  "💡 Mrożone wiśnie dadzą gęsty, zimny koktajl. Jeśli jest zbyt gęsty, dolej 50 ml mleka i zmiksuj jeszcze 10 sekund."
],
"Koktajl brzoskwiniowy z jogurtem greckim": [
  "Umyj 2 brzoskwinie, przekrój je, usuń pestki i pokrój w kawałki. Możesz użyć brzoskwiń z puszki, dobrze odsączonych.",
  "Do kielicha blendera włóż brzoskwinie, 200 g jogurtu greckiego i 20 g odżywki białkowej.",
  "Miksuj 1 min, aż koktajl będzie gładki i kremowy. Jeśli jest za gęsty, dolej 50 ml wody. Pij od razu."
],
"Koktajl z pasteryzowanych białek, banana i truskawek": [
  "Użyj wyłącznie pasteryzowanych białek jaj z kartonu, nigdy surowych z jajek w skorupkach. Odmierz 200 g.",
  "Obierz 1 banana i pokrój w kawałki. Umyj 100 g truskawek i odetnij szypułki.",
  "Do kielicha blendera wlej 100 ml mleka i białka, dodaj banana i truskawki.",
  "Miksuj 1 min na wysokich obrotach, aż koktajl będzie gładki i lekko spieniony. Pij od razu."
],
"Twarożek z rzodkiewką i szczypiorkiem na waflach ryżowych": [
  "Umyj 4 rzodkiewki, odetnij końcówki i pokrój w cienkie plasterki albo w drobną kostkę. Szczypiorek posiekaj drobno.",
  "Wyłóż 200 g twarogu do miski i rozgnieć widelcem z 2 łyżkami jogurtu naturalnego, aż masa będzie kremowa.",
  "Dodaj rzodkiewkę i większość szczypiorku. Dopraw szczyptą soli i szczyptą pieprzu, wymieszaj i spróbuj.",
  "Rozsmaruj twarożek na 3 waflach ryżowych tuż przed jedzeniem i posyp resztą szczypiorku.",
  "💡 Twarożek bez wafli wytrzyma w lodówce do 2 dni, ale rzodkiewka puści wtedy trochę soku."
],
"Skyr z kajmakiem, bananem i orzechami pekan": [
  "Obierz 1 banana i pokrój go w plasterki grubości ok. 5 mm. Posiekaj 15 g orzechów pekan na drobniejsze kawałki.",
  "Jeśli kajmak jest twardy, podgrzej go 10 sekund w mikrofalówce, żeby łatwiej go rozsmarować.",
  "Przełóż 200 g skyru do miseczki i wyrównaj. Ułóż na nim plasterki banana, nałóż 15 g kajmaku i posyp orzechami pekan. Jedz od razu.",
  "💡 Kajmak jest bardzo słodki, więc miód nie jest potrzebny. Orzechy pekan możesz wcześniej uprażyć 2 min na suchej patelni."
]
});
Object.assign(KROKI_PELNE, {
"Serek wiejski z pomidorem i bazylią na pumperniklu": [
  "Pomidor umyj, odetnij ogonek i pokrój w kostkę ok. 1 cm. Odlej nadmiar soku z deski, żeby pasta nie była wodnista. Kilka listków bazylii opłucz, osusz i posiekaj drobno.",
  "W miseczce wymieszaj 200 g serka wiejskiego z pomidorem i bazylią. Dopraw szczyptą pieprzu oraz, jeśli trzeba, szczyptą soli, i spróbuj.",
  "Ułóż 2 kromki pumpernikla na talerzu i nałóż na nie serek z pomidorem. Podawaj od razu, żeby pumpernikiel pozostał sprężysty, a pomidor nie puścił soku.",
  "💡 Jeśli robisz przekąskę do pudełka, trzymaj serek z pomidorem osobno od pumpernikla i połącz je tuż przed jedzeniem."
],
"Jogurt grecki z miodem, orzechami i figami": [
  "Do miseczki przełóż 200 g jogurtu greckiego i dodaj 20 g odżywki białkowej. Mieszaj energicznie łyżką ok. 1 min, aż znikną grudki. Jeśli masa jest zbyt gęsta, dodaj łyżkę wody.",
  "Figi opłucz, odetnij szypułki i pokrój każdą na ćwiartki lub cienkie półplasterki. 15 g orzechów włoskich posiekaj grubo nożem.",
  "Na jogurcie ułóż figi i posyp je orzechami. Polej 1 łyżeczką miodu cienką strużką i podawaj od razu.",
  "💡 Orzechy możesz uprażyć 2–3 min na suchej patelni – nabiorą aromatu. Dodaj je dopiero po ostudzeniu, żeby pozostały chrupiące."
],
"Twaróg na słodko z brzoskwinią i migdałami": [
  "Wsyp 200 g twarogu do miski i rozgnieć widelcem na drobne grudki. Dodaj 1 łyżeczkę miodu oraz 1–2 łyżki mleka lub wody i mieszaj, aż masa będzie kremowa i lekko luźna.",
  "Brzoskwinię umyj, przekrój na pół, wyjmij pestkę i pokrój w kostkę ok. 1,5 cm. 15 g migdałów posiekaj grubo nożem.",
  "Przełóż twaróg do miseczki, na wierzchu ułóż brzoskwinię i posyp migdałami. Podawaj od razu albo schłodź 10 min w lodówce.",
  "💡 Jeśli brzoskwinia jest twarda i niedojrzała, podsmaż ją krótko na suchej patelni, po 2 min z każdej strony – zmięknie i będzie słodsza."
],
"Skyr z musem jabłkowym, cynamonem i granolą": [
  "W miseczce wymieszaj 250 g skyru z ¼ łyżeczki cynamonu, aż przyprawa równomiernie się rozprowadzi.",
  "Na dno szklanki lub wysokiego pucharka nałóż połowę skyru, a na nią połowę z 100 g musu jabłkowego. Powtórz warstwy: reszta skyru, reszta musu.",
  "Na wierzch wysyp 20 g granoli. Podawaj od razu, żeby granola pozostała chrupiąca.",
  "💡 Jeśli zabierasz deser ze sobą, wsyp granolę do osobnego woreczka i dosyp ją tuż przed jedzeniem."
],
"Serek proteinowy z malinami i gorzką czekoladą": [
  "Przełóż 200 g serka proteinowego do miseczki i mieszaj łyżką ok. 30 sekund, aż będzie kremowy. Maliny (100 g) opłucz delikatnie na sitku pod chłodną wodą i osusz na papierowym ręczniku, uważając, żeby ich nie zgnieść.",
  "15 g gorzkiej czekolady posiekaj ostrym nożem na małe wiórki o wielkości ok. 2–3 mm. Im drobniej, tym lepiej połączy się z serkiem i tym szybciej zmięknie w ustach.",
  "Na serku ułóż maliny, posyp czekoladą i 15 g płatków migdałów. Możesz delikatnie wymieszać całość albo zostawić warstwami. Jedz od razu, żeby maliny nie puściły soku.",
  "💡 Mrożone maliny też się sprawdzą – rozmroź je w lodówce i odsącz sok."
],
"Pasta z twarogu i makreli z ogórkiem kiszonym na waflach": [
  "80 g makreli wędzonej obierz ze skóry, rozdziel na kawałki i dokładnie usuń wszystkie ości – przesuwaj palcami po mięsie, żeby wyczuć nawet drobne.",
  "W misce rozgnieć widelcem makrelę z 150 g twarogu na jednolitą, lekko grudkowatą pastę. Ogórek kiszony osusz papierowym ręcznikiem i pokrój w drobną kostkę ok. 3 mm.",
  "Wmieszaj ogórek do pasty, dopraw pieprzem i spróbuj. Solić zwykle nie trzeba, bo makrela i ogórek są słone.",
  "Nałóż pastę na 2 wafle ryżowe i jedz od razu, żeby wafle pozostały chrupiące.",
  "💡 Pastę możesz przechować w zamkniętym pojemniku w lodówce do 2 dni. Wafle smaruj dopiero tuż przed jedzeniem."
],
"Kefir z otrębami, porzeczkami i odżywką": [
  "Do wysokiej miski lub dużego słoika wlej 400 ml kefiru i dodaj 20 g odżywki białkowej. Mieszaj trzepaczką lub widelcem ok. 1 min, aż znikną grudki.",
  "Wsyp 20 g otrębów i wymieszaj. Odstaw na 5 min, żeby otręby wchłonęły płyn i zmiękły – masa lekko zgęstnieje.",
  "Porzeczki (80 g) opłucz, obierz z gałązek i osusz. Dodaj do kefiru i delikatnie wymieszaj. Jedz łyżką albo pij z kubka.",
  "💡 Jeśli porzeczki są bardzo kwaśne, dodaj do kefiru odrobinę miodu lub łyżkę musu owocowego."
],
"Serek wiejski z ananasem, miętą i nerkowcami": [
  "150 g ananasa pokrój w kostkę ok. 1 cm; jeśli owoc jest świeży, najpierw usuń twardy środek. Nadmiar soku odsącz.",
  "Kilka listków mięty opłucz, osusz i posiekaj drobno. 15 g nerkowców posiekaj grubo nożem.",
  "W miseczce wymieszaj 200 g serka wiejskiego z ananasem i miętą. Posyp nerkowcami i podawaj od razu.",
  "💡 Nerkowce możesz uprażyć 2–3 min na suchej patelni na średnim ogniu, aż lekko się zarumienią."
],
"Jogurt proteinowy z granolą i bananem": [
  "Przełóż 1 jogurt proteinowy do miseczki i wygładź powierzchnię łyżką. Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Ułóż plasterki banana na jogurcie, najlepiej w kółko lub warstwami, żeby każda łyżka miała kawałek owocu.",
  "Tuż przed jedzeniem wsyp na wierzch 30 g granoli. Jedz od razu, żeby granola pozostała chrupiąca i nie rozmokła w jogurcie.",
  "💡 Jeśli zabierasz jogurt do pracy, zapakuj granolę osobno i dosyp ją dopiero przy jedzeniu."
],
"Twarożek z suszonymi pomidorami i bazylią na waflach kukurydzianych": [
  "20 g suszonych pomidorów odsącz z zalewy na papierowym ręczniku. Jeśli są suche, zalej je wrzątkiem na 5 min, a potem odsącz. Pokrój w drobną kostkę ok. 3 mm.",
  "Kilka listków bazylii posiekaj drobno. W misce rozgnieć widelcem 200 g twarogu, dodaj pomidory, bazylię i szczyptę pieprzu.",
  "Wymieszaj dokładnie, spróbuj i w razie potrzeby dopraw szczyptą soli – suszone pomidory bywają słone.",
  "Nałóż twarożek na 3 wafle kukurydziane i jedz od razu, żeby wafle pozostały chrupiące."
],
"Skyr pitny z bananem i orzechami włoskimi": [
  "Banana obierz tuż przed jedzeniem, żeby nie ściemniał. Jeśli zabierasz go ze sobą, zostaw w skórce i obierz na miejscu. 15 g orzechów włoskich zapakuj do woreczka lub małego pojemnika.",
  "Przed otwarciem butelkę ze skyrem pitnym (330 ml) wstrząśnij kilka razy, żeby konsystencja była jednolita.",
  "Wypij skyr, zagryzając bananem i garścią orzechów. Przekąska nie wymaga przygotowania, więc nadaje się na trening lub do pracy.",
  "💡 Skyr pitny trzymaj w lodówce lub w torbie termicznej – schłodzony smakuje najlepiej."
],
"Jogurt kokosowy z mango i białkiem roślinnym": [
  "W miseczce wymieszaj 150 g jogurtu kokosowego z 30 g białka roślinnego. Mieszaj dokładnie ok. 1 min. Jeśli masa jest zbyt gęsta, dodaj 1 łyżkę wody i wymieszaj ponownie.",
  "Pół mango obierz, odkrój miąższ od pestki i pokrój w kostkę ok. 1 cm.",
  "Na jogurcie ułóż mango i posyp 10 g wiórków kokosowych. Podawaj od razu.",
  "💡 Wiórki możesz uprażyć 1–2 min na suchej patelni, ciągle mieszając – wystarczy, że lekko się zezłocą."
],
"Serek homogenizowany z truskawkami, płatkami i odżywką": [
  "Do miseczki przełóż 150 g serka homogenizowanego, dodaj 20 g odżywki białkowej i mieszaj, aż masa będzie gładka i kremowa.",
  "Truskawki (150 g) opłucz, odetnij szypułki i pokrój w ćwiartki lub plasterki.",
  "Do serka dodaj truskawki i 30 g płatków owsianych. Delikatnie wymieszaj i jedz od razu albo odstaw na 5 min, żeby płatki lekko zmiękły.",
  "💡 Zamiast świeżych truskawek możesz użyć mrożonych – rozmroź je wcześniej i odsącz sok."
],
"Twaróg z duszonym rabarbarem i miodem": [
  "Rabarbar (150 g) umyj, odetnij końcówki i – jeśli skórka jest twarda i włóknista – obierz ją. Pokrój w kawałki ok. 1,5 cm.",
  "Włóż rabarbar do małego rondelka, dodaj 1 łyżkę miodu i 1 łyżkę wody. Duś na średnim ogniu pod przykryciem 5–7 min, od czasu do czasu mieszając, aż kawałki zmiękną i zaczną się rozpadać.",
  "Zdejmij rondelek z ognia i odstaw na ok. 8 min do ostygnięcia. W tym czasie posiekaj grubo 15 g migdałów.",
  "Przełóż 200 g twarogu do miseczki, na wierzch nałóż letni rabarbar razem z sokiem i posyp migdałami.",
  "💡 Duszony rabarbar możesz zrobić na zapas – w zamkniętym pojemniku w lodówce wytrzyma 3 dni."
],
"Pudding chia na kefirze z malinami": [
  "W słoiku lub szczelnym pojemniku wymieszaj 300 ml kefiru z 20 g odżywki białkowej, aż znikną grudki.",
  "Dodaj 25 g nasion chia i wymieszaj energicznie. Odstaw na 5 min, po czym wymieszaj jeszcze raz, żeby nasiona nie zbiły się na dnie.",
  "Zamknij słoik i wstaw do lodówki na minimum 2 godz., najlepiej na całą noc, aż pudding zgęstnieje.",
  "Przed podaniem wymieszaj pudding, a na wierzchu ułóż 100 g malin. Jeśli jest zbyt gęsty, dolej odrobinę kefiru.",
  "💡 Pudding w zamkniętym słoiku wytrzyma w lodówce do 3 dni – maliny dodawaj dopiero przed jedzeniem."
],
"Skyr z galaretką truskawkową i herbatnikami": [
  "Przygotuj 150 g galaretki według instrukcji na opakowaniu, używając nieco mniej wody niż zwykle, żeby była bardziej zwarta. Ostudź na blacie do letniej, ale jeszcze płynnej.",
  "Truskawki (100 g) opłucz, odetnij szypułki i pokrój w ćwiartki. 20 g herbatników pokrusz w dłoniach na drobne okruchy.",
  "Na dno pucharka wysyp herbatniki, na nie nałóż 200 g skyru i wyrównaj. Ułóż na wierzchu truskawki.",
  "Zalej ostrożnie letnią galaretką i wstaw do lodówki na 1–2 godz., aż galaretka stężeje.",
  "💡 Nie zalewaj skyru gorącą galaretką – może się zważyć. Zawsze odczekaj, aż galaretka ostygnie."
],
"Serek wiejski z granatem i pestkami dyni": [
  "Pół granatu przetnij na pół, a następnie wyłuskaj pestki, stukając drewnianą łyżką w skórkę nad miską. Usuń białe błonki.",
  "Przełóż 200 g serka wiejskiego do miseczki i polej 1 łyżeczką miodu. Dodaj pestki granatu i 15 g pestek dyni.",
  "Delikatnie wymieszaj albo zostaw warstwami i podawaj od razu.",
  "💡 Pestki dyni możesz uprażyć 2 min na suchej patelni, aż zaczną pykać – nabiorą aromatu."
],
"Jogurt grecki z chałwą i bananem": [
  "Do miseczki wsyp 150 g jogurtu greckiego i 20 g odżywki białkowej. Mieszaj energicznie ok. 1 min, aż masa będzie gładka i bez grudek. Jeśli jest zbyt gęsta, dodaj łyżkę wody.",
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm. 20 g chałwy pokrusz palcami na drobne kawałki.",
  "Na jogurcie ułóż plasterki banana, a na wierzch posyp chałwą. Jedz od razu, bo banan szybko ciemnieje.",
  "💡 Chałwa jest bardzo słodka, więc miodu ani cukru nie musisz dodawać."
],
"Serek wiejski z jagodami goji i migdałami": [
  "15 g jagód goji zalej w kubku gorącą wodą na 5 min, żeby zmiękły, po czym odcedź. 15 g migdałów posiekaj grubo nożem.",
  "W miseczce dokładnie wymieszaj 200 g serka wiejskiego z 1 łyżeczką miodu, aż miód równomiernie się rozprowadzi.",
  "Posyp wierzch namoczonymi jagodami goji i posiekanymi migdałami. Podawaj od razu, żeby migdały pozostały chrupiące.",
  "💡 Jagody goji możesz też dodać na sucho – będą bardziej chrupiące i intensywniejsze w smaku."
],
"Skyr z makiem, pomarańczą i miodem": [
  "Pomarańczę obierz, ostrym nożem odetnij białą błonkę, a miąższ pokrój w półplasterki lub oddziel cząstki. Sok, który zbierze się na desce, zachowaj.",
  "W miseczce wymieszaj 250 g skyru z 10 g maku i 1 łyżeczką miodu. 15 g migdałów posiekaj grubo.",
  "Na skyrze ułóż kawałki pomarańczy, polej zebranym sokiem i posyp migdałami. Jedz od razu, póki owoc jest świeży.",
  "💡 Jeśli mak jest twardy, zalej go wrzątkiem na 5 min i odcedź na gęstym sitku, zanim dodasz go do skyru."
],
"Twarożek z dżemem i cynamonem na tostach": [
  "Włóż 2 kromki chleba tostowego do tostera albo na suchą patelnię i opiekaj 1–2 min z każdej strony, aż się zarumienią.",
  "W miseczce rozgnieć widelcem 150 g twarogu z ¼ łyżeczki cynamonu, aż masa będzie gładka.",
  "Rozsmaruj twarożek na tostach, a na wierzchu rozłóż 20 g dżemu. Podawaj od razu, póki tosty są chrupiące.",
  "💡 Do twarożku możesz dodać łyżkę mleka, jeśli jest zbyt suchy i trudno się smaruje."
],
"Owocowa sałatka z twarogiem waniliowym": [
  "W miseczce utrzyj widelcem 150 g twarogu z 1 łyżeczką miodu i szczyptą wanilii (ziarna z laski lub ¼ łyżeczki ekstraktu), aż krem będzie gładki. Jeśli trzeba, dodaj 1 łyżkę mleka lub wody.",
  "Kiwi obierz i pokrój w kostkę ok. 1 cm. Truskawki (100 g) opłucz, odetnij szypułki i pokrój w ćwiartki.",
  "Owoce wymieszaj i przełóż do miseczki, a na wierzch nałóż krem twarogowy.",
  "💡 Sałatkę jedz od razu – kiwi z czasem rozrzedza twaróg."
],
"Kisiel truskawkowy z odżywką i skyrem": [
  "Przygotuj 1 kisiel zgodnie z instrukcją na opakowaniu, ale bez dodawania cukru. Zwykle trzeba rozpuścić proszek w odrobinie zimnej wody, wlać go do wrzącej wody i gotować 1 min, mieszając.",
  "Zdejmij z ognia i odstaw na ok. 5 min do lekkiego przestudzenia. Wmieszaj 20 g odżywki białkowej, energicznie mieszając trzepaczką, żeby nie powstały grudki.",
  "Truskawki (150 g) opłucz, odetnij szypułki i pokrój w plasterki.",
  "Do miseczki nałóż 150 g skyru, polej kisielem i dodaj truskawki. Podawaj ciepły lub schłodzony.",
  "💡 Odżywkę wsypuj do kisielu dopiero po lekkim przestudzeniu – w gorącym mogłaby się zważyć."
],
"Budyń czekoladowy na mleku z odżywką": [
  "Z 400 ml mleka odlej ok. 6 łyżek do kubka i rozmieszaj w nim proszek z 1 opakowania budyniu czekoladowego, aż znikną grudki.",
  "Resztę mleka zagotuj w rondelku na średnim ogniu. Zdejmij z palnika, wlej rozrobiony budyń, cały czas mieszając trzepaczką, i gotuj 1 min na małym ogniu, aż budyń zgęstnieje.",
  "Odstaw na ok. 5 min, aż przestygnie do ciepłego – nie powinien parzyć. Wsyp 20 g odżywki białkowej i mieszaj trzepaczką, aż znikną grudki.",
  "Przelej do miseczki i jedz na ciepło lub po schłodzeniu w lodówce. Żeby nie utworzył się kożuch, przykryj budyń folią spożywczą dotykającą powierzchni.",
  "💡 Odżywkę dodawaj tylko do letniego budyniu – w gorącym się zważy i zrobią się grudki."
],
"Lody z serka proteinowego i mrożonych malin": [
  "Do wysokiego naczynia blendera włóż 150 g mrożonych malin prosto z zamrażarki, 200 g serka proteinowego i 1 łyżeczkę miodu.",
  "Blenduj 30–60 sekund, od czasu do czasu zatrzymując blender i zgarniając masę z boków, aż powstanie gęsta, jednolita masa przypominająca lody. Jeśli blender sobie nie radzi, dodaj 1–2 łyżki mleka.",
  "Przełóż do miseczki, posyp 15 g startej gorzkiej czekolady i jedz od razu, póki lody są gęste.",
  "💡 Jeśli zostanie, zamroź w pojemniku. Przed jedzeniem wyjmij lody na 10 min, żeby zmiękły."
],
"Nice cream bananowy z masłem orzechowym i odżywką": [
  "Banany obierz, pokrój w plasterki grubości ok. 1 cm i rozłóż na talerzu lub tacy wyłożonej papierem do pieczenia. Zamroź w jednej warstwie na minimum 3 godz.",
  "Zamrożone banany włóż do blendera, dodaj 20 g odżywki białkowej, 15 g masła orzechowego i 50 ml mleka.",
  "Blenduj 1–2 min, kilka razy zatrzymując blender i zgarniając masę z boków, aż powstanie gładki, gęsty krem. Jeśli blender nie daje rady, dodaj jeszcze łyżkę mleka.",
  "Przełóż do miseczki i podawaj od razu. Jeśli wolisz bardziej zwartą konsystencję, wstaw na 15 min do zamrażarki.",
  "💡 Pokrojone banany warto mrozić na zapas w woreczku – wtedy wystarczy wrzucić je do blendera."
],
"Mini sernik na zimno z galaretką i brzoskwinią": [
  "Przygotuj 150 g galaretki według opakowania i odstaw na blat do przestudzenia, aż będzie letnia, ale wciąż płynna.",
  "20 g herbatników pokrusz w woreczku wałkiem na drobny piasek i wysyp na dno pucharka lub szklanki.",
  "150 g twarogu zmiksuj blenderem na gładki krem, w razie potrzeby dodając 1–2 łyżki mleka lub wody. Nałóż na herbatniki i wyrównaj.",
  "Brzoskwinię umyj, wyjmij pestkę i pokrój w cienkie plasterki. Ułóż na twarogu.",
  "Zalej brzoskwinię letnią, lekko tężejącą galaretką i wstaw do lodówki na minimum 1 godz., aż galaretka stężeje.",
  "💡 Sernik w lodówce wytrzyma do 2 dni, ale herbatniki z czasem zmiękną."
],
"Gęsty deser lodowy z kazeiny i borówek": [
  "Do blendera włóż 100 g mrożonych borówek (prosto z zamrażarki), 30 g kazeiny i 150 ml mleka.",
  "Blenduj 30–60 sekund, od czasu do czasu zgarniając masę z boków, aż powstanie bardzo gęsty, jednolity krem. Jeśli jest zbyt gęsty i blender się zatyka, dodaj łyżkę mleka.",
  "Przełóż do miseczki, na wierzch dodaj 15 g masła orzechowego i jedz od razu łyżką.",
  "💡 Kazeina gęstnieje po chwili – im dłużej deser stoi, tym bardziej przypomina budyń."
],
"Pudding proteinowy z bananem i orzechami": [
  "Przełóż 1 pudding proteinowy do miseczki. Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "15 g orzechów włoskich posiekaj grubo nożem na kawałki ok. 3–5 mm, żeby były wyczuwalne i chrupiące.",
  "Na pudding ułóż plasterki banana i posyp orzechami. Jedz od razu, żeby banan nie ściemniał.",
  "💡 Wyjmij pudding z lodówki 5 min przed jedzeniem – w temperaturze pokojowej ma pełniejszy smak."
],
"Brownie z fasoli i odżywki (porcja)": [
  "Nagrzej piekarnik do 180°C (góra-dół). Małą foremkę (np. szklaną lub ceramiczną o pojemności ok. 300 ml) wysmaruj odrobiną oleju albo wyłóż papierem do pieczenia.",
  "100 g fasoli z puszki wysyp na sitko, opłucz dokładnie pod zimną wodą, odsącz i osusz papierowym ręcznikiem.",
  "Do blendera lub wysokiego naczynia włóż fasolę, 1 jajko, 1 łyżkę kakao, 20 g odżywki białkowej, 1 łyżkę miodu i 1 łyżeczkę proszku do pieczenia. Zblenduj na gładką masę bez grudek i kawałków fasoli; w razie potrzeby zgarnij masę z boków i miksuj ponownie.",
  "Przelej ciasto do foremki i wyrównaj wierzch łyżką. Piecz w środku piekarnika 20 min, aż wierzch się zetnie, a patyczek wbity w środek będzie wychodził prawie suchy.",
  "Wyjmij brownie i odstaw na 10 min do przestudzenia – ma być wilgotne i dopiero wtedy się zwiąże. Kroj lub jedz łyżką prosto z foremki.",
  "💡 Brownie w lodówce wytrzyma 3 dni. Przed jedzeniem podgrzej je 20 sekund w mikrofalówce."
]
});
Object.assign(KROKI_PELNE, {
"Proteinowe ciasto w kubku z mikrofalówki": [
  "Weź duży kubek o pojemności ok. 350 ml i lekko wysmaruj wnętrze kilkoma kroplami oleju. 10 g gorzkiej czekolady przełam na kostki.",
  "Do kubka wbij 1 jajko, dodaj 50 ml mleka i rozmieszaj widelcem. Wsyp 25 g odżywki białkowej, 20 g mąki owsianej, 1 łyżeczkę kakao i 1 łyżeczkę proszku do pieczenia. Mieszaj dokładnie, aż znikną suche grudki.",
  "Wciśnij kostki czekolady w środek ciasta. Wstaw kubek do mikrofalówki i podgrzewaj na pełnej mocy 60–90 sekund. Ciasto ma urosnąć i ściąć się na wierzchu, a patyczek wbity w środek ma wychodzić prawie suchy.",
  "Wyjmij kubek ostrożnie, bo jest gorący, i odstaw na 2 min, żeby ciasto się ustabilizowało. Jedz łyżeczką prosto z kubka.",
  "💡 Nie przegrzewaj ciasta – po zbyt długim podgrzewaniu robi się gumowate. Mikrofalówki mają różną moc, więc zacznij od 60 sekund i w razie potrzeby dogrzewaj po 10 sekund."
],
"Serniczek z twarogu w kubku z mikrofalówki": [
  "W wysokim naczyniu zmiksuj blenderem 150 g twarogu z 1 jajkiem, 1 łyżeczką miodu i 1 łyżką mąki na gładką, jednolitą masę.",
  "Przełóż masę do kubka odpornego na mikrofalówkę o pojemności ok. 300 ml. Dodaj 50 g malin i delikatnie wciśnij je łyżką w masę.",
  "Podgrzewaj w mikrofalówce 2 min na średniej mocy, aż wierzch się zetnie i przestanie być płynny. Jeśli środek nadal jest płynny, dogrzewaj po 20 sekund.",
  "Odstaw na ok. 10 min do ostygnięcia – serniczek zgęstnieje. Jedz ciepły albo schłodzony w lodówce.",
  "💡 Serniczek możesz zrobić na zapas – po schłodzeniu w lodówce wytrzyma 2 dni."
],
"Mus czekoladowy z tofu i odżywki": [
  "150 g tofu miękkiego (jedwabistego) odsącz z zalewy i osusz papierowym ręcznikiem. Pokrój w kostkę ok. 2 cm, żeby łatwiej się blendowało.",
  "Włóż tofu do blendera razem z 1 łyżką kakao, 20 g odżywki białkowej i 1 łyżką syropu klonowego.",
  "Blenduj 1–2 min, zatrzymując blender i zgarniając masę z boków, aż mus będzie zupełnie gładki i błyszczący. Spróbuj i w razie potrzeby dodaj odrobinę syropu.",
  "Przełóż mus do miseczki lub pucharka, przykryj i schłódź w lodówce przez min. 30 min.",
  "Przed podaniem udekoruj 50 g malin, które wcześniej opłuczesz i osuszysz.",
  "💡 Mus w zamkniętym pojemniku w lodówce wytrzyma 2 dni."
],
"Kawałek sernika z koktajlem kefirowym": [
  "Do wysokiego naczynia blendera wlej 300 ml kefiru i dodaj 20 g odżywki białkowej. Blenduj 20–30 sekund do uzyskania gładkiego, lekko spienionego koktajlu. Jeśli nie masz blendera, wlej składniki do butelki lub shakera i energicznie wstrząsaj 30 sekund.",
  "Wlej koktajl do wysokiej szklanki, a na talerzyku połóż 100 g sernika.",
  "Podawaj od razu i jedz sernik na przemian z popijaniem koktajlu.",
  "💡 Jeśli sernik jest prosto z lodówki, wyjmij go na 10 min wcześniej – smak będzie pełniejszy."
],
"Gałka lodów ze skyrem, truskawkami i orzechami": [
  "Truskawki (100 g) opłucz, odetnij szypułki i pokrój w ćwiartki. 15 g orzechów włoskich posiekaj grubo nożem.",
  "Przełóż 150 g skyru do miseczki. Łyżką do lodów nabierz 100 g lodów i ułóż gałkę na skyrze.",
  "Dookoła rozłóż truskawki i posyp całość orzechami. Jedz od razu, zanim lody zaczną się topić.",
  "💡 Łyżkę do lodów zanurz wcześniej w gorącej wodzie – wtedy łatwiej uformujesz gładką gałkę."
],
"Gofr z serkiem proteinowym i borówkami": [
  "Gofra podgrzej w tosterze 2–3 min albo w piekarniku nagrzanym do 180°C przez ok. 5 min, aż będzie ciepły i lekko chrupiący.",
  "Borówki (100 g) opłucz i osusz na papierowym ręczniku.",
  "Na ciepłego gofra nałóż 200 g serka proteinowego i rozsmaruj go równą warstwą. Ułóż borówki i podawaj od razu.",
  "💡 Serek nakładaj na lekko ciepłego lub wystudzonego gofra – na gorącym się rozpłynie."
],
"Kokosowe kulki z twarogu i migdałów": [
  "W misce rozgnieć widelcem 150 g twarogu na gładką masę. Dodaj 15 g odżywki białkowej, 1 łyżeczkę miodu i połowę z 20 g wiórków kokosowych (ok. 10 g). Mieszaj, aż masa będzie jednolita i da się ją formować.",
  "Jeśli masa jest zbyt mokra i klei się do rąk, dodaj odrobinę wiórków lub płatków owsianych. Jeśli jest zbyt sucha, dodaj 1 łyżeczkę mleka.",
  "Resztę wiórków (ok. 10 g) wysyp na płaski talerz. 15 g migdałów podziel na kilka części.",
  "Zwilż dłonie, nabieraj po ok. 1 łyżce masy, spłaszcz ją na dłoni, w środek włóż kawałek migdała i uformuj kulkę. Obtocz w pozostałych wiórkach.",
  "Wstaw kulki na talerzu do lodówki na min. 30 min, żeby stwardniały.",
  "💡 Kulki w pojemniku w lodówce wytrzymają 2 dni. Najlepiej smakują zimne."
],
"Kisiel wiśniowy z kolagenem i skyrem": [
  "Jeśli wiśnie (150 g) są świeże, wypestkuj je; mrożone nie wymagają rozmrażania. Przygotuj 1 kisiel zgodnie z instrukcją na opakowaniu: rozpuść proszek w odrobinie zimnej wody, wlej do wrzącej wody, wrzuć wiśnie i gotuj 1–2 min, mieszając, aż kisiel zgęstnieje.",
  "Zdejmij z ognia i odstaw na ok. 5 min do lekkiego przestudzenia – kisiel ma być ciepły, nie gorący.",
  "Wsyp 10 g kolagenu i mieszaj energicznie łyżką lub trzepaczką, aż się rozpuści i znikną grudki.",
  "Do miseczki nałóż 200 g skyru i wlej na wierzch kisiel z wiśniami. Podawaj ciepły lub schłodzony w lodówce.",
  "💡 Kolagen rozpuszcza się lepiej w ciepłym kisielu niż w zimnym."
],
"Budyń jaglany z kakao i bananem": [
  "40 g kaszy jaglanej przepłucz na gęstym sitku pod zimną wodą, a potem zalej wrzątkiem, żeby usunąć gorycz. Dokładnie odsącz.",
  "Wsyp kaszę do małego garnka, zalej 300 ml mleka i zagotuj na średnim ogniu. Zmniejsz ogień na mały, przykryj i gotuj 15 min, mieszając co kilka minut, aż kasza będzie bardzo miękka i wchłonie większość mleka.",
  "Banana obierz i pokrój w kawałki. Przełóż ciepłą kaszę do blendera, dodaj banana i 1 łyżeczkę kakao. Blenduj ok. 1 min na gładki, gęsty krem. Jeśli jest zbyt gęsty, dodaj łyżkę mleka.",
  "Odstaw na 3–5 min do lekkiego przestudzenia, po czym wsyp 20 g odżywki białkowej i miksuj chwilę, aż się połączy.",
  "Przelej do miseczki i podawaj ciepły lub schłodzony.",
  "💡 Odżywkę dodawaj do letniego budyniu – w zbyt gorącym mogłaby się zważyć."
],
"Pieczone jabłka z twarogiem i cynamonem": [
  "Nagrzej piekarnik do 180°C (góra-dół). Jabłka (2 sztuki) umyj i wytnij gniazda nasienne od góry specjalną łyżką lub małym nożem, ale nie przebijaj dna – zostaw ok. 1 cm. Rozszerz otwór do ok. 3 cm średnicy.",
  "W miseczce wymieszaj 150 g twarogu z 1 łyżeczką miodu i ½ łyżeczki cynamonu na jednolitą masę. 15 g orzechów włoskich posiekaj grubo.",
  "Nadziej jabłka masą twarogową, wciskając ją łyżeczką. Ułóż w naczyniu żaroodpornym i wlej na dno 3 łyżki wody, żeby jabłka się nie przypaliły.",
  "Piecz na środkowej półce 20–25 min, aż jabłka zmiękną – patyczek wbity w miąższ powinien wchodzić bez oporu. Skórka lekko się zmarszczy.",
  "Wyjmij, odstaw na 5 min, posyp posiekanymi orzechami i podawaj ciepłe.",
  "💡 Wybierz twarde, kwaskowate jabłka (np. szarą renetę) – nie rozpadną się podczas pieczenia."
],
"Pieczona gruszka z serkiem proteinowym i owsianą kruszonką": [
  "Nagrzej piekarnik do 190°C (góra-dół). Gruszkę umyj, przekrój wzdłuż na pół i łyżeczką wydrąż gniazda nasienne, robiąc niewielkie zagłębienie.",
  "W miseczce rozetrzyj palcami 20 g płatków owsianych z 10 g miękkiego masła i ¼ łyżeczki cynamonu na wilgotną kruszonkę.",
  "Połówki gruszki ułóż w naczyniu żaroodpornym przekrojem do góry i wypełnij zagłębienia kruszonką. Na dno naczynia wlej 2 łyżki wody.",
  "Piecz na środkowej półce 20 min, aż gruszka zmięknie, a kruszonka się zarumieni. Patyczek wbity w miąższ powinien wchodzić bez oporu.",
  "Podawaj ciepłą gruszkę z 200 g serka proteinowego obok albo na wierzchu.",
  "💡 Do pieczenia wybierz jędrne gruszki – zbyt dojrzałe rozpadną się w piekarniku."
],
"Kakao proteinowe na ciepło z kazeiną": [
  "W małym rondelku rozmieszaj 1 łyżkę kakao z odrobiną z 300 ml mleka na gładką pastę, żeby nie było grudek. Wlej resztę mleka.",
  "Podgrzewaj na średnim ogniu 3–4 min, mieszając, aż mleko będzie gorące i zacznie parować. Nie doprowadzaj go do wrzenia.",
  "Zdejmij z ognia i odstaw na 1–2 min do lekkiego przestudzenia. Wsyp 30 g kazeiny, dodaj 1 łyżeczkę miodu i mieszaj energicznie trzepaczką ok. 1 min, aż znikną grudki.",
  "Przelej do kubka i pij od razu, na ciepło. Kakao szybko gęstnieje, więc w razie potrzeby rozcieńcz je łyżką mleka.",
  "💡 Kazeina w zbyt gorącym mleku się zważy, dlatego dodawaj ją dopiero po zdjęciu garnka z ognia."
],
"Matcha latte z izolatem i herbatnikami": [
  "1 łyżeczkę matchy przesiej przez sitko do kubka, dodaj 2 łyżki gorącej wody (ok. 80°C, nie wrzącej) i rozmieszaj bambusową lub małą trzepaczką, aż powstanie gładka pasta bez grudek.",
  "300 ml mleka podgrzej w rondelku na średnim ogniu, aż będzie bardzo ciepłe, ale nie wrzące. Zdejmij z ognia, wsyp 20 g izolatu i mieszaj trzepaczką, aż się rozpuści i pojawi się piana.",
  "Wlej mleko do kubka z matchą, cały czas mieszając. Spróbuj i w razie potrzeby dodaj odrobinę miodu.",
  "Podawaj od razu z 20 g herbatników na talerzyku.",
  "💡 Nie zalewaj matchy wrzątkiem – robi się gorzka."
],
"Kaszka manna na mleku z odżywką i malinami": [
  "300 ml mleka zagotuj w rondelku na średnim ogniu, uważając, żeby nie kipiało. Zmniejsz ogień.",
  "Cienkim strumieniem wsypuj 30 g kaszy manny do mleka, cały czas mieszając trzepaczką, żeby nie powstały grudki. Gotuj 2–3 min na małym ogniu, mieszając, aż kaszka zgęstnieje.",
  "Zdejmij z ognia. Po ok. 1 min wsyp 20 g odżywki białkowej i szybko mieszaj, aż się rozpuści, a kaszka będzie gładka.",
  "Przelej do miseczki, na wierzchu ułóż 50 g opłukanych malin i jedz ciepłą.",
  "💡 Jeśli kaszka jest zbyt gęsta, dolej trochę mleka i wymieszaj."
],
"Mini overnight oats z kazeiną i borówkami": [
  "Do słoika lub pojemnika wsyp 30 g płatków owsianych i 20 g kazeiny. Wlej 150 ml mleka i mieszaj łyżką ok. 1 min, aż znikną grudki.",
  "Zakręć słoik i wstaw do lodówki na całą noc, minimum na 6 godz. Płatki wchłoną mleko, a masa zgęstnieje.",
  "Rano wymieszaj, a w razie potrzeby dolej łyżkę mleka. Dodaj 50 g opłukanych borówek i jedz na zimno prosto ze słoika.",
  "💡 Owsianka w lodówce wytrzyma 2 dni – owoce dodawaj tuż przed jedzeniem."
],
"Wafle ryżowe z hummusem, jajkiem i szynką": [
  "Włóż 2 jajka do garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek, zalej jajka zimną wodą na 3 min, a następnie obierz je i pokrój w plasterki grubości ok. 5 mm.",
  "3 wafle ryżowe posmaruj równomiernie 40 g hummusu.",
  "Na hummusie ułóż 50 g plasterków szynki i plasterki jajka. Dopraw szczyptą pieprzu i podawaj od razu, żeby wafle pozostały chrupiące."
],
"Kanapki z pastą jajeczno-jogurtową i rzodkiewką": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby je przykryła. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek, zalej jajka zimną wodą na 3 min i obierz. Rzodkiewki (4 sztuki) umyj, odetnij końcówki i pokrój w cienkie plasterki. Szczypiorek posiekaj drobno.",
  "Jajka pokrój w drobną kostkę lub rozgnieć widelcem. Wymieszaj z 1 łyżką jogurtu naturalnego, szczypiorkiem, szczyptą soli i szczyptą pieprzu.",
  "Na 2 kromki chleba nałóż pastę, rozprowadź ją równą warstwą i ułóż plasterki rzodkiewki.",
  "💡 Pastę jajeczną możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"Grahamka z polędwicą sopocką, twarożkiem i pomidorem": [
  "Grahamkę przekrój wzdłuż na pół. Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Posól lekko i zostaw na ręczniku papierowym na 1–2 min, żeby puścił nadmiar soku.",
  "Obie połówki bułki posmaruj 100 g twarogu, rozsmarowując go równą warstwą. Jeśli twaróg jest zbyt grudkowaty, rozgnieć go wcześniej widelcem z odrobiną mleka.",
  "Na dolnej połówce ułóż 50 g polędwicy sopockiej, a na niej plasterki pomidora. Dopraw szczyptą pieprzu.",
  "Przykryj drugą połówką bułki, lekko dociśnij i przekrój na pół. Jedz od razu.",
  "💡 Do pudełka pomidora zapakuj osobno i dołóż go do kanapki tuż przed jedzeniem, żeby bułka nie rozmokła."
],
"Kanapka z pastą z tuńczyka i kukurydzy na pełnoziarnistym chlebie": [
  "Tuńczyka z 1 puszki dokładnie odcedź na sitku. 50 g kukurydzy również odsącz.",
  "W miseczce rozdrobnij tuńczyka widelcem, dodaj kukurydzę i 1 łyżkę jogurtu naturalnego. Dopraw szczyptą pieprzu i wymieszaj.",
  "Spróbuj i w razie potrzeby dosól – tuńczyk z puszki bywa już słony. Nałóż pastę na 1 kromkę chleba pełnoziarnistego i przykryj drugą albo podawaj jako dwie otwarte kanapki.",
  "💡 Pastę możesz przygotować wcześniej – w lodówce wytrzyma 2 dni. Chleb smaruj tuż przed jedzeniem."
],
"Wafle kukurydziane ze skyrem, masłem orzechowym i bananem": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "15 g masła orzechowego przełóż do małej miseczki i podgrzej 10–15 sekund w mikrofalówce lub w kąpieli wodnej, aż będzie płynne.",
  "3 wafle kukurydziane posmaruj 150 g skyru, ułóż plasterki banana i polej ciepłym masłem orzechowym cienką strużką. Jedz od razu, bo wafle szybko miękną."
],
"Mini tosty francuskie na białkach z borówkami": [
  "2 kromki chleba tostowego przekrój na połówki (po przekątnej lub na pół). W szerokim, płaskim naczyniu rozmieszaj widelcem 150 g białek jaj z ½ łyżeczki cynamonu.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Połówki chleba zanurzaj w białkach na ok. 20 sekund z każdej strony, aż nasiąkną, ale się nie rozpadną.",
  "Smaż na suchej patelni 2–3 min z każdej strony, aż tosty będą złociste, a białka ścięte, bez płynnych miejsc. Przełóż na talerz.",
  "Borówki (100 g) opłucz i osusz. Podawaj tosty ze 100 g skyru i borówkami na wierzchu.",
  "💡 Najlepsze są lekko czerstwe kromki – lepiej wchłaniają białka i nie rozpadają się."
],
"Kanapki z kozim serem, figą i prosciutto": [
  "Figi opłucz, odetnij szypułki i pokrój w cienkie plasterki. 2 kromki chleba możesz lekko opiec w tosterze lub na suchej patelni, po 1–2 min z każdej strony.",
  "Rozsmaruj 50 g sera koziego na chlebie – jeśli jest twardy, rozgnieć go wcześniej widelcem.",
  "Ułóż 30 g plasterków prosciutto oraz plasterki fig. Skrop 1 łyżeczką miodu i dopraw szczyptą pieprzu. Podawaj od razu.",
  "💡 Prosciutto jest słone, więc dodatkowo nie solij kanapek."
],
"Mini pita z hummusem, kurczakiem i pomidorem": [
  "80 g piersi z kurczaka osusz papierowym ręcznikiem i pokrój w cienkie paski o grubości ok. 1 cm. Dopraw szczyptą soli, szczyptą pieprzu i ½ łyżeczki papryki słodkiej.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu, dodaj kilka kropel oleju i smaż kurczaka 5–6 min, obracając, aż będzie złocisty, a w środku nie będzie różowy. Odstaw na talerz.",
  "Pitę podgrzej w tosterze albo na suchej patelni, po 30 sekund z każdej strony. Pomidor umyj i pokrój w plasterki.",
  "Przekrój pitę i posmaruj wnętrze 40 g hummusu. Włóż kurczaka i pomidor. Jedz od razu.",
  "💡 Możesz użyć kurczaka upieczonego wcześniej – wtedy wystarczy go pokroić."
],
"Roladki z szynki z twarożkiem i ogórkiem": [
  "100 g twarogu rozgnieć widelcem i dopraw szczyptą suszonych ziół (np. bazylii lub oregano), szczyptą soli i szczyptą pieprzu. Wymieszaj na gładką masę.",
  "Ogórka umyj i pokrój wzdłuż w cienkie słupki o grubości ok. 5 mm. Plastry szynki (100 g) rozłóż na desce.",
  "Na każdy plaster szynki nałóż warstwę twarożku, na jednym brzegu połóż słupek ogórka i zwiń ciasno w roladkę.",
  "Podawaj roladki z 2 waflami ryżowymi, najlepiej schłodzone w lodówce przez 10 min, żeby się nie rozwijały."
],
"Roladki z tortilli z indykiem, twarogiem i papryką": [
  "100 g indyka osusz papierowym ręcznikiem i dopraw szczyptą soli, pieprzu oraz ¼ łyżeczki papryki słodkiej. Usmaż na patelni z powłoką nieprzywierającą z kilkoma kroplami oleju na średnim ogniu, 5–6 min, obracając, aż mięso nie będzie różowe w środku. Ostudź i pokrój w cienkie plasterki.",
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w cienkie paski ok. 5 mm. 60 g twarogu rozgnieć widelcem na gładką pastę.",
  "Tortillę rozłóż na desce i posmaruj równomiernie twarogiem, zostawiając 1 cm wolnego brzegu. Ułóż plasterki indyka i paski papryki.",
  "Zwiń ciasno, zaczynając od krawędzi najbliżej siebie, i pokrój ostrym nożem na 6–8 plastrów grubości ok. 2 cm.",
  "💡 Roladki zawinięte w folię wytrzymają w lodówce do dnia – dobre do pudełka."
],
"Bruschetta z mozzarellą i prosciutto": [
  "80 g bagietki pokrój w plastry grubości ok. 1,5 cm. Opiekaj w tosterze lub na suchej patelni 1–2 min z każdej strony, aż będą złociste i chrupiące.",
  "Pomidor umyj i pokrój w kostkę ok. 1 cm, lekko posól i odlej nadmiar soku. Mozzarellę (60 g) odsącz i pokrój w cienkie plasterki. Kilka listków bazylii opłucz.",
  "Na każdą kromkę ułóż plasterek mozzarelli, pomidor i kawałek prosciutto (łącznie 30 g). Dopraw szczyptą pieprzu.",
  "Posyp bazylią i podawaj od razu, żeby pieczywo pozostało chrupiące."
],
"Bajgiel z twarogiem, łososiem wędzonym i kaparami": [
  "Bajgla przekrój wzdłuż na pół i opiekaj przekrojem do dołu w tosterze lub na suchej patelni 2–3 min, aż się zarumieni.",
  "100 g twarogu rozgnieć widelcem na gładką masę i dopraw szczyptą pieprzu. 1 łyżeczkę kaparów odsącz z zalewy.",
  "Posmaruj obie połówki bajgla twarogiem. Na dolnej połówce ułóż 50 g łososia wędzonego i posyp kaparami.",
  "Przykryj górną połówką i podawaj od razu, póki bajgiel jest jeszcze ciepły.",
  "💡 Łosoś i kapary są słone, więc twarogu dodatkowo nie solij."
],
"Pumpernikiel z jajkiem, twarożkiem i rzodkiewką": [
  "Włóż 2 jajka do garnka i zalej zimną wodą tak, żeby je przykryła. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek, zalej jajka zimną wodą na 3 min i obierz. Pokrój w plasterki grubości ok. 5 mm. Rzodkiewki (4 sztuki) umyj i pokrój w cienkie plasterki.",
  "2 kromki pumpernikla posmaruj 50 g twarogu, a na wierzchu ułóż plasterki jajka i rzodkiewki.",
  "Dopraw szczyptą soli i pieprzu. Podawaj od razu."
],
"Krakersy z serkiem wiejskim i papryką": [
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w drobną kostkę ok. 5 mm.",
  "W miseczce wymieszaj 200 g serka wiejskiego z papryką i szczyptą pieprzu. Spróbuj i w razie potrzeby dopraw szczyptą soli.",
  "Odstaw serek do lodówki na 5 min, żeby smaki się połączyły.",
  "Tuż przed jedzeniem nakładaj serek łyżeczką na 30 g krakersów, żeby pozostały chrupiące. Podawaj od razu.",
  "💡 Serek z papryką możesz przygotować rano i zabrać w pojemniku – krakersy pakuj osobno."
],
"Awokado faszerowane tuńczykiem i kukurydzą": [
  "Awokado przekrój wzdłuż na pół i wyjmij pestkę. Łyżką delikatnie powiększ zagłębienie, wybierając nieco miąższu, i rozgnieć go widelcem.",
  "Tuńczyka z 1 puszki i 30 g kukurydzy dobrze odsącz. Wymieszaj w miseczce z rozgniecionym miąższem awokado, sokiem z ¼ cytryny, szczyptą soli i szczyptą pieprzu.",
  "Nałóż farsz do połówek awokado, formując kopczyk.",
  "Podawaj od razu z 2 waflami ryżowymi, żeby awokado nie ściemniało.",
  "💡 Sok z cytryny nie tylko dodaje smaku, ale i spowalnia ciemnienie awokado."
]
});
Object.assign(KROKI_PELNE, {
"Kanapka z wędzonym kurczakiem i ogórkiem kiszonym": [
  "W miseczce wymieszaj 30 g twarogu z 1 łyżeczką musztardy na gładką pastę. Ogórek kiszony osusz papierowym ręcznikiem i pokrój w cienkie plasterki.",
  "2 kromki chleba żytniego posmaruj pastą twarogową.",
  "Na jednej kromce ułóż 80 g wędzonego kurczaka w plastrach i plasterki ogórka. Dopraw szczyptą pieprzu.",
  "Przykryj drugą kromką, lekko dociśnij i przekrój na pół. Jedz od razu albo zapakuj do pudełka."
],
"Mini zapiekanki na waflach ryżowych z mozzarellą": [
  "Nagrzej piekarnik do 200°C (góra-dół). Blachę wyłóż papierem do pieczenia. Pomidor umyj, pokrój w cienkie plasterki i odsącz na papierowym ręczniku. Mozzarellę (60 g) pokrój w plasterki.",
  "Ułóż 4 wafle ryżowe na blasze. Na każdy połóż kawałek szynki (łącznie 50 g), plasterek pomidora i mozzarellę.",
  "Posyp szczyptą oregano i pieprzem. Zapiekaj na środkowej półce 5 min, aż mozzarella się rozpuści i lekko zarumieni.",
  "Zamiast piekarnika możesz podgrzewać zapiekanki w mikrofalówce, po 30–40 sekund. Podawaj od razu, gorące.",
  "💡 Wafle szybko miękną, więc jedz zapiekanki zaraz po wyjęciu z piekarnika."
],
"Tost na ciepło z szynką, serem i pomidorem": [
  "Pomidor umyj, pokrój w cienkie plasterki i osusz na papierowym ręczniku, żeby nie rozmoczył tosta.",
  "Na 1 kromkę chleba tostowego ułóż 50 g szynki, plasterki pomidora i 30 g sera żółtego. Przykryj drugą kromką.",
  "Opiekaj w opiekaczu do tostów 3–4 min. Jeśli używasz patelni z powłoką nieprzywierającą, smaż na średnim ogniu pod przykryciem po 3 min z każdej strony, aż chleb się zrumieni, a ser się roztopi.",
  "Przekrój tosta na pół po przekątnej i podawaj od razu, póki ser jest ciągnący."
],
"Tortilla z twarożkiem, szynką i ogórkiem na zimno": [
  "100 g twarogu rozgnieć widelcem na gładką masę i dopraw szczyptą soli i pieprzu. Ogórka umyj i pokrój wzdłuż w cienkie słupki o grubości ok. 5 mm.",
  "Tortillę rozłóż na desce i równomiernie posmaruj twarogiem, zostawiając 1 cm wolnego brzegu.",
  "Ułóż 50 g plastrów szynki i słupki ogórka wzdłuż jednej krawędzi. Zwiń ciasno i owiń folią lub papierem do pieczenia.",
  "Przekrój tortillę na pół po przekątnej. Jedz od razu albo zapakuj do pudełka.",
  "💡 Tortilla zawinięta w folię wytrzyma w lodówce do dnia."
],
"Edamame z sosem sojowym, sezamem i chili": [
  "W garnku zagotuj ok. 1 litra wody i dodaj ½ łyżeczki soli. Wsyp 250 g edamame (w strąkach lub łuskane).",
  "Gotuj 4–5 min na średnim ogniu. Gotowe strąki mają jaskrawozielony kolor i są miękkie, ale się nie rozpadają. Odcedź na durszlaku.",
  "Jeszcze ciepłe edamame przełóż do miski, wymieszaj z 1 łyżeczką sosu sojowego i szczyptą płatków chili. Posyp 1 łyżeczką sezamu.",
  "Podawaj od razu na ciepło. Jedz strąki, wyciskając ziarenka z łupin, a puste łupiny odkładaj na osobny talerzyk.",
  "💡 Sos sojowy jest słony, więc jeśli lubisz łagodniejszy smak, gotuj edamame w wodzie bez soli."
],
"Jajka na twardo z hummusem i warzywami do maczania": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek i zalej jajka zimną wodą na 3 min, żeby łatwo się obrały. W tym czasie obierz marchewkę i pokrój w słupki długości ok. 7 cm i grubości 1 cm. Paprykę umyj, usuń gniazdo nasienne i pokrój w paski.",
  "Obierz jajka i przekrój je na połówki. Do miseczki przełóż 50 g hummusu.",
  "Podawaj jajka i warzywa na talerzu, maczając je w hummusie. Dopraw jajka szczyptą soli i pieprzu.",
  "💡 Ugotowane jajka w skorupkach wytrzymają w lodówce do 3 dni."
],
"Chrupiąca pieczona ciecierzyca z dipem jogurtowym": [
  "Nagrzej piekarnik do 200°C (góra-dół lub termoobieg). Ciecierzycę (200 g, z puszki) odsącz na sitku i opłucz pod zimną wodą.",
  "Rozłóż ciecierzycę na ręczniku papierowym i dokładnie osusz – im suchsza, tym bardziej będzie chrupiąca. Usuń luźne łupinki.",
  "Przełóż do miski i wymieszaj z 1 łyżeczką oliwy, 1 łyżeczką papryki wędzonej i dużą szczyptą soli. Rozłóż w jednej warstwie na blasze wyłożonej papierem do pieczenia.",
  "Piecz na środkowej półce 25–30 min, w połowie czasu potrząśnij blachą, aż ciecierzyca będzie złota i chrupiąca. Wyjmij i ostudź 5 min – jeszcze stwardnieje.",
  "W tym czasie obierz ząbek czosnku i przeciśnij go przez praskę. Wymieszaj z 150 g jogurtu greckiego oraz szczyptą soli i pieprzu. Podawaj ciecierzycę z dipem.",
  "💡 Chrupiąca ciecierzyca najlepiej smakuje w dniu pieczenia. Przechowuj ją w otwartym pojemniku, a nie w szczelnie zamkniętym, bo zmięknie."
],
"Talerz przekąskowy: kabanosy, ser i ogórek": [
  "Ogórka umyj i pokrój w plastry grubości ok. 5 mm lub w słupki. Możesz go lekko posolić i odsączyć 1–2 min na papierowym ręczniku, żeby był bardziej chrupiący.",
  "40 g sera żółtego pokrój w kostkę ok. 1,5 cm lub w plastry, a 60 g kabanosów na kawałki długości ok. 4 cm.",
  "Ułóż kabanosy, ser, ogórka i 2 wafle ryżowe na talerzu w osobnych grupkach. Podawaj od razu – to przekąska bez gotowania.",
  "💡 Kabanosy i ser wyjmij z lodówki na 5 min przed jedzeniem – aromat będzie pełniejszy."
],
"Roladki z łososia wędzonego z twarożkiem koperkowym": [
  "Koperek opłucz, osusz i posiekaj drobno. W miseczce rozgnieć widelcem 100 g twarogu i wymieszaj z koperkiem, szczyptą pieprzu i szczyptą soli.",
  "Ogórka umyj i pokrój w słupki o grubości ok. 5 mm. Plastry łososia wędzonego (100 g) rozłóż na desce.",
  "Na każdy plaster łososia nałóż warstwę twarożku koperkowego, na brzegu połóż słupek ogórka i zwiń ciasno.",
  "Podawaj roladki z 2 waflami ryżowymi i resztą ogórka.",
  "💡 Roladki możesz zrobić godzinę wcześniej i trzymać w lodówce pod folią."
],
"Śledź w jogurcie z jabłkiem na pumperniklu": [
  "100 g śledzi odsącz z zalewy; jeśli są bardzo słone, opłucz je i osusz papierowym ręcznikiem. Pokrój w kostkę ok. 1,5 cm i sprawdź, czy nie ma ości.",
  "Pół jabłka umyj, wytnij gniazdo nasienne i zetrzyj na tarce o grubych oczkach.",
  "W miseczce wymieszaj śledzie ze 100 g jogurtu naturalnego i jabłkiem. Dopraw szczyptą pieprzu i spróbuj – solić zwykle nie trzeba.",
  "Nałóż śledzie z jogurtem na 1 kromkę pumpernikla i podawaj od razu.",
  "💡 Jabłko szybko ciemnieje, dlatego dodaj je tuż przed jedzeniem."
],
"Wiosenna sałatka z jajek, ogórka i rzodkiewki": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby je przykryła. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu. Odlej wrzątek i schłodź jajka w zimnej wodzie przez 3 min.",
  "Ogórka umyj i pokrój w półplasterki grubości ok. 5 mm. Rzodkiewki (4 sztuki) umyj, odetnij końcówki i pokrój w cienkie plasterki. Szczypiorek posiekaj drobno.",
  "Obierz jajka i pokrój w kostkę ok. 1 cm.",
  "W misce wymieszaj jajka, ogórka i rzodkiewki z 2 łyżkami jogurtu naturalnego i szczypiorkiem. Dopraw szczyptą soli i pieprzu, spróbuj.",
  "Podawaj od razu z 1 kromką chleba. Sałatka puszcza sok, więc nie przygotowuj jej zbyt wcześnie."
],
"Tatar z łososia wędzonego z ogórkiem kiszonym na waflach": [
  "100 g łososia wędzonego pokrój w drobną kostkę ok. 5 mm. Ogórek kiszony osusz i pokrój w kostkę ok. 3 mm. Pół cebuli obierz i posiekaj bardzo drobno.",
  "W miseczce wymieszaj łososia, ogórka i cebulę z 1 łyżeczką musztardy i szczyptą pieprzu. Spróbuj – solić zwykle nie trzeba.",
  "Nałóż tatar na 3 wafle ryżowe tuż przed podaniem, żeby pozostały chrupiące.",
  "💡 Jeśli cebula jest ostra, zalej ją na 1 min wrzątkiem i odcedź, zanim dodasz ją do tataru."
],
"Paluszki surimi z sosem jogurtowym i jajkiem": [
  "Włóż 1 jajko do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min, potem odlej wrzątek, schłodź jajko zimną wodą przez 3 min, obierz i przekrój na połówki.",
  "Do sosu zmiażdż 1 mały ząbek czosnku i wymieszaj z 100 g jogurtu naturalnego, 1 łyżką posiekanego koperku oraz szczyptą soli i pieprzu.",
  "Ogórka umyj i pokrój w słupki długości ok. 7 cm. 150 g paluszków surimi wyjmij z opakowania.",
  "Ułóż paluszki, ogórka, jajko i 2 wafle ryżowe na talerzu i maczaj w sosie jogurtowym.",
  "💡 Sos jogurtowy możesz zrobić dzień wcześniej – po przechłodzeniu w lodówce smak czosnku i koperku jest pełniejszy."
],
"Pikantny twarożek z papryką i ajvarem": [
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w drobną kostkę ok. 5 mm.",
  "W misce rozgnieć widelcem 200 g twarogu z 30 g ajvaru, aż masa będzie jednolita i pomarańczowa.",
  "Dodaj paprykę, wymieszaj i dopraw szczyptą pieprzu. Spróbuj – ajvar jest słony, więc soli zwykle nie trzeba.",
  "Podawaj z 1 kromką chleba albo jako dip z kawałkami warzyw.",
  "💡 Twarożek w zamkniętym pojemniku w lodówce wytrzyma 2 dni."
],
"Mini szaszłyki z kurczaka i papryki z tzatziki": [
  "Nagrzej piekarnik do 200°C (góra-dół). Drewniane patyczki zanurz w wodzie na 15 min, żeby się nie przypaliły. Blachę wyłóż papierem do pieczenia.",
  "150 g piersi z kurczaka osusz i pokrój w kostkę ok. 2,5 cm. Dopraw szczyptą soli, pieprzu i ½ łyżeczki papryki słodkiej. Paprykę umyj, usuń gniazdo nasienne i pokrój w kawałki ok. 2,5 cm.",
  "Nadziej na patyczki na przemian kurczaka i paprykę. Rozłóż na blasze i skrop kilkoma kroplami oleju.",
  "Piecz na środkowej półce 15 min, obracając w połowie czasu, aż kurczak będzie złocisty, a po nacięciu wypłynie przezroczysty sok i w środku nie będzie różowy.",
  "Podawaj ciepłe z 80 g tzatziki i 1 kromką chleba.",
  "💡 Szaszłyki możesz przygotować wieczorem i trzymać w lodówce pod folią – upiecz je następnego dnia."
],
"Klopsiki z indyka z piekarnika (na zapas)": [
  "Nagrzej piekarnik do 200°C (góra-dół). Blachę wyłóż papierem do pieczenia.",
  "W misce połącz 150 g mięsa mielonego z indyka, 1 jajko, 1 łyżkę bułki tartej, 1 łyżkę ketchupu, ½ łyżeczki soli, ¼ łyżeczki pieprzu i ½ łyżeczki papryki słodkiej. Wyrabiaj ręką ok. 2 min, aż masa będzie jednolita.",
  "Zwilż dłonie wodą i formuj z masy kulki wielkości orzecha włoskiego (ok. 3 cm), układając je na blasze w niewielkich odstępach.",
  "Piecz na środkowej półce 18 min, aż klopsiki się zrumienią, a po przekrojeniu nie będą różowe w środku.",
  "Wyjmij i odstaw na 5 min. Podawaj na ciepło lub na zimno.",
  "💡 W zamkniętym pojemniku w lodówce klopsiki wytrzymają do 3 dni, a w zamrażarce do 2 miesięcy."
],
"Jajka faszerowane twarożkiem i musztardą": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby je przykryła. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wrzątek i zalej jajka zimną wodą na 3 min.",
  "Obierz jajka i przekrój wzdłuż na połówki. Delikatnie wyjmij żółtka do miseczki, a białka ułóż na talerzu.",
  "Żółtka rozgnieć widelcem z 50 g twarogu, 1 łyżeczką musztardy, szczyptą soli i pieprzu oraz posiekanym szczypiorkiem na gładką pastę.",
  "Nakładaj farsz do białek łyżeczką lub szprycą. Podawaj z 1 kromką chleba.",
  "💡 Faszerowane jajka wytrzymają w lodówce do dnia – przykryj je folią."
],
"Popcorn z parmezanem i mleko proteinowe do filmu": [
  "10 g parmezanu zetrzyj na drobnej tarce. 30 g popcornu (świeżo upieczonego lub z paczki) przełóż do dużej miski.",
  "Skrop popcorn kilkoma kroplami oliwy, żeby ser się trzymał. Posyp parmezanem i wymieszaj, potrząsając miską.",
  "Podawaj od razu, a do popcornu pij 330 ml mleka proteinowego ze szklanki.",
  "💡 Parmezan jest słony, więc popcornu zwykle nie trzeba dodatkowo solić."
],
"Nachosy z salsą i serkiem wiejskim": [
  "W miseczce wymieszaj 200 g serka wiejskiego z połową z 80 g salsy (ok. 40 g).",
  "Resztę salsy przełóż do osobnej miseczki. Jeśli serek jest bardzo grudkowaty, rozgnieć go lekko widelcem.",
  "40 g nachosów ułóż na talerzu i maczaj je w serku z salsą, a następnie w czystej salsie. Jedz od razu, żeby chipsy pozostały chrupiące.",
  "💡 Serek z salsą możesz przygotować wcześniej i trzymać w lodówce do 2 dni – nachosy dodawaj dopiero przy jedzeniu."
],
"Tofu wędzone z warzywami i sosem sojowym": [
  "150 g tofu wędzonego osusz papierowym ręcznikiem i pokrój w kostkę ok. 1,5 cm. Marchewkę obierz i pokrój w cienkie słupki, ogórka pokrój w słupki grubości ok. 5 mm.",
  "Jeśli chcesz podsmażyć tofu, rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu z kilkoma kroplami oleju i smaż kostki 3–4 min, obracając, aż się zrumienią z kilku stron.",
  "W misce wymieszaj tofu z warzywami, 1 łyżką sosu sojowego i 1 łyżeczką sezamu. Podawaj z 2 waflami ryżowymi.",
  "💡 Wędzone tofu jest słone, więc dania nie dosalaj."
],
"Pieczony batat ze skyrem czosnkowym i fetą": [
  "Nagrzej piekarnik do 200°C (góra-dół lub termoobieg). Blachę wyłóż papierem do pieczenia.",
  "200 g batatów dokładnie umyj, ale nie obieraj. Pokrój wzdłuż w ćwiartki, a grubsze cząstki podziel na mniejsze, żeby miały podobną wielkość. Skrop kilkoma kroplami oleju i oprósz szczyptą soli i pieprzu.",
  "Rozłóż na blasze w jednej warstwie i piecz na środkowej półce 25–30 min, obracając w połowie, aż batat będzie miękki w środku i lekko zrumieniony na brzegach.",
  "W tym czasie obierz ząbek czosnku, przeciśnij go przez praskę i wymieszaj ze 100 g skyru oraz szczyptą soli i pieprzu. 30 g fety pokrusz widelcem.",
  "Przełóż batata na talerz, polej skyrem czosnkowym i posyp fetą. Podawaj od razu.",
  "💡 Feta jest słona, więc skyr dopraw ostrożnie – najlepiej spróbuj go po dodaniu sera."
],
"Placuszki z tuńczyka z jogurtem koperkowym": [
  "Tuńczyka z 1 puszki dokładnie odcedź i osusz. W misce rozdrobnij widelcem na drobne kawałki.",
  "Dodaj 1 jajko, 2 łyżki płatków owsianych i szczyptę pieprzu, po czym wymieszaj. Odstaw na 3–5 min, żeby płatki nasiąkły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i dodaj 1 łyżeczkę oleju. Nakładaj masę łyżką, formując placuszki o średnicy ok. 6 cm. Smaż po 3 min z każdej strony, aż będą złote i zwarte.",
  "W międzyczasie wymieszaj 100 g jogurtu naturalnego z posiekanym koperkiem oraz szczyptą soli i pieprzu. Podawaj placuszki z sosem.",
  "💡 Placuszki wytrzymają w lodówce do 2 dni – odgrzej je na patelni albo jedz na zimno."
],
"Muffinki jajeczne z szynką i papryką (na zapas)": [
  "Nagrzej piekarnik do 180°C (góra-dół). Foremkę na muffinki wysmaruj kilkoma kroplami oleju albo użyj silikonowych papilotek.",
  "Szynkę (50 g) pokrój w drobną kostkę. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 5 mm. Garść szpinaku opłucz i pokrój w paski. Ser żółty (20 g) zetrzyj na tarce.",
  "W misce roztrzep 3 jajka ze szczyptą soli i pieprzu. Szynkę, paprykę i szpinak rozłóż równomiernie w oczkach foremki.",
  "Zalej dodatki jajkami, wypełniając oczka do ok. ¾ wysokości, i posyp serem.",
  "Piecz na środkowej półce 18 min, aż wierzch się zetnie i lekko zarumieni. Muffinki są gotowe, gdy patyczek wbity w środek wyjdzie suchy.",
  "Odstaw na 5 min, a następnie wyjmij z foremek.",
  "💡 W lodówce muffinki wytrzymają 3 dni. Odgrzewaj je w mikrofalówce ok. 30 sekund."
],
"Roladki z cukinii z twarożkiem i szynką": [
  "Cukinię umyj i pokrój wzdłuż na cienkie plastry grubości ok. 3 mm, najlepiej obieraczką lub długim nożem. Lekko posól i zostaw na 5 min na ręczniku papierowym, a potem osusz.",
  "Rozgrzej patelnię grillową lub zwykłą z powłoką nieprzywierającą na dużym ogniu. Grilluj plastry cukinii po 1–2 min z każdej strony, aż się zarumienią i zmiękną. Przełóż na talerz i ostudź.",
  "W misce rozgnieć 150 g twarogu z posiekaną bazylią oraz szczyptą soli i pieprzu.",
  "Na każdy plaster cukinii nałóż warstwę twarogu, ułóż kawałek szynki (łącznie 50 g) i zwiń ciasno. Podawaj z 1 kromką chleba.",
  "💡 Roladki zwijaj tuż przed podaniem, żeby cukinia nie puściła wody."
],
"Papryka faszerowana twarożkiem na zimno": [
  "Szczypiorek opłucz i posiekaj drobno. W misce rozgnieć widelcem 200 g twarogu, dodaj szczypiorek, szczyptę soli i szczyptę pieprzu. Wymieszaj dokładnie.",
  "2 papryki umyj, przekrój wzdłuż na pół razem z szypułką i usuń gniazda nasienne.",
  "Napełnij połówki papryki twarożkiem, dociskając go łyżeczką, żeby nie było pustych miejsc.",
  "Podawaj od razu z 1 kromką chleba albo schłódź w lodówce przez 15 min.",
  "💡 Papryka z twarożkiem wytrzyma w lodówce do dnia."
],
"Grillowany halloumi z pomidorkami": [
  "80 g halloumi osusz papierowym ręcznikiem i pokrój w plastry grubości ok. 1 cm. 150 g pomidorków koktajlowych umyj i przekrój na połówki. Kilka listków bazylii opłucz.",
  "Rozgrzej suchą patelnię (grillową lub z powłoką nieprzywierającą) na średnio-dużym ogniu. Połóż plastry halloumi i smaż po 2 min z każdej strony, aż będą złote i z wyraźnymi śladami grillowania. Nie dodawaj tłuszczu.",
  "Na tę samą patelnię wrzuć pomidorki przekrojem do dołu i smaż 1–2 min, aż lekko zmiękną.",
  "Na talerzu ułóż halloumi i pomidorki, posyp bazylią i szczyptą pieprzu. Podawaj od razu z 1 kromką chleba, póki ser jest ciepły i miękki.",
  "💡 Halloumi jest słone, więc pomidorków nie dosalaj."
],
"Awokado zapiekane z jajkiem": [
  "Nagrzej piekarnik do 200°C (góra-dół). Awokado przekrój wzdłuż na pół i wyjmij pestkę. Łyżką powiększ zagłębienie, wybierając ok. 1 łyżkę miąższu (zjedz go albo rozgnieć na chleb).",
  "Połówki ułóż w małym naczyniu żaroodpornym lub na blasze, podpierając je zmiętą folią aluminiową, żeby się nie przewracały.",
  "Do każdego zagłębienia ostrożnie wbij 1 jajko – najlepiej najpierw do kubeczka, a potem przelej. Jeśli białko się wylewa, nadmiar zbierz. Dopraw szczyptą soli i pieprzu.",
  "Piecz na środkowej półce 15 min, aż białko się zetnie, a żółtko osiągnie stopień ścięcia, jaki lubisz (dłużej dla twardszego).",
  "W tym czasie opiecz 1 kromkę chleba w tosterze. Podawaj awokado od razu, póki jest gorące, razem z chlebem.",
  "💡 Wybierz duże, dojrzałe awokado – im większa dziura po pestce, tym łatwiej zmieścić jajko."
]
});
Object.assign(KROKI_PELNE, {
"Pasta z fasoli i tuńczyka na waflach ryżowych": [
  "Jeśli fasola jest z puszki lub słoika, wrzuć 100 g fasoli na sitko i przepłucz zimną wodą, a potem dobrze odsącz. Pół puszki tuńczyka również odsącz z zalewy.",
  "Fasolę przełóż do miseczki i rozgnieć widelcem na dość gładką pastę – mogą zostać niewielkie kawałki, bo dodają faktury.",
  "Dodaj odsączonego tuńczyka i rozdrobnij go widelcem, a następnie wmieszaj 1 łyżkę jogurtu naturalnego. Dopraw szczyptą soli, szczyptą pieprzu i kilkoma kroplami soku z cytryny (jeśli masz).",
  "Spróbuj pastę i w razie potrzeby dopraw. Nałóż ją grubą warstwą na 3 wafle ryżowe i jedz od razu, żeby wafle pozostały chrupiące.",
  "💡 Samą pastę możesz przygotować dzień wcześniej i trzymać w zamkniętym pojemniku w lodówce do 2 dni – wafle smaruj dopiero przed jedzeniem."
],
"Guacamole z jajkiem, szynką i waflami kukurydzianymi": [
  "Włóż 2 jajka do małego garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 8 min na średnim ogniu, aż żółtka będą całkiem ścięte.",
  "Odlej wrzątek i zalej jajka zimną wodą na 2–3 min, żeby łatwiej się obierały. Obierz je i pokrój w plasterki grubości ok. 5 mm.",
  "W tym czasie rozłóż 2 wafle kukurydziane na talerzu i rozsmaruj na nich równo 60 g guacamole, dzieląc je po połowie.",
  "Na guacamole ułóż 50 g szynki, złożonej na pół lub porwanej na paski, a na wierzchu rozłóż plasterki jajka. Oprósz szczyptą soli i pieprzu i jedz od razu, żeby wafle nie zmiękły.",
  "💡 Jajka możesz ugotować dzień wcześniej i trzymać w skorupkach w lodówce – obrane i pokrojone zjedz jednak jeszcze tego samego dnia."
],
"Ciasteczka owsiane z odżywką i bananem": [
  "Rozgrzej piekarnik do 180°C (góra-dół) i wyłóż blaszkę papierem do pieczenia. 10 g gorzkiej czekolady posiekaj nożem na drobne kawałki.",
  "Obierz 1 dojrzałego banana, włóż do miski i rozgnieć widelcem na gładką, lepką masę, bez grudek.",
  "Dosyp 40 g płatków owsianych i 20 g odżywki białkowej i dokładnie wymieszaj łyżką. Masa powinna być gęsta i dać się formować – jeśli jest zbyt luźna, dodaj 1 łyżkę płatków.",
  "Wmieszaj posiekaną czekoladę. Mokrymi dłońmi lub łyżką formuj z masy 5–6 małych, płaskich ciasteczek o średnicy ok. 5 cm i układaj je na blasze w odstępach 2 cm.",
  "Piecz na środkowej półce 15 min, aż brzegi się zrumienią, a ciasteczka będą jędrne. Przełóż na kratkę i ostudź 10 min – dopiero wtedy stwardnieją.",
  "💡 Ciasteczka przechowuj w pojemniku w lodówce do 3 dni."
],
"Domowe batony proteinowe z daktylami (na zapas)": [
  "Daktyle (4 sztuki) przekrój, wyjmij pestki i pokrój na mniejsze kawałki. Jeśli są twarde, zalej je na 5 min gorącą wodą, a następnie dobrze odsącz.",
  "Zblenduj daktyle z 15 g masła orzechowego na gęstą, lepką pastę. Jeśli blender się zatrzymuje, dodaj 1 łyżeczkę wody.",
  "Przełóż pastę do miski, dodaj 20 g płatków owsianych, 20 g odżywki białkowej i 1 łyżeczkę kakao. Wyrabiaj łyżką, a potem rękami, aż powstanie zwarta, plastyczna masa.",
  "Wyłóż masę na kawałek papieru do pieczenia i uformuj prostokątny baton o grubości ok. 2 cm. Dociśnij dłonią, żeby się nie kruszył.",
  "Zawiń w papier i schłódź w lodówce co najmniej 1 godz., aż stwardnieje. To jedna porcja – możesz od razu zrobić 3–4 razy więcej.",
  "💡 Gotowe batony przechowuj w lodówce w szczelnym pojemniku do 7 dni lub zamrażaj do 2 miesięcy."
],
"Kulki mocy z daktyli i nerkowców (na zapas)": [
  "Daktyle (4 sztuki) przekrój i wyjmij pestki. Jeśli są twarde i suche, zalej je na 5 min gorącą wodą i dobrze odsącz.",
  "Wrzuć daktyle, 20 g nerkowców i 25 g białka roślinnego do blendera lub malaksera. Miksuj krótkimi seriami, aż powstanie drobna, lepka masa.",
  "Jeśli masa się kruszy i nie chce się kleić, dodaj 1 łyżkę wody i zmiksuj ponownie.",
  "Na talerz wsyp 10 g wiórków kokosowych. Z masy formuj mokrymi dłońmi kulki wielkości orzecha włoskiego i obtaczaj je w wiórkach.",
  "Ułóż kulki w pojemniku i schłódź w lodówce przez ok. 30 min, żeby stwardniały.",
  "💡 W zamkniętym pojemniku w lodówce wytrzymają do 7 dni. To jedna porcja – możesz zrobić od razu podwójną."
],
"Muffiny bananowe z twarogiem": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Przygotuj 2–3 foremki na muffiny, wyłóż je papilotkami lub lekko natłuść.",
  "Obierz 1 banana, pokrój na kawałki i wrzuć do blendera razem z 1 jajkiem i 100 g twarogu. Zblenduj na gładką, kremową masę.",
  "Przelej masę do miski. Dodaj 30 g mąki owsianej i 1 łyżeczkę proszku do pieczenia i wymieszaj łyżką tylko do połączenia składników, żeby muffiny nie wyszły gumowate.",
  "Borówki (30 g) przepłucz i osusz, a potem delikatnie wmieszaj do ciasta.",
  "Przełóż ciasto do foremek, napełniając je do ok. ¾ wysokości. Piecz 20 min, aż wierzch się zarumieni, a patyczek wbity w środek wyjdzie suchy.",
  "Wyjmij muffiny z piekarnika, odstaw w foremce na 5 min, a potem przełóż na kratkę do całkowitego ostygnięcia.",
  "💡 Muffiny możesz trzymać w lodówce do 3 dni, a przed jedzeniem krótko podgrzać."
],
"Placuszki z serka wiejskiego i jabłka": [
  "Jabłko umyj, obierz i zetrzyj na tarce o grubych oczkach. Jeśli puściło dużo soku, odciśnij je lekko w dłoni.",
  "W misce wymieszaj 200 g serka wiejskiego z 1 jajkiem i 30 g mąki. Dodaj starte jabłko oraz ½ łyżeczki cynamonu i wymieszaj na gęste, lepkie ciasto.",
  "Rozgrzej na średnim ogniu dużą patelnię z powłoką nieprzywierającą i wlej 1 łyżeczkę oleju. Rozprowadź go po całej powierzchni, np. złożonym ręcznikiem papierowym.",
  "Nakładaj ciasto łyżką, formując małe placuszki o średnicy ok. 6 cm, w odstępach ok. 2 cm. Smaż 2–3 min z każdej strony na średnim ogniu, aż będą złote i ścięte – przewracaj dopiero wtedy, gdy spód się zrumieni.",
  "Przełóż placuszki na talerz wyłożony ręcznikiem papierowym, który odsączy nadmiar tłuszczu. Podawaj od razu, oprószone szczyptą cynamonu.",
  "💡 Placuszki możesz zjeść też na zimno – w lodówce wytrzymają do 2 dni."
],
"Kawałek ciasta marchewkowego ze skyrem": [
  "Wyjmij 80 g ciasta marchewkowego z lodówki ok. 10 min wcześniej, żeby miało temperaturę pokojową, albo podgrzej je krótko w mikrofali przez 15 sekund.",
  "Przełóż 200 g skyru do miseczki i wygładź powierzchnię łyżką. Możesz oprószyć wierzch szczyptą cynamonu (jeśli masz).",
  "Połóż ciasto na talerzyku obok skyru i jedz razem z nim, nabierając na łyżeczkę po trochu ciasta i skyru."
],
"Proteinowy chlebek bananowy (porcja)": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Małą foremkę keksową lub ceramiczną wyłóż papierem do pieczenia. 10 g orzechów włoskich posiekaj grubo nożem.",
  "Obierz 1 banana, włóż do miski i rozgnieć widelcem na gładką masę. Dodaj 1 jajko i energicznie wymieszaj.",
  "Wsyp 30 g mąki owsianej i 20 g odżywki białkowej i wymieszaj łyżką, aż nie będzie suchych grudek. Ciasto będzie gęste.",
  "Przełóż ciasto do foremki, wyrównaj wierzch i posyp posiekanymi orzechami, lekko je dociskając.",
  "Piecz na środkowej półce 25 min, aż wierzch będzie złoty, a patyczek wbity w środek wyjdzie suchy. Jeśli wierzch za szybko brązowieje, przykryj go luźno folią.",
  "Odstaw w foremce na 10 min, a potem wyjmij na kratkę i ostudź przed krojeniem.",
  "💡 Chlebek wytrzyma w lodówce do 3 dni – plastry możesz też zamrażać."
],
"Daktyle z masłem orzechowym i kefir białkowy": [
  "Daktyle (4 sztuki) przekrój wzdłuż po jednej stronie, rozchyl i wyjmij pestki.",
  "Do środka każdego daktyla nałóż łyżeczką porcję masła orzechowego – w sumie 15 g. Lekko zamknij daktyle, tak by farsz się nie wylewał.",
  "Do shakera lub wysokiego słoika wlej 400 ml kefiru i dodaj 20 g odżywki białkowej. Zakręć i energicznie wstrząsaj przez ok. 30 sekund, aż odżywka całkowicie się rozpuści.",
  "Przelej kefir do szklanki i podaj razem z nadziewanymi daktylami, które jedz na przemian z piciem.",
  "💡 Nadziewane daktyle możesz przygotować wcześniej – w zamkniętym pojemniku w lodówce wytrzymają do 3 dni."
],
"Wafelek w czekoladzie i szybki shake białkowy": [
  "Do shakera wlej 300 ml zimnego mleka i dodaj 30 g odżywki białkowej.",
  "Zakręć shaker i mocno potrząsaj przez ok. 30 sekund, aż w napoju nie będzie grudek. Jeśli nie masz shakera, użyj słoika z zakrętką.",
  "Przelej shake do szklanki i podaj z wafelkiem w czekoladzie, który zjedz jako słodki dodatek."
],
"Chałwa z serkiem wiejskim i jabłkiem": [
  "Jabłko umyj, przekrój na pół, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm. Skórkę możesz zostawić.",
  "Przełóż 200 g serka wiejskiego do miseczki i wymieszaj z jabłkiem.",
  "Pokrusz 20 g chałwy palcami lub widelcem i posyp nią wierzch. Jedz od razu, żeby jabłko nie ściemniało, a chałwa pozostała chrupiąca."
],
"Gruszka z serem pleśniowym, orzechami i szynką parmeńską": [
  "Gruszkę umyj, przekrój na pół, wytnij gniazda nasienne i pokrój w cienkie łódeczki, ok. 1 cm grubości.",
  "Plasterki prosciutto (40 g) przekrój wzdłuż na pół i owiń nimi część łódeczek gruszki.",
  "40 g sera pleśniowego pokrusz lub pokrój w kostkę ok. 1,5 cm. 15 g orzechów włoskich pokrusz grubo w palcach.",
  "Ułóż na talerzu gruszkę z szynką i bez szynki, obok ser, a wszystko posyp orzechami. Dopraw świeżo mielonym pieprzem (jeśli masz) i podawaj od razu."
],
"Przekąska w trasie: kabanosy, serek proteinowy i banan": [
  "Kup lub zabierz z domu 60 g kabanosów, 200 g serka proteinowego i 1 banana. Wszystko jest gotowe do jedzenia, nic nie trzeba gotować ani podgrzewać.",
  "Sprawdź datę ważności serka i kabanosów. Serek trzymaj w chłodzie, najlepiej w torbie termicznej z wkładem chłodzącym, a nie w nagrzanym samochodzie.",
  "Kabanosy rozpakuj i ułóż na serwetce lub w pojemniku, żeby łatwo było je jeść w kawałkach. Serek zjedz łyżeczką prosto z opakowania, najlepiej zaraz po otwarciu.",
  "Banana obierz dopiero tuż przed jedzeniem, żeby nie ściemniał. Jedz w dowolnej kolejności – np. serek z plasterkami banana, a kabanosy osobno.",
  "💡 Banana wożąc w torbie, trzymaj z dala od ciężkich rzeczy, bo łatwo się obija."
],
"Gotowy napój proteinowy, nerkowce i jabłko": [
  "Zapakuj do torby 330 ml gotowego napoju proteinowego, 30 g nerkowców i 1 jabłko. Wszystko jest gotowe do jedzenia i picia, bez gotowania.",
  "Jabłko dokładnie umyj pod bieżącą wodą i osusz ręcznikiem papierowym. Możesz je pokroić w ćwiartki, wyciąć gniazda nasienne i zapakować do pojemnika, żeby wygodniej jadło się je w drodze.",
  "Przesyp 30 g nerkowców do małego pojemnika lub woreczka, żeby się nie rozsypały w torbie.",
  "Przed otwarciem napój dobrze wstrząśnij. Pij go w drodze, a jabłko i orzechy zjedz jako dodatek. Jeśli napój wymaga chłodzenia, trzymaj go w torbie termicznej."
],
"Pudding proteinowy z malinami i granolą": [
  "Otwórz 1 pudding proteinowy i przełóż go do miseczki lub szklanki, wyrównując wierzch łyżką.",
  "Maliny (100 g) delikatnie przepłucz i osusz na ręczniku papierowym. Jeśli są mrożone, rozmroź je wcześniej, ok. 10 min w temperaturze pokojowej.",
  "Ułóż maliny na pudding i posyp 30 g granoli. Dodaj granolę tuż przed jedzeniem, żeby zostawała chrupiąca."
],
"Skyr pitny z batonem musli": [
  "Zapakuj do torby 330 ml skyru pitnego, 1 baton musli i 1 jabłko. Wszystko jest gotowe do jedzenia, bez gotowania.",
  "Jabłko umyj pod bieżącą wodą, osusz i zapakuj całe albo pokrojone w ćwiartki z wyciętym gniazdem nasiennym, w szczelnym pojemniku.",
  "Skyr pitny trzymaj w chłodzie, najlepiej w torbie termicznej. Przed wypiciem wstrząśnij go dokładnie, bo osad może opaść na dno.",
  "Baton rozpakuj dopiero na miejscu. Jedz kolejno według uznania: skyr do popicia, jabłko i baton jako dodatek."
],
"Baton proteinowy z jogurtem pitnym na drogę": [
  "Weź 1 baton proteinowy i 250 ml jogurtu pitnego – oba produkty są gotowe do zjedzenia bez przygotowania i gotowania.",
  "Jogurt trzymaj w chłodzie do ostatniej chwili, najlepiej w torbie termicznej lub lodówce, i sprawdź datę ważności. Wstrząśnij go przed otwarciem.",
  "Baton rozpakuj tuż przed jedzeniem, żeby nie stracił konsystencji. Jedz go w kawałkach, popijając jogurtem.",
  "💡 Najlepiej zjedz całość w ciągu ok. 30 min po treningu lub przed zajęciami, kiedy potrzebujesz szybkiej przekąski."
],
"Kurczak z rożna z warzywami (mała porcja)": [
  "Z gotowego kurczaka z rożna oderwij 120 g mięsa, odrzuć skórę i kości. Rozdrobnij mięso palcami na kawałki lub włókna.",
  "Paprykę umyj, usuń gniazdo nasienne i pokrój w słupki szerokości ok. 1 cm. Ogórek umyj i pokrój w słupki podobnej grubości.",
  "Ułóż na talerzu mięso oraz słupki papryki i ogórka, oprósz szczyptą soli i pieprzu. Podawaj z 2 waflami ryżowymi – nakładaj na nie mięso i warzywa jak na kanapkę i jedz od razu, żeby wafle pozostały chrupiące.",
  "💡 Mięso z rożna możesz rozdrobnić wcześniej i trzymać w pojemniku w lodówce do 2 dni – warzywa pokrój tuż przed jedzeniem."
],
"Jajka na twardo i serek wiejski – zestaw do pracy": [
  "Włóż 2 jajka do małego garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od chwili wrzenia gotuj 9 min na średnim ogniu, aż żółtka będą całkiem ścięte.",
  "Odlej wrzątek i zalej jajka zimną wodą na 3 min. Obierz je dopiero rano albo tuż przed jedzeniem, bo w skorupkach dłużej zachowają świeżość.",
  "Przełóż 200 g serka wiejskiego do szczelnego pojemnika i dopraw szczyptą pieprzu. Pomidor umyj i zapakuj w całości, a 1 kromkę chleba włóż osobno, żeby nie zmiękła.",
  "Rano zapakuj wszystko do torby z wkładem chłodzącym. W pracy pokrój pomidora, jajka przekrój na pół i jedz z serkiem oraz chlebem, doprawiając szczyptą soli.",
  "💡 Jajka ugotowane na twardo w skorupkach wytrzymają w lodówce do 3 dni."
],
"Pół zupki instant z jajkami i kurczakiem": [
  "Pokrój 50 g piersi z kurczaka w kostkę ok. 1 cm. Zagotuj w garnku 300 ml wody.",
  "Wrzuć kurczaka do wrzątku, zmniejsz ogień na średni i gotuj 5 min, aż mięso całkowicie zbieleje, a w środku nie będzie różowe.",
  "Wsyp połowę zupki instant i połowę saszetki przyprawy (resztę zachowaj) i zagotuj na średnim ogniu, mieszając, aż makaron lub dodatki zmiękną, zwykle po 2–3 min, według opakowania.",
  "Zmniejsz ogień i wbij 2 jajka bezpośrednio do zupy. Gotuj 3 min, aż białko się całkowicie zetnie i zbieleje (dla całkiem ściętych żółtek gotuj 4–5 min).",
  "Ostrożnie przelej zupę do miski, uważając, żeby nie rozbić jajek, i jedz od razu, gdy jest gorąca.",
  "💡 Drugą połowę zupki zachowaj w suchym miejscu na kolejny posiłek."
],
"Kilka pierożków gyoza z edamame": [
  "Zagotuj w małym garnku ok. 500 ml lekko osolonej wody. Wsyp 100 g edamame i gotuj 4 min na średnim ogniu, aż będą miękkie, a potem odcedź.",
  "W tym czasie rozgrzej na średnim ogniu patelnię z pokrywką, dodaj kilka kropli oleju i ułóż 120 g pierożków gyoza płaską stroną do dołu, w niewielkich odstępach.",
  "Smaż 2 min, aż spody się zrumienią. Wlej 50 ml wody (uważaj na pryskanie), natychmiast przykryj i duś 4 min na średnim ogniu, aż woda odparuje, a ciasto stanie się półprzezroczyste.",
  "Zdejmij pokrywkę i smaż jeszcze 1 min, aż spody będą chrupiące. Przełóż pierożki na talerz, a edamame oprósz szczyptą soli.",
  "Wlej 1 łyżkę sosu sojowego do miseczki i maczaj w niej pierożki. Możesz też lekko skropić nim edamame. Jeśli edamame są w strąkach, wyjadaj ziarna zębami, a strąki odkładaj."
],
"Mini sajgonki z dipem ze skyru": [
  "Rozgrzej piekarnik do 200°C (termoobieg) i wyłóż blachę papierem do pieczenia. Ułóż na niej 100 g sajgonek w jednej warstwie, w odstępach.",
  "Piecz według opakowania, zwykle 12–15 min, w połowie czasu odwracając na drugą stronę, aż będą złote i chrupiące.",
  "W tym czasie obierz 1 ząbek czosnku i przeciśnij go przez praskę lub zetrzyj na drobnej tarce.",
  "W miseczce wymieszaj 150 g skyru z czosnkiem, szczyptą soli i kilkoma kroplami sosu ostrego (jeśli masz). Spróbuj i dopraw.",
  "Wyjmij sajgonki z piekarnika, przestudź 2 min i podawaj z dipem."
],
"Kefir z płatkami kukurydzianymi i odżywką": [
  "Do wysokiej szklanki lub miski wlej 400 ml kefiru i dodaj 20 g odżywki białkowej.",
  "Mieszaj energicznie widelcem lub małą trzepaczką przez ok. 1 min, aż odżywka całkowicie się rozpuści i nie będzie grudek.",
  "Wsyp 30 g płatków kukurydzianych tuż przed jedzeniem, żeby zostały chrupiące. Jedz łyżką od razu."
],
"Szejk szarlotkowy z jabłkiem i płatkami owsianymi": [
  "Jabłko umyj, przekrój na pół, wytnij gniazdo nasienne i pokrój w kostkę ok. 2 cm. Skórkę możesz zostawić.",
  "Do blendera wlej 300 ml mleka, dodaj jabłko, 30 g płatków owsianych, 30 g odżywki białkowej waniliowej i ¼ łyżeczki cynamonu.",
  "Miksuj 40–60 sekund na dużej mocy, aż napój będzie gładki, a płatki całkiem rozdrobnione.",
  "Przelej do szklanki, oprósz odrobiną cynamonu i wypij od razu."
],
"Szejk sernikowy z twarogiem, cytryną i herbatnikami": [
  "Cytrynę umyj i sparz wrzątkiem. Zetrzyj skórkę z połowy na drobnej tarce, a z tej samej połowy wyciśnij sok. 15 g herbatników pokrusz w woreczku lub palcami.",
  "Do blendera włóż 150 g twarogu, wlej 200 ml mleka i dodaj 15 g odżywki białkowej waniliowej, 1 łyżeczkę miodu oraz sok z cytryny.",
  "Miksuj 30–40 sekund, aż napój będzie gładki. Dodaj skórkę i zmiksuj jeszcze 10 sekund.",
  "Przelej do szklanki i posyp pokruszonymi herbatnikami. Pij od razu, łyżeczką lub przez słomkę."
],
"Mrożone latte proteinowe z kazeiną i kajmakiem": [
  "Przygotuj 150 ml espresso lub cold brew i całkowicie je ostudź, najlepiej trzymając w lodówce kilka minut.",
  "Do blendera wlej 300 ml mleka i ostudzoną kawę, dodaj 30 g kazeiny i 15 g kajmaku.",
  "Miksuj ok. 40 sekund, aż napój będzie gładki, gęsty i lekko spieniony, a kajmak całkowicie się rozpuści.",
  "Wysoką szklankę napełnij kostkami lodu i wlej latte. Pij od razu przez słomkę.",
  "💡 Kazeina gęstnieje po kilku minutach – jeśli napój stanie się zbyt gęsty, rozcieńcz go łyżką mleka."
],
"Koktajl maślankowy z agrestem, miodem i izolatem": [
  "Agrest przepłucz na sitku i oberwij szypułki oraz zaschnięte końcówki. Mrożony agrest możesz użyć bez rozmrażania.",
  "Do blendera wlej 400 ml maślanki i dodaj 150 g agrestu, 30 g izolatu, 20 g płatków owsianych i 1 łyżeczkę miodu.",
  "Miksuj 45–60 sekund na dużej mocy, aż koktajl będzie gładki, a płatki całkowicie rozdrobnione.",
  "Spróbuj – jeśli agrest jest bardzo kwaśny, dodaj jeszcze odrobinę miodu i zmiksuj krótko. Przelej do szklanki i wypij od razu."
],
"Szejk chałwowy z tahini, kakao i bananem": [
  "Obierz 1 banana i połam go na kawałki. Wsyp je do blendera.",
  "Dodaj 250 ml mleka, 30 g odżywki białkowej waniliowej, 15 g tahini i 1 łyżeczkę kakao.",
  "Miksuj ok. 40 sekund, aż szejk będzie całkowicie gładki, kremowy i jednolity.",
  "Przelej do szklanki i oprósz szczyptą kakao. Podawaj od razu."
],
"Szejk ananasowo-imbirowy na skyrze pitnym": [
  "Obierz kawałek imbiru (2 cm) łyżeczką i zetrzyj go na drobnej tarce. Ananas (150 g) pokrój w kawałki ok. 2 cm, usuwając twardy środek.",
  "Do blendera wlej 330 ml skyru pitnego i dodaj ananasa, starty imbir, 15 g odżywki białkowej i 20 g płatków owsianych.",
  "Miksuj ok. 45 sekund na dużej mocy, aż szejk będzie gładki, a płatki całkowicie rozdrobnione.",
  "Przelej do szklanki i pij dobrze schłodzony. Jeśli ananas nie był zimny, wrzuć 2–3 kostki lodu."
]
});
Object.assign(KROKI_PELNE, {
"Złote mleko proteinowe z kurkumą i imbirem": [
  "Kawałek imbiru (ok. 2 cm) obierz łyżeczką i zetrzyj na drobnej tarce.",
  "Wlej 350 ml mleka do małego rondelka. Dodaj starty imbir i ½ łyżeczki kurkumy, wymieszaj trzepaczką.",
  "Podgrzewaj na średnim ogniu 4–5 min, często mieszając, aż mleko będzie gorące i parujące. Nie doprowadzaj do wrzenia, bo mleko się zważy lub wykipi.",
  "Zdejmij z ognia i odstaw na 3–4 min, aż napój lekko przestygnie do ciepłego – zbyt gorące mleko zwarzyłoby odżywkę.",
  "Wsyp 30 g odżywki białkowej waniliowej i dodaj 1 łyżeczkę miodu, a potem energicznie mieszaj trzepaczką lub spieniaczem 30 sekund, aż napój będzie gładki i lekko spieniony.",
  "Jeśli chcesz, przecedź napój przez sitko, żeby usunąć kawałki imbiru, przelej do kubka i wypij od razu, póki jest ciepły.",
  "💡 Kurkuma barwi – po użyciu od razu opłucz rondelek i trzepaczkę."
],
"Miska smoothie z owoców leśnych, skyru i granoli": [
  "Mrożone owoce leśne (150 g) wysyp do blendera – nie rozmrażaj ich, bo smoothie ma być gęste.",
  "Dodaj 200 g skyru, 15 g odżywki białkowej i 50 ml mleka.",
  "Miksuj na dużej mocy 30–60 sekund, co jakiś czas zatrzymując blender i zgarniając składniki z brzegów łyżką. Masa ma być gęsta jak lody.",
  "Przełóż krem do miseczki i wyrównaj powierzchnię. Posyp 30 g granoli i jedz łyżką od razu, zanim smoothie zacznie się topić.",
  "💡 Jeśli blender nie radzi sobie z gęstą masą, dolej po 1 łyżce mleka, ale nie więcej niż 2."
],
"Szejk jak tarta limonkowa z awokado i jogurtem proteinowym": [
  "Limonkę umyj i sparz wrzątkiem. Zetrzyj skórkę z połowy na drobnej tarce, a następnie wyciśnij sok. Herbatniki (15 g) pokrusz w palcach.",
  "Pół awokado obierz (jeśli została w nim pestka, wyjmij ją) i wydrąż miąższ łyżką.",
  "Do blendera wlej 200 ml mleka, dodaj 1 jogurt proteinowy, awokado, 1 łyżeczkę miodu, sok i skórkę z limonki.",
  "Miksuj ok. 45 sekund, aż szejk będzie bardzo gładki i kremowy. Spróbuj i, jeśli trzeba, dosłódź odrobiną miodu.",
  "Przelej do szklanki i posyp pokruszonymi herbatnikami. Pij od razu, póki awokado nie ściemniało."
],
"Wegański koktajl truskawkowy z tofu jedwabistym": [
  "Tofu jedwabiste (150 g) odsącz z zalewy na sitku. Truskawki (200 g) umyj, osusz i odetnij szypułki; większe przekrój na pół.",
  "Do blendera wlej 250 ml napoju sojowego, dodaj tofu, truskawki, 20 g białka roślinnego i 1 łyżeczkę syropu klonowego.",
  "Miksuj 45–60 sekund na dużej mocy, aż koktajl będzie aksamitny, bez grudek tofu.",
  "Spróbuj i w razie potrzeby dosłódź kilkoma kroplami syropu. Przelej do szklanki i wypij od razu."
],
"Koktajl melonowy z serkiem wiejskim i miętą": [
  "Melona (250 g) obierz ze skórki, usuń pestki i pokrój w kostkę ok. 2 cm. Miętę przepłucz i oberwij kilka listków.",
  "Do blendera włóż melona i dodaj 200 g serka wiejskiego, 15 g odżywki białkowej, 20 g płatków owsianych i listki mięty.",
  "Miksuj ok. 45 sekund, aż koktajl będzie gładki, a płatki rozdrobnione. Serek wiejski może zostawić drobne grudki – jeśli ich nie chcesz, miksuj dłużej.",
  "Przelej do szklanki i podawaj mocno schłodzony. Jeśli melon był w temperaturze pokojowej, dodaj 2–3 kostki lodu."
],
"Wytrawny szejk pomidorowy z twarogiem i ogórkiem": [
  "Pół ogórka umyj i pokrój w grube plasterki. Pół czerwonej papryki umyj, usuń gniazdo nasienne i pokrój na kawałki ok. 2 cm. Szczypiorek posiekaj drobno.",
  "Do blendera wlej 300 ml soku pomidorowego, dodaj 150 g twarogu, ogórka i paprykę.",
  "Miksuj ok. 45 sekund, aż napój będzie gładki. Dopraw szczyptą pieprzu, szczyptą soli (sok pomidorowy bywa już słony) i kilkoma kroplami ostrego sosu.",
  "Spróbuj, w razie potrzeby dopraw. Przelej do szklanki, posyp szczypiorkiem i pij schłodzony."
],
"Szejk ciasteczkowy z kazeiną i kakaowymi herbatnikami": [
  "Herbatniki kakaowe (25 g) pokrusz w woreczku wałkiem lub rękami na grube okruchy i podziel na pół.",
  "Do blendera wlej 300 ml mleka, dodaj 30 g kazeiny i 100 g skyru waniliowego.",
  "Miksuj ok. 40 sekund, aż napój będzie gładki i gęsty. Dodaj połowę pokruszonych herbatników i miksuj krótko, 3–5 sekund, żeby zostały drobne kawałki.",
  "Przelej szejk do szklanki i posyp wierzch resztą okruchów. Pij od razu łyżką lub przez szeroką słomkę."
],
"Kakaowy szejk z prażonymi orzechami laskowymi": [
  "Rozgrzej suchą patelnię na średnim ogniu. Wsyp 20 g orzechów laskowych i praż 4–5 min, często potrząsając patelnią, aż skórki popękają, a orzechy zrobią się złote i pachnące.",
  "Przesyp orzechy na ściereczkę, zawiń i pocieraj dłońmi 1 min, żeby odeszły łupinki. Nie musisz usuwać wszystkich.",
  "Do blendera wlej 300 ml mleka, dodaj orzechy, 30 g odżywki białkowej, 1 łyżkę kakao i 1 łyżeczkę miodu.",
  "Miksuj 60 sekund na dużej mocy, aż orzechy będą dokładnie rozdrobnione, a szejk gładki. Przelej do szklanki i podawaj od razu."
],
"Proteinowa horchata z napoju ryżowego i cynamonu": [
  "Włóż 20 g migdałów do miseczki i zalej 300 ml napoju ryżowego. Odstaw na 10 min, żeby migdały zmiękły.",
  "Przelej migdały razem z napojem do blendera. Dodaj 30 g odżywki białkowej waniliowej, ½ łyżeczki cynamonu i 1 łyżeczkę syropu klonowego.",
  "Miksuj 60 sekund na dużej mocy, aż napój będzie jak najgładszy, a migdały dokładnie rozdrobnione.",
  "Jeśli chcesz mieć bardzo gładką horchatę, przecedź ją przez drobne sitko. Szklankę napełnij kostkami lodu, wlej napój i oprósz szczyptą cynamonu."
],
"Pistacjowy szejk z izolatem, bananem i szpinakiem": [
  "Szpinak (garść) przepłucz i osusz. Banana obierz i połam na kawałki.",
  "Do blendera wlej 300 ml mleka i dodaj 20 g niesolonych pistacji (bez łupinek). Miksuj 40–60 sekund, aż pistacje będą całkiem rozdrobnione.",
  "Dodaj banana, szpinak i 30 g izolatu, a potem miksuj jeszcze 1 min, aż szejk będzie gładki i jednolicie zielony.",
  "Przelej do szklanki i wypij od razu, póki jest świeży."
],
"Czekoladowo-miętowy szejk z kazeiną": [
  "Mrożonego banana pokrój w plasterki, jeśli jest w jednym kawałku. Gorzką czekoladę (10 g) zetrzyj na drobnej tarce i odłóż na wierzch.",
  "Do blendera wlej 300 ml mleka i dodaj mrożonego banana, 30 g kazeiny, 1 łyżkę kakao i kilka listków mięty.",
  "Miksuj 45–60 sekund na dużej mocy, aż szejk będzie bardzo gęsty i gładki, jak lody.",
  "Przelej do szklanki, posyp startą czekoladą i podawaj od razu. Kazeina gęstnieje, więc nie czekaj."
],
"Tropikalny szejk z marakują i bananem na kefirze": [
  "Marakuje (2 sztuki) przekrój na pół i wydrąż łyżką miąższ z pestkami do miseczki. Banana obierz i połam na kawałki.",
  "Do blendera wlej 300 ml kefiru, dodaj banana, 30 g odżywki białkowej i połowę miąższu marakui.",
  "Miksuj ok. 40 sekund, aż szejk będzie gładki. Pestki marakui zostaw – są jadalne i dodają chrupkości.",
  "Przelej do szklanki i udekoruj resztą miąższu z pestkami. Wypij od razu."
],
"Ajran ze skyru z ogórkiem i miętą": [
  "Pół ogórka umyj i pokrój w grube plasterki. Miętę przepłucz i oberwij kilka listków.",
  "Do blendera włóż 350 g skyru, ogórka, miętę i szczyptę soli, a następnie wlej 150 ml zimnej wody.",
  "Miksuj 30–40 sekund, aż napój będzie gładki i lekko spieniony. Spróbuj i w razie potrzeby dosól.",
  "Szklankę napełnij kostkami lodu, wlej ajran i pij od razu, przegryzając 3 waflami ryżowymi."
],
"Chai latte proteinowe z przyprawami korzennymi": [
  "Kawałek imbiru (2 cm) obierz i pokrój w cienkie plasterki. Zagotuj ok. 100 ml wody.",
  "W kubku lub małym dzbanku zalej wrzątkiem 1 torebkę herbaty, dodaj ½ łyżeczki cynamonu i plasterki imbiru. Przykryj i parz 5 min, aż napar będzie mocny.",
  "W tym czasie podgrzej 300 ml mleka w rondelku na średnim ogniu 3–4 min, aż będzie gorące, ale nie wrzące.",
  "Przecedź napar przez sitko do mleka i wymieszaj. Odstaw na 2–3 min, żeby napój przestygł do ciepłego, bo w zbyt gorącym odżywka się zważy.",
  "Wsyp 30 g odżywki białkowej waniliowej, dodaj 1 łyżeczkę miodu i mieszaj spieniaczem lub trzepaczką 30 sekund, aż napój będzie gładki i spieniony. Oprósz szczyptą cynamonu."
],
"Różowy koktajl z grejpfrutem i malinami na skyrze pitnym": [
  "Pół grejpfruta obierz, usuwając grubą skórkę i białe błonki, a miąższ wyjmij nożem między błonkami. Wyjmij pestki.",
  "Do blendera wlej 330 ml skyru pitnego, dodaj grejpfruta, 100 g malin, 15 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 45–60 sekund, aż koktajl będzie gładki i różowy. Jeśli nie lubisz pestek z malin, przecedź przez sitko.",
  "Spróbuj i w razie potrzeby dodaj odrobinę miodu. Przelej do szklanki i wypij od razu."
],
"Proteinowe mojito ze skyrem pitnym i izolatem": [
  "Limonkę umyj i sparz wrzątkiem. Zetrzyj odrobinę skórki na drobnej tarce, a następnie przetnij owoc na pół i wyciśnij sok.",
  "Miętę przepłucz, odłóż 1 najładniejszy listek do dekoracji, a pozostałe listki wrzuć do blendera.",
  "Do blendera wlej 330 ml skyru pitnego, dodaj 15 g izolatu, sok i skórkę z limonki, 1 łyżeczkę miodu i miętę. Miksuj 30–40 sekund.",
  "Szklankę napełnij kostkami lodu, wlej napój i udekoruj listkiem mięty. Pij od razu."
],
"Buraczany koktajl przedtreningowy z wiśniami": [
  "Ugotowanego buraka (100 g) pokrój w kostkę ok. 2 cm. Wiśnie (150 g) możesz zostawić mrożone.",
  "Do blendera wlej 250 ml kefiru, dodaj buraka, wiśnie, 30 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 45–60 sekund na dużej mocy, aż koktajl będzie gładki i intensywnie różowo-czerwony. Spróbuj i dosłódź, jeśli trzeba.",
  "Przelej do szklanki i wypij na godzinę przed treningiem."
],
"Potreningowy szejk z izolatem, carbo i kreatyną": [
  "Do szejkera wlej 400 ml zimnej wody.",
  "Dodaj 30 g izolatu, 40 g maltodekstryny (carbo) i 5 g kreatyny. Zakręć szejker szczelnie.",
  "Potrząsaj mocno 30–40 sekund, aż proszki całkiem się rozpuszczą, a w napoju nie będzie grudek. Jeśli na ściankach zostały drobiny, potrząśnij jeszcze 10 sekund.",
  "Wypij zaraz po treningu. Banana obierz i zjedz jako dodatek, najlepiej od razu po napoju.",
  "💡 Szejk najlepiej przygotuj tuż przed wypiciem – kreatyna z czasem osiada na dnie, więc przed każdym łykiem dobrze wstrząśnij."
],
"Szybki potreningowy koktajl z soku pomarańczowego i skyru": [
  "Do blendera lub szejkera wlej 250 ml soku pomarańczowego.",
  "Dodaj 200 g skyru, 15 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 30 sekund w blenderze lub wstrząsaj mocno w szejkerze przez 40 sekund, aż w napoju nie będzie grudek.",
  "Przelej do szklanki i wypij w ciągu godziny po treningu."
],
"Przedtreningowy zestaw: wafle ryżowe, banan i jogurt proteinowy": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Rozłóż 4 wafle ryżowe na talerzu i posmaruj każdy cienko 1 łyżeczką miodu, rozprowadzoną łyżeczką lub nożem.",
  "Ułóż plasterki banana na waflach, lekko je dociskając.",
  "Jogurt proteinowy przełóż do miseczki i zjedz osobno lub użyj jako dipu do wafli. Zjedz całość na godzinę przed treningiem."
],
"Ryż z twarogiem i truskawkami po treningu": [
  "Przepłucz 60 g ryżu na sitku pod zimną wodą. Wsyp do garnka z ok. 150 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na najmniejszy i gotuj pod przykryciem 12–15 min, aż ryż wchłonie wodę i będzie miękki.",
  "Zdejmij z ognia i odstaw pod przykryciem na 5 min. Rozluźnij widelcem i lekko przestudź.",
  "W tym czasie truskawki (150 g) umyj, odetnij szypułki i pokrój w ćwiartki lub plasterki.",
  "W miseczce rozgnieć widelcem 150 g twarogu z 50 ml mleka i 1 łyżeczką miodu na kremową masę.",
  "Przełóż ryż na talerz, wyłóż na niego krem twarogowy i ułóż truskawki. Jedz od razu."
],
"Grahamka z miodem i mleko proteinowe przed treningiem": [
  "Grahamkę przekrój nożem na pół wzdłuż, tak aby powstały dwie połówki. Jeśli jest czerstwa, możesz ją na 1 min podgrzać w tosterze lub na suchej patelni.",
  "Posmaruj przekrojone strony 1 łyżką miodu, rozprowadzając go łyżeczką lub nożem równomiernie, i złóż bułkę.",
  "Mleko proteinowe (400 ml) wstrząśnij przed otwarciem i wlej do szklanki.",
  "Zjedz grahamkę na godzinę przed treningiem, popijając mlekiem proteinowym małymi łykami.",
  "💡 Jeśli trening masz za 30 min, wypij tylko część mleka, a resztę zabierz ze sobą w bidonie."
],
"Izotoniczny szejk na wodzie kokosowej z izolatem": [
  "Wodę kokosową (330 ml) wstaw do lodówki co najmniej na 30 min wcześniej. Banana obierz i połam na kawałki.",
  "Połówkę limonki umyj i wyciśnij z niej sok do miseczki.",
  "Do blendera wlej wodę kokosową, dodaj 30 g izolatu, banana i sok z limonki.",
  "Miksuj 30–40 sekund, aż napój będzie gładki. Przelej do bidonu lub szklanki i pij małymi łykami po treningu."
],
"Skyr z chrupiącą kaszą gryczaną, malinami i miodem": [
  "Rozgrzej suchą patelnię na średnim ogniu. Wsyp 25 g niepalonej kaszy gryczanej i praż 4 min, często mieszając, aż kasza zbrązowieje, zacznie pachnieć i chrupać. Przesyp na talerz do ostygnięcia.",
  "Maliny (100 g) delikatnie przepłucz i osusz. 10 g orzechów włoskich posiekaj grubo nożem.",
  "Przełóż 200 g skyru do miseczki i wyrównaj powierzchnię łyżką. Ułóż na nim maliny.",
  "Posyp kaszą i orzechami, a na koniec polej 1 łyżeczką miodu. Jedz od razu, żeby kasza pozostała chrupiąca.",
  "💡 Kaszę możesz uprażyć na zapas i trzymać w szczelnym słoiku do tygodnia."
],
"Skyr z karmelem daktylowym i prażonym owsem": [
  "Namoczone daktyle (4 sztuki) odsącz, wyjmij pestki i pokrój na mniejsze kawałki. Zblenduj z 50 ml mleka i szczyptą soli na gęsty, gładki karmel – jeśli blender nie radzi sobie, dodaj 1 łyżkę mleka.",
  "Rozgrzej suchą patelnię na średnim ogniu. Wsyp 25 g płatków owsianych i praż 3–4 min, często mieszając, aż nabiorą złotego koloru i zapachu. Zdejmij z patelni, żeby się nie przypaliły.",
  "Przełóż 200 g skyru do miseczki i polej karmelem daktylowym.",
  "Posyp prażonym owsem i jedz od razu."
],
"Skyr z karmelizowanym jabłkiem i orzechami włoskimi": [
  "Jabłko umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm. 15 g orzechów włoskich posiekaj grubo.",
  "Rozgrzej na średnim ogniu małą patelnię i roztop 1 łyżeczkę masła. Wrzuć jabłko, dodaj 1 łyżeczkę miodu i ½ łyżeczki cynamonu.",
  "Smaż 5 min, często mieszając, aż jabłko lekko zmięknie i pokryje się karmelowym sosem, ale nie rozpadnie się całkowicie.",
  "Przełóż 200 g skyru do miseczki, wyłóż na niego ciepłe jabłko i posyp orzechami. Jedz od razu."
],
"Twaróg z tahini, miodem i świeżymi figami": [
  "W miseczce rozgnieć 200 g twarogu widelcem, dolewając stopniowo 50 ml mleka, i utrzyj na gładki, kremowy krem.",
  "Figi (2 sztuki) umyj, odetnij szypułki i pokrój w ćwiartki.",
  "Wyłóż krem twarogowy na talerz lub do miseczki i ułóż na nim figi.",
  "Polej 15 g tahini i 1 łyżeczką miodu. Jedz od razu."
],
"Słodki kuskus z twarogiem, rodzynkami i cynamonem": [
  "Podgrzej 100 ml mleka w rondelku na średnim ogniu 2–3 min, aż będzie gorące, ale nie wrzące.",
  "Wsyp 40 g kuskusu i 15 g rodzynek do miski i zalej gorącym mlekiem. Przykryj talerzykiem i odstaw na 5 min, aż kuskus wchłonie mleko.",
  "Spulchnij kuskus widelcem, dodaj ½ łyżeczki cynamonu i wymieszaj.",
  "Przełóż do miseczki, pokrusz na wierzch 150 g twarogu i polej 1 łyżeczką miodu. Jedz na ciepło."
],
"Twaróg z pomarańczą i startą gorzką czekoladą": [
  "W miseczce rozgnieć widelcem 200 g twarogu z 50 ml mleka i 1 łyżeczką miodu na gładką, kremową masę.",
  "Pomarańczę obierz, usuwając białe błonki, i pokrój w plastry grubości ok. 7 mm. Usuń pestki, jeśli są.",
  "Wyłóż twaróg na talerz i ułóż na nim plastry pomarańczy.",
  "Zetrzyj 10 g gorzkiej czekolady na drobnej tarce nad wierzchem. Jedz od razu."
],
"Jogurt sojowy z białkiem roślinnym, borówkami i konopiami": [
  "Przełóż 200 g jogurtu sojowego do miseczki i dodaj 20 g białka roślinnego.",
  "Mieszaj energicznie łyżką przez ok. 1 min, aż nie będzie grudek, a jogurt stanie się gładki i gęsty. Jeśli jest za gęsty, dodaj 1 łyżkę wody.",
  "Borówki (100 g) przepłucz i osusz. Ułóż je na jogurcie.",
  "Posyp 15 g nasion konopi i jedz od razu."
]
});
Object.assign(KROKI_PELNE, {
"Skyr z owocem kaki i prażonymi pekanami": [
  "Rozgrzej suchą patelnię na średnim ogniu. Wsyp 15 g orzechów pekan i praż 3 min, często mieszając, aż zaczną pachnieć. Przesyp na deskę, ostudź i posiekaj grubo.",
  "Kaki umyj, odetnij szypułkę i pokrój w kostkę ok. 1,5 cm. Dojrzałe, miękkie kaki można też łyżką wydrążyć.",
  "W miseczce wymieszaj 200 g skyru z ¼ łyżeczki cynamonu.",
  "Dodaj kaki i orzechy, a na koniec polej 1 łyżeczką syropu klonowego. Jedz od razu."
],
"Serek wiejski z melonem i szynką parmeńską": [
  "Melona (200 g) obierz ze skórki, usuń pestki i pokrój w kostkę ok. 2 cm. Szynkę parmeńską (30 g) porwij palcami na paski. Rukolę (garść) przepłucz i osusz.",
  "Rozłóż rukolę na talerzu. Na środek nałóż 200 g serka wiejskiego.",
  "Wokół serka ułóż kostki melona i paski szynki.",
  "Dopraw świeżo mielonym pieprzem. Jedz od razu, bo melon puszcza sok."
],
"Skyr z gorącymi wiśniami i owsianą kruszonką": [
  "Wsyp 150 g mrożonych wiśni do małego rondelka, dodaj ½ łyżeczki cynamonu i 1 łyżkę wody. Podgrzewaj na średnim ogniu 5 min, mieszając, aż wiśnie się rozmrożą i puszczą sok.",
  "W tym czasie roztop 1 łyżeczkę masła na małej patelni na średnim ogniu. Dodaj 20 g płatków owsianych i 1 łyżeczkę miodu.",
  "Smaż 3–4 min, ciągle mieszając, aż płatki się zrumienią i skleją w drobną kruszonkę. Zdejmij z ognia, bo szybko się przypala.",
  "Przełóż 200 g skyru do miseczki, polej gorącymi wiśniami i posyp kruszonką. Jedz od razu."
],
"Kawowy deser z serka homogenizowanego i kajmaku": [
  "Wsyp 1 łyżeczkę kawy rozpuszczalnej do kubka i zalej 1 łyżką gorącej wody. Wymieszaj i ostudź przez ok. 3 min.",
  "10 g orzechów laskowych posiekaj nożem na grube kawałki.",
  "W miseczce połącz 200 g serka homogenizowanego z ostudzoną kawą i 15 g odżywki białkowej. Mieszaj łyżką 1 min, aż krem będzie gładki i jednolity.",
  "Przełóż krem do szklanki lub miseczki, nałóż 10 g kajmaku i posyp orzechami. Jedz od razu lub schłódź 15 min."
],
"Pieczony grejpfrut z miodem, skyrem i granolą": [
  "Rozgrzej piekarnik z funkcją grilla do 220°C i ustaw ruszt na górnej półce. Grejpfruta przekrój w poprzek na pół.",
  "Ostrym nożem natnij miąższ każdej połówki wzdłuż błonek, wokół każdej cząstki, żeby łatwiej było go jeść łyżeczką.",
  "Ułóż połówki przekrojem do góry na blasze. Polej 1 łyżeczką miodu i oprósz ¼ łyżeczki cynamonu.",
  "Zapiekaj pod grillem 8 min, aż wierzch się zarumieni i zacznie bąbelkować.",
  "Przełóż na talerz. Obok podaj 200 g skyru posypanego 20 g granoli. Jedz na ciepło."
],
"Tiramisu proteinowe w słoiku ze skyrem": [
  "Zaparz 50 ml espresso i ostudź je w płaskim talerzyku.",
  "W misce wymieszaj 200 g skyru z 30 g mascarpone i 15 g odżywki białkowej waniliowej na gładki krem.",
  "Biszkopty (20 g) po kolei zanurzaj w kawie na 2–3 sekundy z każdej strony – nie moczą się dłużej, bo rozmiękną.",
  "W słoiku ułóż warstwę nasączonych biszkoptów, na nią połowę kremu, potem resztę biszkoptów i resztę kremu. Wyrównaj wierzch łyżeczką.",
  "Oprósz 1 łyżeczką kakao przez sitko i schłódź w lodówce co najmniej 2 godz. Jeśli możesz, zostaw na noc.",
  "💡 W lodówce w zamkniętym słoiku wytrzyma do 2 dni."
],
"Truskawkowe lody na patyku z jogurtu proteinowego": [
  "Truskawki (200 g) umyj, odetnij szypułki i pokrój na ćwiartki.",
  "Do blendera włóż truskawki, 2 jogurty proteinowe i 1 łyżeczkę miodu. Miksuj 30–40 sekund, aż masa będzie gładka.",
  "Spróbuj i, jeśli trzeba, dosłódź. Przelej masę do foremek na lody, nie dolewając do samej góry, bo masa podczas mrożenia zwiększy objętość.",
  "Włóż patyczki i zamroź na całą noc, przynajmniej 8 godz.",
  "Przed podaniem przytrzymaj foremki przez 10–20 sekund pod ciepłą wodą, a potem delikatnie wyjmij lody, ciągnąc za patyczki."
],
"Mrożona kora ze skyru z owocami i pistacjami": [
  "Blachę lub talerz, który zmieści się w zamrażarce, wyłóż papierem do pieczenia. Pistacje (10 g) posiekaj, a gorzką czekoladę (15 g) zetrzyj na drobnej tarce.",
  "W misce wymieszaj 250 g skyru z 15 g odżywki białkowej na gładki krem.",
  "Rozsmaruj krem na papierze cienką warstwą, ok. 7 mm grubości, w prostokąt.",
  "Posyp wierzch 80 g owoców leśnych (mrożone nie wymagają rozmrożenia), pistacjami i startą czekoladą, lekko dociskając.",
  "Zamroź na całą noc, minimum 8 godz. Rano połam korę na nieregularne kawałki.",
  "💡 Kawałki trzymaj w szczelnym pojemniku w zamrażarce do 2 tygodni."
],
"Pieczone batoniki dyniowe z owsem i pestkami (na zapas)": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Małą foremkę (ok. 15 × 10 cm) wyłóż papierem do pieczenia.",
  "W misce wymieszaj 100 g puree z dyni, 1 jajko i 1 łyżeczkę miodu na gładką masę.",
  "Dodaj 40 g płatków owsianych, 20 g odżywki białkowej i ½ łyżeczki cynamonu i dokładnie wymieszaj. Masa ma być gęsta i lepka.",
  "Przełóż masę do foremki, wyrównaj łyżką i posyp 10 g pestek dyni, lekko je dociskając.",
  "Piecz 25 min na środkowej półce, aż wierzch będzie złotawy i jędrny, a patyczek wbity w środek wyjdzie suchy.",
  "Ostudź w foremce, a potem wyjmij, przekrój na batoniki i przechowuj w lodówce.",
  "💡 W szczelnym pojemniku w lodówce wytrzymają do 4 dni. To jedna porcja – możesz zrobić podwójną."
],
"Ciasteczka z masłem orzechowym i odżywką bez mąki": [
  "Rozgrzej piekarnik do 180°C (góra-dół) i wyłóż blachę papierem do pieczenia.",
  "W misce wymieszaj 30 g masła orzechowego z 1 łyżeczką miodu i 30 g białek jaj na jednolitą, lekko płynną masę.",
  "Dodaj 20 g odżywki białkowej i 15 g płatków owsianych i mieszaj łyżką, aż powstanie gęsta, klejąca masa.",
  "Mokrymi dłońmi uformuj 4 kulki i spłaszcz je na blasze do grubości ok. 1 cm, z odstępami 3 cm.",
  "Piecz 10 min, aż brzegi się zrumienią. Ciasteczka będą miękkie – przenieś je na kratkę i ostudź przez 10 min, aż nabiorą jędrności."
],
"Czekoladowe muffinki z cukinią i odżywką (2 sztuki)": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Przygotuj 2 foremki na muffiny i wyłóż je papilotkami. 10 g gorzkiej czekolady połam na kawałki.",
  "Cukinię (100 g) umyj, zetrzyj na tarce o drobnych oczkach i odciśnij mocno z soku w ręce lub na sitku.",
  "W misce wymieszaj cukinię z 1 jajkiem. Dodaj 25 g mąki owsianej, 20 g odżywki białkowej, 1 łyżeczkę kakao i 1 łyżeczkę proszku do pieczenia. Wymieszaj do połączenia.",
  "Przełóż ciasto do foremek, napełniając je do ok. ¾ wysokości. Wciśnij kawałki czekolady w środek ciasta.",
  "Piecz 20 min, aż wierzch będzie jędrny, a patyczek wbity w środek wyjdzie suchy lub z kilkoma wilgotnymi okruchami.",
  "Odstaw na 5 min w foremkach, potem przełóż na kratkę i ostudź.",
  "💡 Muffinki wytrzymają w lodówce do 3 dni."
],
"Dyniowy deser warstwowy ze skyrem i herbatnikami": [
  "20 g herbatników pokrusz w woreczku wałkiem lub dłonią na grube okruchy. Odmierz 200 g skyru i podziel go na dwie równe części.",
  "W jednej miseczce wymieszaj 100 g puree z dyni z połową skyru (100 g), 1 łyżeczką syropu klonowego i ½ łyżeczki cynamonu na gładki, pomarańczowy krem.",
  "W drugiej miseczce wymieszaj drugą połowę skyru (100 g) z 15 g odżywki białkowej na gładki, biały krem.",
  "W szklance ułóż warstwami: połowę okruchów, krem dyniowy, krem biały, a na wierzchu resztę okruchów.",
  "Schłódź w lodówce przez 30 min przed podaniem, żeby warstwy się związały, a okruchy lekko zmiękły.",
  "💡 Herbatniki dodaj tuż przed jedzeniem, jeśli wolisz, żeby pozostały chrupiące."
],
"Proteinowy flan karmelowy w kokilkach": [
  "Rozgrzej piekarnik do 160°C (góra-dół). Postaw 2 kokilki w głębokiej blasze i zagotuj wodę w czajniku. Na dno każdej kokilki wlej po pół łyżki syropu klonowego (łącznie 1 łyżka).",
  "W blenderze zmiksuj 2 jajka, 250 ml mleka, 15 g odżywki białkowej waniliowej i kilka kropli ekstraktu waniliowego 20–30 sekund, aż masa będzie gładka.",
  "Przelej masę przez sitko do kokilek, a pianę z wierzchu zbierz łyżką – dzięki temu flan będzie gładki.",
  "Wlej do blachy wrzątek do połowy wysokości kokilek. Piecz 35 min, aż brzegi się zetną, a środek lekko drży, gdy delikatnie poruszysz kokilką.",
  "Wyjmij kokilki z kąpieli wodnej, ostudź, a potem schłódź w lodówce co najmniej 3 godz.",
  "Przejedź cienkim nożem po brzegu, przyłóż talerzyk i odwróć flan. Syrop spłynie jak sos."
],
"Proteinowe pierniczki owsiane z miodem": [
  "Rozgrzej piekarnik do 180°C (góra-dół) i wyłóż blachę papierem do pieczenia.",
  "W misce wymieszaj 40 g mąki owsianej, 20 g odżywki białkowej, 1 łyżeczkę kakao i 1 łyżeczkę przyprawy do piernika.",
  "Dodaj 1 jajko i 1 łyżkę miodu i zagnieć na gęste, lepkie ciasto. Jeśli jest zbyt luźne, dosyp łyżeczkę mąki.",
  "Mokrymi dłońmi uformuj 6 małych kulek i spłaszcz je na blasze do grubości ok. 7 mm, z odstępami 2 cm.",
  "Piecz 10–12 min, aż brzegi będą jędrne. Przełóż na kratkę i ostudź – po ostygnięciu zrobią się twardsze.",
  "💡 W puszce lub szczelnym pojemniku wytrzymają kilka dni, a po 1–2 dniach zmiękną i nabiorą aromatu."
],
"Proteinowe affogato z mrożonym skyrem i espresso": [
  "Wieczorem wymieszaj 200 g skyru z 15 g odżywki białkowej na gładką masę. Przełóż do płaskiego pojemnika, wyrównaj i zamroź na całą noc.",
  "Następnego dnia wyjmij skyr z zamrażarki i odczekaj 10 min, aż lekko zmięknie.",
  "Zaparz gorące espresso (50 ml). Gorzką czekoladę (10 g) zetrzyj na drobnej tarce.",
  "Nabierz gałki mrożonego skyru łyżką do lodów lub zwykłą łyżką i przełóż do szklanki lub miseczki.",
  "Zalej gorącym espresso, posyp startą czekoladą i jedz od razu, zanim skyr całkiem się roztopi."
],
"Proteinowe kokosanki na białkach": [
  "Rozgrzej piekarnik do 160°C (góra-dół) i wyłóż blachę papierem do pieczenia. Miska i trzepaczki muszą być suche i czyste, bo tłuszcz uniemożliwia ubicie piany.",
  "Wlej 60 g białek do wysokiej miski i ubijaj mikserem na dużych obrotach 3–4 min, aż piana będzie sztywna i lśniąca, a po odwróceniu miski nie spadnie.",
  "Wsyp 30 g wiórków kokosowych i 25 g odżywki białkowej, dodaj 1 łyżeczkę miodu i delikatnie wymieszaj szpatułką od dołu do góry, żeby nie zbić piany.",
  "Nakładaj łyżką niewielkie kopczyki na blachę, w odstępach ok. 2 cm.",
  "Piecz 15 min na środkowej półce, aż brzegi i wierzch lekko się zrumienią. Ostudź na blasze.",
  "💡 Przechowuj w pojemniku w temperaturze pokojowej do 3 dni."
],
"Mini pavlova ze skyrem i malinami": [
  "Rozgrzej piekarnik do 110°C (góra-dół, bez termoobiegu) i wyłóż blachę papierem do pieczenia. Miska i trzepaczki muszą być suche i czyste.",
  "Wlej 100 g białek do wysokiej miski i ubijaj mikserem na średnich obrotach 2 min, aż zrobi się pianka. Zwiększ obroty i dodaj 1 łyżkę erytrytolu, po łyżeczce na raz.",
  "Ubijaj jeszcze 4–5 min, aż piana będzie sztywna, lśniąca i gładka, a po odwróceniu miski nie spadnie.",
  "Nałóż piankę łyżką na blachę w 2 kopczyki, a w środku każdego zrób łyżką wgłębienie, tak aby powstały gniazda o średnicy ok. 9 cm.",
  "Piecz 90 min, nie otwierając drzwiczek. Następnie wyłącz piekarnik i zostaw bezy w środku do całkowitego wystygnięcia, ok. 30 min.",
  "Napełnij gniazda 200 g skyru i ułóż na wierzchu 100 g malin. Podawaj od razu, bo bezy z czasem miękną.",
  "💡 Wystudzone bezy możesz trzymać w szczelnym pojemniku 2–3 dni – skyr i maliny dodaj tuż przed jedzeniem."
],
"Proteinowe krówki z masła migdałowego": [
  "Wyłóż małą foremkę lub talerzyk papierem do pieczenia.",
  "W misce wymieszaj 20 g masła migdałowego z 1 łyżeczką syropu klonowego i 1 łyżką mleka na gładką, kremową masę.",
  "Dosyp 30 g odżywki białkowej i mieszaj łyżką, a potem zagnieć dłońmi, aż powstanie gęsta, plastyczna masa. Jeśli kruszy się, dodaj kilka kropli mleka, a jeśli klei się – odrobinę odżywki.",
  "Wyłóż masę na papier i uformuj prostokąt o grubości ok. 1,5 cm. Dociśnij dłonią do równej powierzchni.",
  "Schłódź w lodówce 1 godz., a potem pokrój nożem w kostki ok. 2 cm.",
  "💡 Krówki wytrzymają w lodówce do 5 dni w szczelnym pojemniku."
],
"Mrożone winogrona w skyrowej polewie": [
  "Winogrona (200 g) umyj, osusz ręcznikiem papierowym i oderwij od gałązek. Muszą być zupełnie suche, inaczej polewa się nie przyklei.",
  "W miseczce wymieszaj 200 g skyru z 15 g odżywki białkowej na gęstą, gładką polewę.",
  "Wyłóż blachę lub talerz papierem do pieczenia. Nabijaj winogrona na wykałaczki, zanurzaj w polewie i obracaj, aby były pokryte ze wszystkich stron, a potem odkładaj na papier.",
  "Zamroź na co najmniej 2 godz., aż polewa stwardnieje. Jedz prosto z zamrażarki, przez chwilę trzymając w dłoni."
],
"Lodowe kanapki z herbatników i skyru": [
  "Truskawki (50 g) umyj, odetnij szypułki i pokrój w drobną kostkę ok. 3 mm.",
  "W miseczce wymieszaj 200 g skyru z 15 g odżywki białkowej na gładki krem, a potem wmieszaj truskawki.",
  "Ułóż 30 g herbatników w jednej warstwie na papierze do pieczenia. Na połowę z nich nałóż grubą warstwę kremu, ok. 1 cm, i przykryj pozostałymi herbatnikami, delikatnie dociskając.",
  "Zawiń każdą kanapkę osobno w folię spożywczą i zamroź na całą noc, minimum 8 godz.",
  "Przed jedzeniem odczekaj ok. 3 min, aż lody lekko zmiękną."
],
"Mini tarta owsiana z kremem ze skyru i borówkami": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Małą foremkę na tartę o średnicy ok. 10–12 cm lekko natłuść.",
  "Zmiel 30 g płatków owsianych w blenderze na drobną mąkę. Roztop 10 g masła w małym rondelku lub mikrofali.",
  "W misce wymieszaj mąkę owsianą, roztopione masło i 1 łyżeczkę miodu, aż masa będzie wilgotna i będzie się kleić po ściśnięciu.",
  "Dociśnij masę równomiernie do dna i boków foremki. Piecz 12 min, aż brzegi się lekko zrumienią. Ostudź całkowicie.",
  "W misce wymieszaj 150 g skyru z 15 g odżywki białkowej na gładki krem. Wyłóż na wystudzony spód i wygładź powierzchnię.",
  "Udekoruj 80 g borówek i schłódź 30 min przed podaniem."
],
"Proteinowy sernik baskijski z piekarnika (mała porcja)": [
  "Rozgrzej piekarnik do 220°C (góra-dół). Małą foremkę o średnicy ok. 10–12 cm wyłóż pogniecionym papierem do pieczenia, tak aby wystawał ponad brzegi.",
  "Włóż do blendera lub miski 150 g twarogu sernikowego (mielonego), 30 g serka śmietankowego, 1 jajko, 15 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 1 min, aż masa będzie zupełnie gładka i jednolita, bez grudek.",
  "Przelej masę do foremki. Piecz 20 min na środkowej półce, aż wierzch będzie mocno zarumieniony, a środek lekko się trzęsie po poruszeniu foremką.",
  "Ostudź w foremce, a potem schłódź w lodówce co najmniej 3 godz., żeby ser stężał, i dopiero wtedy wyjmij i pokrój.",
  "💡 Sernik baskijski ma mieć lekko płynny środek, więc nie piecz go dłużej."
],
"Strudel z tortilli z twarogiem i jabłkiem": [
  "Rozgrzej piekarnik do 200°C (góra-dół) i wyłóż blachę papierem do pieczenia.",
  "Jabłko umyj, obierz i zetrzyj na tarce o grubych oczkach. Odciśnij nadmiar soku w dłoni.",
  "W misce wymieszaj jabłko z 150 g twarogu, 10 g rodzynek, 1 łyżeczką miodu i ½ łyżeczki cynamonu.",
  "Rozłóż 1 tortillę pełnoziarnistą na desce i rozsmaruj farsz na całej powierzchni, zostawiając ok. 2 cm wolnego brzegu. Ciasno zwiń w rulon, a szew ułóż od spodu na blasze.",
  "Piecz 12 min, aż tortilla będzie złota i chrupiąca. Ostudź 3 min i pokrój w ukośne kawałki szerokości ok. 3 cm."
],
"Pieczone oponki z twarogu i mąki owsianej": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Foremkę na donuty lekko natłuść lub wyłóż blachę papierem do pieczenia.",
  "W misce rozgnieć 100 g twarogu widelcem na drobne grudki.",
  "Dodaj 1 jajko, 30 g mąki owsianej, 15 g odżywki białkowej, 1 łyżeczkę proszku do pieczenia i 1 łyżeczkę miodu. Wymieszaj na gęste, jednolite ciasto.",
  "Przełóż ciasto do foremki, napełniając ją do ¾ wysokości, albo formuj mokrymi dłońmi małe kulki i układaj na blasze.",
  "Piecz 15 min na środkowej półce, aż oponki będą złote, a patyczek wbity w środek wyjdzie suchy. Ostudź 5 min."
],
"Proteinowa kremówka na waflach ryżowych": [
  "W miseczce wymieszaj 1 waniliowy pudding proteinowy ze 100 g skyru na gęsty, gładki krem.",
  "Rozłóż 1 wafel ryżowy na talerzu i wyłóż na niego krem, rozsmarowując go grubą warstwą aż do brzegów.",
  "Przykryj drugim waflem i lekko dociśnij.",
  "Oprósz 1 łyżeczką erytrytolu zmielonego na puder przez małe sitko.",
  "Schłódź w lodówce 15 min, aż krem stężeje. Jedz od razu po wyjęciu, żeby wafle nie zmiękły."
],
"Proteinowe ptasie mleczko z gorzką czekoladą": [
  "Wsyp 2 łyżeczki żelatyny do miseczki, zalej 100 ml zimnego mleka i odstaw na 5 min, aż żelatyna napęcznieje.",
  "Podgrzewaj mleko z żelatyną w małym rondelku na małym ogniu 2–3 min, mieszając, aż żelatyna się całkowicie rozpuści. Nie doprowadzaj do wrzenia. Ostudź 2 min.",
  "W misce zmiksuj 200 g waniliowego skyru z 15 g odżywki białkowej na gładki krem.",
  "Wlewaj cienkim strumieniem letnie mleko z żelatyną, cały czas mieszając. Mieszaj jeszcze 1 min.",
  "Przelej masę do małego pojemnika wyłożonego folią spożywczą. Wyrównaj wierzch i schłódź w lodówce przez noc, aż stężeje.",
  "Gorzką czekoladę (15 g) roztop w kąpieli wodnej lub w mikrofali, co 15 sekund mieszając. Polej nią wierzch i odstaw na 15 min, aż stężeje. Pokrój w kostki ok. 3 cm.",
  "💡 W lodówce wytrzyma do 3 dni."
],
"Proteinowy fluff z mrożonych truskawek": [
  "Wsyp 150 g mrożonych truskawek do blendera, dodaj 80 ml mleka i 30 g odżywki białkowej.",
  "Zmiksuj na dość gęstą, jednolitą masę, ok. 1 min, zgarniając składniki ze ścianek.",
  "Przelej masę do dużej miski – musi być wysoka, bo masa urośnie. Ubijaj mikserem na dużych obrotach 5 min, aż zwiększy objętość i zrobi się puszysta jak mus.",
  "Przełóż fluff do miseczki i posyp 20 g granoli. Jedz od razu, zanim opadnie.",
  "💡 Jeśli blender się zatyka, dolej 1 łyżkę mleka – ale nie więcej, bo masa nie napuszy się przy ubijaniu."
]
});
Object.assign(KROKI_PELNE, {
"Świąteczna kutia z pęczakiem, makiem i skyrem": [
  "Przepłucz 40 g pęczaku na sitku pod zimną wodą. Wsyp do garnka, zalej 200 ml wody, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 30 min, aż kasza będzie miękka i wchłonie wodę. Przełóż do miski i odstaw do przestudzenia.",
  "W tym czasie zalej 15 g maku wrzątkiem (ok. 100 ml) w małej miseczce i zostaw na 10 min. Odcedź na bardzo drobnym sitku lub przez gazę i odciśnij nadmiar wody.",
  "Utrzyj mak w moździerzu albo w wysokim kubku blendera ręcznego razem z 1 łyżką miodu, aż masa będzie gładka i wyraźnie ciemna.",
  "Posiekaj grubo nożem 10 g orzechów włoskich. Sparz 10 g rodzynek wrzątkiem na 2 min, odcedź i osusz.",
  "Do przestudzonego pęczaku dodaj masę makową i 150 g skyru. Wymieszaj delikatnie, aż kasza będzie równomiernie oblepiona.",
  "Wmieszaj rodzynki, a orzechy zostaw do posypania. Przełóż kutię do miseczki lub szklanki, posyp orzechami i podawaj od razu albo po schłodzeniu.",
  "💡 Kutia smakuje najlepiej po kilku godzinach w lodówce, gdy smaki się przegryzą. W zamkniętym pojemniku wytrzyma 2 dni."
],
"Proteinowe clafoutis z czereśniami": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Małe naczynie żaroodporne o pojemności ok. 400 ml wysmaruj cienko masłem lub spryskaj olejem.",
  "Umyj 100 g czereśni, usuń szypułki i pestki (drylownicą lub czubkiem noża). Ułóż owoce w jednej warstwie na dnie naczynia.",
  "Do wysokiego naczynia wbij 2 jajka, dodaj 150 ml mleka, 20 g mąki i 15 g odżywki białkowej. Zmiksuj blenderem ręcznym albo wymieszaj trzepaczką na gładkie, rzadkie ciasto bez grudek.",
  "Zalej ciastem czereśnie. Wstaw do piekarnika i piecz 25 min, aż wierzch się zetnie i lekko zarumieni, a patyczek wbity w środek wyjdzie suchy.",
  "Wyjmij i odstaw na 5 min – clafoutis lekko opadnie i się ustabilizuje. Podawaj ciepłe lub letnie, prosto z naczynia.",
  "💡 Gotowe clafoutis wytrzyma w lodówce do 2 dni. Przed jedzeniem podgrzej je 30 sekund w mikrofalówce."
],
"Proteinowe kubeczki z masłem orzechowym w czekoladzie": [
  "Ustaw 3 papierowe foremki do babeczek w foremce do muffinek, żeby się nie przewracały. Połam 20 g gorzkiej czekolady na kawałki.",
  "Roztop czekoladę w kąpieli wodnej albo w mikrofalówce: 30 sekund, wymieszaj, potem jeszcze 2 razy po 15 sekund, mieszając za każdym razem, aż będzie gładka.",
  "Połowę roztopionej czekolady rozlej równo do 3 foremek i rozprowadź łyżeczką po dnie oraz odrobinę po ściankach. Wstaw do lodówki na 10 min, aż stężeje. Resztę czekolady zostaw w ciepłym miejscu.",
  "W miseczce wymieszaj 20 g masła orzechowego, 20 g odżywki białkowej i 1 łyżkę mleka na gęstą, plastyczną masę. Jeśli się kruszy, dodaj kilka kropel mleka.",
  "Rozłóż masę orzechową równo na stężałą czekoladę w 3 kubeczkach i lekko dociśnij palcem lub łyżeczką.",
  "Jeśli pozostała czekolada zgęstniała, podgrzej ją 10 sekund. Zalej nią masę orzechową tak, żeby ją całkiem przykryć.",
  "Schłódź kubeczki w lodówce 1 godz., aż czekolada całkowicie stwardnieje, i dopiero wtedy zdejmij papierki.",
  "💡 Kubeczki przechowuj w lodówce w zamkniętym pojemniku do 5 dni albo zamroź je na 1 miesiąc."
],
"Wegańskie kulki z pestek dyni i białka roślinnego": [
  "Wsyp 30 g pestek dyni do malaksera lub wysokiego pojemnika blendera i zmiel na drobny, lekko tłusty proszek – ok. 30 sekund z krótkimi przerwami.",
  "Przekrój 3 daktyle, usuń pestki (jeśli są) i pokrój na mniejsze kawałki. Jeśli są twarde, zalej je na 5 min gorącą wodą i odcedź.",
  "Do zmielonych pestek dodaj daktyle, 25 g białka roślinnego, 1 łyżkę napoju owsianego i ½ łyżeczki cynamonu. Miksuj 1 min, aż masa zacznie zbierać się w kulę i będzie kleić się po ściśnięciu w palcach.",
  "Jeśli masa się kruszy, dodaj kilka kropel napoju owsianego, a jeśli jest zbyt mokra – łyżeczkę białka roślinnego lub pestek.",
  "Zwilż dłonie i uformuj z masy 5 równych kulek wielkości orzecha włoskiego. Możesz obtoczyć je w odrobinie cynamonu. Schłódź w lodówce przez 20 min, żeby stężały.",
  "💡 W szczelnym pojemniku w lodówce wytrzymają 5 dni, a w zamrażarce do 2 miesięcy."
],
"Kulki jak ciasto marchewkowe z orzechami": [
  "Obierz 1 marchew i zetrzyj na drobnych oczkach. Odciśnij ją mocno w dłoni lub na sitku, żeby pozbyć się nadmiaru soku – masa nie może być wodnista.",
  "Pokrój 2 daktyle na kawałki. Wsyp do malaksera 30 g płatków owsianych, 15 g orzechów włoskich i daktyle. Zmiel na drobną, kruszącą się masę – ok. 30 sekund.",
  "Przełóż do miski, dodaj marchewkę, 20 g odżywki białkowej i ½ łyżeczki cynamonu. Wymieszaj łyżką, a potem dłońmi, ugniatając, aż masa będzie się kleić.",
  "Jeśli jest za mokra, dosyp łyżkę płatków owsianych lub odżywki. Jeśli się kruszy, dodaj 1–2 łyżeczki wody.",
  "Zwilż dłonie i uformuj 6 kulek wielkości orzecha włoskiego. Obtocz je w szczypcie cynamonu i schłódź w lodówce przez 20 min.",
  "💡 Kulki przechowuj w lodówce w pojemniku do 3 dni – ze względu na świeżą marchew nie trzymaj ich dłużej."
],
"Domowe batoniki twarogowe w gorzkiej czekoladzie": [
  "Zmiel lub zmiksuj 150 g twarogu z 15 g waniliowej odżywki białkowej i 1 łyżeczką miodu na gęstą, jednolitą masę bez grudek – ok. 1 min. Powinna dać się formować jak plastelina.",
  "Jeśli masa jest zbyt wilgotna, dodaj łyżeczkę odżywki. Oprósz dłonie odrobiną odżywki i uformuj 3 podłużne batoniki długości ok. 8 cm.",
  "Ułóż batoniki na talerzyku wyłożonym papierem do pieczenia i zamroź na 30 min, aż będą twarde.",
  "Roztop 20 g gorzkiej czekolady w kąpieli wodnej albo w mikrofalówce (po 20 sekund, mieszając), aż będzie gładka i płynna.",
  "Wyjmij batoniki z zamrażarki i po kolei zanurzaj w czekoladzie, obracając je widelcem. Odsącz nadmiar i ułóż z powrotem na papierze. Możesz też posmarować je łyżeczką.",
  "Schłódź w lodówce przez noc, żeby czekolada stwardniała i batoniki się ustabilizowały. Przechowuj w zamkniętym pojemniku.",
  "💡 Batoniki trzymaj w lodówce do 3 dni. Przed jedzeniem wyjmij je na 5 min, żeby lekko zmiękły."
],
"Kulki z ciecierzycy jak surowe ciasto na ciasteczka": [
  "Odsącz 100 g ciecierzycy z puszki, opłucz pod zimną wodą i bardzo dokładnie osusz ręcznikiem papierowym – im suchsza, tym lepiej kulki trzymają formę.",
  "Zmiksuj ciecierzycę w malakserze lub blenderze z 15 g masła orzechowego, 20 g odżywki białkowej i 1 łyżeczką miodu. Miksuj 1–2 min, zgarniając masę ze ścianek, aż będzie całkiem gładka, bez kawałków.",
  "Posiekaj 10 g gorzkiej czekolady nożem na kawałki wielkości ziarenek ryżu.",
  "Wmieszaj czekoladę do masy łyżką. Jeśli ciasto jest zbyt miękkie, wstaw je na 10 min do lodówki.",
  "Zwilż dłonie i uformuj 5 kulek. Schłódź je w lodówce na 15 min i podawaj.",
  "💡 Kulki wytrzymają w lodówce w zamkniętym pojemniku 3 dni. Jeśli masa jest za sucha, dodaj łyżeczkę mleka."
],
"Proteinowe sezamki z pestkami i miodem": [
  "Wsyp 15 g sezamu, 15 g pestek dyni i 15 g słonecznika na suchą patelnię. Praż 3–4 min na średnim ogniu, często mieszając, aż ziarna lekko się zarumienią i zaczną pachnieć. Przełóż do miski.",
  "Na tej samej patelni albo w małym rondelku podgrzej 15 g miodu na małym ogniu przez 1 min, aż stanie się płynny i zacznie delikatnie bulgotać. Zdejmij z ognia.",
  "Wsyp do miodu 20 g izolatu białka i uprażone ziarna. Mieszaj energicznie łyżką, aż wszystko połączy się w lepką masę.",
  "Wyłóż masę na kawałek papieru do pieczenia, przykryj drugim kawałkiem i rozwałkuj wałkiem albo dnem szklanki na prostokąt grubości ok. 4 mm.",
  "Zdejmij górny papier i, zanim masa całkiem wystygnie, pokrój ją nożem w paski szerokości ok. 2 cm.",
  "Odstaw na 10 min do stwardnienia i połam wzdłuż nacięć. Przechowuj w szczelnym pojemniku.",
  "💡 W suchym, szczelnym pojemniku wytrzymają tydzień. Jeśli masa za szybko tężeje, na 20 sekund postaw ją nad parą."
],
"Chrupiące batoniki z płatków ryżowych i masła orzechowego": [
  "Małą foremkę lub pojemnik o wymiarach ok. 12 × 8 cm wyłóż papierem do pieczenia, żeby batoniki łatwo było wyjąć.",
  "W rondelku na małym ogniu podgrzej 20 g masła orzechowego z 15 g miodu, mieszając 1–2 min, aż się rozpuszczą i połączą w gładki, płynny sos. Zdejmij z ognia.",
  "Wmieszaj 20 g odżywki białkowej – masa zgęstnieje. Mieszaj szybko, aż nie będzie grudek. Jeśli jest zbyt twarda, dodaj łyżeczkę wody.",
  "Dosyp 30 g płatków ryżowych i delikatnie wymieszaj, żeby wszystkie były oblepione masą, ale się nie pokruszyły.",
  "Przełóż masę do foremki i mocno dociśnij łyżką lub spodem szklanki, żeby batoniki się nie kruszyły. Schłódź w lodówce 30 min.",
  "Wyjmij masę z foremki, połóż na desce i pokrój ostrym nożem na 2 batoniki.",
  "💡 Batoniki przechowuj w lodówce w pojemniku do 5 dni. Przed jedzeniem zostaw je na chwilę w temperaturze pokojowej."
],
"Batony jaglane z jabłkiem i odżywką (na zapas)": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Małą formę o wymiarach ok. 15 × 10 cm wyłóż papierem do pieczenia.",
  "Umyj 1 jabłko, usuń gniazdo nasienne i zetrzyj razem ze skórką na tarce o grubych oczkach. Odciśnij lekko nadmiar soku.",
  "W misce wymieszaj jabłko z 30 g płatków jaglanych, 20 g odżywki białkowej, 1 jajkiem, 10 g rodzynek i ½ łyżeczki cynamonu. Mieszaj, aż wszystko się dobrze połączy, a masa będzie gęsta i klejąca.",
  "Przełóż masę do formy i wyrównaj mokrą łyżką na grubość ok. 1,5 cm.",
  "Piecz 25 min, aż wierzch się zarumieni i stwardnieje, a brzegi lekko odejdą od papieru.",
  "Wyjmij z piekarnika, przestudź w formie ok. 10 min, a potem wyciągnij za papier i całkiem ostudź na kratce. Dopiero wtedy pokrój w batony – ciepłe się kruszą.",
  "💡 Batony przechowuj w lodówce do 4 dni albo zamroź je pojedynczo na 2 miesiące i rozmrażaj przez noc."
],
"Proteinowe bajaderki z herbatników i kakao": [
  "Włóż 30 g herbatników do woreczka i rozbij wałkiem albo zmiel w malakserze na drobny proszek bez dużych kawałków.",
  "Przełóż okruchy do miski. Dodaj 50 g twarogu, 20 g odżywki białkowej, 1 łyżeczkę kakao i 1 łyżeczkę miodu.",
  "Zagnieć masę widelcem, a potem dłońmi, aż będzie gęsta i jednolita. Jeśli się kruszy, dodaj łyżeczkę mleka lub wody, a jeśli klei się do rąk – łyżeczkę okruchów.",
  "Wsyp na talerzyk ½ łyżeczki kakao. Zwilż dłonie, uformuj z masy 5 kulek wielkości orzecha włoskiego i obtocz je w kakao.",
  "Schłódź bajaderki w lodówce 30 min, żeby stężały.",
  "💡 Trzymaj je w pojemniku w lodówce do 3 dni."
],
"Jajka marynowane w sosie sojowym z edamame": [
  "Zagotuj w garnku wodę. Delikatnie włóż do niej łyżką 2 jajka i gotuj 7 min na średnim ogniu – żółtko będzie lekko miękkie, ale ścięte.",
  "Odlej wrzątek i od razu zalej jajka lodowatą wodą na 5 min, żeby przestały się gotować i łatwiej się obierały. Obierz je ostrożnie pod wodą.",
  "W małym słoiczku lub pojemniku wymieszaj 2 łyżki sosu sojowego, 1 łyżeczkę miodu i 2 łyżki wody, aż miód się rozpuści.",
  "Włóż jajka do marynaty tak, żeby były całkiem zanurzone (w razie potrzeby przełóż je do mniejszego pojemnika albo przykryj kawałkiem papieru). Zamknij i schowaj do lodówki na noc.",
  "Następnego dnia zagotuj w rondelku wodę z solą, wsyp 100 g łuskanego edamame i gotuj 4 min (mrożone prosto z worka). Odcedź i przestudź.",
  "Wyjmij jajka z marynaty, przekrój na połówki i podawaj z edamame. Możesz polać je łyżeczką marynaty.",
  "💡 Jajka w marynacie wytrzymają w lodówce do 2 dni – im dłużej leżą, tym są ciemniejsze i bardziej słone."
],
"Jajka na twardo z domową ćwikłą i chlebem żytnim": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj, a od wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej gorącą wodę i zalej jajka zimną na 3 min, żeby łatwo się obierały.",
  "W tym czasie zetrzyj 100 g ugotowanego buraka na tarce o drobnych oczkach. Dodaj 1 łyżeczkę chrzanu i szczyptę soli, wymieszaj. Spróbuj i w razie potrzeby dodaj więcej chrzanu.",
  "Obierz jajka i przekrój je na połówki. Na talerzu ułóż jajka, obok ćwikłę i 50 g skyru w formie łyżki albo kleksa. Dopraw skyr szczyptą soli i pieprzu.",
  "Podawaj z 1 kromką chleba żytniego, którą możesz lekko opiec w tosterze.",
  "💡 Ćwikła z chrzanem smakuje lepiej po 1 godz. w lodówce, a w zamkniętym słoiku wytrzyma 3 dni."
],
"Hummus z edamame z marchewką i kalarepą": [
  "Zagotuj w garnku wodę z odrobiną soli, wsyp 150 g łuskanego edamame i gotuj 4 min. Odcedź i przepłucz zimną wodą, żeby ostygło.",
  "Obierz 1 ząbek czosnku. Z pół cytryny wyciśnij sok (ok. 1 łyżki), usuwając pestki.",
  "Do blendera lub malaksera włóż edamame, 15 g tahini, czosnek, sok z cytryny, 2 łyżki wody, szczyptę soli i szczyptę pieprzu. Miksuj 2 min, zgarniając masę ze ścianek, aż pasta będzie gładka i kremowa.",
  "Spróbuj i dopraw solą albo cytryną. Jeśli hummus jest za gęsty, dodaj łyżkę wody i miksuj jeszcze 20 sekund. Przełóż do miseczki.",
  "Obierz 1 marchew i pokrój ją w słupki długości ok. 7 cm i grubości 1 cm. Pół kalarepy obierz i pokrój podobnie.",
  "Podawaj hummus z warzywami do maczania.",
  "💡 Hummus przechowuj w lodówce w zamkniętym pojemniku do 3 dni; przykryj go cienką warstwą oliwy lub wody, żeby nie przeschnął."
],
"Dip z tuńczyka i skyru z warzywnymi słupkami": [
  "Otwórz puszkę tuńczyka w sosie własnym i dokładnie odsącz, dociskając widelcem do wieczka albo na sitku.",
  "Przełóż tuńczyka do miseczki i rozgnieć widelcem na drobne włókna. Dodaj 100 g skyru i 1 łyżeczkę musztardy.",
  "Wymieszaj na jednolity dip. Dopraw szczyptą pieprzu i, jeśli trzeba, odrobiną soli – tuńczyk bywa słony. Spróbuj.",
  "Umyj 1 paprykę, usuń gniazdo nasienne i pokrój w słupki. Obierz 1 marchew i pokrój w słupki długości ok. 7 cm. Pół ogórka pokrój w słupki podobnej wielkości.",
  "Przełóż dip do miseczki i podawaj z warzywami do maczania.",
  "💡 Dip trzymaj w lodówce do 2 dni w zamkniętym pojemniku. Warzywa pokrój tuż przed podaniem."
],
"Pudełko bento z jajkami, serem, winogronami i migdałami": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wodę i zalej jajka zimną na 3–5 min, aż ostygną. Obierz je i przekrój na połówki.",
  "Pokrój 30 g sera żółtego w kostkę ok. 1,5 cm. Umyj 100 g winogron, osusz i oderwij od gałązki.",
  "Do pojemnika z przegródkami włóż osobno jajka, ser, winogrona, 15 g migdałów i 2 kromki pieczywa chrupkiego. Pieczywo trzymaj w osobnej przegródce, żeby nie zmiękło.",
  "Zamknij pudełko. Jeśli zabierasz je ze sobą, trzymaj w chłodzie i zjedz w ciągu 4 godz.",
  "💡 Jajka ugotowane na twardo w skorupkach wytrzymają w lodówce do 5 dni, więc możesz ugotować je wcześniej."
],
"Glazurowany tempeh z ogórkiem na waflach ryżowych": [
  "Wyjmij 100 g tempehu z opakowania, osusz i pokrój w cienkie plastry grubości ok. 5 mm.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu bez tłuszczu. Ułóż plastry tempehu w jednej warstwie i smaż po 2–3 min z każdej strony, aż się zrumienią.",
  "W małej miseczce wymieszaj 1 łyżkę sosu sojowego z 1 łyżeczką miodu i 1 łyżką wody.",
  "Wlej sos na patelnię i smaż 1–2 min, obracając plastry, aż płyn zgęstnieje i oblepi tempeh jak glazura. Zdejmij z ognia.",
  "Umyj pół ogórka i pokrój w cienkie plasterki. Na 3 wafle ryżowe ułóż ogórek i tempeh, posyp 5 g sezamu i podawaj od razu, żeby wafle pozostały chrupiące.",
  "💡 Tempeh w glazurze możesz zrobić na zapas i trzymać w lodówce do 3 dni."
],
"Łódeczki z ogórka z pastą z łososia i jajka": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min, potem zalej zimną wodą na 3 min i obierz.",
  "Przekrój ogórek wzdłuż na pół i łyżeczką wydrąż nasiona, tworząc 2 łódeczki. Odsącz je na ręczniku papierowym.",
  "Pokrój 50 g wędzonego łososia w bardzo drobną kostkę. Posiekaj jajka nożem albo rozgnieć widelcem.",
  "Wymieszaj łososia, jajka i 50 g skyru z 1 łyżką posiekanego koperku. Dopraw pieprzem i spróbuj – łosoś jest już słony, więc soli nie trzeba.",
  "Napełnij łódeczki pastą, formując lekki kopczyk. Posyp resztą koperku i podawaj od razu.",
  "💡 Pastę możesz zrobić dzień wcześniej, a łódeczki napełnić tuż przed podaniem, żeby ogórek nie puścił soku."
],
"Onigiri z tuńczykiem i majonezem (2 sztuki)": [
  "Przepłucz 60 g ryżu do sushi kilka razy w zimnej wodzie, aż woda będzie prawie przezroczysta. Odcedź.",
  "Wsyp ryż do małego garnka, zalej 80 ml wody, zagotuj, zmniejsz ogień na najmniejszy, przykryj i gotuj 12 min. Zdejmij z ognia i bez odkrywania zostaw na 10 min. Przestudź tak, żeby dało się go trzymać w dłoniach.",
  "Odsącz tuńczyka z puszki i rozgnieć widelcem. Wymieszaj z 1 łyżeczką majonezu i 1 łyżeczką sosu sojowego.",
  "Zwilż dłonie wodą i posól je szczyptą soli. Weź połowę ryżu, spłaszcz na dłoni, w środek połóż połowę farszu i zamknij ryżem.",
  "Uformuj trójkąt, dociskając dłońmi z trzech stron. Powtórz z drugą połową ryżu. Jeśli masz nori, owiń każde onigiri paskiem.",
  "Podawaj od razu albo zapakuj do pudełka po całkowitym wystudzeniu.",
  "💡 Onigiri najlepiej zjeść w ciągu 1 dnia. Nie trzymaj ich długo w lodówce, bo ryż twardnieje."
],
"Domowa suszona wołowina w stylu jerky": [
  "Włóż 150 g ligawy do zamrażarki na ok. 1 godz., aż będzie twarda, ale jeszcze da się ją kroić. Zimne mięso łatwiej pokroić równo.",
  "Usuń z mięsa tłuszcz i grubsze błony. Pokrój wzdłuż włókien w paski grubości 3–4 mm i szerokości ok. 2 cm.",
  "W misce wymieszaj 2 łyżki sosu sojowego, 1 łyżeczkę miodu, ½ łyżeczki papryki wędzonej i szczyptę pieprzu. Włóż mięso i dokładnie obtocz je w marynacie.",
  "Przykryj miskę i odstaw do lodówki na 1 godz., raz w trakcie mieszając.",
  "Rozgrzej piekarnik do 70°C (góra-dół lub termoobieg). Osusz paski ręcznikiem papierowym i ułóż luźno, bez nachodzenia, na kratce nad blachą wyłożoną papierem.",
  "Susz 3–4 godz., wkładając w drzwiczki drewnianą łyżkę, żeby były lekko uchylone i uchodziła wilgoć. Po 3 godz. sprawdź: gotowe jerky jest twarde i sprężyste, gnie się i pęka, ale się nie łamie.",
  "Wyjmij, przestudź na kratce, a potem przechowuj w szczelnym pojemniku.",
  "💡 Jerky przechowuj w lodówce w zamkniętym pojemniku do 1 tygodnia."
],
"Chipsy z pieczonego serka wiejskiego z dipem z ajvaru": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Przełóż 200 g serka wiejskiego na gęste sitko i odsącz przez 10 min, dociskając łyżką, aż straci jak najwięcej serwatki.",
  "Zetrzyj 20 g parmezanu na drobnej tarce i wymieszaj z odsączonym serkiem.",
  "Układaj masę łyżką w małe, płaskie kupki o średnicy ok. 5 cm, w odstępach. Spłaszcz je grzbietem łyżki do grubości ok. 3 mm – im cieńsze, tym bardziej chrupiące.",
  "Piecz 25 min, aż brzegi i środek będą złotobrązowe. Wyjmij i zostaw na blasze na 5 min, bo dopiero wtedy stwardnieją.",
  "W tym czasie wymieszaj 50 g ajvaru z 50 g skyru na gładki dip. Spróbuj i w razie potrzeby dopraw pieprzem.",
  "Podawaj chipsy z dipem, najlepiej jeszcze tego samego dnia.",
  "💡 Chipsy są najlepsze świeże. Jeśli zmiękną, wstaw je na 3 min do gorącego piekarnika."
],
"Białkowy wrap z serka wiejskiego i jajek z szynką": [
  "Rozgrzej piekarnik do 180°C (góra-dół, środkowa półka). Blachę o wymiarach ok. 25 × 30 cm wyłóż papierem do pieczenia.",
  "Zmiksuj blenderem 150 g serka wiejskiego z 2 jajkami na gładką, rzadką masę. Dopraw szczyptą soli i pieprzu.",
  "Wylej masę na blachę i rozprowadź w cienką, równą warstwę (ok. 4 mm).",
  "Piecz 25 min, aż placek się zetnie, będzie jędrny i lekko złocisty na brzegach.",
  "Wyjmij i ostudź całkowicie na kratce, a następnie zdejmij z papieru.",
  "Umyj pół papryki, usuń gniazdo nasienne i pokrój w cienkie paski. Na placku ułóż 40 g polędwicy z indyka, garść rukoli i paprykę, zostawiając 2 cm wolnego brzegu.",
  "Zwiń placek ciasno jak naleśnik i przekrój na pół. Podawaj od razu albo zawiń w folię.",
  "💡 Wrap możesz zrobić dzień wcześniej – owiń go folią i trzymaj w lodówce. Rukolę dodaj tuż przed jedzeniem."
],
"Łódeczki z papryki z indykiem po meksykańsku": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Umyj 1 paprykę, przekrój wzdłuż na pół razem z szypułką i usuń gniazda nasienne. Ułóż połówki skórką do dołu na blasze.",
  "Rozgrzej suchą patelnię na średnim ogniu. Wsyp 100 g mielonego indyka, dodaj ½ łyżeczki kuminu i szczyptę soli. Smaż 6–7 min, rozdrabniając grudki łyżką, aż mięso będzie całkiem białe, bez różowych fragmentów.",
  "Dodaj 50 g salsy i smaż 2 min, aż nadmiar płynu odparuje. Spróbuj i dopraw pieprzem lub kuminem.",
  "Napełnij połówki papryki farszem, dociskając go łyżką. Posyp 20 g startego cheddara.",
  "Zapiekaj 15 min, aż papryka lekko zmięknie, a ser się roztopi i zarumieni. Odstaw na 2 min i podawaj.",
  "💡 Zapieczone łódeczki możesz zamrozić, a odgrzewać w piekarniku w 180°C przez 15 min."
],
"Serek wiejski z kimchi, jajkiem i sezamem": [
  "Włóż 1 jajko do małego garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę, zalej jajko zimną na 3 min, obierz i pokrój w ćwiartki.",
  "W tym czasie wsyp 5 g sezamu na suchą patelnię i praż 2 min na średnim ogniu, mieszając, aż lekko się zarumieni i zacznie pachnieć.",
  "Odciśnij 50 g kimchi z nadmiaru zalewy i pokrój w kawałki ok. 1 cm.",
  "Przełóż 200 g serka wiejskiego do miseczki, dodaj kimchi i delikatnie wymieszaj. Ułóż na wierzchu ćwiartki jajka i posyp sezamem. Spróbuj – zwykle sól nie jest potrzebna.",
  "💡 Kimchi różni się ostrością w zależności od producenta. Jeśli nie znasz go jeszcze, zacznij od mniejszej ilości."
],
"Pasta z zielonego groszku, twarogu i mięty na żytnim chlebie": [
  "Włóż 100 g mrożonego groszku do miski i zalej wrzątkiem tak, żeby był przykryty. Zostaw na 3 min, potem odcedź i przepłucz zimną wodą, żeby zachował zielony kolor.",
  "Umyj kilka listków mięty i oberwij z łodyżek. Z pół cytryny wyciśnij sok (ok. 1 łyżki).",
  "Do miski blendera wrzuć groszek, 100 g twarogu, miętę i sok z cytryny. Dodaj szczyptę soli. Miksuj krótkimi impulsami przez 30 sekund, aż powstanie gruba, lekko ziarnista pasta.",
  "Dopraw szczyptą pieprzu, spróbuj i ewentualnie dodaj odrobinę soli albo cytryny.",
  "Posmaruj 2 kromki chleba żytniego grubą warstwą pasty. Możesz posypać wierzch listkiem mięty.",
  "💡 Pasta wytrzyma w lodówce w zamkniętym pojemniku 2 dni. Chleb smaruj tuż przed jedzeniem."
],
"Chana chaat – indyjska sałatka z ciecierzycy i skyru": [
  "Odsącz 150 g ciecierzycy z puszki, opłucz ją pod zimną wodą i dobrze osusz na sitku.",
  "Pomidor umyj, usuń gniazdo nasienne i pokrój w drobną kostkę ok. 1 cm. Pół czerwonej cebuli obierz i posiekaj drobno.",
  "W misce połącz ciecierzycę, pomidora i cebulę. Dodaj sok z pół cytryny, ½ łyżeczki garam masali i szczyptę soli. Wymieszaj.",
  "Umyj kilka gałązek kolendry i posiekaj grubo, odrzucając twarde łodygi.",
  "Przełóż sałatkę do miski, polej 100 g skyru i posyp kolendrą. Delikatnie wymieszaj tuż przed jedzeniem albo jedz warstwami.",
  "💡 Jeśli chcesz, żeby cebula była łagodniejsza, zalej ją na 5 min zimną wodą z odrobiną soli i odcedź."
],
"Grillowane kalmary z cytryną i natką": [
  "Jeśli kalmary są mrożone, rozmroź je w lodówce. Opłucz 200 g kalmarów i osusz bardzo dokładnie ręcznikiem papierowym – wilgoć uniemożliwi zrumienienie.",
  "Pokrój kalmary w krążki grubości ok. 1,5 cm. Obierz 1 ząbek czosnku i przeciśnij przez praskę.",
  "Wymieszaj kalmary z 1 łyżeczką oliwy, czosnkiem, szczyptą soli i pieprzu. Umyj natkę pietruszki i posiekaj ją drobno.",
  "Rozgrzej suchą patelnię grillową lub żeliwną na dużym ogniu na 2 min, aż będzie bardzo gorąca. Wrzuć kalmary w jednej warstwie (w razie potrzeby w dwóch partiach).",
  "Smaż po 1 min z każdej strony, aż będą nieprzezroczyste i lekko zrumienione. Nie przedłużaj, bo zrobią się gumowate.",
  "Przełóż na talerz, skrop sokiem z pół cytryny i posyp natką. Obok połóż 1 kromkę chleba na zakwasie, którą możesz opiec na tej samej patelni po 1 min z każdej strony.",
  "💡 Kalmary smakują najlepiej tuż po usmażeniu – nie podgrzewaj ich ponownie."
],
"Krewetki w sosie koktajlowym z sałatą": [
  "Jeśli krewetki są mrożone, rozmroź je w lodówce albo w zimnej wodzie. Osusz 150 g ugotowanych krewetek ręcznikiem papierowym.",
  "Z pół cytryny wyciśnij sok do miseczki (ok. 1 łyżeczki), resztę zostaw do podania. Wymieszaj 50 g skyru z 1 łyżeczką majonezu, 1 łyżeczką ketchupu i sokiem z cytryny. Dopraw szczyptą soli i pieprzu, spróbuj.",
  "Umyj 50 g sałaty, osusz i porwij na kawałki. Ułóż na dnie szklanki lub miseczki.",
  "Połóż na sałacie krewetki i polej je sosem. Podawaj od razu z ćwiartką cytryny.",
  "💡 Sos możesz przygotować wcześniej i trzymać w lodówce 2 dni. Dodaj go do sałaty tuż przed jedzeniem."
],
"Ceviche z krewetek z limonką, ogórkiem i kolendrą": [
  "Osusz 150 g ugotowanych krewetek ręcznikiem papierowym i pokrój na mniejsze kawałki ok. 1,5 cm. Włóż do miski.",
  "Wyciśnij sok z 1 limonki (ok. 2 łyżek) i zalej nim krewetki. Wymieszaj.",
  "Umyj pół ogórka i pokrój w drobną kostkę. Pół czerwonej cebuli obierz i pokrój w cienkie piórka. Przekrój 1 papryczkę chili, usuń nasiona i posiekaj drobno.",
  "Dodaj ogórek, cebulę i chili do krewetek razem ze szczyptą soli. Wymieszaj, przykryj i odstaw do lodówki na 15 min, żeby smaki się przegryzły.",
  "Posiekaj kilka gałązek kolendry i wmieszaj do ceviche. Spróbuj i dopraw solą lub limonką.",
  "Podawaj od razu z 2 waflami kukurydzianymi do nabierania.",
  "💡 Ceviche zjedz tego samego dnia. Po dłuższym staniu ogórek puści sok, a krewetki zrobią się twarde."
],
"Trzy dipy ze skyru: ziołowy, curry i paprykowy z warzywami": [
  "Rozdziel 300 g skyru po 100 g do trzech małych miseczek.",
  "Pierwszy dip: wymieszaj 100 g skyru z 1 łyżką drobno posiekanego koperku, szczyptą soli i szczyptą pieprzu.",
  "Drugi dip: wymieszaj 100 g skyru z ½ łyżeczki curry i szczyptą soli. Odstaw na 5 min, żeby przyprawa się rozeszła, potem spróbuj.",
  "Trzeci dip: wymieszaj 100 g skyru z ½ łyżeczki wędzonej papryki i szczyptą soli.",
  "Obierz 1 marchew i pokrój w słupki długości ok. 7 cm. Umyj 1 paprykę, usuń gniazdo i pokrój w paski. Pół ogórka pokrój w słupki.",
  "Ułóż warzywa na talerzu obok miseczek i podawaj do maczania.",
  "💡 Dipy trzymaj w lodówce w zamkniętych pojemnikach do 2 dni."
]
});
Object.assign(KROKI_PELNE, {
"Ciepły dip serowy z serka wiejskiego i jalapeno": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Przygotuj małą kokilkę lub naczynie żaroodporne o pojemności ok. 300 ml.",
  "Odsącz 1 marynowaną papryczkę jalapeno i posiekaj drobno. Jeśli chcesz łagodniejszy dip, usuń nasiona.",
  "W misce wymieszaj 200 g serka wiejskiego, jalapeno i 20 g startego cheddara (z całości 30 g). Dopraw szczyptą pieprzu i spróbuj – cheddar jest słony, więc soli zwykle nie trzeba.",
  "Przełóż masę do kokilki, wyrównaj i posyp pozostałymi 10 g cheddara.",
  "Zapiekaj 10 min, aż ser się roztopi, a brzegi lekko zbąbelkują i zarumienią.",
  "W tym czasie umyj 1 paprykę, usuń gniazdo i pokrój w słupki. Obierz 1 marchew i pokrój w słupki długości ok. 7 cm.",
  "Wyjmij dip, odstaw na 2 min i podawaj na ciepło ze słupkami warzyw.",
  "💡 Dip jest najlepszy od razu. Po ostygnięciu zgęstnieje, ale możesz go podgrzać 1 min w mikrofalówce."
],
"Pikantny dip z kurczaka buffalo z selerem naciowym": [
  "Rozdrobnij 100 g ugotowanej piersi z kurczaka dwoma widelcami na cienkie włókna. Upewnij się, że mięso jest całkowicie ugotowane i białe w środku.",
  "W misce wymieszaj 100 g skyru z 1 łyżką ostrego sosu. Dodaj kurczaka i dokładnie wymieszaj.",
  "Pokrusz palcami 20 g sera pleśniowego na drobne kawałki i wmieszaj do dipu, zostawiając kilka okruszków do posypania.",
  "Spróbuj i dopraw szczyptą pieprzu albo dodaj kilka kropel ostrego sosu, jeśli chcesz, żeby był bardziej pikantny. Sól zwykle nie jest potrzebna.",
  "Umyj 50 g selera naciowego i pokrój w słupki długości ok. 8 cm. Obierz 1 marchew i pokrój w słupki podobnej wielkości.",
  "Przełóż dip do miseczki, posyp resztą sera i podawaj z warzywami do maczania.",
  "💡 Dip trzymaj w lodówce do 2 dni. Zimny smakuje równie dobrze jak ciepły."
],
"Kurczak tandoori w kawałkach z raitą miętową": [
  "Rozgrzej piekarnik do 220°C (góra-dół, górna półka). Blachę wyłóż papierem do pieczenia.",
  "Osusz 150 g piersi z kurczaka i pokrój w kostkę ok. 2,5 cm.",
  "Z 100 g jogurtu naturalnego odmierz połowę (50 g) i przełóż do miski. Dodaj 1 łyżeczkę przyprawy tandoori, 1 łyżeczkę oliwy i szczyptę soli. Wymieszaj, włóż kurczaka i dokładnie obtocz. Jeśli masz czas, odstaw na 10 min.",
  "Ułóż kawałki kurczaka na blasze w jednej warstwie, z odstępami. Piecz 15 min, obracając w połowie, aż mięso się zarumieni, a po przekrojeniu największego kawałka sok będzie przezroczysty i nie będzie w nim różu.",
  "W tym czasie zetrzyj pół ogórka na tarce o grubych oczkach i odciśnij z soku. Posiekaj drobno kilka listków mięty.",
  "Wymieszaj ogórek i miętę z pozostałymi 50 g jogurtu oraz szczyptą soli. Podawaj gorącego kurczaka z raitą do maczania.",
  "💡 Kurczak wytrzyma w lodówce do 2 dni, a raitę przygotuj świeżą, bo ogórek puszcza wodę."
],
"Tuna melt – zapiekana kanapka z tuńczykiem i cheddarem": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Odsącz tuńczyka z puszki i rozgnieć widelcem w misce. Pokrój pół ogórka kiszonego w drobną kostkę i odciśnij z nadmiaru soku.",
  "Dodaj ogórka i 1 łyżkę skyru do tuńczyka. Dopraw szczyptą pieprzu i wymieszaj. Soli dodawaj ostrożnie – tuńczyk i ogórek są słone.",
  "Ułóż 2 kromki chleba pełnoziarnistego na blasze. Nałóż pastę równą warstwą aż do brzegów.",
  "Zetrzyj 30 g cheddara i posyp nim kanapki, po 15 g na każdą kromkę, tak żeby ser całkowicie pokrył pastę.",
  "Zapiekaj 8 min, aż ser się roztopi i zacznie lekko rumienić. Odczekaj 1–2 min, żeby kanapki przestygły, i podawaj."
],
"Jajka w lekkim majonezie ze szczypiorkiem": [
  "Włóż 3 jajka do garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj, a od wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej gorącą wodę i zalej jajka zimną na 3 min. Obierz i przekrój na połówki. Szczypiorek pokrój w drobne krążki (ok. 1 łyżka).",
  "W miseczce wymieszaj 1 łyżkę majonezu z 50 g skyru na gładki, lekki sos. Dopraw szczyptą soli i pieprzu, spróbuj.",
  "Ułóż jajka na talerzu, polej sosem i posyp szczypiorkiem. Podawaj z 1 kromką chleba żytniego.",
  "💡 Jajka ugotowane w skorupkach wytrzymają w lodówce do 5 dni. Sos zrób tuż przed podaniem."
],
"Hiyayakko – zimne tofu z sosem sojowym i imbirem": [
  "Wyjmij 250 g jedwabistego tofu z opakowania i odlej płyn. Połóż je na talerzu wyłożonym ręcznikiem papierowym na 3 min, żeby odciekło. Przekładaj ostrożnie, bo jest bardzo delikatne.",
  "Obierz kawałek imbiru (ok. 2 cm) łyżeczką i zetrzyj na drobnej tarce. Pokrój szczypiorek w cienkie krążki.",
  "Przełóż tofu jednym ruchem na czysty talerzyk i, jeśli chcesz, przekrój na 2–3 kawałki.",
  "Posyp tofu imbirem, szczypiorkiem i 5 g sezamu. Tuż przed jedzeniem polej 1 łyżką sosu sojowego. Podawaj schłodzone.",
  "💡 Tofu jedz od razu po otwarciu. Resztę przechowuj w lodówce zalaną wodą do 2 dni."
],
"Mini okonomiyaki z kapustą i szynką": [
  "Poszatkuj 100 g kapusty bardzo cienko, w paski szerokości 2–3 mm. Pokrój 50 g szynki w drobną kostkę.",
  "W misce roztrzep widelcem 2 jajka. Dodaj 20 g mąki, kapustę, szynkę oraz szczyptę soli i pieprzu. Wymieszaj, aż kapusta będzie oblepiona masą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju.",
  "Nałóż połowę masy i uformuj placek o średnicy ok. 10 cm, dociskając łyżką. Smaż 4 min, aż spód się zarumieni i zetnie.",
  "Przewróć placek na drugą stronę (pomóż sobie talerzem) i smaż kolejne 4 min. Powtórz z resztą masy.",
  "Przełóż placki na talerz. Polej 1 łyżką sosu BBQ i dodaj cienkie paski z 1 łyżeczki majonezu.",
  "💡 Placki możesz odgrzewać na suchej patelni po 1–2 min z każdej strony. W lodówce wytrzymają 2 dni."
],
"Meksykański dip z czarnej fasoli i skyru": [
  "Odsącz 150 g czarnej fasoli z puszki, opłucz pod zimną wodą i dokładnie odsącz.",
  "Rozgnieć fasolę widelcem lub tłuczkiem na grubą pastę, zostawiając trochę drobnych kawałków. Dodaj ½ łyżeczki kuminu oraz po szczypcie soli i pieprzu.",
  "Wmieszaj 100 g skyru i spróbuj. Dopraw solą albo kuminem według uznania.",
  "Przełóż dip do miseczki, wyrównaj powierzchnię i wyłóż na wierzch 50 g salsy.",
  "Umyj 1 paprykę, usuń gniazdo nasienne i pokrój w paski szerokości ok. 1,5 cm. Podawaj z dipem.",
  "💡 Dip wytrzyma w lodówce do 2 dni w zamkniętym pojemniku. Salsę dodaj dopiero przed podaniem."
],
"Grzanka z ricottą, miodem i pistacjami": [
  "Posiekaj nożem 10 g pistacji na drobne kawałki. Jeśli masz solone, nie dosalaj grzanki.",
  "Opiecz 1 kromkę chleba na zakwasie w tosterze albo po 2 min z każdej strony na suchej patelni na średnim ogniu, aż będzie złocista i chrupiąca.",
  "Posmaruj ciepły chleb grubą warstwą 150 g ricotty, dociskając ją łyżką.",
  "Polej 1 łyżeczką miodu, posyp pistacjami i szczyptą pieprzu. Podawaj od razu."
],
"Pieczona feta z miodem, sezamem i tymiankiem": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Na blasze lub w małym naczyniu żaroodpornym rozłóż arkusz papieru do pieczenia.",
  "Odsącz 100 g fety z zalewy (jeśli jest), osusz i połóż jednym kawałkiem na papierze. Możesz złożyć papier wokół fety w rodzaj pakietu.",
  "Polej fetę 1 łyżeczką miodu, posyp 1 łyżeczką sezamu i szczyptą tymianku. Dodaj szczyptę pieprzu.",
  "Piecz 15 min, aż feta zmięknie, a wierzch lekko się zarumieni i miód zacznie karmelizować.",
  "W tym czasie opiecz 1 kromkę chleba w tosterze lub na suchej patelni.",
  "Wyjmij fetę, odstaw na 2 min i podawaj na ciepło z chlebem – smaruj nim miękki ser.",
  "💡 Feta jest najlepsza na ciepło. Jeśli coś zostanie, przechowaj w lodówce do 1 dnia."
],
"Pasta z wątróbki drobiowej z jabłkiem na chlebie": [
  "Opłucz 120 g wątróbki drobiowej, usuń błony, żyłki i zielonkawe plamki (żółć). Osusz ręcznikiem papierowym i pokrój na kawałki ok. 2 cm.",
  "Obierz pół cebuli i pokrój w drobną kostkę. Pół jabłka obierz, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm.",
  "Rozpuść 1 łyżeczkę masła na patelni na średnim ogniu. Dodaj cebulę i jabłko i smaż 4 min, aż się zeszklą i zmiękną.",
  "Dodaj wątróbkę i smaż 6 min, często mieszając, aż nie będzie różowa w środku – kawałki muszą być całkowicie ugotowane, a sok przezroczysty. Dopraw szczyptą soli i pieprzu.",
  "Przestudź mieszankę 5 min, przełóż do blendera, dodaj ½ łyżeczki majeranku i zmiksuj na gładką pastę. Jeśli jest zbyt gęsta, dodaj 1 łyżkę wody.",
  "Spróbuj i dopraw. Nałóż pastę na 1 kromkę chleba żytniego i podawaj od razu albo po schłodzeniu.",
  "💡 Pasta wytrzyma w lodówce w zamkniętym słoiku do 3 dni."
],
"Pasta z wędzonego kurczaka z chrzanem i jabłkiem na pumperniklu": [
  "Posiekaj 100 g wędzonego kurczaka bardzo drobno, na kawałki wielkości ziarenka ryżu.",
  "Umyj pół jabłka, usuń gniazdo i zetrzyj na drobnych oczkach. Odciśnij mocno z soku w dłoni.",
  "W miseczce wymieszaj kurczaka, jabłko, 50 g skyru i 1 łyżeczkę chrzanu. Dopraw szczyptą pieprzu i spróbuj – wędzonka bywa słona, więc soli nie dodawaj.",
  "Nałóż pastę na 1 kromkę pumpernikla i wyrównaj nożem. Podawaj od razu.",
  "💡 Pastę możesz trzymać w lodówce do 2 dni. Jabłko może lekko zbrązowieć, ale nie wpłynie to na smak."
],
"Kurczak z grillowaną brzoskwinią, rukolą i fetą": [
  "Osusz 120 g piersi z kurczaka i pokrój w poprzek w plastry grubości ok. 1 cm. Dopraw solą, pieprzem i szczyptą papryki lub ziół (jeśli masz).",
  "Umyj brzoskwinię, przekrój, wyjmij pestkę i pokrój w ćwiartki.",
  "Rozgrzej patelnię na średnio-dużym ogniu, dodaj 1 łyżeczkę oliwy. Smaż kurczaka po 3 min z każdej strony, aż będzie złocisty, a sok przezroczysty i w środku nie będzie różu. Przełóż na talerz.",
  "Na tej samej patelni, bez dodawania tłuszczu, grilluj ćwiartki brzoskwini po 1–2 min z każdej strony, aż zmiękną i pojawią się na nich ciemne ślady.",
  "Na talerzu ułóż garść rukoli, na niej brzoskwinię i kurczaka.",
  "Posyp 30 g pokruszonej fety i skrop octem balsamicznym (ok. 1 łyżeczki). Podawaj od razu.",
  "💡 Jeśli brzoskwinia jest twarda, grilluj ją o minutę dłużej. Poza sezonem możesz użyć brzoskwini z puszki, dobrze osuszonej."
],
"Fasolka szparagowa po polsku z jajkiem": [
  "Umyj 200 g fasolki szparagowej i odetnij końcówki. Zagotuj w garnku wodę z 1 łyżeczką soli.",
  "W drugim garnku ugotuj 2 jajka na twardo: zalej je zimną wodą, zagotuj i gotuj od wrzenia 9 min. Zalej zimną wodą, obierz i posiekaj drobno.",
  "Wrzuć fasolkę do wrzątku i gotuj 8 min, aż będzie miękka, ale wciąż lekko sprężysta i zielona. Odcedź.",
  "Na patelni roztop 1 łyżeczkę masła na średnim ogniu. Wsyp 10 g bułki tartej i smaż 2 min, mieszając, aż będzie złocista i pachnąca. Uważaj, żeby się nie przypaliła.",
  "Ułóż fasolkę na talerzu, posyp posiekanymi jajkami i polej bułką z masłem. Dopraw szczyptą pieprzu i podawaj od razu.",
  "💡 Fasolka mrożona potrzebuje 5–6 min gotowania. Bułkę z masłem dodawaj zawsze tuż przed podaniem, żeby została chrupiąca."
],
"Chawanmushi – japoński krem jajeczny z kurczakiem": [
  "Przygotuj 2 kokilki lub filiżanki żaroodporne o pojemności ok. 200 ml. Podgrzej 200 ml bulionu, aż będzie ciepły, a następnie całkowicie ostudź – gorący zetnie jajka.",
  "Pokrój 50 g piersi z kurczaka w drobną kostkę ok. 1 cm i dopraw szczyptą soli.",
  "W misce delikatnie roztrzep widelcem 3 jajka, nie wbijając powietrza. Dodaj ostudzony bulion i 1 łyżeczkę sosu sojowego i wymieszaj.",
  "Przecedź masę przez sitko do dzbanka, żeby była gładka i bez piany. Zbierz pęcherzyki powietrza łyżeczką.",
  "Podziel kurczaka do kokilek, a następnie zalej masą jajeczną. Przykryj każdą kokilkę folią aluminiową.",
  "Do szerokiego garnka wlej wodę na wysokość ok. 2 cm i zagotuj, po czym zmniejsz ogień na mały. Postaw kokilki na podstawce albo złożonej ściereczce i gotuj 15 min pod przykryciem, lekko uchylając pokrywkę. Krem jest gotowy, gdy się zetnie, a po wbiciu patyczka wypłynie przezroczysty sok, a kurczak będzie biały w środku.",
  "Wyjmij ostrożnie kokilki, odstaw na 2 min i posyp pokrojonym szczypiorkiem. Podawaj od razu.",
  "💡 Jeśli chawanmushi ma dziurki, ogień był za duży – następnym razem zmniejsz go i mocniej uchyl pokrywkę."
],
"Zielona pasta z awokado i twarogu na pieczywie chrupkim": [
  "Wyjmij pestkę z pół awokado (jeśli została) i wydrąż miąższ łyżką do miseczki.",
  "Z pół limonki wyciśnij sok (ok. 1 łyżka). Obierz 1 ząbek czosnku i przeciśnij przez praskę.",
  "Rozgnieć awokado widelcem ze 100 g twarogu, sokiem z limonki i czosnkiem na grubą, kremową pastę.",
  "Dopraw szczyptą soli i pieprzu, spróbuj i ewentualnie dodaj więcej limonki.",
  "Rozsmaruj pastę grubą warstwą na 3 kromkach pieczywa chrupkiego. Podawaj od razu, bo awokado ciemnieje.",
  "💡 Resztę pasty przykryj folią tuż przy powierzchni i trzymaj w lodówce do 1 dnia."
],
"Pieczone kuleczki z soczewicy i twarogu z sosem czosnkowym": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Przepłucz 50 g czerwonej soczewicy na sitku. Wsyp do garnka, zalej 150 ml wody i gotuj 10 min na małym ogniu, aż będzie miękka i wchłonie większość wody. Odcedź dokładnie i przestudź.",
  "W misce rozgnieć soczewicę widelcem ze 100 g twarogu. Dodaj 1 jajko, 20 g bułki tartej, ½ łyżeczki kuminu oraz szczyptę soli i pieprzu. Wymieszaj na gęstą masę, którą da się formować. Jeśli jest zbyt mokra, dodaj łyżkę bułki.",
  "Zwilż dłonie i uformuj 8 kuleczek o średnicy ok. 3 cm. Ułóż je na blasze.",
  "Piecz 20 min, obracając w połowie, aż kuleczki będą złote i jędrne.",
  "Podawaj gorące z 1 łyżką sosu czosnkowego.",
  "💡 Upieczone kuleczki możesz zamrozić. Odgrzewaj je w piekarniku 10 min w 180°C."
],
"Różowy hummus z buraka i skyru z pitą": [
  "Odsącz 150 g ciecierzycy z puszki i opłucz. Pokrój 100 g ugotowanego buraka na kawałki ok. 2 cm. Obierz 1 ząbek czosnku, a z pół cytryny wyciśnij sok.",
  "Do blendera włóż ciecierzycę, buraka, 15 g tahini, czosnek, 100 g skyru, sok z cytryny, szczyptę soli i szczyptę pieprzu.",
  "Miksuj 2 min, zgarniając masę ze ścianek, aż hummus będzie gładki i intensywnie różowy. Jeśli jest za gęsty, dodaj łyżkę wody.",
  "Spróbuj i dopraw solą lub cytryną.",
  "Opiecz pół chlebka pita na suchej patelni po 1 min z każdej strony albo w tosterze. Pokrój w trójkąty.",
  "Przełóż hummus do miseczki i podawaj z trójkątami pity.",
  "💡 Hummus trzymaj w lodówce do 3 dni. Burak mocno farbuje, więc uważaj na ubrania."
],
"Grecka pasta htipiti z fetą i pieczoną papryką": [
  "Odsącz 100 g pieczonej papryki z zalewy i osusz ręcznikiem papierowym. Przekrój pół papryczki chili, usuń nasiona i pokrój na kawałki.",
  "Do blendera włóż paprykę, 60 g fety, 100 g skyru i chili.",
  "Miksuj krótkimi impulsami 30–40 sekund, aż powstanie gruba, lekko ziarnista pasta. Nie miksuj na zupełnie gładko.",
  "Spróbuj i dopraw pieprzem. Soli zwykle nie trzeba, bo feta jest słona.",
  "Przełóż do miseczki i podawaj z 2 kromkami pieczywa chrupkiego.",
  "💡 Pasta smakuje lepiej po 30 min w lodówce. Wytrzyma do 3 dni."
],
"Pasta z pieczonej dyni, twarogu i pestek na chlebie": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Obierz 150 g dyni (lub tylko umyj, jeśli to hokkaido), usuń nasiona i pokrój w kostkę ok. 2 cm. Rozłóż na blasze i dopraw szczyptą soli.",
  "Piecz 25 min, aż dynia będzie miękka i lekko zrumieniona na brzegach. Ostudź 5 min.",
  "W tym czasie wsyp 10 g pestek dyni na suchą patelnię i praż 2–3 min na średnim ogniu, aż zaczną pykać i lekko się zarumienią. Obierz 1 ząbek czosnku i przeciśnij przez praskę.",
  "Rozgnieć dynię widelcem ze 100 g twarogu i czosnkiem na grubą pastę. Dopraw solą i pieprzem.",
  "Nałóż pastę na 1 kromkę chleba żytniego i posyp uprażonymi pestkami.",
  "💡 Pasta wytrzyma w lodówce 3 dni. Przed podaniem możesz ją lekko ogrzać na patelni."
],
"Pieczone kąski seitanu w sosie BBQ": [
  "Rozgrzej piekarnik do 200°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Osusz 100 g seitanu ręcznikiem papierowym i pokrój w kostkę ok. 2 cm.",
  "Wymieszaj seitan z 1 łyżką sosu BBQ w miseczce, aż wszystkie kawałki będą dokładnie oblepione.",
  "Ułóż kąski w jednej warstwie na blasze i piecz 15 min, obracając w połowie, aż brzegi się zrumienią i skarmelizują.",
  "W tym czasie obierz 1 marchew i pokrój w słupki długości ok. 7 cm.",
  "Podawaj gorący seitan ze słupkami marchewki i 2 kromkami pieczywa chrupkiego.",
  "💡 Kąski możesz odgrzać na suchej patelni po 2–3 min. W lodówce wytrzymają 3 dni."
],
"Paski kurczaka z dipem miodowo-musztardowym": [
  "Osusz 150 g piersi z kurczaka i pokrój w paski szerokości ok. 1,5 cm. Wymieszaj z 1 łyżeczką oliwy oraz szczyptą soli i pieprzu.",
  "Rozgrzej patelnię na średnio-dużym ogniu. Wrzuć paski w jednej warstwie (w razie potrzeby w dwóch partiach) i smaż 6–8 min, obracając co 2 min, aż będą złocistobrązowe, a w środku całkowicie białe, bez różowego.",
  "W tym czasie wymieszaj 50 g skyru z 1 łyżeczką musztardy i 1 łyżeczką miodu. Spróbuj i dopraw szczyptą pieprzu.",
  "Umyj 1 paprykę, usuń gniazdo nasienne i pokrój w paski szerokości ok. 1,5 cm.",
  "Podawaj gorące paski kurczaka z dipem i papryką.",
  "💡 Kurczak wytrzyma w lodówce 2 dni, a dip przygotuj świeży."
],
"Chipsy z jarmużu z dipem ze skyru": [
  "Rozgrzej piekarnik do 150°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Umyj 100 g jarmużu i bardzo dokładnie osusz – wilgoć sprawi, że chipsy będą miękkie. Usuń twarde łodygi i porwij liście na kawałki ok. 5 cm.",
  "Wymieszaj jarmuż z 1 łyżeczką oliwy i szczyptą soli, masując liście w dłoniach przez 20 sekund. Rozłóż w jednej warstwie na blasze.",
  "Posyp 15 g startego parmezanu i piecz 12–15 min, aż liście będą suche i chrupiące, ale nie brązowe. Po 10 min zajrzyj, bo szybko się przypalają.",
  "W tym czasie wymieszaj 150 g skyru z 1 przeciśniętym przez praskę ząbkiem czosnku, 1 łyżką posiekanego koperku oraz szczyptą soli i pieprzu.",
  "Wyjmij chipsy, ostudź na blasze 3 min i podawaj z dipem.",
  "💡 Chipsy zjedz tego samego dnia – szybko tracą chrupkość. Przechowuj je w otwartym pojemniku."
],
"Kasza gryczana ze zsiadłym mlekiem i jajkiem": [
  "Przepłucz 40 g kaszy gryczanej na sitku. Wsyp do garnka, zalej 80 ml wody i dodaj szczyptę soli. Zagotuj, zmniejsz na mały ogień, przykryj i gotuj 12–15 min, aż kasza wchłonie wodę i będzie sypka. Zostaw pod przykryciem na 5 min, a potem przestudź.",
  "W tym czasie włóż 1 jajko do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min. Zalej zimną wodą, obierz i posiekaj.",
  "Umyj i posiekaj drobno koperek (ok. 1 łyżka).",
  "Przełóż kaszę do miski, dodaj jajko i koperek, dopraw szczyptą soli i pieprzu. Delikatnie wymieszaj.",
  "Podawaj kaszę razem z 300 ml zimnego zsiadłego mleka – możesz popijać je ze szklanki albo wlać do miski i jeść jak zupę.",
  "💡 Kaszę możesz ugotować dzień wcześniej i trzymać w lodówce. Zsiadłe mleko dolej dopiero przed podaniem."
],
"Wytrawne gofry z serem i szynką": [
  "Rozgrzej gofrownicę. W misce wymieszaj 1 jajko, 30 g mąki, 50 ml mleka i szczyptę soli na gęste ciasto bez grudek.",
  "Zetrzyj 20 g sera żółtego na tarce o grubych oczkach. Pokrój 30 g polędwicy z indyka w drobną kostkę.",
  "Dodaj ser i polędwicę do ciasta i wymieszaj. Dopraw szczyptą pieprzu.",
  "Natłuść gofrownicę kilkoma kroplami oleju albo użyj powłoki nieprzywierającej. Wlej ciasto i zamknij.",
  "Piecz 4–5 min, aż gofr będzie złoty i łatwo odejdzie od płytek.",
  "Podawaj gorący z 50 g skyru zamiast sosu, ewentualnie ze szczyptą pieprzu.",
  "💡 Ostudzone gofry możesz zamrozić i odgrzewać w tosterze."
],
"Bawarska pasta obatzda z twarogiem na chlebie": [
  "Obierz pół cebuli i posiekaj bardzo drobno, na kawałki ok. 2–3 mm.",
  "W miseczce rozgnieć widelcem 50 g sera pleśniowego ze 100 g twarogu, aż powstanie jednolita, lekko kremowa masa z drobinkami.",
  "Dodaj cebulę, ½ łyżeczki słodkiej papryki i szczyptę kminku. Wymieszaj dokładnie, spróbuj i dopraw pieprzem. Soli zwykle nie trzeba.",
  "Odstaw pastę na 10 min do lodówki, żeby smaki się połączyły.",
  "Nałóż na 1 kromkę chleba żytniego i posyp odrobiną papryki. Podawaj od razu.",
  "💡 Obatzda smakuje lepiej po kilku godzinach w lodówce. W zamkniętym pojemniku wytrzyma 2 dni."
],
"Esquites – kukurydza w kubku z fetą i skyrem": [
  "Odsącz 150 g kukurydzy z puszki i dokładnie osusz ręcznikiem papierowym, żeby się przypiekła, a nie ugotowała.",
  "Rozgrzej suchą patelnię na dużym ogniu. Wsyp kukurydzę i smaż 4–5 min, mieszając co 30 sekund, aż część ziaren się zarumieni i zacznie pykać. Przełóż do miski i lekko przestudź.",
  "Z pół limonki wyciśnij sok. Posiekaj kilka gałązek kolendry. Pokrusz palcami 40 g fety.",
  "Do kukurydzy dodaj 100 g skyru i sok z limonki. Dopraw szczyptą soli i wymieszaj.",
  "Przełóż do kubka lub miseczki, posyp fetą, ½ łyżeczki wędzonej papryki i kolendrą. Podawaj od razu.",
  "💡 Jeśli nie lubisz kolendry, zastąp ją natką pietruszki. Kukurydza najlepiej smakuje jeszcze ciepła."
],
"Pieczone paluszki z mozzarelli w owsianej panierce": [
  "Rozgrzej piekarnik do 220°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Zmiel 20 g płatków owsianych w malakserze lub blenderze na drobną mąkę. Wsyp na talerz, dodaj szczyptę soli i pieprzu.",
  "Odsącz 125 g mozzarelli w bloku, osusz ręcznikiem papierowym i pokrój w paluszki grubości ok. 1,5 cm.",
  "Roztrzep 1 jajko w głębokim talerzu. Każdy paluszek obtocz w jajku, a następnie dokładnie w płatkach, dociskając. Jeśli panierka jest cienka, powtórz obtaczanie w jajku i płatkach.",
  "Ułóż paluszki z odstępami na blasze i piecz 8–10 min, aż panierka będzie złota. Nie piecz dłużej, bo ser wycieknie.",
  "W tym czasie podgrzej 50 g sosu pomidorowego w małym rondelku na małym ogniu 2–3 min.",
  "Wyjmij paluszki, odstaw na 1 min i podawaj z ciepłym sosem.",
  "💡 Przed pieczeniem możesz zamrozić panierowane paluszki na 20 min – ser wolniej się rozpłynie."
],
"Coleslaw z kurczakiem i jogurtowym sosem": [
  "Poszatkuj 100 g kapusty bardzo cienko. Wsyp do miski, posyp szczyptą soli i odstaw na 5 min, a następnie odciśnij nadmiar soku.",
  "Obierz 1 marchew i zetrzyj na tarce o grubych oczkach. Pokrój 100 g ugotowanej piersi z kurczaka w cienkie paski albo rozdrobnij na włókna.",
  "W osobnej miseczce wymieszaj 50 g skyru z 1 łyżeczką majonezu. Dopraw szczyptą soli i pieprzu.",
  "Połącz kapustę, marchew i kurczaka, polej sosem i dobrze wymieszaj. Spróbuj i dopraw.",
  "Odstaw sałatkę na 10 min do lodówki, żeby smaki się połączyły, i podawaj.",
  "💡 Coleslaw wytrzyma w lodówce 2 dni. Z czasem kapusta puści sok, więc przed jedzeniem wymieszaj."
],
"Domowe krakersy z pestek i parmezanu": [
  "Rozgrzej piekarnik do 170°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Zetrzyj 30 g parmezanu na drobnej tarce.",
  "W misce wymieszaj parmezan z 30 g białek jaj, 20 g pestek dyni, 20 g siemienia lnianego, 10 g sezamu i szczyptą pieprzu. Odstaw na 5 min, żeby siemię wchłonęło płyn i masa się związała.",
  "Wyłóż masę na papier i rozprowadź bardzo cienko, na grubość ok. 3 mm, wilgotną łyżką albo przykryj drugim arkuszem papieru i rozwałkuj.",
  "Piecz 20 min, aż brzegi będą złote, a środek suchy. Po 15 min sprawdź, bo brzegi szybko się przypalają.",
  "Wyjmij i od razu natnij nożem na prostokąty ok. 4 × 6 cm. Ostudź całkowicie na blasze – wtedy będą chrupiące – a potem połam wzdłuż nacięć.",
  "💡 W szczelnym pojemniku wytrzymają tydzień. Jeśli zmiękną, przypiecz je 5 min w 150°C."
]
});
Object.assign(KROKI_PELNE, {
"Słodka komosa z mlekiem kokosowym i ananasem": [
  "Wsyp 40 g komosy ryżowej na drobne sitko i płucz pod zimną wodą przez ok. 1 min, mieszając ręką, żeby usunąć gorzką warstwę (saponiny). Odcedź.",
  "W rondelku połącz komosę ze 100 ml mleka, 50 ml mleka kokosowego i szczyptą soli. Zagotuj na średnim ogniu.",
  "Zmniejsz ogień na mały, przykryj i gotuj 15 min, od czasu do czasu mieszając, aż komosa wchłonie płyn i będzie miękka, z widocznymi białymi ogonkami.",
  "Zdejmij z ognia, odstaw na 2 min i wmieszaj 20 g odżywki białkowej. Mieszaj energicznie, aż nie będzie grudek. Jeśli masa jest za gęsta, dodaj łyżkę mleka.",
  "Pokrój 100 g ananasa w kostkę ok. 1 cm. Przełóż komosę do miseczki i ułóż na niej ananasa. Podawaj ciepłą lub schłodzoną.",
  "💡 Komosę możesz ugotować wcześniej i trzymać w lodówce do 2 dni. Odgrzewaj ją z łyżką mleka."
],
"Pieczone różyczki kalafiora z dipem twarogowym": [
  "Rozgrzej piekarnik do 220°C (góra-dół, środkowa półka). Blachę wyłóż papierem do pieczenia.",
  "Umyj 200 g kalafiora i podziel na różyczki wielkości ok. 3–4 cm. Osusz je dokładnie.",
  "Wymieszaj różyczki z 1 łyżeczką oliwy, 1 łyżeczką curry i szczyptą soli, aż będą oblepione przyprawą. Rozłóż w jednej warstwie na blasze.",
  "Piecz 20 min, obracając w połowie, aż będą miękkie w środku i zarumienione na brzegach.",
  "W tym czasie rozgnieć 150 g twarogu widelcem z 2 łyżkami jogurtu naturalnego oraz szczyptą soli i pieprzu na gładki, kremowy dip. W razie potrzeby dodaj łyżeczkę wody.",
  "Przełóż dip do miseczki, obok połóż gorący kalafior i maczaj go w dipie.",
  "💡 Zimny pieczony kalafior jest też smaczny jako dodatek do sałatki. W lodówce wytrzyma 2 dni."
],
"x-snack-1": [
  "Wlej do blendera 350 ml mleka 2%. Obierz dużego banana, pokrój na kawałki i dodaj do mleka – płyn na dnie ułatwi blendowanie.",
  "Dodaj 30 g masła orzechowego i 30 g odżywki WPC.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i bez grudek masła orzechowego.",
  "Przelej do wysokiej szklanki i wypij od razu, bo szejk szybko gęstnieje i się rozwarstwia.",
  "💡 Banan z zamrażarki sprawi, że szejk będzie zimniejszy i gęstszy."
],
"x-snack-2": [
  "Wlej do blendera 350 ml mleka 2%. Obierz dużego banana, pokrój na kawałki i dodaj do mleka – płyn na dnie ułatwi blendowanie.",
  "Dodaj 30 g masła orzechowego, 30 g odżywki WPC i 15 g wiórków kokosowych.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki, a wiórki kokosowe całkiem się rozdrobnią.",
  "Przelej do wysokiej szklanki i wypij od razu, bo wiórki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk wyjdzie za gęsty, dolej 2–3 łyżki mleka i zmiksuj jeszcze 10 sekund."
],
"x-snack-3": [
  "Obierz kiwi i pokrój je w kawałki. Obierz dużego banana i też pokrój na kawałki.",
  "Wlej do blendera 350 ml mleka 2%, dodaj banana, kiwi, 30 g masła orzechowego i 30 g odżywki WPC.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i jednolity, bez kawałków owoców.",
  "Przelej do szklanki i wypij od razu – kiwi z mlekiem lepiej nie trzymać długo, bo napój może zgorzknieć."
],
"x-snack-4": [
  "Wlej do blendera 350 ml mleka 2%. Obierz dużego banana, pokrój na kawałki i dodaj do mleka – płyn na dnie ułatwi blendowanie.",
  "Dodaj 30 g masła orzechowego, 30 g odżywki WPC i 15 g miodu wielokwiatowego (ok. 1 łyżkę).",
  "Miksuj ok. 60 sekund, aż miód całkiem się rozpuści, a szejk będzie gładki i jednolity.",
  "Przelej do wysokiej szklanki i wypij od razu, najlepiej schłodzony.",
  "💡 Jeśli miód jest zbyt gęsty, rozpuść go najpierw w 2 łyżkach ciepłego mleka."
],
"x-snack-5": [
  "Wlej do blendera 350 ml mleka 2%, dodaj obranego dużego banana pokrojonego na kawałki, 30 g masła orzechowego i 30 g odżywki WPC.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i jednolity.",
  "Przelej do wysokiej szklanki i posyp wierzch 20 g pokruszonej gorzkiej czekolady. Wypij od razu, najlepiej łyżeczką wyjadając też czekoladę z wierzchu.",
  "💡 Czekoladę wygodnie pokruszysz, siekając ją nożem na kawałki wielkości ziarenek grochu."
],
"x-snack-7": [
  "Wlej do blendera 350 ml mleka 2%. Obierz dużego banana, pokrój na kawałki i dodaj do mleka – płyn na dnie ułatwi blendowanie.",
  "Dodaj 30 g masła orzechowego, 30 g odżywki WPC i 10 g mielonego siemienia lnianego (ok. 1 łyżkę).",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i jednolity, bez grudek.",
  "Wypij od razu, zanim siemię zagęści napój – po kilku minutach robi się on śluzowaty.",
  "💡 Używaj mielonego siemienia – całe ziarna przejdą przez blender prawie nietknięte."
],
"x-snack-8": [
  "Umyj 1 średnie jabłko, pokrój w ćwiartki i usuń gniazdo nasienne. Odłóż na talerzyk.",
  "Wlej do blendera 350 ml mleka 2%, dodaj obranego dużego banana pokrojonego na kawałki, 30 g masła orzechowego i 30 g odżywki WPC.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i jednolity. Przelej do wysokiej szklanki.",
  "Wypij szejk od razu po zblendowaniu, zagryzając ćwiartkami jabłka."
],
"x-snack-9": [
  "Wlej do blendera 350 ml mleka 2%. Obierz dużego banana, pokrój na kawałki i dodaj do mleka – płyn na dnie ułatwi blendowanie.",
  "Dodaj 30 g masła orzechowego, 30 g odżywki WPC i 15 g pestek dyni.",
  "Miksuj 60–90 sekund, aż pestki dobrze się rozdrobnią, a szejk będzie jednolity i bez kawałków.",
  "Przelej do wysokiej szklanki i wypij od razu.",
  "💡 Jeśli blender jest słabszy, zmiel pestki najpierw osobno z odrobiną mleka."
],
"x-snack-10": [
  "Wlej do blendera w sumie 500 ml mleka 2% (350 ml z przepisu i dodatkowe 150 ml). Dodaj obranego dużego banana pokrojonego na kawałki.",
  "Dodaj 30 g masła orzechowego i 30 g odżywki WPC.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki. Jeśli blender jest mały, zmiksuj składniki w dwóch partiach.",
  "Przelej do dużej szklanki lub shakera i wypij od razu, najlepiej schłodzony."
],
"x-snack-11": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka. Płyn musi przykrywać suche składniki, żeby blender dobrze je zmielił.",
  "Miksuj ok. 60 sekund, aż płatki i orzechy całkiem się rozdrobnią, a szejk będzie gładki.",
  "Przelej do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i napój gęstnieje.",
  "💡 Jeśli szejk wyjdzie za gęsty, dolej 2–3 łyżki mleka i zmiksuj jeszcze 10 sekund."
],
"x-snack-12": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów, 15 g wiórków kokosowych i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka. Płyn musi przykrywać suche składniki, żeby blender dobrze je zmielił.",
  "Miksuj ok. 60 sekund, aż wszystko się rozdrobni, a szejk będzie gładki i jednolity.",
  "Przelej do wysokiej szklanki i wypij od razu, bo płatki i wiórki chłoną płyn.",
  "💡 Jeśli szejk wyjdzie za gęsty, dolej 2–3 łyżki mleka i zmiksuj jeszcze 10 sekund."
],
"x-snack-13": [
  "Obierz kiwi i pokrój je w kawałki, żeby blender łatwiej je rozdrobnił.",
  "Włóż do blendera kiwi, 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka i miksuj ok. 60 sekund, aż szejk będzie gładki, a płatki i orzechy się rozdrobnią.",
  "Przelej do wysokiej szklanki i wypij od razu, bo kiwi z mlekiem lepiej nie trzymać długo."
],
"x-snack-14": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Dodaj 15 g miodu wielokwiatowego (ok. 1 łyżkę) i wlej 300 ml mleka.",
  "Miksuj ok. 60 sekund, aż płatki i orzechy całkiem się rozdrobnią, a miód się rozpuści.",
  "Przelej do wysokiej szklanki i wypij od razu, najlepiej schłodzony."
],
"x-snack-15": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka i miksuj ok. 60 sekund, aż płatki i orzechy się rozdrobnią, a szejk będzie gładki.",
  "Przelej do wysokiej szklanki i posyp wierzch 20 g pokruszonej gorzkiej czekolady. Wypij od razu, najlepiej łyżeczką wyjadając też czekoladę z wierzchu.",
  "💡 Czekoladę wygodnie pokruszysz, siekając ją nożem na kawałki wielkości ziarenek grochu."
],
"x-snack-16": [
  "Umyj 80 g truskawek i usuń szypułki. Większe owoce przekrój na połówki.",
  "Włóż truskawki do blendera razem z 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka i miksuj ok. 60 sekund, aż szejk będzie gładki, a płatki i orzechy się rozdrobnią.",
  "Przelej do wysokiej szklanki i wypij od razu."
],
"x-snack-17": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów, 10 g mielonego siemienia lnianego i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka. Płyn musi przykrywać suche składniki, żeby blender dobrze je zmielił.",
  "Miksuj ok. 60 sekund, aż szejk będzie gładki i jednolity.",
  "Wypij od razu, zanim szejk zgęstnieje, bo siemię i płatki szybko chłoną płyn.",
  "💡 Używaj mielonego siemienia – całe ziarna przejdą przez blender prawie nietknięte."
],
"x-snack-18": [
  "Umyj 1 średnie jabłko, pokrój w ćwiartki i usuń gniazdo nasienne. Odłóż na talerzyk.",
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC. Wlej 300 ml mleka.",
  "Miksuj ok. 60 sekund na gładki szejk i przelej do wysokiej szklanki.",
  "Wypij szejk od razu po zblendowaniu, zagryzając ćwiartkami jabłka."
],
"x-snack-19": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów, 15 g pestek dyni i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka. Płyn musi przykrywać suche składniki, żeby blender dobrze je zmielił.",
  "Miksuj 60–90 sekund, aż pestki i orzechy całkiem się rozdrobnią, a szejk będzie jednolity.",
  "Przelej do wysokiej szklanki i wypij od razu.",
  "💡 Jeśli szejk wyjdzie za gęsty, dolej 2–3 łyżki mleka i zmiksuj jeszcze 10 sekund."
],
"x-snack-20": [
  "Wsyp do blendera 60 g płatków owsianych błyskawicznych, 15 g orzechów i 30 g czekoladowej odżywki WPC.",
  "Wlej 300 ml mleka i dodatkowe 150 ml mleka 2%, w sumie 450 ml. Jeśli blender jest mały, zmiksuj w dwóch partiach.",
  "Miksuj ok. 60 sekund, aż płatki i orzechy całkiem się rozdrobnią, a szejk będzie gładki.",
  "Przelej do dużej szklanki lub shakera i wypij od razu, najlepiej schłodzony."
],
"x-snack-21": [
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm. Grube kromki lepiej utrzymają masło orzechowe i się nie rozpadną.",
  "Posmaruj każdą kromkę równo 10 g masła orzechowego (w sumie 20 g), rozprowadzając nożem aż do brzegów.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g), żeby wymieszać gęstszą warstwę z płynniejszą, i otwórz.",
  "Jedz kanapki, popijając skyrem – najlepiej na zmianę, kęs i łyk.",
  "💡 Kanapki możesz przygotować rano i zapakować do pudełka, a skyr trzymaj w lodówce."
],
"x-snack-22": [
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm. Grube kromki lepiej utrzymają dodatki i się nie rozpadną.",
  "Posmaruj kromki równo 20 g masła orzechowego, rozprowadzając nożem aż do brzegów.",
  "Posyp 15 g wiórków kokosowych, lekko dociskając dłonią, żeby przykleiły się do masła.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g) i otwórz. Jedz kanapki, popijając skyrem.",
  "💡 Wiórki możesz wcześniej uprażyć 2 min na suchej patelni – będą mocniej pachnieć."
],
"x-snack-23": [
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm, i posmaruj je równo 20 g masła orzechowego.",
  "Obierz kiwi nożem lub łyżką, pokrój w plasterki grubości ok. 5 mm i ułóż na kromkach.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g), żeby wymieszać gęstszą warstwę z płynniejszą, i otwórz.",
  "Jedz kanapki od razu, popijając skyrem – kiwi puszcza sok i po dłuższym czasie rozmoczy chałkę."
],
"x-snack-24": [
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm, i posmaruj je równo 20 g masła orzechowego.",
  "Polej kromki 15 g miodu wielokwiatowego (ok. 1 łyżką), rozprowadzając go łyżeczką po całej powierzchni.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g), żeby wymieszać gęstszą warstwę z płynniejszą, i otwórz.",
  "Jedz kanapki, popijając skyrem – najlepiej na zmianę, kęs i łyk.",
  "💡 Jeśli miód jest skrystalizowany, podgrzej słoik chwilę w misce z ciepłą wodą."
],
"x-snack-25": [
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm, i posmaruj je równo 20 g masła orzechowego.",
  "Pokrusz 20 g gorzkiej czekolady nożem na małe kawałki i posyp nimi kromki, lekko dociskając.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g), żeby wymieszać gęstszą warstwę z płynniejszą, i otwórz.",
  "Jedz kanapki, popijając skyrem – najlepiej na zmianę, kęs i łyk.",
  "💡 Chałkę możesz lekko opiec w tosterze, wtedy czekolada zmięknie."
],
"x-snack-26": [
  "Umyj 80 g truskawek, usuń szypułki i pokrój w plasterki grubości ok. 4 mm.",
  "Odkrój 2 grube kromki chałki, każda o grubości ok. 2 cm, posmaruj je 20 g masła orzechowego i ułóż na wierzchu truskawki.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 g), żeby wymieszać gęstszą warstwę z płynniejszą, i otwórz.",
  "Jedz kanapki od razu, popijając skyrem – truskawki puszczają sok i po dłuższym czasie rozmoczą chałkę."
]
});
Object.assign(KROKI_PELNE, {
"x-snack-27": [
  "Odkrój 2 grube kromki chałki o grubości ok. 2 cm i połóż je na desce lub talerzu.",
  "Posmaruj każdą kromkę równą warstwą masła orzechowego – razem 20 g, czyli ok. 10 g na kromkę. Jeśli masło jest twarde, nabieraj je nożem zwilżonym w ciepłej wodzie, wtedy łatwiej się rozsmarowuje.",
  "Posyp kromki 10 g mielonego siemienia lnianego (ok. 1 łyżeczka z czubkiem), rozsypując je równomiernie na całej powierzchni masła.",
  "Energicznie wstrząśnij butelką Skyru pitnego (330 g) przez ok. 10 sekund, żeby wymieszać gęstszą warstwę z płynną, i otwórz ją. Jedz kanapki od razu, popijając Skyrem – dzięki temu chałka nie zdąży wyschnąć.",
  "💡 Kanapki najlepiej smakują zaraz po przygotowaniu. Jeśli chcesz zabrać je ze sobą, zapakuj kromki osobno w papier lub pojemnik, a Skyr trzymaj w chłodzie do 8 godz."
],
"x-snack-28": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na ćwiartki, wytnij gniazda nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Odłóż na talerzyk.",
  "Odkrój 2 grube kromki chałki o grubości ok. 2 cm i połóż je na desce lub talerzu.",
  "Posmaruj każdą kromkę równą warstwą masła orzechowego – razem 20 g, czyli ok. 10 g na kromkę. Jeśli masło jest twarde, nabieraj je nożem zwilżonym w ciepłej wodzie, wtedy łatwiej się rozsmarowuje.",
  "Energicznie wstrząśnij butelką Skyru pitnego (330 g) przez ok. 10 sekund, żeby wymieszać gęstszą warstwę z płynną, i otwórz ją.",
  "Podaj kanapki ze Skyrem pitnym i plasterkami jabłka na talerzyku – jedz na przemian kęs kanapki, łyk Skyru i plasterek jabłka.",
  "💡 Kanapki najlepiej smakują zaraz po przygotowaniu. Jeśli chcesz zabrać je ze sobą, zapakuj kromki osobno w papier lub pojemnik, a Skyr trzymaj w chłodzie do 8 godz."
],
"x-snack-29": [
  "Odkrój 2 grube kromki chałki o grubości ok. 2 cm i połóż je na desce lub talerzu.",
  "Posmaruj każdą kromkę równą warstwą masła orzechowego – razem 20 g, czyli ok. 10 g na kromkę. Jeśli masło jest twarde, nabieraj je nożem zwilżonym w ciepłej wodzie, wtedy łatwiej się rozsmarowuje.",
  "Posyp kromki 15 g pestek dyni i lekko dociśnij je dłonią, żeby przykleiły się do masła i nie wypadały przy jedzeniu.",
  "Energicznie wstrząśnij butelką Skyru pitnego (330 g) przez ok. 10 sekund, żeby wymieszać gęstszą warstwę z płynną, i otwórz ją. Jedz kanapki od razu, popijając Skyrem – dzięki temu chałka nie zdąży wyschnąć.",
  "💡 Kanapki najlepiej smakują zaraz po przygotowaniu. Jeśli chcesz zabrać je ze sobą, zapakuj kromki osobno w papier lub pojemnik, a Skyr trzymaj w chłodzie do 8 godz."
],
"x-snack-30": [
  "Nalej do szklanki 150 ml mleka 2% prosto z lodówki – wypijesz je razem z kanapkami.",
  "Odkrój 2 grube kromki chałki o grubości ok. 2 cm i połóż je na desce lub talerzu.",
  "Posmaruj każdą kromkę równą warstwą masła orzechowego – razem 20 g, czyli ok. 10 g na kromkę. Jeśli masło jest twarde, nabieraj je nożem zwilżonym w ciepłej wodzie, wtedy łatwiej się rozsmarowuje.",
  "Energicznie wstrząśnij butelką Skyru pitnego (330 g) przez ok. 10 sekund, żeby wymieszać gęstszą warstwę z płynną, i otwórz ją.",
  "Podaj kanapki ze Skyrem pitnym i szklanką mleka – popijaj na przemian z kolejnymi kęsami.",
  "💡 Kanapki najlepiej smakują zaraz po przygotowaniu. Jeśli chcesz zabrać je ze sobą, zapakuj kromki osobno w papier lub pojemnik, a Skyr trzymaj w chłodzie do 8 godz."
],
"x-snack-31": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem. Pij kefir na zmianę z kęsami drożdżówki i bananem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-32": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana i pokrój go w plasterki grubości ok. 1 cm. Wsyp 15 g wiórków kokosowych na talerzyk i obtocz w nich plasterki, żeby były oprószone ze wszystkich stron.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem w kokosie. Pij kefir na zmianę z kęsami drożdżówki i bananem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-33": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w plasterki grubości ok. 5 mm.",
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem, a obok połóż plasterki kiwi.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-34": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Dodaj 15 g miodu wielokwiatowego (ok. 1 łyżka) i mieszaj łyżeczką ok. 30 sekund, aż miód całkiem się rozpuści.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z miodem, drożdżówką i bananem. Pij kefir na zmianę z kęsami drożdżówki i bananem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-35": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana i pokrój go w plasterki grubości ok. 1 cm. Ułóż je na talerzyku i posyp 20 g pokruszonej gorzkiej czekolady.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem z czekoladą. Pij kefir na zmianę z kęsami drożdżówki i bananem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-36": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w ćwiartki.",
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem, a obok postaw miseczkę z truskawkami.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-37": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Wsyp 10 g mielonego siemienia lnianego, dokładnie wymieszaj i odstaw na 2 min, żeby siemię lekko napęczniało.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Jeszcze raz zamieszaj kefir z siemieniem i podaj z drożdżówką oraz bananem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-38": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na ćwiartki, wytnij gniazda nasienne i pokrój w cienkie plasterki.",
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem, a obok połóż plasterki jabłka.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-39": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużego kubka lub miseczki. Wsyp 15 g pestek dyni i wymieszaj łyżką.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z pestkami dyni, drożdżówkę i banana. Pestki dyni zostaną na dnie, więc wypij kefir łyżką lub zamieszaj go przed każdym łykiem.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-40": [
  "Wstrząśnij opakowanie kefiru i przelej 400 ml do dużej szklanki. Najlepiej smakuje dobrze schłodzony, prosto z lodówki.",
  "Obierz 1 banana dopiero tuż przed podaniem – obrany szybko ciemnieje.",
  "Połóż drożdżówkę z serem na talerzu obok banana. Jeśli jest wczorajsza, podgrzej ją 15–20 sekund w mikrofalówce – ser stanie się miękki.",
  "Podaj kefir z drożdżówką i bananem. Do drugiej szklanki nalej 150 ml mleka 2% i wypij je do posiłku.",
  "💡 Kefir możesz wcześniej schłodzić w lodówce, a drożdżówkę kup rano – najlepiej smakuje świeża."
],
"x-snack-41": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i odstaw w chłodne miejsce.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z waflami i nerkowcami. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-42": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i posyp go 15 g wiórków kokosowych.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z waflami i nerkowcami. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-43": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w kostkę ok. 1 cm.",
  "Przełóż 200 g serka wiejskiego High Protein do miseczki, dodaj pokrojone kiwi i delikatnie wymieszaj łyżką.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z kiwi, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-44": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i polej go 15 g miodu wielokwiatowego (ok. 1 łyżka).",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z miodem, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-45": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i odstaw w chłodne miejsce.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów. Od razu posyp je 20 g pokruszonej gorzkiej czekolady i lekko dociśnij, żeby się przykleiła.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z waflami i nerkowcami. Wafle jedz od razu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-46": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w ćwiartki.",
  "Przełóż 200 g serka wiejskiego High Protein do miseczki, dodaj pokrojone truskawki i delikatnie wymieszaj łyżką.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z truskawkami, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-47": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki, wsyp 10 g mielonego siemienia lnianego i dokładnie wymieszaj.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z siemieniem, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-48": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na ćwiartki, wytnij gniazda nasienne i pokrój w kostkę ok. 1 cm.",
  "Przełóż 200 g serka wiejskiego High Protein do miseczki, dodaj pokrojone jabłko i wymieszaj łyżką.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z jabłkiem, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-49": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i posyp go 15 g pestek dyni.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Podaj serek z pestkami dyni, wafle i nerkowce. Wafle jedz od razu po posmarowaniu, dopóki są chrupiące.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-50": [
  "Przełóż 200 g serka wiejskiego High Protein do miseczki i odstaw w chłodne miejsce.",
  "Ułóż 4 wafle ryżowe z dżemem 100% na talerzu. Jeśli dżem jest osobno, posmaruj wafle cienką warstwą, nie dochodząc do samych brzegów – są kruche, więc smaruj lekko, bez dociskania.",
  "Odmierz 25 g nerkowców (niecała garść) i wsyp na osobny talerzyk.",
  "Nalej do szklanki 150 ml mleka 2%. Podaj serek z waflami i nerkowcami, a mleko wypij do posiłku.",
  "💡 Wafle z dżemem szybko miękną, więc smaruj je tuż przed jedzeniem. Serek po otwarciu zjedz w ciągu 1–2 dni."
],
"x-snack-51": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) na wagę kuchenną. Większe orzechy możesz grubo posiekać nożem, żeby łatwiej było je nabierać łyżką.",
  "Wsyp mieszankę na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące, i jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-52": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Wsyp do jogurtu 15 g wiórków kokosowych i delikatnie wymieszaj.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-53": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w kostkę ok. 1 cm.",
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Dodaj pokrojone kiwi i delikatnie wymieszaj. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-54": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Polej jogurt 15 g miodu wielokwiatowego (ok. 1 łyżka) cienkim strumieniem.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
]
});
Object.assign(KROKI_PELNE, {
"x-snack-55": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt, a na wierzch posyp 20 g pokruszonej gorzkiej czekolady.",
  "Jedz od razu, dopóki orzechy są chrupiące.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-56": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w ćwiartki.",
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Dodaj pokrojone truskawki i delikatnie wymieszaj. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-57": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Wsyp do jogurtu 10 g mielonego siemienia lnianego i dokładnie wymieszaj, żeby nie zostały grudki.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-58": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na pół, a następnie na ćwiartki i wytnij gniazda nasienne.",
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące.",
  "Podaj jogurt z mieszanką, a obok ułóż ćwiartki jabłka i jedz je na przemian. Zjedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-59": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące.",
  "Posyp całość 15 g pestek dyni i lekko wymieszaj. Jedz od razu.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-60": [
  "Wymieszaj zawartość opakowania jogurtu proteinowego (200 g) łyżką i przełóż do miseczki. Jogurt powinien być dobrze schłodzony.",
  "Odmierz 70 g mieszanki studenckiej (orzechy i suszone owoce) i wsyp ją na jogurt tuż przed jedzeniem, żeby orzechy pozostały chrupiące.",
  "Nalej 150 ml mleka 2% do szklanki. Jogurt zjedz od razu, a po nim popij mlekiem.",
  "💡 Jeśli przygotowujesz przekąskę na wynos, jogurt i mieszankę trzymaj w osobnych pojemnikach i połącz dopiero przed jedzeniem."
],
"x-snack-61": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód i 30 g waniliowej odżywki WPC. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-62": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i 15 g wiórków kokosowych. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-63": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój na kawałki ok. 2 cm.",
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i pokrojone kiwi. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-64": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i 15 g miodu wielokwiatowego (ok. 1 łyżka). Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-65": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód i 30 g waniliowej odżywki WPC. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki, posyp 20 g pokruszonej gorzkiej czekolady i wypij od razu.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-66": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je na połówki.",
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i pokrojone truskawki. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-67": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i 10 g mielonego siemienia lnianego. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, zanim zgęstnieje – siemię i płatki chłoną płyn.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-68": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na pół, a następnie na ćwiartki i wytnij gniazda nasienne.",
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód i 30 g waniliowej odżywki WPC. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, a do szejka zjedz ćwiartki jabłka.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-69": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód, 30 g waniliowej odżywki WPC i 15 g pestek dyni. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60–90 sekund na najwyższych obrotach, aż pestki i płatki całkiem się rozdrobnią, a szejk będzie gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-70": [
  "Opłucz 100 g borówek lub jagód na sitku i odsącz (mrożonych nie trzeba rozmrażać – szejk będzie wtedy zimniejszy i gęstszy).",
  "Do blendera wlej 400 ml maślanki i 150 ml mleka 2% – to ok. 550 ml płynu, więc użyj pojemnika o pojemności min. 1 l. Dodaj 40 g płatków jaglanych, 100 g borówek lub jagód i 30 g waniliowej odżywki WPC. Płyny zawsze wlewaj jako pierwsze, wtedy proszek nie przywiera do dna.",
  "Zamknij pokrywę i miksuj 60 sekund na wysokich obrotach, aż płatki jaglane całkiem się rozdrobnią, a szejk będzie jednolity i gładki.",
  "Przelej szejk do wysokiej szklanki i wypij od razu, bo płatki z czasem chłoną płyn i szejk gęstnieje.",
  "💡 Jeśli szejk zgęstnieje, dolej 2–3 łyżki wody lub maślanki i krótko zmiksuj jeszcze raz."
],
"x-snack-71": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz i podaj na ciepło ze 150 g Skyru owocowego do maczania.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-72": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz, nałóż na nie 150 g Skyru owocowego i posyp 15 g wiórków kokosowych.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-73": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w plasterki grubości ok. 3 mm.",
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz, nałóż na nie 150 g Skyru owocowego i ułóż na wierzchu plasterki kiwi.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-74": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz, nałóż na nie 150 g Skyru owocowego i polej całość 15 g miodu wielokwiatowego.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-75": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż gorące tosty na talerz i od razu posyp 20 g pokruszonej gorzkiej czekolady. Odczekaj 30 sekund, aż lekko się roztopi, i podaj ze 150 g Skyru owocowego.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-76": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w plasterki grubości ok. 3 mm.",
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz, nałóż na nie 150 g Skyru owocowego i ułóż na wierzchu plasterki truskawek.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-77": [
  "Wymieszaj w miseczce 150 g Skyru owocowego z 10 g mielonego siemienia lnianego i odstaw w chłodne miejsce, żeby siemię lekko napęczniało.",
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz i podaj je ze Skyrem wymieszanym z siemieniem do maczania.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-78": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na ćwiartki, wytnij gniazda nasienne i pokrój w cienkie plasterki grubości ok. 3 mm.",
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz i podaj je ze 150 g Skyru owocowego, a obok ułóż plasterki jabłka.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-79": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz, nałóż na nie 150 g Skyru owocowego i posyp 15 g pestek dyni.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-80": [
  "Rozbij 2 jajka do głębokiego talerza i roztrzep je widelcem przez ok. 1 min, aż żółtka i białka całkiem się połączą.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu przez ok. 1 min. Jeśli chleb przywiera, dodaj kilka kropel oleju.",
  "Włóż 2 kromki chleba tostowego do jajek i zostaw każdą na ok. 20 sekund z każdej strony, aż dobrze nasiąknie. Podnieś kromki i pozwól spłynąć nadmiarowi jajka.",
  "Połóż kromki na patelni i smaż po 2 min z każdej strony, aż się zarumienią, a jajko całkowicie się zetnie – w środku nie może zostać płynne jajko.",
  "Przełóż tosty na talerz i podaj je ze 150 g Skyru owocowego do maczania. Do tego wypij szklankę 150 ml mleka 2%.",
  "💡 Tosty smakują najlepiej od razu po usmażeniu. Odgrzewane wysychają i tracą miękkość w środku."
],
"x-snack-81": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym. Jedz na przemian kęs batona, kawałek banana i łyk Skyru.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-82": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana, pokrój go w plasterki grubości ok. 1 cm i obtocz w 15 g wiórków kokosowych rozsypanych na talerzyku.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem w kokosie i Skyrem pitnym. Jedz na przemian kęs batona, kawałek banana i łyk Skyru.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
]
});
Object.assign(KROKI_PELNE, {
"x-snack-83": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w plasterki grubości ok. 5 mm.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym, a na deser zjedz plasterki kiwi.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-84": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana, pokrój go w plasterki grubości ok. 1 cm i polej 15 g miodu wielokwiatowego (ok. 1 łyżka).",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem w miodzie i Skyrem pitnym. Jedz na przemian kęs batona, kawałek banana i łyk Skyru.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-85": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym, a na deser zjedz 20 g pokruszonej gorzkiej czekolady.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-86": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w ćwiartki.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem, truskawkami i Skyrem pitnym.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-87": [
  "Wstrząśnij butelką Skyru pitnego (330 ml) i przelej go do szklanki. Wsyp 10 g mielonego siemienia lnianego i dokładnie wymieszaj łyżeczką, aż nie będzie grudek.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym z siemieniem. Jedz na przemian kęs batona, kawałek banana i łyk Skyru.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-88": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na pół, a następnie na ćwiartki i wytnij gniazda nasienne.",
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym, a dodatkowo zjedz ćwiartki jabłka.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-89": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana, pokrój go w plasterki grubości ok. 1 cm i posyp 15 g pestek dyni.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i pestkami dyni oraz Skyrem pitnym. Jedz na przemian kęs batona, kawałek banana i łyk Skyru.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-90": [
  "Wstrząśnij energicznie butelką Skyru pitnego (330 ml) przez ok. 10 sekund i otwórz ją.",
  "Obierz 1 banana dopiero tuż przed jedzeniem, żeby nie ściemniał.",
  "Rozpakuj baton proteinowy (50 g, np. Go Active lub Sante) i połóż go na talerzu obok banana. Jeśli baton jest twardy, potrzymaj go chwilę w dłoni – lekko zmięknie i łatwiej będzie go odgryzać.",
  "Podaj baton z bananem i Skyrem pitnym. Dodatkowo nalej do szklanki 150 ml mleka 2% i wypij je do posiłku.",
  "💡 Ten zestaw dobrze zabrać na trening lub do pracy – baton i banan nie wymagają chłodzenia, ale Skyr pitny trzymaj w lodówce do ostatniej chwili."
],
"x-snack-91": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Podaj wafle od razu z szejkiem WPC, bo masło szybko rozmiękcza wafle i nie warto odkładać ich na później.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-92": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Posyp wafle 15 g wiórków kokosowych i podaj od razu z szejkiem WPC, bo masło szybko rozmiękcza wafle.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-93": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w cienkie plasterki.",
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna. Szczelnie zakręć i wstrząsaj ok. 20 sekund, aż nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Ułóż na waflach plasterki kiwi i podaj od razu z szejkiem WPC, bo wilgotny owoc szybko rozmiękcza wafle.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-94": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Polej wafle 15 g miodu wielokwiatowego (ok. 1 łyżka) i podaj od razu z szejkiem WPC.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-95": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Posyp wafle 20 g pokruszonej gorzkiej czekolady, lekko dociśnij, żeby się przykleiła, i podaj od razu z szejkiem WPC.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-96": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w plasterki grubości ok. 3 mm.",
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna. Szczelnie zakręć i wstrząsaj ok. 20 sekund, aż nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Ułóż na waflach plasterki truskawek i podaj od razu z szejkiem WPC, bo wilgotny owoc szybko rozmiękcza wafle.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-97": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC i 10 g mielonego siemienia lnianego – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Podaj wafle od razu z szejkiem WPC, bo masło szybko rozmiękcza wafle i nie warto odkładać ich na później.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-98": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na ćwiartki, wytnij gniazda nasienne i pokrój w cienkie plasterki grubości ok. 2 mm.",
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna. Szczelnie zakręć i wstrząsaj ok. 20 sekund, aż nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Ułóż na waflach cienkie plasterki jabłka i podaj od razu z szejkiem WPC, bo wilgotny owoc szybko rozmiękcza wafle.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-99": [
  "Wlej do shakera 250 ml zimnego mleka, a dopiero potem dodaj 30 g odżywki WPC – płyn zawsze wlewaj pierwszy, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Posyp wafle 15 g pestek dyni, lekko je dociśnij i podaj od razu z szejkiem WPC.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-100": [
  "Wlej do shakera 250 ml zimnego mleka i dolej 150 ml mleka 2% (łącznie 400 ml – użyj shakera o pojemności min. 600 ml). Dopiero potem dodaj 30 g odżywki WPC, żeby proszek nie przywarł do dna.",
  "Szczelnie zakręć shaker i wstrząsaj ok. 20 sekund, aż proszek całkiem się rozpuści i nie będzie grudek.",
  "Ułóż 5 wafli kukurydzianych na talerzu i posmaruj każdy cienką warstwą masła orzechowego – razem 30 g, czyli ok. 6 g na wafel. Smaruj delikatnie, bo wafle są kruche.",
  "Podaj wafle od razu z szejkiem WPC, bo masło szybko rozmiękcza wafle i nie warto odkładać ich na później.",
  "💡 Szejk możesz przygotować wcześniej i trzymać w zamkniętym shakerze w lodówce do kilku godzin – przed piciem wstrząśnij go jeszcze raz."
],
"x-snack-101": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-102": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i posyp całość 15 g wiórków kokosowych.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-103": [
  "Obierz 1 kiwi ze skórki małym nożem lub przekrój je na pół i wyjmij miąższ łyżeczką, a następnie pokrój w plasterki grubości ok. 5 mm.",
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i ułóż na wierzchu plasterki kiwi.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-104": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i polej całość 15 g miodu wielokwiatowego (ok. 1 łyżka).",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-105": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i posyp całość 20 g pokruszonej gorzkiej czekolady.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-106": [
  "Umyj 80 g truskawek pod zimną wodą, osusz i odetnij szypułki. Pokrój je w ćwiartki.",
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i ułóż na wierzchu truskawki.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-107": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao, 1 łyżeczką miodu i 10 g mielonego siemienia lnianego na gładką masę. Mieszaj, aż nie zostaną grudki.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-108": [
  "Umyj 1 średnie jabłko, osusz je, przekrój na pół, a następnie na ćwiartki i wytnij gniazda nasienne.",
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i podaj od razu, póki kasza jest ciepła, a twarożek chłodny. Ćwiartki jabłka ułóż obok na talerzyku.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-109": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek i posyp całość 15 g pestek dyni.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
],
"x-snack-110": [
  "W miseczce rozgnieć widelcem 120 g twarogu półtłustego z 10 g kakao i 1 łyżeczką miodu na gładką masę. Mieszaj, aż nie zostaną grudki kakao ani większe kawałki twarogu.",
  "Przygotuj gotową kaszę mannę ze sklepu według instrukcji na opakowaniu (zwykle wystarczy ją zalać gorącą wodą lub podgrzać) i przełóż do miseczki. Jeśli jest zbyt rzadka, odstaw na 2–3 min, aż lekko zgęstnieje.",
  "Nałóż na kaszę kakaowy twarożek. Do szklanki nalej 150 ml mleka 2%, żeby popijać deser.",
  "Podaj od razu, póki kasza jest ciepła, a twarożek chłodny.",
  "💡 Kakaowy twarożek możesz przygotować z wyprzedzeniem – w zamkniętym pojemniku wytrzyma w lodówce do 2 dni."
]
});
