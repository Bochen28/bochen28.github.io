/* Słownik składników + rozpoznawanie ich w opisach przepisów.
   Dopasowanie działa bez polskich znaków, więc można pisać "platki owsiane" albo "płatki owsiane". */

const ING_CATS = [
  ['nabial', '🥛', 'Nabiał i jajka'],
  ['mieso', '🍗', 'Mięso i ryby'],
  ['zboza', '🍞', 'Pieczywo, kasze, makarony'],
  ['warzywa', '🥦', 'Warzywa'],
  ['owoce', '🍎', 'Owoce'],
  ['orzechy', '🥜', 'Orzechy, nasiona, tłuszcze'],
  ['slodkie', '🍯', 'Słodkie dodatki'],
  ['suple', '💪', 'Suplementy'],
  ['gotowe', '🥫', 'Gotowe produkty, dania i sosy'],
  ['przyprawy', '🧂', 'Przyprawy i drobne dodatki (opcjonalne)'],
  ['wlasne', '✏️', 'Moje składniki']
];

// [id, nazwa, kategoria, jednostka, gramy na sztukę, wzorzec, opcjonalny]
// Kolejność ma znaczenie: bardziej szczegółowe wzorce są wyżej. "~" = dowolna końcówka słowa.
const ING_RAW = [
  /* --- Produkty, których wzorce muszą być sprawdzone przed ogólniejszymi --- */
  ['bulka_hamburger', 'Bułki do burgerów', 'zboza', 'szt', 75, '\\bbul(?:k|ek)~ (?:do )?(?:ham)?burger~'],
  ['bulka_tarta', 'Bułka tarta', 'zboza', 'g', 500, '\\bbul(?:k|ek)~ tart~'],
  ['brioszka', 'Brioszki / bułki maślane', 'zboza', 'szt', 60, 'brios~|brioch~|bul(?:k|ek)~ maslan~'],
  ['maslo_migdal', 'Masło migdałowe / z nerkowców', 'orzechy', 'g', 15, 'masl~ (?:migdalow~|nerkowcow~|z nerkowcow|z migdalow)'],
  ['orzechy_braz', 'Orzechy brazylijskie', 'orzechy', 'g', 100, 'orzech~ brazylijsk~'],
  ['pekan', 'Orzechy pekan', 'orzechy', 'g', 100, '(?:orzech~ )?pekan~'],
  ['makadamia', 'Orzechy makadamia', 'orzechy', 'g', 100, '(?:orzech~ )?makadami~'],
  ['kajmak', 'Kajmak / mleko skondensowane', 'slodkie', 'g', 400, 'kajmak~|mas~ krowkow~|(?:mlek~|mleczk~) skondensowan~'],
  ['mleko_prot', 'Mleko proteinowe', 'nabial', 'ml', 500, '(?:mlek~|napoj~ mleczn~) (?:proteinow~|high protein|wysokobialkow~)'],
  ['mleko_zsiadle', 'Zsiadłe mleko', 'nabial', 'ml', 400, '(?:zsiadl~|kwasn~) mlek~'],
  ['jogurt_pitny', 'Jogurt pitny', 'nabial', 'ml', 250, 'jogurt~ pitn~'],
  ['jogurt_kokosowy', 'Jogurt roślinny / kokosowy', 'nabial', 'g', 150, 'jogurt~ (?:kokosow~|roslinn~|sojow~|wegansk~)'],
  ['bialko_jaj', 'Białka jaj (karton)', 'nabial', 'g', 500, 'bial(?:k|ek)~ (?:z )?jaj~'],
  ['serek_prot', 'Serek proteinowy', 'nabial', 'g', 200, 'ser(?:ek|ka|ki|kiem)? proteinow~'],
  ['cheddar', 'Ser cheddar / emmentaler', 'nabial', 'g', 150, '(?:ser~ )?(?:cheddar~|emmental~|edamsk~)'],
  ['ser_plesniowy', 'Ser pleśniowy (camembert / brie / gorgonzola)', 'nabial', 'g', 120, '(?:ser~ )?(?:camembert~|brie\\b|gorgonzol~|plesniow~)'],
  ['ser_kozi', 'Ser kozi', 'nabial', 'g', 100, '(?:ser~ )?koz(?:i|iego|im|ie)\\b(?: ser~)?'],
  ['oscypek', 'Oscypek / ser wędzony', 'nabial', 'g', 100, 'oscyp~|scypk~|ser~ wedzon~'],
  ['burrata', 'Burrata', 'nabial', 'g', 125, 'burrat~'],
  ['mascarpone', 'Mascarpone', 'nabial', 'g', 250, 'mascarpone'],
  ['sok_warzywny', 'Sok warzywny / pomidorowy', 'warzywa', 'ml', 300, 'sok~ (?:100% )?(?:pomidorow~|warzywn~|wielowarzywn~|z burak~|burakow~|marchwiow~|marchewkow~)'],
  ['sok_owoc', 'Sok owocowy (jabłkowy / multiwitamina)', 'owoce', 'ml', 1000, 'sok~ (?:100% )?(?:jablkow~|multiwitamin~|wieloowocow~|winogronow~|ananasow~|grejpfrutow~|z czarnej porzeczki)'],
  ['fasola_sos', 'Fasolka w sosie pomidorowym (puszka)', 'gotowe', 'g', 400, 'fasol~ w sosie pomidorow~|baked beans'],
  ['sos_pom', 'Sos pomidorowy (gotowy)', 'gotowe', 'g', 400, 'sos~ pomidorow~'],
  ['salsa', 'Salsa', 'gotowe', 'g', 300, 'sals(?:a|y|e)\\b(?: pomidorow~)?'],
  ['papryka_przyprawa', 'Papryka w proszku (słodka / wędzona)', 'przyprawy', 'g', 50, 'papryk~ (?:slodk~|wedzon~|ostr~|mielon~)(?: w proszku)?|(?:slodk~|wedzon~|ostr~) papryk~ w proszku|papryk~ w proszku', true],
  ['papryka_sloik', 'Papryka pieczona / marynowana (słoik)', 'warzywa', 'g', 300, 'papryk~ (?:pieczon~|marynowan~|konserwow~|ze sloika|grillowan~)'],
  ['chili', 'Papryczka chili / jalapeño', 'przyprawy', 'szt', 10, 'papryczk~(?: chili| jalapeno)?|jalapeno', true],
  ['cebula_prazona', 'Cebulka prażona', 'przyprawy', 'g', 100, 'cebul~ prazon~|prazon~ cebul~', true],
  ['nachos', 'Nachosy / chipsy tortilla', 'gotowe', 'g', 200, 'nachos~|chips~ (?:tortill~|kukurydzian~)|tortill~ chips'],
  ['chipsy', 'Chipsy (ziemniaczane / bananowe / warzywne)', 'gotowe', 'g', 150, '(?:chips|czips)~(?: bananow~| ziemniaczan~| warzywn~| z jarmuz~)?'],
  ['chrupki', 'Chrupki kukurydziane / ryżowe', 'zboza', 'g', 100, 'chrup(?:ki|ek|kami) (?:kukurydzian~|ryzow~|orkiszow~)'],
  ['kurczak_mielony', 'Mięso mielone z kurczaka', 'mieso', 'g', 400, '(?:mies~ )?mielon~ (?:z )?(?:kurczak~|drobiow~)'],
  ['mielone_wp', 'Mięso mielone wieprzowe', 'mieso', 'g', 500, '(?:mies~ )?mielon~ (?:wieprzow~|wieprzowo-wolow~)'],
  ['prosciutto', 'Szynka dojrzewająca (prosciutto / serrano)', 'mieso', 'g', 80, 'prosciutto|serrano|szyn(?:k|ek)~ (?:parmensk~|dojrzewajac~|szwarcwaldzk~)'],
  ['kebab', 'Mięso kebab / gyros (gotowe)', 'mieso', 'g', 300, 'kebab~(?: z kurczak~| drobiow~| wolow~)?|gotow~ gyros~'],
  ['makaron_straczkowy', 'Makaron z roślin strączkowych / proteinowy', 'zboza', 'g', 250, 'makaron~ (?:z )?(?:soczewic~|ciecierzyc~|fasol~|grochu|straczkow~|edamame|proteinow~)'],
  ['polenta', 'Polenta / kasza kukurydziana', 'zboza', 'g', 500, 'polent~|kasz~ kukurydzian~'],
  ['kasza_orkiszowa', 'Kasza orkiszowa', 'zboza', 'g', 400, 'kasz~ orkiszow~'],
  ['baton_musli', 'Baton musli / zbożowy', 'slodkie', 'szt', 25, 'baton~ (?:musli|zbozow~|owsian~)|batonik~ (?:musli|zbozow~|owsian~)'],
  ['izolat', 'Izolat białka (WPI)', 'suple', 'g', 30, 'izolat~|\\bwpi\\b'],
  ['kazeina', 'Kazeina (odżywka na noc)', 'suple', 'g', 30, 'kazein~|odzywk~ kazeinow~'],
  ['bialko_roslinne', 'Białko roślinne w proszku', 'suple', 'g', 30, '(?:bial(?:k|ek)~|odzywk~) (?:roslinn~|grochow~|sojow~|wegansk~)(?: w proszku)?'],
  ['goji', 'Jagody goji', 'owoce', 'g', 100, '(?:jagod~ )?goji'],
  ['wafelek', 'Wafelek w czekoladzie', 'slodkie', 'szt', 30, 'wafel(?:ek|ka|ki|kow)\\b(?: w czekoladzie)?|wafl~ (?:czekoladow~|tortow~|w czekoladzie)'],
  ['sernik', 'Sernik / ciasto domowe', 'slodkie', 'g', 100, 'sernik~|szarlotk~|brownie~|ciast~ (?:drozdzow~|czekoladow~|domow~|marchewkow~)'],
  /* --- Dotychczasowe produkty --- */
  ['jogurt_prot', 'Jogurt proteinowy', 'nabial', 'szt', 200, 'jogurt~ proteinow~'],
  ['skyr_pitny', 'Skyr pitny', 'nabial', 'ml', 330, 'skyr~ pitn~'],
  ['skyr', 'Skyr (naturalny / smakowy)', 'nabial', 'g', 150, 'skyr~(?: (?:naturaln|waniliow|owocow)~)?'],
  ['serek_wiejski', 'Serek wiejski', 'nabial', 'g', 200, 'ser(?:ek|ka|ki|kow|kiem)? wiejsk~(?: high protein)?'],
  ['almette', 'Serek kanapkowy (Almette)', 'nabial', 'g', 150, '(?:ser(?:ek|ka) )?almette|ser~ (?:smietankow~|kanapkow~|kremow~)|philadelphia'],
  ['twarog', 'Twaróg', 'nabial', 'g', 250, 'twarog~(?: poltlust~| chud~| tlust~)?'],
  ['mozzarella', 'Mozzarella', 'nabial', 'g', 125, 'mozzarell~'],
  ['feta', 'Ser typu feta', 'nabial', 'g', 200, '(?:ser~ typu )?feta|\\bfety\\b'],
  ['parmezan', 'Parmezan / Grana Padano', 'nabial', 'g', 100, '(?:ser~ )?grana padano(?:\\/parmezan)?|parmezan~'],
  ['drozdzowka', 'Drożdżówka', 'zboza', 'szt', 90, 'drozdzowk~(?: z serem)?(?: z piekarni)?'],
  ['maslanka', 'Maślanka', 'nabial', 'ml', 500, 'maslank~(?: naturaln~)?'],
  ['maslo_orz', 'Masło orzechowe', 'orzechy', 'g', 15, 'masl~ orzechow~'],
  ['maslo', 'Masło', 'nabial', 'g', 10, 'masl[oaeu]\\b(?: klarowan~)?|maslem\\b'],
  ['kefir', 'Kefir', 'nabial', 'ml', 400, 'kefir~(?: naturaln~)?'],
  ['smietana', 'Śmietana', 'nabial', 'g', 200, 'smietan~'],
  ['jajka', 'Jajka', 'nabial', 'szt', 60, 'jaj(?:ko|ka|ek|kach|kami|kiem|ku|a)?\\b|zoltk~'],
  ['koncentrat', 'Koncentrat pomidorowy', 'warzywa', 'g', 200, 'koncentrat~(?: pomidorow~)?'],  ['passata', 'Passata pomidorowa', 'warzywa', 'g', 500, 'passat~(?: pomidorow~)?|przecier~ pomidorow~'],
  ['zupa_pom', 'Zupa krem pomidorowa', 'gotowe', 'ml', 500, 'zup~ (?:krem )?pomidorow~'],
  ['zupa_gotowa', 'Zupa gotowa (karton / słoik)', 'gotowe', 'ml', 500, 'gotow~ zup~|zup~ (?:w kartonie|z kartonu|ze sloika|gotow~|instant)|zurek~|zurk~|barszcz~'],  ['sos_sloik', 'Sos do makaronu (słoik)', 'gotowe', 'g', 400, '(?:gotow~ )?sos~ (?:do makaronu )?ze sloika'],
  ['sos_czosnkowy', 'Sos czosnkowy', 'przyprawy', 'g', 50, 'sos~ czosnkow~(?: na jogurcie)?', true],
  ['jogurt', 'Jogurt naturalny', 'nabial', 'g', 150, 'jogurt~(?: naturaln~| grecki~)?'],
  ['mleko_kokosowe', 'Mleko kokosowe', 'gotowe', 'ml', 400, 'mlek~ kokosow~'],
  ['mleko_roslinne', 'Napój roślinny (owsiany / sojowy / migdałowy)', 'nabial', 'ml', 1000, '(?:napoj~|mlek~) (?:roslinn~|owsian~|sojow~|migdalow~|ryzow~)'],
  ['napoj_prot', 'Napój proteinowy (gotowy)', 'suple', 'ml', 330, 'napoj~ proteinow~|shake~ proteinow~ (?:w butelce|gotow~)'],
  ['pudding_prot', 'Pudding / budyń proteinowy', 'nabial', 'szt', 200, 'pudding~ proteinow~|budyn~ proteinow~'],  ['mleko', 'Mleko', 'nabial', 'ml', 1000, 'mlek~|mleczk~'],
  ['ser_topiony', 'Ser topiony', 'nabial', 'g', 100, 'ser~ topion~|serek~ topion~'],
  ['halloumi', 'Halloumi / ser do grillowania', 'nabial', 'g', 200, 'halloumi|ser~ (?:do )?grill~'],
  ['serek_homo', 'Serek homogenizowany', 'nabial', 'g', 150, 'ser~ homogenizowan~|homogenizowan~'],
  ['ricotta', 'Ricotta', 'nabial', 'g', 250, 'ricott~'],  ['ser_zolty', 'Ser żółty', 'nabial', 'g', 20, '(?:\\bstart~ )?\\bser(?:a|em|y)?(?: zolt~)?(?: gouda)?\\b|\\bgouda\\b'],
  ['kurczak_got', 'Kurczak pieczony / grillowany (gotowy)', 'mieso', 'g', 300, 'kurczak~ z rozna|gotow~ (?:pieczon~|grillowan~) (?:kurczak~|piers~ z kurczak~|filet~ z kurczak~)'],
  ['nuggetsy', 'Nuggetsy / stripsy z kurczaka (mrożone)', 'mieso', 'g', 400, '(?:nugget|strips)~(?: z kurczak~| kurczak~)?'],
  ['udka', 'Udka / skrzydełka z kurczaka', 'mieso', 'g', 600, '(?:udk~|udek|udzik~|podudz~|skrzydel~)(?: z kurczak~| kurczak~)?'],  ['kurczak_wedz', 'Kurczak wędzony (gotowy)', 'mieso', 'g', 150, '(?:gotow~ )?wedzon~ kurczak~'],
  ['szynka', 'Szynka / wędlina', 'mieso', 'g', 100, '(?:chud~ )?szyn(?:k|ek)~(?: z piersi kurczak~)?(?: konserwow~)?(?: w kostke)?|wedlin~|poledwic[aey] (?:sopock~|drobiow~|z indyka|wedzon~)'],
  ['kurczak', 'Pierś z kurczaka', 'mieso', 'g', 200, '(?:pokrojon~ )?pier~ z kurczak~(?: w przyprawie gyros)?|kurczak~|kurczec~'],
  ['kotlet_sojowy', 'Kotlety / burgery roślinne', 'gotowe', 'szt', 90, 'kotlet~ (?:sojow~|roslinn~|wege)|burger~ (?:roslinn~|wege|sojow~)'],
  ['burger', 'Burgery wołowe (gotowe kotlety)', 'mieso', 'szt', 113, 'burger~(?: wolow~)?'],  ['wolowina', 'Wołowina (mielona / gulaszowa)', 'mieso', 'g', 500, '(?:mies~ )?mielon~ wolow~|wolowin~(?: mielon~)?'],
  ['schab', 'Schab / wieprzowina', 'mieso', 'g', 500, 'schab~|karkow~|karcz(?:ek|ku|kiem)\\b|wieprzowin~|poledwicz~ wieprzow~'],
  ['indyk_mielony', 'Mięso mielone (indyk)', 'mieso', 'g', 400, 'mies~ mielon~(?: z indyka)?|mielon~ z indyka'],
  ['indyk', 'Indyk (polędwiczki / filet)', 'mieso', 'g', 200, 'poledwicz~(?: z indyka)?|indyk~'],
  ['losos_wedz', 'Łosoś wędzony', 'mieso', 'g', 100, '\\bloso~ wedzon~'],
  ['losos', 'Łosoś (filet)', 'mieso', 'g', 140, '(?:filet~ z )?\\bloso~'],
  ['paluszki_rybne', 'Paluszki rybne (mrożone)', 'mieso', 'g', 300, 'paluszk~ rybn~'],  ['dorsz', 'Ryba biała (dorsz / mintaj)', 'mieso', 'g', 400, '(?:filet~ z )?(?:dorsz~|mintaj~|mirun~)|ryb~ bial~'],
  ['makrela', 'Makrela wędzona', 'mieso', 'g', 200, '(?:wedzon~ )?makrel~(?: wedzon~)?'],
  ['tunczyk', 'Tuńczyk (puszka)', 'mieso', 'szt', 120, 'tunczyk~'],
  ['tatar', 'Tatar wołowy', 'mieso', 'g', 200, '(?:gotow~ )?tatar~(?: wolow~)?'],
  ['kabanosy', 'Kabanosy', 'mieso', 'g', 100, 'kabanos~(?: drobiow~)?'],
  ['parowki', 'Parówki', 'mieso', 'szt', 35, 'parowk~|parowek'],
  ['kielbasa', 'Kiełbasa', 'mieso', 'g', 300, 'kielbas~'],
  ['boczek', 'Boczek', 'mieso', 'g', 150, 'bocz(?:ek|ku|kiem)\\b'],
  ['pasztet', 'Pasztet', 'mieso', 'g', 150, 'pasztet~'],
  ['krewetki', 'Krewetki', 'mieso', 'g', 200, 'krewet~'],
  ['sledz', 'Śledzie (w oleju / marynowane)', 'mieso', 'g', 250, 'sledz~|sledzi~'],
  ['sardynki', 'Sardynki (puszka)', 'mieso', 'szt', 100, 'sardyn~'],  ['platki_jaglane', 'Płatki jaglane', 'zboza', 'g', 500, 'platk~ jaglan~'],
  ['kasza_jaglana', 'Kasza jaglana', 'zboza', 'g', 400, 'kasz~ jaglan~'],
  ['kasza_jeczmienna', 'Kasza jęczmienna / pęczak', 'zboza', 'g', 400, 'kasz~ jeczmienn~|kasz~ perlow~|peczak~'],
  ['quinoa', 'Komosa ryżowa (quinoa)', 'zboza', 'g', 250, 'komos~(?: ryzow~)?|quinoa'],
  ['platki_snd', 'Płatki śniadaniowe (kukurydziane / orkiszowe)', 'zboza', 'g', 500, 'platk~ (?:kukurydzian~|sniadaniow~|orkiszow~|zytni~|czekoladow~|pelnoziarnist~)|corn ?flakes'],  ['platki_owsiane', 'Płatki owsiane', 'zboza', 'g', 500, 'platk~ owsian~(?: blyskawiczn~| gorsk~)?|owsianka~'],
  ['granola', 'Granola / musli', 'zboza', 'g', 400, 'granol~(?: bez cukru)?|musli'],
  ['kasza_manna_got', 'Kasza manna gotowa (kubek)', 'gotowe', 'szt', 200, 'gotow~ kasz~ mann~(?: ze sklepu)?'],
  ['kasza_manna', 'Kasza manna', 'zboza', 'g', 500, 'kasz~ mann~(?: blyskawiczn~)?'],
  ['kasza_gryczana', 'Kasza gryczana', 'zboza', 'g', 100, 'kasz~ gryczan~'],
  ['kuskus', 'Kasza kuskus', 'zboza', 'g', 400, '(?:kasz~ )?kuskus~'],
  ['bulgur', 'Kasza bulgur', 'zboza', 'g', 400, '(?:kasz~ )?bulgur~'],
  ['wafle_kuk', 'Wafle kukurydziane', 'zboza', 'szt', 10, 'wafl~ kukurydzian~'],
  ['wafle_ryz', 'Wafle ryżowe', 'zboza', 'szt', 10, 'wafl~ ryzow~'],
  ['ryz', 'Ryż', 'zboza', 'g', 100, 'ryz(?:u|em|owi)?\\b(?: basmati| jasminow~| bialy| brazowy)?'],
  ['maka', 'Mąka', 'zboza', 'g', 1000, '\\bmak[aiey]\\b(?: (?:pszenn|owsian|orkiszow|pelnoziarnist|zytni)~)?'],
  ['makaron_ryz', 'Makaron ryżowy / noodle', 'zboza', 'g', 250, 'makaron~ (?:ryzow~|udon)|noodl~|udon'],  ['makaron', 'Makaron', 'zboza', 'g', 500, 'makaron~(?: penne| swiderki| spaghetti| lasagne)?'],
  ['pita', 'Chlebki pita', 'zboza', 'szt', 60, 'chlebk~ pita|\\bpit[ay]\\b'],
  ['chleb_tost', 'Chleb tostowy', 'zboza', 'szt', 30, 'chleb~ tostow~(?: pelnoziarnist~)?|\\btost(?:y|ow)\\b'],
  ['pieczywo_chrupkie', 'Pieczywo chrupkie', 'zboza', 'szt', 10, 'pieczyw~ chrupk~'],
  ['bajgle', 'Bajgle', 'zboza', 'szt', 85, 'bajgl~|bajgiel|bagel~'],
  ['croissant', 'Croissanty / rogaliki', 'zboza', 'szt', 60, 'croissant~|rogal~'],  ['chleb', 'Chleb (kromki)', 'zboza', 'szt', 35, 'chleb~(?: razow~| zytni~| pelnoziarnist~)?(?: na zakwasie)?'],
  ['bulki', 'Bułki (grahamki / kajzerki)', 'zboza', 'szt', 70, '\\bbul(?:k|ek|ec)~(?: grahamk~)?|grahamk~|kajzer~'],
  ['chalka', 'Chałka', 'zboza', 'szt', 40, 'chalk~'],
  ['bagietka', 'Bagietka', 'zboza', 'g', 250, 'bagiet~'],
  ['spod_pizza', 'Spód do pizzy', 'zboza', 'szt', 260, 'spod~ (?:do |od )?pizz~'],
  ['ciasto_franc', 'Ciasto francuskie', 'zboza', 'g', 275, 'ciast~ francusk~'],  ['tortilla', 'Tortille', 'zboza', 'szt', 60, '(?:plac~ )?tortill~(?: pelnoziarnist~)?'],
  ['grzanki', 'Grzanki', 'zboza', 'g', 100, 'grzan~'],
  ['gnocchi', 'Gnocchi', 'gotowe', 'g', 500, 'gnocchi'],
  ['tortellini', 'Tortellini / ravioli (gotowe)', 'gotowe', 'g', 250, 'tortellin~|ravioli'],
  ['kluski', 'Kluski śląskie / leniwe (gotowe)', 'gotowe', 'g', 500, 'klus(?:ki|ek|kami)? (?:slask~|leniw~)|leniw~(?: pierog~)?'],
  ['placki_ziem', 'Placki ziemniaczane (mrożone)', 'gotowe', 'g', 400, 'plack~ ziemniaczan~'],
  ['frytki', 'Frytki (mrożone)', 'gotowe', 'g', 750, 'frytk~|frytek'],
  ['zupka_instant', 'Zupka instant / ramen', 'gotowe', 'szt', 65, 'zupk~ (?:chinsk~|instant)|ramen'],
  ['pizza', 'Pizza mrożona', 'gotowe', 'szt', 350, 'pizz~(?: mrozon~)?'],
  ['lasagne', 'Lasagne / zapiekanka (gotowa)', 'gotowe', 'g', 400, 'lasagn~|lazani~'],
  ['bigos', 'Bigos (słoik)', 'gotowe', 'g', 500, 'bigos~'],
  ['golabki', 'Gołąbki (słoik / gotowe)', 'gotowe', 'g', 500, 'golab~'],
  ['salatka_gotowa', 'Sałatka gotowa (ze sklepu)', 'gotowe', 'g', 250, 'salatk~ (?:gotow~|ze sklepu|jarzynow~ ze sklepu|z makaronem ze sklepu)|gotow~ salatk~'],
  ['sushi', 'Sushi (zestaw)', 'gotowe', 'g', 300, 'sushi'],
  ['krokiety', 'Krokiety (gotowe)', 'gotowe', 'szt', 100, 'krokiet~'],
  ['falafel', 'Falafel (gotowy)', 'gotowe', 'g', 200, 'falafel~'],  ['nalesniki', 'Naleśniki (gotowe)', 'gotowe', 'szt', 60, '(?:gotow~ )?nalesnik~'],
  ['kopytka', 'Kopytka (gotowe)', 'gotowe', 'g', 500, '(?:gotow~ )?kopyt~(?: z lodowki)?'],
  ['pierogi', 'Pierogi (opakowanie)', 'gotowe', 'szt', 400, 'pierog~(?: z mies~)?'],
  ['fasolka_bret', 'Fasolka po bretońsku (słoik)', 'gotowe', 'g', 500, 'fasol~ po bretonsk~'],  ['bataty', 'Bataty', 'warzywa', 'g', 300, 'batat~'],
  ['cukinia', 'Cukinia', 'warzywa', 'szt', 300, 'cukini~'],
  ['pieczarki', 'Pieczarki / grzyby', 'warzywa', 'g', 250, 'pieczar~|grzyb~|boczniak~'],
  ['kapusta', 'Kapusta (biała / pekińska / kiszona)', 'warzywa', 'g', 500, 'kapust~'],
  ['kalafior', 'Kalafior', 'warzywa', 'g', 600, 'kalafior~'],
  ['warzywa_mroz', 'Warzywa mrożone (mieszanka)', 'warzywa', 'g', 450, 'mieszank~ warzyw~|mrozon~ warzyw~|warzyw~ mrozon~|warzyw~ na patelni~'],
  ['jarmuz', 'Jarmuż', 'warzywa', 'g', 150, 'jarmuz~'],
  ['baklazan', 'Bakłażan', 'warzywa', 'szt', 300, 'baklazan~'],
  ['seler', 'Seler (korzeń / naciowy)', 'warzywa', 'g', 500, 'seler~'],  ['brokul', 'Brokuł', 'warzywa', 'g', 400, 'brokul~(?: mrozon~)?'],
  ['surowka', 'Surówka z marchewki (gotowa)', 'warzywa', 'g', 200, '(?:gotow~ )?surowk~(?: z marchewki i jablka)?'],
  ['marchew', 'Marchew', 'warzywa', 'szt', 80, 'marchew~|marchw~'],
  ['ziemniaki', 'Ziemniaki', 'warzywa', 'g', 1000, 'ziemniak~|kartofl~|pyr[ay]\\b'],
  ['czosnek', 'Czosnek', 'przyprawy', 'szt', 5, 'czosn(?:ek|ku|kiem)\\b|zabk~ czosnku', true],
  ['buraczki', 'Buraczki (słoik)', 'warzywa', 'g', 400, '(?:gotow~ )?buracz~(?: ze sloika)?|burak~'],
  ['ogorek_kiszony', 'Ogórki kiszone', 'warzywa', 'szt', 60, 'ogor~ kiszon~|ogor~ malosoln~'],
  ['ogorek_konserw', 'Ogórki konserwowe', 'warzywa', 'szt', 40, 'ogor~ konserwow~'],
  ['ogorek', 'Ogórek zielony', 'warzywa', 'szt', 150, 'ogor(?:ek|ki|ka|kow|kiem)\\b(?: zielon~| swiez~)?'],
  ['pomidory_susz', 'Pomidory suszone', 'warzywa', 'g', 280, 'pomidor~ suszon~|suszon~ pomidor~'],  ['pomidory_puszka', 'Pomidory z puszki', 'warzywa', 'g', 400, 'pomidor~ (?:krojon~ )?(?:z puszki|w puszce)|pomidor~ krojon~|krojon~ pomidor~'],
  ['pomidor', 'Pomidory', 'warzywa', 'szt', 150, 'pomidor~(?: koktajlow~)?'],
  ['papryka', 'Papryka', 'warzywa', 'szt', 150, 'papry~(?: czerwon~| zolt~| zielon~)?'],
  ['salata', 'Sałata / miks sałat', 'warzywa', 'g', 100, '(?:miks~ )?salat(?:a|y|e|)\\b(?: lodow~| rzymsk~)?'],
  ['rukola', 'Rukola', 'warzywa', 'g', 100, 'rukol~'],
  ['szpinak', 'Szpinak', 'warzywa', 'g', 150, '(?:swiez~ )?szpinak~'],
  ['kukurydza', 'Kukurydza (puszka)', 'warzywa', 'g', 340, 'kukurydz~'],
  ['groszek', 'Groszek', 'warzywa', 'g', 400, 'groszk~|groszek'],
  ['fasolka_szp', 'Fasolka szparagowa', 'warzywa', 'g', 450, 'fasolk~ szparagow~'],
  ['szparagi', 'Szparagi', 'warzywa', 'g', 500, 'szparag~'],  ['soczewica', 'Soczewica (czerwona)', 'warzywa', 'g', 400, 'soczewic~'],
  ['tofu', 'Tofu', 'gotowe', 'g', 180, 'tofu'],
  ['fasola', 'Fasola (puszka)', 'warzywa', 'g', 400, 'fasol~(?: z puszki)?'],
  ['ciecierzyca', 'Ciecierzyca', 'warzywa', 'g', 400, 'ciecierzyc~(?: ze sloika)?'],
  ['awokado', 'Awokado', 'warzywa', 'szt', 150, 'awokado'],
  ['oliwki', 'Oliwki', 'gotowe', 'g', 150, 'oliwk~|oliwek'],
  ['hummus', 'Hummus', 'gotowe', 'g', 200, 'hummus~(?: klasyczn~)?'],
  ['pesto', 'Pesto', 'gotowe', 'g', 190, '(?:zielon~ )?pesto'],
  ['majonez', 'Majonez', 'gotowe', 'g', 400, 'majonez~(?: lekk~)?'],
  ['ketchup', 'Ketchup', 'przyprawy', 'g', 400, 'ketchup~', true],
  ['por', 'Por', 'warzywa', 'g', 250, '\\bpor(?:em|u)?\\b', true],  ['cebula', 'Cebula / cebulka', 'warzywa', 'szt', 100, 'cebul~', true],
  ['szczypiorek', 'Szczypiorek', 'przyprawy', 'g', 30, 'szczypior~', true],
  ['rzodkiewka', 'Rzodkiewka', 'warzywa', 'szt', 15, 'rzodkiew~', true],
  ['ziola', 'Zioła i przyprawy', 'przyprawy', 'g', 10, 'ziol~|przypraw~|\\bsol\\b|pieprz~|kurkum~|kumin~|\\bkmin~|oregano|tymian~|rozmaryn~|majeran~|lisc~ laurow~|ziel~ angielsk~|garam masala|chili w proszku|platk~ chili|galk~ muszkatolow~', true],
  ['natka', 'Świeże zioła (natka, koperek, bazylia)', 'przyprawy', 'g', 20, 'natk~(?: pietruszki)?|pietrusz~|koper(?:ek|ku|kiem)\\b|bazyli~|kolendr~|szalwi~|\\bmiet[aey]\\b|lubczyk~|estragon~', true],
  ['sos_bbq', 'Sos BBQ / teriyaki / słodko-kwaśny', 'przyprawy', 'g', 300, 'sos~ (?:bbq|barbecue|teriyaki|slodko-kwasn~)', true],
  ['sos_ostry', 'Sos ostry / sriracha', 'przyprawy', 'g', 200, 'sriracha|tabasco|sos~ ostr(?!yg)~|sos~ chili', true],
  ['ocet', 'Ocet (jabłkowy / balsamiczny)', 'przyprawy', 'ml', 500, 'oc(?:et|tu|tem)\\b(?: balsamiczn~| jablkow~| winn~)?', true],
  ['bulion', 'Bulion / kostka rosołowa', 'przyprawy', 'ml', 500, 'bulion~|kostk~ rosolow~', true],  ['sos_sojowy', 'Sos sojowy', 'przyprawy', 'ml', 150, 'sos~ sojow~', true],
  ['musztarda', 'Musztarda', 'przyprawy', 'g', 180, 'musztard~', true],
  ['curry', 'Curry / pasta curry', 'przyprawy', 'g', 50, '(?:past~ )?curry', true],
  ['imbir', 'Imbir', 'przyprawy', 'g', 30, 'imbir~', true],
  ['cynamon', 'Cynamon', 'przyprawy', 'g', 5, 'cynamon~', true],
  ['cytryna', 'Cytryna / limonka', 'przyprawy', 'szt', 100, '(?:sok~ z )?(?:cytryn~|limon~)', true],
  ['kawa', 'Kawa', 'przyprawy', 'g', 10, '\\bkaw[aeyą]\\b', true],
  ['daktyle', 'Daktyle / suszone owoce', 'owoce', 'g', 8, 'daktyl~|zurawin~|suszon~ (?:sliwk~|sliwek|morel~|fig~|mang~|owoc~)|(?:sliwk~|sliwek|morel~|fig~) suszon~'],
  ['mango', 'Mango', 'owoce', 'szt', 300, 'mango'],
  ['ananas', 'Ananas', 'owoce', 'g', 500, 'ananas~'],
  ['arbuz', 'Arbuz / melon', 'owoce', 'g', 1000, 'arbuz~|melon~'],
  ['sliwki', 'Śliwki', 'owoce', 'szt', 40, 'sliwk~|sliwek'],
  ['brzoskwinie', 'Brzoskwinie / nektarynki', 'owoce', 'szt', 150, 'brzoskwin~|nektaryn~'],
  ['wisnie', 'Wiśnie / czereśnie', 'owoce', 'g', 500, 'wisn~|wisien|czeresn~|czeresien'],
  ['grejpfrut', 'Grejpfrut', 'owoce', 'szt', 350, 'grejpfrut~'],  ['sok_pom', 'Sok pomarańczowy', 'owoce', 'ml', 1000, 'sok~ (?:100% )?pomarancz~'],
  ['pomarancza', 'Pomarańcze / mandarynki', 'owoce', 'szt', 180, 'pomarancz~|mandaryn~'],
  ['gruszka', 'Gruszki', 'owoce', 'szt', 180, 'grusz(?:ka|ki|ek|ke|kami)\\b'],
  ['banan', 'Banany', 'owoce', 'szt', 120, 'banan~'],
  ['jablko', 'Jabłka', 'owoce', 'szt', 180, 'jabl(?:ko|ka|ek|kiem|kami)\\b'],
  ['owoce_mroz', 'Owoce mrożone / leśne', 'owoce', 'g', 450, 'mrozon~ owoc~|owoc~ mrozon~|owoc~ lesn~'],
  ['maliny', 'Maliny', 'owoce', 'g', 125, 'malin~'],
  ['borowki', 'Borówki / jagody', 'owoce', 'g', 125, 'borow~|jagod~'],
  ['truskawki', 'Truskawki', 'owoce', 'g', 250, 'truskaw~'],
  ['kiwi', 'Kiwi', 'owoce', 'szt', 75, 'kiwi'],
  ['winogrona', 'Winogrona', 'owoce', 'g', 500, 'winogron~(?: bezpestkow~)?'],
  ['rodzynki', 'Rodzynki', 'owoce', 'g', 200, 'rodzyn~(?: sultansk~)?'],
  ['cukier', 'Cukier / słodzik', 'slodkie', 'g', 1000, '(?<!bez )(?:\\bcukier\\b|\\bcukr(?:u|em)\\b)|ksylitol~|erytrytol~|slodzik~', true],
  ['syrop', 'Syrop klonowy / daktylowy', 'slodkie', 'g', 250, 'syrop~(?: klonow~| daktylow~| z agawy)?'],
  ['krem_czek', 'Krem czekoladowo-orzechowy', 'slodkie', 'g', 350, 'krem~ (?:czekoladow~|orzechow~|kakaow~)|nutell~'],
  ['budyn', 'Budyń (w proszku)', 'slodkie', 'szt', 40, 'budyn~'],  ['dzem', 'Dżem 100%', 'slodkie', 'g', 280, 'dzem~(?: 100%)?|konfitur~|marmolad~|powidl~'],
  ['miod', 'Miód', 'slodkie', 'g', 400, 'miod~(?: wielokwiatow~)?'],
  ['czekolada', 'Gorzka czekolada', 'slodkie', 'g', 100, '(?:pokruszon~ )?(?:gorzk~ )?czekolad~(?: 70%)?'],
  ['kakao', 'Kakao', 'slodkie', 'g', 150, '(?:gorzk~ )?kakao'],
  ['orzeszki', 'Orzeszki ziemne', 'orzechy', 'g', 200, 'orzeszk~|orzesz~ ziemn~|fistaszk~'],
  ['pistacje', 'Pistacje', 'orzechy', 'g', 100, 'pistacj~'],
  ['tahini', 'Tahini (pasta sezamowa)', 'orzechy', 'g', 250, 'tahin~|past~ sezamow~'],
  ['sezam', 'Sezam', 'orzechy', 'g', 100, 'sezam~'],  ['orzechy', 'Orzechy (włoskie / mieszane)', 'orzechy', 'g', 200, 'orzech~(?: wlosk~| laskow~)?'],
  ['migdaly', 'Migdały', 'orzechy', 'g', 100, 'migdal~(?: w platkach)?'],
  ['nerkowce', 'Nerkowce', 'orzechy', 'g', 100, 'nerkowc~'],
  ['mieszanka', 'Mieszanka studencka', 'orzechy', 'g', 200, 'mieszank~ studenck~'],
  ['pestki_dyni', 'Pestki dyni', 'orzechy', 'g', 100, 'pest~ dyni'],
  ['slonecznik', 'Słonecznik łuskany', 'orzechy', 'g', 100, '(?:luskan~ )?slonecznik~'],
  ['chia', 'Nasiona chia', 'orzechy', 'g', 200, '(?:nasion~ )?chia'],
  ['siemie', 'Siemię lniane', 'orzechy', 'g', 250, '(?:mielon~ )?siemi~ lnian~'],
  ['kokos', 'Wiórki kokosowe', 'orzechy', 'g', 200, 'wiork~ kokosow~'],
  ['oliwa', 'Oliwa / olej', 'orzechy', 'ml', 500, 'oliw~(?: extra virgin)?|olej~'],
  ['wpc', 'Odżywka białkowa (WPC)', 'suple', 'g', 30, '(?:odzywk~ )?wpc(?: czekoladow~| waniliow~)?|odzywk~ bialkow~|bialk~ w proszku'],
  ['gainer', 'Gainer (odżywka na masę)', 'suple', 'g', 100, 'gainer~'],  ['baton', 'Baton proteinowy', 'suple', 'szt', 50, 'baton~(?: proteinow~)?'],
  ['dynia', 'Dynia', 'warzywa', 'g', 1000, '\\bdyni(?:a|e)?\\b'],
  /* --- Nowe produkty --- */
  ['stek', 'Stek / polędwica wołowa', 'mieso', 'g', 250, 'stek~(?: wolow~)?|antrykot~|rostbef~|ligaw~|poledwic~ wolow~'],
  ['kaczka', 'Kaczka (pierś / udko)', 'mieso', 'g', 300, 'kaczk~|kaczek'],
  ['watrobka', 'Wątróbka drobiowa', 'mieso', 'g', 400, 'watrob~'],
  ['zeberka', 'Żeberka', 'mieso', 'g', 600, 'zeber~'],
  ['jagniecina', 'Jagnięcina', 'mieso', 'g', 400, 'jagniec~|baranin~'],
  ['pstrag', 'Pstrąg', 'mieso', 'g', 300, 'pstrag~'],
  ['ryba_inna', 'Ryba (tilapia / morszczuk / panga)', 'mieso', 'g', 400, 'tilapi~|morszczuk~|\\bpang[aiey]\\b|halibut~|sandacz~'],
  ['szprotki', 'Szprotki', 'mieso', 'g', 170, 'szprot~'],
  ['mule', 'Małże / mule', 'mieso', 'g', 500, '\\bmul(?:e|i|ami)\\b|malz~'],
  ['kalmary', 'Kalmary / ośmiornica', 'mieso', 'g', 300, 'kalmar~|osmiornic~'],
  ['surimi', 'Paluszki krabowe (surimi)', 'mieso', 'g', 200, 'surimi|paluszk~ krabow~'],
  ['platki_inne', 'Płatki gryczane / ryżowe / jęczmienne', 'zboza', 'g', 400, 'platk~ (?:gryczan~|ryzow~|jeczmienn~|amarantus~)'],
  ['amarantus', 'Amarantus (ekspandowany)', 'zboza', 'g', 200, '(?:ekspandowan~ )?amarantus~'],
  ['otreby', 'Otręby (owsiane / pszenne)', 'zboza', 'g', 300, 'otreb~|otrab~'],
  ['pumpernikiel', 'Pumpernikiel', 'zboza', 'szt', 50, 'pumpernik~'],
  ['krakersy', 'Krakersy / paluszki słone', 'zboza', 'g', 150, 'krakers~|precel~|paluszk~ (?:slon~|z sola)'],
  ['naan', 'Chlebek naan', 'zboza', 'szt', 90, '\\bnaan~'],
  ['brukselka', 'Brukselka', 'warzywa', 'g', 450, 'brukselk~'],
  ['kalarepa', 'Kalarepa', 'warzywa', 'szt', 250, 'kalarep~'],
  ['pak_choi', 'Pak choi', 'warzywa', 'g', 250, 'pak ?choi|bok ?choy'],
  ['roszponka', 'Roszponka', 'warzywa', 'g', 100, 'roszponk~'],
  ['kielki', 'Kiełki', 'warzywa', 'g', 50, 'kielk~'],
  ['edamame', 'Edamame (fasolka sojowa)', 'warzywa', 'g', 300, 'edamame'],
  ['bob', 'Bób', 'warzywa', 'g', 400, '\\bbob(?:u|em)?\\b'],
  ['karczochy', 'Karczochy (słoik)', 'warzywa', 'g', 280, 'karczoch~'],
  ['pasternak', 'Pasternak', 'warzywa', 'szt', 120, 'pasternak~'],
  ['fenkul', 'Koper włoski (fenkuł)', 'warzywa', 'szt', 250, 'fenkul~|koper~ wlosk~'],
  ['kimchi', 'Kimchi', 'warzywa', 'g', 300, 'kimchi'],
  ['rabarbar', 'Rabarbar', 'warzywa', 'g', 300, 'rabarbar~'],
  ['kurki', 'Kurki / grzyby leśne', 'warzywa', 'g', 200, 'kurk(?:i|ami|ach)\\b|\\bkurek\\b'],
  ['wloszczyzna', 'Włoszczyzna (warzywa na zupę)', 'warzywa', 'g', 600, 'wloszczyzn~'],
  ['kapary', 'Kapary', 'przyprawy', 'g', 100, '\\bkapar~', true],
  ['chrzan', 'Chrzan', 'przyprawy', 'g', 180, 'chrzan~', true],
  ['rzezucha', 'Rzeżucha', 'przyprawy', 'g', 20, 'rzezuch~', true],
  ['granat', 'Granat', 'owoce', 'szt', 300, 'granat~'],
  ['porzeczki', 'Porzeczki', 'owoce', 'g', 250, 'porzecz~'],
  ['jezyny', 'Jeżyny', 'owoce', 'g', 125, 'jezyn~'],
  ['figi', 'Figi (świeże)', 'owoce', 'szt', 50, '\\bfig(?:a|i|ami|e)?\\b'],
  ['morele', 'Morele', 'owoce', 'szt', 40, '\\bmorel~'],
  ['marakuja', 'Marakuja', 'owoce', 'szt', 30, 'marakuj~|marakui'],
  ['papaja', 'Papaja', 'owoce', 'g', 400, 'papaj~|papai'],
  ['agrest', 'Agrest', 'owoce', 'g', 250, 'agrest~'],
  ['kaki', 'Kaki (persymona)', 'owoce', 'szt', 200, '\\bkaki\\b|persymon~'],
  ['pomelo', 'Pomelo', 'owoce', 'g', 800, 'pomelo'],
  ['mus_owoc', 'Mus owocowy (tubka / słoik)', 'owoce', 'g', 100, 'mus~ (?:owocow~|jablkow~|z jablek)|musik~'],
  ['woda_kokosowa', 'Woda kokosowa', 'owoce', 'ml', 330, 'wod~ kokosow~'],
  ['mak', 'Mak', 'orzechy', 'g', 200, '\\bmak(?:u|iem)?\\b'],
  ['konopie', 'Nasiona konopi (łuskane)', 'orzechy', 'g', 200, 'konop~'],
  ['smalec', 'Smalec', 'orzechy', 'g', 200, 'smal(?:ec|cu|cem)\\b'],
  ['lody', 'Lody', 'slodkie', 'g', 500, '\\blod(?:y|ow|ami)\\b'],
  ['galaretka', 'Galaretka', 'slodkie', 'g', 300, 'galaret~'],
  ['ciastka', 'Ciastka / herbatniki / biszkopty', 'slodkie', 'g', 200, '\\bciast(?:ka|ek|kami)\\b|ciasteczk~|herbatnik~|biszkopt~'],
  ['chalwa', 'Chałwa', 'slodkie', 'g', 100, 'chalw~'],
  ['zelki', 'Żelki', 'slodkie', 'g', 100, 'zelk~|zelek'],
  ['kisiel', 'Kisiel', 'slodkie', 'szt', 40, 'kisiel~|kislu'],
  ['wanilia', 'Wanilia / ekstrakt waniliowy', 'przyprawy', 'g', 10, 'wanili[ai]\\b|ekstrakt~ waniliow~', true],
  ['proszek', 'Proszek do pieczenia / soda', 'przyprawy', 'g', 30, 'prosz(?:ek|ku|kiem) do pieczenia|sod~ oczyszczon~', true],
  ['sos_azjatycki', 'Sos rybny / hoisin / ostrygowy', 'przyprawy', 'ml', 150, 'sos~ (?:rybn~|hoisin|ostrygow~)', true],
  ['miso', 'Pasta miso', 'przyprawy', 'g', 200, '(?:past~ )?\\bmiso\\b', true],
  ['herbata', 'Herbata', 'przyprawy', 'g', 50, 'herbat~', true],
  ['matcha', 'Matcha', 'przyprawy', 'g', 30, 'match[ay]', true],
  ['kolagen', 'Kolagen', 'suple', 'g', 10, 'kolagen~'],
  ['carbo', 'Odżywka węglowodanowa (carbo)', 'suple', 'g', 50, '\\bcarbo\\b|vitargo|maltodekstryn~'],
  ['kreatyna', 'Kreatyna', 'suple', 'g', 5, 'kreatyn~', true],
  ['tempeh', 'Tempeh', 'gotowe', 'g', 200, 'tempeh'],
  ['seitan', 'Seitan', 'gotowe', 'g', 200, 'seitan~'],
  ['soja_granulat', 'Granulat sojowy / mięso sojowe', 'gotowe', 'g', 100, 'granulat~ sojow~|mies~ sojow~|kostk~ sojow~|soj~ teksturyzowan~'],
  ['gyoza', 'Pierożki azjatyckie (gyoza)', 'gotowe', 'g', 400, 'gyoz~|pierozk~ (?:azjatyck~|gyoza)|dim ?sum'],
  ['sajgonki', 'Sajgonki (mrożone)', 'gotowe', 'g', 300, 'sajgon~|spring roll~'],
  ['pyzy', 'Pyzy / knedle (gotowe)', 'gotowe', 'g', 500, '\\bpyz(?:y|ami|om)?\\b|knedl~'],
  ['rosol', 'Rosół (domowy / gotowy)', 'gotowe', 'ml', 500, '\\brosol(?:u|em|ek|ku)?\\b'],
  ['guacamole', 'Guacamole', 'gotowe', 'g', 200, 'guacamole'],
  ['tzatziki', 'Tzatziki', 'gotowe', 'g', 200, 'tzatziki|tzatzyk~|cacyk~'],
  ['ajvar', 'Ajvar (pasta paprykowa)', 'gotowe', 'g', 300, 'ajvar~'],
  ['popcorn', 'Popcorn', 'gotowe', 'g', 100, 'popcorn~'],
  ['gofry', 'Gofry (gotowe / mrożone)', 'gotowe', 'szt', 60, 'gofr~']
];

/* Wartości odżywcze na 100 g (lub 100 ml): [kcal, białko, węglowodany, tłuszcz, typowa porcja w g, gdy przepis nie podaje ilości].
   Przybliżone wartości z popularnych tabel – wystarczą do planowania. */
const ING_NUTR = {
  jogurt_prot: [60, 10, 4, 0.3, 200], skyr_pitny: [62, 8, 6.5, 0.3, 330], skyr: [64, 11, 4, 0.2, 150], serek_wiejski: [92, 11.5, 2.5, 4, 200],
  almette: [215, 6, 3, 20, 30], twarog: [133, 18, 3.5, 5, 125], mozzarella: [240, 18, 1, 18, 60], feta: [250, 14, 1, 21, 50],
  parmezan: [390, 33, 0, 28, 10], drozdzowka: [360, 8, 50, 14, 90], maslanka: [38, 3.4, 4.7, 0.5, 250], maslo_orz: [610, 25, 15, 50, 15],
  maslo: [740, 0.7, 0.7, 82, 10], kefir: [50, 3.4, 4.5, 2, 250], smietana: [185, 2.6, 3.6, 18, 30], jajka: [140, 12.5, 0.6, 9.7, 120],
  passata: [32, 1.5, 5.5, 0.2, 150], zupa_pom: [45, 1, 6.5, 1.6, 300], sos_sloik: [60, 1.5, 9, 2, 150], sos_czosnkowy: [150, 2.5, 6, 13, 30],
  jogurt: [65, 4.5, 6, 2.5, 150], mleko_kokosowe: [170, 1.5, 3, 17, 100], mleko: [50, 3.3, 4.8, 2, 250], ser_zolty: [350, 25, 0.5, 27, 30],
  kurczak_wedz: [150, 23, 1, 6, 100], szynka: [105, 19, 2, 2.5, 50], kurczak: [110, 23, 0, 1.5, 150], wolowina: [185, 20, 0, 11.5, 150],
  schab: [150, 21, 0, 7, 150], indyk_mielony: [150, 19, 0, 8, 150], indyk: [105, 23, 0, 1.2, 150], losos_wedz: [180, 22, 0, 10, 50],
  losos: [200, 20, 0, 13, 125], dorsz: [80, 18, 0, 0.7, 150], makrela: [250, 20, 0, 19, 80], tunczyk: [110, 25, 0, 1, 120],
  tatar: [130, 21, 0, 5, 150], kabanosy: [280, 25, 1, 19, 50], platki_jaglane: [360, 11, 70, 3.5, 50], kasza_jaglana: [350, 11, 69, 3, 70],
  kasza_jeczmienna: [340, 10, 70, 2, 70], quinoa: [370, 14, 58, 6, 60], platki_owsiane: [370, 13, 60, 7, 60], granola: [440, 9, 62, 17, 50],
  kasza_manna_got: [100, 3.5, 16, 2.5, 200], kasza_manna: [350, 10, 73, 1, 50], kasza_gryczana: [340, 13, 70, 2.7, 70], kuskus: [360, 12.5, 72, 1.5, 70],
  bulgur: [340, 12, 70, 1.5, 70], wafle_kuk: [380, 8, 80, 2.5, 20], wafle_ryz: [385, 8, 80, 3, 20], ryz: [350, 7, 78, 0.7, 80],
  maka: [345, 10, 72, 1.2, 50], makaron: [355, 12.5, 71, 1.5, 90], pita: [270, 9, 55, 1.2, 60], chleb_tost: [260, 9, 47, 3.5, 60],
  chleb: [240, 7, 45, 2.5, 70], bulki: [260, 9, 50, 3, 70], chalka: [330, 8, 55, 8, 40], bagietka: [270, 9, 55, 1.5, 80],
  tortilla: [300, 8.5, 50, 7, 60], grzanki: [420, 10, 70, 11, 20], nalesniki: [200, 7, 28, 6, 120], kopytka: [160, 4, 33, 1, 250],
  pierogi: [210, 8, 30, 6, 250], bataty: [86, 1.6, 18, 0.1, 200], cukinia: [17, 1.2, 2.5, 0.3, 150], pieczarki: [22, 3, 1.5, 0.3, 100],
  kapusta: [25, 1.3, 4.5, 0.1, 150], kalafior: [25, 2, 3, 0.3, 150], warzywa_mroz: [50, 2.5, 7, 1, 200], brokul: [34, 2.8, 4.5, 0.4, 150],
  surowka: [50, 0.8, 9, 1.5, 100], marchew: [41, 0.9, 8, 0.2, 80], ziemniaki: [77, 2, 17, 0.1, 250], czosnek: [150, 6, 30, 0.5, 5],
  buraczki: [45, 1.2, 9, 0.1, 100], ogorek_kiszony: [12, 0.5, 2, 0.1, 60], ogorek_konserw: [30, 0.5, 6, 0.1, 40], ogorek: [15, 0.7, 3, 0.1, 100],
  pomidory_puszka: [22, 1.1, 3.8, 0.2, 200], pomidor: [18, 0.9, 3.5, 0.2, 150], papryka: [30, 1, 6, 0.3, 100], salata: [15, 1.3, 2.5, 0.2, 50],
  rukola: [25, 2.6, 3.7, 0.7, 30], szpinak: [23, 2.9, 3.6, 0.4, 50], kukurydza: [85, 3, 16, 1.2, 80], groszek: [75, 5, 12, 0.4, 80],
  fasolka_szp: [30, 2, 4, 0.2, 150], soczewica: [330, 24, 50, 1.5, 60], tofu: [120, 13, 2, 7, 100], fasola: [95, 7, 15, 0.5, 120],
  ciecierzyca: [120, 7, 16, 2.5, 120], awokado: [160, 2, 2, 15, 75], hummus: [290, 7, 13, 23, 50], pesto: [460, 5, 5, 46, 20],
  majonez: [450, 1, 4, 48, 15], oliwki: [140, 1, 1, 14, 30], ketchup: [110, 1.5, 25, 0.2, 15], cebula: [40, 1.1, 9, 0.1, 50],
  szczypiorek: [30, 3, 4, 0.7, 5], rzodkiewka: [16, 0.7, 3.4, 0.1, 50], ziola: [0, 0, 0, 0, 0], natka: [40, 3, 6, 0.8, 5],
  sos_sojowy: [60, 8, 6, 0, 10], musztarda: [120, 6, 8, 6, 10], curry: [300, 12, 25, 14, 3], imbir: [80, 1.8, 16, 0.8, 5],
  cynamon: [250, 4, 50, 1, 2], cytryna: [30, 1, 6, 0.3, 10], kawa: [2, 0.1, 0, 0, 0], sok_pom: [45, 0.7, 10, 0.2, 250],
  pomarancza: [47, 0.9, 10, 0.1, 180], gruszka: [57, 0.4, 13, 0.1, 180], banan: [90, 1.1, 21, 0.3, 120], jablko: [52, 0.3, 12, 0.2, 180],
  owoce_mroz: [45, 0.8, 9, 0.3, 100], maliny: [50, 1.2, 5.5, 0.6, 100], borowki: [57, 0.7, 12, 0.3, 100], truskawki: [32, 0.7, 6, 0.3, 150],
  kiwi: [60, 1.1, 12, 0.5, 75], winogrona: [70, 0.7, 16, 0.2, 100], rodzynki: [300, 3, 70, 0.5, 20], dzem: [170, 0.5, 40, 0.2, 20],
  miod: [330, 0.3, 82, 0, 15], czekolada: [580, 8, 33, 43, 20], kakao: [350, 20, 12, 11, 5], orzechy: [650, 15, 7, 65, 30],
  migdaly: [600, 21, 9, 50, 30], nerkowce: [580, 18, 30, 44, 30], mieszanka: [480, 13, 45, 28, 40], pestki_dyni: [570, 30, 5, 49, 20],
  slonecznik: [600, 21, 11, 51, 20], chia: [490, 17, 8, 31, 15], siemie: [530, 18, 2, 42, 10], kokos: [660, 6.5, 7, 63, 10],
  oliwa: [820, 0, 0, 92, 10], wpc: [390, 75, 8, 6, 30], baton: [370, 33, 33, 13, 50],
  ser_topiony: [250, 12, 6, 20, 40], halloumi: [320, 22, 2, 25, 100], serek_homo: [110, 8, 13, 3, 150], ricotta: [150, 9, 3.5, 11, 60],
  mleko_roslinne: [45, 1.5, 6, 1.5, 250], napoj_prot: [60, 8.5, 5, 0.8, 330], pudding_prot: [80, 10, 7, 1.5, 200],
  kurczak_got: [190, 26, 0.5, 9.5, 150], nuggetsy: [250, 15, 17, 13, 150], udka: [150, 14, 0, 10.5, 300], kotlet_sojowy: [210, 15, 12, 11, 180],
  burger: [240, 18, 1, 18, 226], paluszki_rybne: [200, 12, 18, 9, 150], parowki: [250, 12, 2, 22, 105], kielbasa: [300, 15, 1.5, 26, 100],
  boczek: [450, 13, 0, 45, 30], pasztet: [280, 12, 6, 23, 50], krewetki: [85, 18, 1, 1, 150], sledz: [230, 14, 3, 18, 100],
  sardynki: [210, 24, 0, 13, 100], platki_snd: [375, 8, 80, 2, 50], pieczywo_chrupkie: [370, 10, 70, 3, 30], bajgle: [260, 10, 50, 1.5, 85],
  croissant: [400, 8, 45, 21, 60], spod_pizza: [280, 8, 52, 4.5, 130], ciasto_franc: [380, 6, 38, 23, 70], makaron_ryz: [360, 6, 80, 0.8, 80],
  gnocchi: [150, 3.5, 32, 0.5, 250], tortellini: [270, 11, 40, 7, 250], kluski: [170, 5, 32, 2, 250], placki_ziem: [200, 4, 25, 9, 200],
  frytki: [150, 2.5, 24, 5, 200], zupka_instant: [450, 9, 60, 19, 65], pizza: [240, 10, 30, 9, 350], lasagne: [150, 7, 13, 7.5, 400],
  bigos: [100, 6, 5, 6.5, 300], golabki: [110, 5.5, 9, 6, 300], salatka_gotowa: [150, 4, 12, 9.5, 250], sushi: [150, 6, 28, 2, 300],
  krokiety: [230, 8, 25, 11, 200], falafel: [330, 13, 31, 18, 120], koncentrat: [100, 4.5, 18, 0.5, 20], zupa_gotowa: [50, 2, 6, 2, 400],
  fasolka_bret: [110, 6.5, 11, 4.5, 300], jarmuz: [50, 4, 5, 1, 50], baklazan: [25, 1, 6, 0.2, 150], seler: [20, 1.2, 4, 0.2, 100],
  pomidory_susz: [210, 5, 25, 11, 30], szparagi: [20, 2.2, 3.9, 0.1, 150], por: [30, 1.5, 6, 0.3, 50], sos_bbq: [150, 1, 33, 0.5, 20],
  sos_ostry: [100, 1.5, 20, 1, 5], ocet: [20, 0, 1, 0, 10], bulion: [8, 0.5, 0.5, 0.5, 250], daktyle: [290, 2.5, 70, 0.4, 30],
  mango: [60, 0.8, 15, 0.4, 150], ananas: [50, 0.5, 12, 0.1, 150], arbuz: [30, 0.6, 7.5, 0.2, 300], sliwki: [46, 0.7, 11, 0.3, 120],
  brzoskwinie: [40, 0.9, 9.5, 0.3, 150], wisnie: [55, 1, 12, 0.3, 120], grejpfrut: [40, 0.8, 9, 0.1, 300], cukier: [400, 0, 100, 0, 5],
  syrop: [260, 0, 67, 0, 15], krem_czek: [540, 6, 57, 31, 15], budyn: [370, 0.5, 90, 0.5, 40], orzeszki: [590, 26, 16, 49, 30],
  pistacje: [570, 20, 28, 45, 30], tahini: [600, 17, 10, 54, 15], sezam: [570, 18, 12, 50, 10], gainer: [380, 20, 70, 3, 100],
  dynia: [30, 1, 7, 0.1, 200],
  // nowe produkty
  bulka_hamburger: [270, 9, 48, 4.5, 75], bulka_tarta: [350, 12, 72, 2, 20], brioszka: [350, 8, 50, 13, 60], maslo_migdal: [610, 21, 19, 53, 15],
  orzechy_braz: [660, 14, 12, 67, 20], pekan: [690, 9, 14, 72, 30], makadamia: [720, 8, 14, 76, 30], kajmak: [330, 7, 55, 9, 20],
  mleko_prot: [60, 6, 5, 1.5, 500], mleko_zsiadle: [60, 3.2, 4.5, 2, 250], jogurt_pitny: [75, 3, 11, 1.5, 250], jogurt_kokosowy: [90, 1, 7, 6.5, 150],
  bialko_jaj: [48, 11, 0.7, 0.2, 150], serek_prot: [75, 11, 5, 1.5, 200], cheddar: [400, 25, 1, 33, 30], ser_plesniowy: [320, 20, 0.5, 27, 40],
  ser_kozi: [300, 19, 1.5, 24, 40], oscypek: [330, 23, 2, 26, 40], burrata: [260, 14, 2, 22, 60], mascarpone: [430, 5, 4, 44, 30],
  sok_warzywny: [25, 1, 5, 0.1, 300], sok_owoc: [46, 0.2, 11, 0.1, 250], fasola_sos: [80, 4.7, 13, 0.4, 200], sos_pom: [50, 1.5, 8, 1.5, 150],
  salsa: [35, 1.5, 7, 0.2, 50], papryka_przyprawa: [0, 0, 0, 0, 0], papryka_sloik: [30, 1, 5, 0.5, 100], chili: [40, 2, 9, 0.4, 10],
  cebula_prazona: [600, 6, 40, 45, 10], nachos: [490, 7, 60, 24, 40], chipsy: [530, 6, 52, 33, 30], chrupki: [400, 8, 80, 4, 30],
  kurczak_mielony: [140, 18, 0, 7.5, 150], mielone_wp: [260, 17, 0, 21, 150], prosciutto: [250, 26, 0, 16, 30], kebab: [215, 17, 4, 15, 150],
  makaron_straczkowy: [340, 24, 50, 2.5, 80], polenta: [360, 8, 78, 1.5, 70], kasza_orkiszowa: [340, 13, 65, 2.5, 70], baton_musli: [420, 6, 65, 15, 25],
  izolat: [370, 88, 2, 1, 30], kazeina: [360, 80, 5, 1.5, 30], bialko_roslinne: [380, 75, 5, 7, 30], goji: [350, 14, 77, 0.4, 15],
  wafelek: [520, 6, 60, 28, 30], sernik: [280, 8, 25, 16, 100], stek: [200, 26, 0, 10, 200], kaczka: [200, 19, 0, 13, 200],
  watrobka: [135, 20, 4, 4, 150], zeberka: [290, 17, 0, 24, 250], jagniecina: [230, 18, 0, 17, 150], pstrag: [140, 20, 0, 6.5, 150],
  ryba_inna: [95, 19, 0, 1.8, 150], szprotki: [230, 18, 0, 17, 100], mule: [86, 12, 4, 2.2, 200], kalmary: [92, 16, 3, 1.4, 150],
  surimi: [95, 8, 14, 0.5, 100], platki_inne: [355, 10, 75, 2, 50], amarantus: [370, 14, 65, 7, 30], otreby: [340, 16, 62, 7, 20],
  pumpernikiel: [200, 5, 40, 1.5, 100], krakersy: [430, 10, 70, 12, 30], naan: [290, 9, 50, 6, 90], brukselka: [43, 3.4, 9, 0.3, 150],
  kalarepa: [27, 1.7, 6, 0.1, 150], pak_choi: [13, 1.5, 2, 0.2, 150], roszponka: [21, 2, 3.6, 0.4, 50], kielki: [30, 3, 4, 0.5, 30],
  edamame: [120, 11, 9, 5, 100], bob: [75, 7, 10, 0.5, 150], karczochy: [47, 3.3, 11, 0.2, 100], pasternak: [75, 1.2, 18, 0.3, 100],
  fenkul: [31, 1.2, 7, 0.2, 100], kimchi: [25, 2, 4, 0.5, 100], rabarbar: [21, 0.9, 4.5, 0.2, 100], kurki: [20, 1.5, 2, 0.5, 100],
  wloszczyzna: [35, 1.2, 7, 0.2, 300], kapary: [23, 2.4, 5, 0.9, 10], chrzan: [70, 1.4, 14, 0.5, 10], rzezucha: [32, 2.6, 5.5, 0.7, 10],
  granat: [83, 1.7, 19, 1.2, 100], porzeczki: [45, 1, 10, 0.2, 100], jezyny: [43, 1.4, 10, 0.5, 100], figi: [74, 0.8, 19, 0.3, 100],
  morele: [48, 1.4, 11, 0.4, 120], marakuja: [97, 2.2, 23, 0.7, 30], papaja: [43, 0.5, 11, 0.3, 150], agrest: [44, 0.9, 10, 0.6, 100],
  kaki: [70, 0.6, 18, 0.2, 200], pomelo: [38, 0.8, 9.6, 0, 300], mus_owoc: [65, 0.4, 15, 0.2, 100], woda_kokosowa: [19, 0.7, 3.7, 0.2, 330],
  mak: [520, 18, 28, 42, 10], konopie: [550, 31, 9, 49, 15], smalec: [900, 0, 0, 99.5, 10], lody: [210, 4, 24, 11, 100],
  galaretka: [60, 1.5, 14, 0, 150], ciastka: [460, 6, 68, 18, 30], chalwa: [520, 13, 52, 30, 30], zelki: [340, 6, 77, 0.2, 30],
  kisiel: [370, 0, 92, 0, 40], wanilia: [0, 0, 0, 0, 0], proszek: [0, 0, 0, 0, 0], sos_azjatycki: [110, 2, 22, 1, 15],
  miso: [200, 12, 26, 6, 15], herbata: [0, 0, 0, 0, 0], matcha: [320, 30, 39, 5, 2], kolagen: [360, 90, 0, 0, 10],
  carbo: [380, 0, 95, 0, 50], kreatyna: [0, 0, 0, 0, 5], tempeh: [190, 19, 9, 11, 100], seitan: [140, 25, 6, 2, 100],
  soja_granulat: [330, 50, 20, 1, 50], gyoza: [200, 8, 28, 6, 250], sajgonki: [220, 6, 26, 10, 200], pyzy: [180, 4, 35, 2.5, 250],
  rosol: [30, 2, 1.5, 1.5, 400], guacamole: [160, 2, 8, 14, 50], tzatziki: [90, 4, 4, 6.5, 50], ajvar: [90, 1.5, 9, 5.5, 50],
  popcorn: [400, 11, 65, 10, 30], gofry: [300, 7, 40, 12, 120]
};

const DIACRITICS = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
function plain(s) {
  return String(s || '').toLowerCase().replace(/[ąćęłńóśźż]/g, ch => DIACRITICS[ch]);
}

const Ingredients = (() => {
  let list = [];
  let byId = {};

  function compile(pattern) {
    const src = pattern.replace(/~/g, '[^\\s\\/+,;]*');
    return new RegExp(src, 'gi');
  }

  function build(custom) {
    list = ING_RAW.map(([id, name, cat, unit, pieceG, pattern, optional]) => ({ id, name, cat, unit, pieceG, optional: !!optional, re: compile(pattern) }));
    for (const c of custom || []) {
      const p = plain(c.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const words = p.split(/\s+/).filter(Boolean).map(w => (w.length > 5 ? w.slice(0, w.length - 2) + '~' : w + '~'));
      list.unshift({ id: c.id, name: c.name, cat: 'wlasne', unit: c.unit || 'g', pieceG: c.pieceG || 100, optional: false, custom: true, nutr: c.nutr || null, re: compile(words.join(' ')) });
    }
    byId = Object.fromEntries(list.map(i => [i.id, i]));
  }

  const UNIT_WORDS = [
    [/^lyzecz/, 5, 'g'], [/^lyz/, 15, 'g'], [/^garsc/, 30, 'g'], [/^kostk/, 5, 'g'],
    [/^szklank/, 250, 'ml'], [/^kub/, 250, 'ml'], [/^plaster|^plastr/, 20, 'g']
  ];

  function parseQty(gap) {
    const g = plain(gap).replace(/[–—]/g, ' ').replace(/½/g, ' pol ');
    const mw = [...g.matchAll(/(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l)(?![a-z])/g)].pop();
    if (mw) {
      let v = parseFloat(mw[1].replace(',', '.'));
      let u = mw[2];
      if (u === 'kg') { v *= 1000; u = 'g'; }
      if (u === 'l') { v *= 1000; u = 'ml'; }
      return { qty: v, unit: u };
    }
    let n = null;
    let rest = g;
    const mc = [...g.matchAll(/(\d+(?:[.,]\d+)?)\s*x?/g)].pop();
    if (mc) { n = parseFloat(mc[1].replace(',', '.')); rest = g.slice(mc.index + mc[0].length); }
    else if (/\bpol\b|\bpolowa\b|\bpolowk/.test(g)) { n = 0.5; rest = g.slice(g.search(/\bpol/) + 3); }
    const words = rest.trim().split(/\s+/).filter(Boolean);
    for (const w of words) {
      const uw = UNIT_WORDS.find(([re]) => re.test(w));
      if (uw) return { qty: (n == null ? 1 : n) * uw[1], unit: uw[2] };
    }
    if (n != null) return { qty: n, unit: 'szt' };
    return { qty: null, unit: null };
  }

  /* Zwraca listę składników przepisu: [{id, qty, unit, alt:[id...], optional}] */
  function parse(desc) {
    const orig = ' ' + plain(desc).replace(/\([^)]*\)/g, m => ' '.repeat(m.length)) + ' ';
    let text = orig;
    const found = [];
    for (const ing of list) {
      ing.re.lastIndex = 0;
      let m;
      while ((m = ing.re.exec(text))) {
        if (!m[0].length) { ing.re.lastIndex++; continue; }
        found.push({ id: ing.id, start: m.index, end: m.index + m[0].length });
        text = text.slice(0, m.index) + ' '.repeat(m[0].length) + text.slice(m.index + m[0].length);
        ing.re.lastIndex = m.index + m[0].length;
      }
    }
    found.sort((a, b) => a.start - b.start);
    const items = [];
    let prev = null;
    for (const f of found) {
      const plus = orig.lastIndexOf('+', f.start);
      let gapStart = plus + 1;
      if (prev && prev.end > gapStart) gapStart = prev.end;
      const gap = orig.slice(gapStart, f.start);
      let q = parseQty(gap);
      const between = prev ? orig.slice(prev.end, f.start) : '';
      const isAlt = prev && prev.end > plus && /^[\s\d%]*\/\s*$/.test(between);
      if (isAlt) {
        const last = items[items.length - 1];
        if (last.id !== f.id && !last.alt.includes(f.id)) last.alt.push(f.id);
      } else {
        const existing = items.find(i => i.id === f.id);
        if (existing) {
          if (q.qty != null) {
            const conv = convert(q.qty, q.unit, existing.unit || q.unit, f.id);
            existing.qty = (existing.qty || 0) + (conv || 0);
            existing.unit = existing.unit || q.unit;
          }
        } else {
          items.push({ id: f.id, qty: q.qty, unit: q.unit, alt: [], optional: !!(byId[f.id] && byId[f.id].optional) });
        }
      }
      prev = f;
    }
    return items;
  }

  function convert(qty, from, to, id) {
    if (qty == null) return null;
    if (!from || !to || from === to) return qty;
    const ing = byId[id] || { pieceG: 100 };
    const grams = from === 'szt' ? qty * (ing.pieceG || 100) : qty;
    if (to === 'szt') return grams / (ing.pieceG || 100);
    return grams;
  }

  /* Rozpoznaje listę wpisaną przez użytkownika, np. "jajka 10, mleko 1l, 500g płatków owsianych" */
  function parseList(input) {
    const parts = String(input || '').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    const recognized = [];
    const unknown = [];
    for (const part of parts) {
      const t = ' ' + plain(part) + ' ';
      let hit = null;
      for (const ing of list) {
        ing.re.lastIndex = 0;
        const m = ing.re.exec(t);
        if (m && m[0].length) { hit = { ing, m }; break; }
      }
      if (!hit) { unknown.push(part); continue; }
      const before = t.slice(0, hit.m.index);
      const after = t.slice(hit.m.index + hit.m[0].length);
      let q = parseQty(before);
      if (q.qty == null) {
        const ma = after.match(/^\s*(?:x\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|szt|sztuk\w*|opak\w*)?/);
        if (ma) {
          let v = parseFloat(ma[1].replace(',', '.'));
          let u = ma[2] || null;
          if (u === 'kg') { v *= 1000; u = 'g'; } else if (u === 'l') { v *= 1000; u = 'ml'; }
          else if (u && /^(szt|sztuk|opak)/.test(u)) u = 'szt';
          if (!u) u = 'szt';
          q = { qty: v, unit: u };
        }
      }
      const qty = q.qty != null ? Math.round(convert(q.qty, q.unit, hit.ing.unit, hit.ing.id) * 10) / 10 : null;
      recognized.push({ id: hit.ing.id, qty, text: part });
    }
    return { recognized, unknown };
  }

  /* Kalorie i makro z listy składników (wynik parse). Składniki bez znanych wartości liczy w "unknown". */
  function macros(items, factor) {
    const k = factor || 1;
    const tot = { kcal: 0, p: 0, c: 0, f: 0, unknown: 0 };
    for (const it of items || []) {
      const ing = byId[it.id];
      const n = ING_NUTR[it.id] || (ing && ing.nutr);
      if (!n) { if (!it.optional) tot.unknown++; continue; }
      let g;
      if (it.qty != null) g = convert(it.qty, it.unit || 'g', 'g', it.id);
      else if (it.optional) continue;
      else g = n[4] != null ? n[4] : 100;
      g *= k;
      tot.kcal += n[0] * g / 100; tot.p += n[1] * g / 100; tot.c += n[2] * g / 100; tot.f += n[3] * g / 100;
    }
    tot.kcal = Math.round(tot.kcal / 5) * 5;
    tot.p = Math.round(tot.p); tot.c = Math.round(tot.c); tot.f = Math.round(tot.f);
    return tot;
  }

  function get(id) { return byId[id]; }
  function all() { return list; }
  function name(id) { return byId[id] ? byId[id].name : id; }
  function fmtQty(qty, unit) {
    if (qty == null) return '';
    const r = qty >= 100 ? Math.round(qty) : Math.round(qty * 10) / 10;
    const u = unit === 'szt' ? ' szt.' : ' ' + unit;
    return String(r).replace('.', ',') + u;
  }

  build([]);
  return { build, parse, parseList, convert, get, all, name, fmtQty, parseQty, macros };
})();
